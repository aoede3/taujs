# τjs &nbsp;[ taujs ]

> τjs is the runtime between an HTTP request and your renderer: one executable contract for routes, data, policy and rendering on Fastify and Vite, rendered by React, Vue, Solid or plain HTML. The same contract records development episodes and a request graph, served over MCP, so you and your tools can change your system without guessing. Development-only by construction: the production runtime has no collectors.

[![@taujs/create-taujs](https://img.shields.io/npm/v/@taujs/create-taujs?label=%40taujs%2Fcreate-taujs)](https://www.npmjs.com/package/@taujs/create-taujs)
[![@taujs/server](https://img.shields.io/npm/v/@taujs/server?label=%40taujs%2Fserver)](https://www.npmjs.com/package/@taujs/server)
[![@taujs/react](https://img.shields.io/npm/v/@taujs/react?label=%40taujs%2Freact)](https://www.npmjs.com/package/@taujs/react)
[![@taujs/vue](https://img.shields.io/npm/v/@taujs/vue?label=%40taujs%2Fvue)](https://www.npmjs.com/package/@taujs/vue)
[![@taujs/solid](https://img.shields.io/npm/v/@taujs/solid?label=%40taujs%2Fsolid)](https://www.npmjs.com/package/@taujs/solid)
[![@taujs/html](https://img.shields.io/npm/v/@taujs/html?label=%40taujs%2Fhtml)](https://www.npmjs.com/package/@taujs/html)
[![@taujs/mcp](https://img.shields.io/npm/v/@taujs/mcp?label=%40taujs%2Fmcp)](https://www.npmjs.com/package/@taujs/mcp)
[![node](https://img.shields.io/badge/node-%E2%89%A522.12-brightgreen)](.nvmrc)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

**Website:** https://taujs.dev

## Packages

| Package                                        | Description                                                                                                                                                                  |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@taujs/create-taujs`](packages/create-taujs) | Scaffolder for a new τjs application.                                                                                                                                        |
| [`@taujs/server`](packages/server)             | Fastify plugin & render orchestration - SSR / Streaming SSR per declared route, CSR by omission - for SPA, MPA, and build‑time micro‑frontends (MFE). Vite HMR + tsx in dev. |
| [`@taujs/mcp`](packages/mcp)                   | MCP server over the contract's own evidence: the request graph and development episodes, read from the filesystem (stdio adapter). Development-only by construction.         |
| [`@taujs/react`](packages/react)               | React renderer: CSR, SSR, Streaming SSR. Standalone and runtime‑agnostic.                                                                                                    |
| [`@taujs/vue`](packages/vue)                   | Vue renderer: CSR, SSR, Streaming SSR. Standalone and runtime‑agnostic.                                                                                                      |
| [`@taujs/solid`](packages/solid)               | Solid renderer: CSR, SSR and Streaming SSR. Standalone and runtime‑agnostic.                                                                                                 |
| [`@taujs/html`](packages/html)                 | HTML renderer: SSR and Streaming SSR with no component framework. Standalone and runtime‑agnostic.                                                                           |

Current versions are shown by the badges above.

Packages share a common render‑surface / streaming protocol.

## Scaffold an app

```bash
npx @taujs/create-taujs        # or: npm create @taujs/taujs
```

Or add a package to an existing project:

```bash
pnpm add @taujs/server @taujs/react   # npm install / yarn add also fine
```

**Requirements:** Node `>=22.12.0` (Node 22 or 24; Node 20 reached end-of-life on 2026-04-30) and
Vite `^8.3.7` (the first 8.3 release past a critical dev-server advisory; 22.12.0 is Vite 8's floor on the 22 line). The renderer
packages additionally peer on their framework plugin: `@vitejs/plugin-react` `^5.2.0`,
`@vitejs/plugin-vue` `^6.0.3` or `vite-plugin-solid` `^2.11.11`.

## Repository layout

```
taujs/
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── .changeset/
├── fixtures/
│   ├── playground-react/       # @taujs/react fixture (introspection e2e + demos)
│   ├── playground-vue/         # @taujs/vue fixture
│   ├── playground-solid/       # @taujs/solid fixture
│   ├── playground-html/        # @taujs/html fixture
│   └── renderer-composition/   # real-Vite multi-renderer composition proof
└── packages/
    ├── server/         # @taujs/server
    ├── react/          # @taujs/react
    ├── vue/            # @taujs/vue
    ├── solid/          # @taujs/solid
    ├── html/           # @taujs/html
    ├── mcp/            # @taujs/mcp
    └── create-taujs/   # @taujs/create-taujs
```

## Development

Requires **Node `>=22.12.0`** (the repo pins `24.24.0` - see [`.nvmrc`](.nvmrc)) and **pnpm** (pinned via `packageManager`; `corepack enable` will provide it).

```bash
pnpm install          # single root install for the whole workspace

pnpm build            # pnpm -r build          - build every package (tsup)
pnpm test             # pnpm -r test           - run every package's tests (vitest)
pnpm typecheck        # pnpm -r typecheck      - tsc across packages
pnpm check-format     # prettier --check .
pnpm format           # prettier --write .
pnpm check-exports    # pnpm -r check-exports  - attw packaging check
pnpm check            # build → typecheck → check-format → check-exports → test
```

Target a single package with a filter, e.g. `pnpm --filter @taujs/server test`.

## Releasing

Versioning and publishing run through [Changesets](https://github.com/changesets/changesets) (independent versioning, provenance‑enabled).

```bash
pnpm changeset        # describe the change + choose semver bumps
```

Merging the changeset to `main` opens a **Version Packages** PR; merging that PR publishes the bumped packages to npm via the release workflow.

## License

MIT Copyright (c) 2024-present Aoede Ltd. Attribution appreciated.
