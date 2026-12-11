// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import fastifyStatic from '@fastify/static';
import Fastify from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { registerStaticAssets } from '../StaticAssets';

// The default production registration, as `SSRServer` makes it: τjs's defaults over the client
// build root with the `@fastify/static` this package depends on. Dotfiles in a build output
// (`public/.well-known/`, a stray `.env`) must never be served by it, whichever major of
// `@fastify/static` is installed - the per-file route registration skips them.
describe('default static registration over a real Fastify', () => {
  let root: string;

  beforeAll(() => {
    root = mkdtempSync(path.join(tmpdir(), 'taujs-static-default-'));
    mkdirSync(path.join(root, 'assets'));
    mkdirSync(path.join(root, '.well-known'));
    writeFileSync(path.join(root, 'assets', 'app.js'), 'export {};');
    writeFileSync(path.join(root, '.well-known', 'security.txt'), 'Contact: mailto:security@example.com');
    writeFileSync(path.join(root, '.env'), 'SECRET=1');
  });

  afterAll(() => {
    rmSync(root, { recursive: true, force: true });
  });

  it('serves a built asset and answers 404 for dotfiles and dot-directories', async () => {
    const app = Fastify();
    try {
      await registerStaticAssets(app, root, { plugin: fastifyStatic });

      expect((await app.inject('/assets/app.js')).statusCode).toBe(200);
      expect((await app.inject('/.well-known/security.txt')).statusCode).toBe(404);
      expect((await app.inject('/.env')).statusCode).toBe(404);
    } finally {
      await app.close();
    }
  });
});
