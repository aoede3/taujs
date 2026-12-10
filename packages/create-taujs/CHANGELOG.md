# @taujs/create-taujs

## 0.9.3

### Patch Changes

- [#212](https://github.com/aoede3/taujs/pull/212) [`9bbe4c5`](https://github.com/aoede3/taujs/commit/9bbe4c55fe4a812f23885eece1a5c95aef6e42d4) Thanks [@aoede3](https://github.com/aoede3)! - Raise peer floors past published security advisories. Released as `minor` under the repository's pre-1.0 convention, because an existing install below a new floor will report a peer conflict.

  **You must upgrade to `fastify ^5.12.8`, `vite ^8.3.7` and, for `@taujs/vue`, `vue` and `@vue/server-renderer ^3.5.46`.**

  - `vite ^8.3.7` (`@taujs/server`, `@taujs/react`, `@taujs/vue`, `@taujs/solid`): Vite 8.2.0 to 8.2.4 and 8.3.0 to 8.3.6 are affected by a critical advisory (GHSA-p4f5-76q4-ffq7), and earlier 8.x releases by several dev-server file-access advisories.
  - `fastify ^5.12.8` (`@taujs/server`): Fastify 5.8.0 to 5.12.7 are affected by a denial-of-service advisory (GHSA-3qgw-9275-xf8w), and earlier releases by validation and header-handling advisories fixed in 5.12.1 to 5.12.6.
  - `vue` and `@vue/server-renderer ^3.5.46` (`@taujs/vue`): Vue below 3.5.42 is affected by an SSR attribute XSS (GHSA-g2v6-rqmx-r4w6), and below 3.5.46 by an SSR denial of service (GHSA-4vq7-jqv7-j374).

  `create-taujs` generates projects with the new floors.

## 0.9.2

### Patch Changes

- [#195](https://github.com/aoede3/taujs/pull/195) [`bac5fc9`](https://github.com/aoede3/taujs/commit/bac5fc9d0410407eaee25f0c2c6a27dc57ea150a) Thanks [@aoede3](https://github.com/aoede3)! - Generated projects now declare `engines.node: ">=22.12.0"`. Node 20 reached end-of-life on 2026-04-30; the supported lines are Node 22 and 24.

## 0.9.1

### Patch Changes

- [#173](https://github.com/aoede3/taujs/pull/173) [`97fb37e`](https://github.com/aoede3/taujs/commit/97fb37ec4d7fe661188f949476b62872e6459ab7) Thanks [@aoede3](https://github.com/aoede3)! - Show the service handler context and its cancellation signal in newly generated example services.

## 0.9.0

### Minor Changes

- [#171](https://github.com/aoede3/taujs/pull/171) [`f1de8ac`](https://github.com/aoede3/taujs/commit/f1de8ac27913d1af24be610003650fd38095ba0f) Thanks [@aoede3](https://github.com/aoede3)! - `--framework html` scaffolds a framework-free application on `@taujs/html`: `.ts` entries, no Vite plugin, progressive enhancement through `onDataReady`; the generated page escapes everything it interpolates.

## 0.8.1

### Patch Changes

- [#167](https://github.com/aoede3/taujs/pull/167) [`7ae8dfe`](https://github.com/aoede3/taujs/commit/7ae8dfe40ee8f62839a4c6f45c33e31a528fb8ef) Thanks [@aoede3](https://github.com/aoede3)! - Fix the solid fastify pin drift (was ^5.2.0, now ^5.8.5 to match @taujs/server's peer) and derive the generated README's project tree and pins from the plan the scaffolder already acts on, so they cannot drift from the workspace again unnoticed.

## 0.8.0

### Minor Changes

- [#77](https://github.com/aoede3/taujs/pull/77) [`511b38a`](https://github.com/aoede3/taujs/commit/511b38a19ceff25e222d63a39569783ae0525061) Thanks [@aoede3](https://github.com/aoede3)! - feat: Vite 8 baseline - synchronised upgrade to Vite 8.2.1

  **BREAKING CHANGES** (released as `minor` under the repository's pre-1.0 convention - these
  packages are pre-1 and a `major` bump would declare τjs stable 1.0, which this work does not
  decide).

  **You must upgrade Vite to `^8.2.1` and Node to `^20.19.0 || >=22.12.0`.**

  The four Vite-bearing packages move their `vite` dependency and peer baseline to `^8.2.1`,
  and the workspace Node engine rises to `^20.19.0 || >=22.12.0` to match Vite's own
  requirement. Renderer plugin peer FLOORS rise with it, because every previous floor admitted
  a plugin release that cannot work with Vite 8: `@vitejs/plugin-react ^5.2.0`,
  `@vitejs/plugin-vue ^6.0.3`, `vite-plugin-solid ^2.11.11`. The scaffolder emits the new pins.

  BREAKING - the `manualChunks` OBJECT form is removed. Vite 8/Rolldown does not support it, so a
  build declaring it would not chunk as written. taujs rejects it at the
  configuration boundary with a migration error rather than letting that happen, and
  deliberately does NOT translate it (exact Rollup object semantics involve module resolution
  and dependency capture, so an approximation could produce different bundles).

  ```ts
  // before - no longer supported
  export default defineConfig({
    vite: { build: { rollupOptions: { output: { manualChunks: { vendor: ['react', 'react-dom'] } } } } },
  });

  // after - canonical Vite 8 chunking
  export default defineConfig({
    vite: { build: { rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'vendor-react', test: /node_modules/ }] } } } } },
  });

  // also still accepted, deprecated: the FUNCTION form
  export default defineConfig({
    vite: { build: { rollupOptions: { output: { manualChunks: (id) => (id.includes('node_modules') ? 'vendor' : null) } } } },
  });
  ```

  Declaring both the deprecated and canonical paths now fails with an error naming both, rather
  than letting the bundler ignore one of them.

  fix: the React compiler's plugin scope is intersected with transformable JS/TS extensions.
  A tsconfig claim such as `src/client/**/*` legitimately covers `.css` and `.html` for
  type-checking, and Vite 8's transform parses whatever the plugin claims as JavaScript - which
  broke development SSR for any application importing CSS. Ownership claims are unchanged; only
  the plugin scope is narrowed.

## 0.7.1

### Patch Changes

- [#61](https://github.com/aoede3/taujs/pull/61) [`b2e7c93`](https://github.com/aoede3/taujs/commit/b2e7c93eb8eaeb143e2e28609bd779d7797e4f8a) Thanks [@aoede3](https://github.com/aoede3)! - Generated applications ask the runtime-mode question the way τjs answers it. The server template
  derived its debug setting from `process.env.NODE_ENV !== "production"`, which treats `test`,
  `staging` and an unset variable as development while the server runs them as production. It now
  reads `process.env.NODE_ENV === "development"`, with a comment stating the rule.

  No behaviour change for `npm run dev` or `npm start`, which set `NODE_ENV` explicitly; the
  difference appears when a supervisor, CI runner or container leaves it at some other value.

## 0.7.0

### Minor Changes

- [#57](https://github.com/aoede3/taujs/pull/57) [`4f2e015`](https://github.com/aoede3/taujs/commit/4f2e015f39238fbef8bc86a25787d4080769a6b2) Thanks [@aoede3](https://github.com/aoede3)! - BREAKING: `taujsBuild` is no longer exported from the `@taujs/server` root. Its only public
  home is the dedicated build entry, `@taujs/server/build`.

  Migration is a one-line import-path change with no behavioural change:

  ```diff
  - import { taujsBuild } from '@taujs/server';
  + import { taujsBuild } from '@taujs/server/build';
  ```

  The removal separates the production runtime from the build toolchain. Importing
  `@taujs/server` for `createServer` previously executed the build module's static
  `import { build } from 'vite'` through a shared chunk, loading the whole Vite build toolchain
  (Vite, Rollup, esbuild) into every production process. Three changes close that seam:

  - the root entry no longer exports `taujsBuild`, so the runtime chunk no longer contains the
    build module
  - the render path imports `resolveEntryFile` from its runtime home instead of reaching it
    through the build module
  - the development-only Vite helpers (dev-server setup, dev Vite config resolution, plugin
    ownership preparation) are loaded dynamically inside the development branch, never at module
    scope

  Importing the `@taujs/server` runtime no longer resolves Vite, and no production
  Vite-toolchain resolution is attributable to `@taujs/server`. Application production boots
  may still load renderer compiler tooling until the coordinated renderer contribution change.
  Development and build behaviour are unchanged; `@taujs/server/build` keeps the entire build
  surface as it was.

  `create-taujs` scaffolds generate `build.ts` with the subpath import.

## 0.6.0

### Minor Changes

- [#55](https://github.com/aoede3/taujs/pull/55) [`69a840b`](https://github.com/aoede3/taujs/commit/69a840bb2bb165cd2628395123e451d6ba2913e3) Thanks [@aoede3](https://github.com/aoede3)! - The recorder subsystem stops using "trace": the settled concept word is "episode" (SC-09 ruling 9).

  This is a behaviour-preserving surface migration - the recorder's behaviour is unchanged, but
  observable interfaces change, with no compatibility aliases:

  - MCP tools: `taujs_get_recent_traces` becomes `taujs_get_recent_episodes`, `taujs_get_trace`
    becomes `taujs_get_episode`, `taujs_get_trace_logs` becomes `taujs_get_episode_logs`; the
    recent-episodes response key `traces` becomes `episodes`, the `taujs_doctor` report field
    `failedTraces` becomes `failedEpisodes`, and the not-found reason `trace_not_found` becomes
    `episode_not_found`
  - development endpoint `/__taujs/traces` becomes `/__taujs/episodes`, and its response key
    `traces` becomes `episodes`
  - development artefact `traces.ndjson` becomes `episodes.ndjson`; `dev.json` exposes
    `paths.episodes` and no longer exposes `paths.traces`. A stale legacy `traces.ndjson` from an
    earlier boot is removed explicitly at the next boot so it can never be mistaken for current-boot
    evidence, and current MCP never reads the old file
  - TypeScript types: `TraceRecorder` becomes `EpisodeRecorder`, `noopTraceRecorder` becomes
    `noopEpisodeRecorder`, `TraceRecord` becomes `EpisodeRecord`, `TraceTimeline` becomes
    `EpisodeTimeline`; `getTraces()` becomes `getEpisodes()`, `findTrace()` becomes `findEpisode()`
    and `tracesRevision` becomes `episodesRevision`
  - an episode carries no `episodeId`: its key is the canonical `requestId`

  The word "trace" is reserved in the τjs observability model for genuine distributed tracing
  (`traceparent`, OpenTelemetry trace and span IDs), which remains a separate future capability.

## 0.5.0

### Minor Changes

- [#51](https://github.com/aoede3/taujs/pull/51) [`08e1522`](https://github.com/aoede3/taujs/commit/08e152283b5d3929bf3e794b80daf2f9443af42b) Thanks [@aoede3](https://github.com/aoede3)! - Generated projects now demonstrate the derived type chain from `taujs.config.ts` through the renderer to the store. A type-only `src/client/app-types.ts` exports `AppRouteContext = RouteContext<typeof config>` and `AppData = RouteData<typeof config>`; the generated config declares registry-typed `serviceData()` edges instead of a hand-built descriptor; `createRenderer` receives `<AppData, AppRouteContext>` in all three frameworks; and every hand-written payload type is replaced by the derived `AppData`. The lifecycle gate typechecks a generated project end to end against packed tarballs.

## 0.4.0

### Minor Changes

- [#28](https://github.com/aoede3/taujs/pull/28) [`2f92f07`](https://github.com/aoede3/taujs/commit/2f92f073bf6626905648b9cb9f58a2d928dba2db) Thanks [@aoede3](https://github.com/aoede3)! - Solid is now a full τjs renderer

  `@taujs/solid` ships `createRenderer`, `createSSRStore`, `useSSRStore` and `hydrateApp`, and
  `@taujs/solid/renderer` exposes `solidRenderer({ project })`. Declare a Solid app the same way as
  React and Vue:

  ```ts
  import { solidRenderer } from '@taujs/solid/renderer';

  renderer: solidRenderer({ project: './tsconfig.solid.json' }),
  ```

  `create-taujs` gains `--framework solid`, and the CLI is now scriptable:

  ```sh
  create-taujs my-app --framework solid --package-manager pnpm --no-install
  ```

  `--package-manager npm|pnpm|yarn` and the mutually exclusive `--install` / `--no-install` suppress
  only their own prompts; omit them and the prompts behave exactly as before. With all four supplied
  the CLI never needs a TTY, so CI, scripts and agents can drive it. There is deliberately no
  `--yes`: its defaults, and whether it would install from the network, would be ambiguous.

  What is worth knowing before you write Solid components:

  - **Route data comes from the store, not a resource.** `useSSRStore<T>().data()` is a Solid
    accessor. The server commits route data before rendering, so it reads synchronously; the client
    seeds it from `window.__INITIAL_DATA__`. The documented trade is that τjs route data is not
    streamed through Solid's `$df` patch channel - it travels in the single `__INITIAL_DATA__`
    authority instead. Application-owned `createResource` values still stream normally.
  - **The renderer owns the compiler.** `solidRenderer({ project })` supplies `vite-plugin-solid`
    internally with `ssr: true` forced; do not add it to `plugins` yourself. Point `project` at a
    tsconfig that claims only your client TSX. Raw `pluginSolid()` from `@taujs/solid/plugin` remains
    the portable escape hatch for plain Vite, with the full option surface.
  - **`renderId` must match between entries.** Export one constant and import it into both
    entry-server and entry-client.
  - **Serialised errors are redacted.** Every `Error` that Solid serialises into the page becomes
    exactly `{ name: 'Error', message: '[redacted]' }` - message, stack, cause and custom properties
    are stripped in development and production alike, because they otherwise reach the browser
    verbatim. This applies to ordinary `Error` values in your data too, so send a safe DTO such as
    `{ code: 'NOT_FOUND', publicMessage: 'Item unavailable' }` rather than an `Error` when you want
    detail on the client. Server-side detail belongs in server logs.
  - **Solid never calls `onRenderError`.** A rejected resource after the shell has flushed is
    indistinguishable, through Solid's supported APIs, from an ordinary serialised `Error` value, so
    τjs does not guess: the response completes, the rejection is redacted, and your client
    `ErrorBoundary` handles it at hydration. Report resource failures where you create the resource.
    The callback stays in the shared contract because React genuinely supplies it.
  - **`hydrateApp` is deliberately lean** - `app`, `renderId`, `rootElementId`, `onHydrationError`.
    A hydration failure reports and stops rather than silently remounting, so a server/client
    divergence stays visible instead of hiding behind a page that looks fine.

  Also fixed in `create-taujs`, for React and Vue as well as Solid - three defects that meant no
  generated project of any framework fully worked:

  - `src/server/types.d.ts` now imports `@taujs/server/config` before augmenting it. Without the
    import the block was an ambient module declaration that replaced the real module, so
    `defineConfig`/`defineService`/`defineServiceRegistry` failed to resolve and route `data`
    callbacks fell to implicit `any`. Generated projects did not typecheck.
  - `esbuild` is now a declared devDependency; `build:server` invokes its binary and failed with
    "command not found".
  - The Vite builds pin `NODE_ENV=production`. Without it the bundle followed the caller's
    `NODE_ENV` - and CI commonly sets `NODE_ENV=test` - which baked React's development JSX runtime
    into the production SSR bundle and crashed the production server.

## 0.3.2

### Patch Changes

- [#25](https://github.com/aoede3/taujs/pull/25) [`f825c9a`](https://github.com/aoede3/taujs/commit/f825c9aaaa124332493794dde40072d80d74b9c9) Thanks [@aoede3](https://github.com/aoede3)! - Scaffold a commented `vite` / `alias` stub in the generated `taujs.config.ts`, pointing at the declared Vite customisation surface (RFC 0005, VS7). This is the discoverability moment for the new fields - no `vite.config.ts` is ever scaffolded, since τjs never reads one.

## 0.3.1

### Patch Changes

- [#17](https://github.com/aoede3/taujs/pull/17) [`63446d7`](https://github.com/aoede3/taujs/commit/63446d75e6553c10a8b6751e0cc17decda0f3b64) Thanks [@aoede3](https://github.com/aoede3)! - Remove `@changesets/cli` from runtime dependencies. It was never imported, so every `npx @taujs/create-taujs` was downloading the entire changesets toolchain for nothing. Releases continue to use the copy provided by the workspace root.

## 0.3.0

### Minor Changes

- [#10](https://github.com/aoede3/taujs/pull/10) [`dafd344`](https://github.com/aoede3/taujs/commit/dafd3444fe50ea7e09347cb892b0333b7bae4c32) Thanks [@aoede3](https://github.com/aoede3)! - Add a Vue framework option to the scaffolder (V2-02). `create-taujs` now prompts
  "Framework: React / Vue" (React default) and accepts a non-interactive
  `--framework react|vue` flag. The Vue template scaffolds an app equivalent to the React
  one — same `/` (ssr) and `/streaming` (streaming) routes, same shared server half, same MCP
  wiring — using `@taujs/vue`: `App.vue` with a route switch, `HomePage.vue` (`useSSRData` +
  `v-if`) and `StreamingPage.vue` (`await useSSRDataAsync` under `<Suspense>`), `.ts` client
  entries, a `*.vue` type shim, `plugins: [pluginVue()]` in `taujs.config.ts`, and `vue-tsc`
  for client typechecking. React output is unchanged (byte-identical, golden-tested).

## 0.2.0

### Minor Changes

- [#6](https://github.com/aoede3/taujs/pull/6) [`a6d3c6c`](https://github.com/aoede3/taujs/commit/a6d3c6c9608d17c98481a76e6334ac93d5adfba2) Thanks [@aoede3](https://github.com/aoede3)! - P1-04: scaffolded projects wire the τjs MCP adapter — `.mcp.json` in the pinned package-manager-specific local-bin form (`pnpm exec taujs-mcp` / `npx --no-install taujs-mcp` / `yarn exec taujs-mcp`, never registry-latest), `@taujs/mcp` as a devDependency, and a short `CLAUDE.md` pointer telling agents to prefer the MCP tools over reading config by hand — the substance lives in the package so it improves with upgrades.

## 0.1.10

### Patch Changes

- [#4](https://github.com/aoede3/taujs/pull/4) [`8a8ea77`](https://github.com/aoede3/taujs/commit/8a8ea77c0f5e6c0746f82d929ad924f973ebe80e) Thanks [@aoede3](https://github.com/aoede3)! - Remove `@changesets/cli` from runtime dependencies. It was never imported, so every `npx @taujs/create-taujs` was downloading the entire changesets toolchain for nothing. Releases continue to use the copy provided by the workspace root.

v0.1.9 - 16/04/2026

feat: align to @taujs/server

v0.1.8 - 05/04/2026

feat: align to @taujs/server

v0.1.7 - 29/12/2025

feat: align to @taujs/server

v0.1.6 - 19/12/2025

feat: update entry-server output; config streaming meta

v0.1.5 - 18/12/2025

feat: update meta; css; output

v0.1.4 - 11/12/2025

chore: align with taujs/server 0.5.0

v0.1.3 - 11/12/2025

feat: Update clientRoot path

v0.1.2 - 10/12/2025

feat: update package.json
feat: update tags

v0.1.1 - 07/12/2025

Updating copy

v0.1.0 - 07/12/2025

Initial @taujs/create-taujs
