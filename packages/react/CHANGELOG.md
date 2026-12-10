# @taujs/react

## 0.11.0

### Minor Changes

- [#212](https://github.com/aoede3/taujs/pull/212) [`9bbe4c5`](https://github.com/aoede3/taujs/commit/9bbe4c55fe4a812f23885eece1a5c95aef6e42d4) Thanks [@aoede3](https://github.com/aoede3)! - Raise peer floors past published security advisories. Released as `minor` under the repository's pre-1.0 convention, because an existing install below a new floor will report a peer conflict.

  **You must upgrade to `fastify ^5.12.8`, `vite ^8.3.7` and, for `@taujs/vue`, `vue` and `@vue/server-renderer ^3.5.46`.**

  - `vite ^8.3.7` (`@taujs/server`, `@taujs/react`, `@taujs/vue`, `@taujs/solid`): Vite 8.2.0 to 8.2.4 and 8.3.0 to 8.3.6 are affected by a critical advisory (GHSA-p4f5-76q4-ffq7), and earlier 8.x releases by several dev-server file-access advisories.
  - `fastify ^5.12.8` (`@taujs/server`): Fastify 5.8.0 to 5.12.7 are affected by a denial-of-service advisory (GHSA-3qgw-9275-xf8w), and earlier releases by validation and header-handling advisories fixed in 5.12.1 to 5.12.6.
  - `vue` and `@vue/server-renderer ^3.5.46` (`@taujs/vue`): Vue below 3.5.42 is affected by an SSR attribute XSS (GHSA-g2v6-rqmx-r4w6), and below 3.5.46 by an SSR denial of service (GHSA-4vq7-jqv7-j374).

  `create-taujs` generates projects with the new floors.

## 0.10.0

### Minor Changes

- [#193](https://github.com/aoede3/taujs/pull/193) [`dc6184b`](https://github.com/aoede3/taujs/commit/dc6184b623ccf45b95b35a279e900e486622a67d) Thanks [@aoede3](https://github.com/aoede3)! - Remove the deprecated `onFinish` callback alias from `renderStream`'s callbacks. Use `onAllReady`, which receives the same data at the same moment.

  **BREAKING CHANGE** (released as `minor` under the repository's pre-1.0 convention - these packages are pre-1 and a `major` bump would declare τjs stable 1.0, which this work does not decide). `@taujs/server` never passed `onFinish`, so only code that calls `renderStream` directly is affected.

  ```ts
  // before
  renderStream(sink, { onHead, onFinish: (data) => seed(data) }, initialData, location);

  // after
  renderStream(sink, { onHead, onAllReady: (data) => seed(data) }, initialData, location);
  ```

## 0.9.0

### Minor Changes

- [#134](https://github.com/aoede3/taujs/pull/134) [`fe2d70a`](https://github.com/aoede3/taujs/commit/fe2d70a4c6c2fed84f5ced90417c3d1d7172d0c6) Thanks [@aoede3](https://github.com/aoede3)! - Raise the TypeScript peer floor to `^5.6.2`.

  `@vitejs/plugin-react` 5.2's published declarations require TypeScript 5.6 or later to parse; a consumer on TypeScript 5.5.x that reaches the `/renderer` or `/plugin` entry could not typecheck. The declared floor now matches the measured minimum, so the peer range no longer advertises a combination that fails to compile.

## 0.8.2

### Patch Changes

- [#100](https://github.com/aoede3/taujs/pull/100) [`fc30d7a`](https://github.com/aoede3/taujs/commit/fc30d7acac48e09b55725ae131df371b285fdade) Thanks [@aoede3](https://github.com/aoede3)! - `streamOptions.dataTimeoutMs` accepts the `0`/`Infinity` no-bound sentinel, matching `shellTimeoutMs`

  `dataTimeoutMs` was accepted unvalidated and handed straight to `setTimeout`, so `Infinity` (and other non-finite or out-of-range values) clamped to one millisecond and failed the response with "Route data not ready" whenever route data was still pending at shell commit. It is now validated at the factory and per call, with the same sentinels, the same 2_147_483_647 bound and the same `TypeError` as `shellTimeoutMs`, and the timer arms only for a finite positive value.

  With no bound, a response whose shell has committed and whose route data never settles is held open indefinitely - the deferred deadline only governs deferred boundaries, so it cannot end it. That trade-off is now documented on the option; it is the caller's choice to make.

## 0.8.1

### Patch Changes

- [#98](https://github.com/aoede3/taujs/pull/98) [`90d896b`](https://github.com/aoede3/taujs/commit/90d896b3f221bc9554889c89c8352077fe12504c) Thanks [@aoede3](https://github.com/aoede3)! - `streamOptions.shellTimeoutMs` is validated, with an upper bound Node can actually honour

  An invalid `shellTimeoutMs` was accepted silently and handed straight to `setTimeout`. Node stores a delay as a 32-bit signed integer and clamps an out-of-range or `NaN` delay to one millisecond, so `NaN`, `-1`, `Infinity` or any value above 2_147_483_647 did not mean "no bound": the shell watchdog fired almost immediately and failed every render whose shell suspended at all. `Infinity` and the out-of-range values additionally emitted a `TimeoutOverflowWarning` on every request. An untyped value may also coerce rather than clamp - `'10'` becomes a ten-millisecond delay, not one - which is a different symptom but the same absence of a contract.

  `streamOptions.shellTimeoutMs` is now validated at the factory: `0` and `Infinity` are sentinels meaning no bound, anything else must be a positive number of milliseconds no greater than 2_147_483_647, and anything else again is a `TypeError` naming the option. The sentinels are documented on the public type rather than only in internal comments.

  The shell timer arms only for a finite positive delay, so a sentinel means what it says. A per-call `shellTimeoutMs` passed to `renderStream` is validated at that boundary too: it never passes through the factory, and without this an invalid override would have moved from firing the watchdog immediately to silently disabling it, which is quieter and worse.

  `ssrOptions.prerenderTimeoutMs` shares the same validator, so it gains the same upper bound, and its public type documents the bound and the sentinels alongside it.

  The rule is pinned by a shared conformance vector that `@taujs/react`, `@taujs/vue` and `@taujs/solid` each run in their own test environment, including the exact message text.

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

## 0.7.0

### Minor Changes

- [#59](https://github.com/aoede3/taujs/pull/59) [`7bcf176`](https://github.com/aoede3/taujs/commit/7bcf176b9e88bc71f4ce6496a995ef235be28632) Thanks [@aoede3](https://github.com/aoede3)! - BREAKING: the renderer contribution protocol becomes lazy-only v2. `@taujs/server` and the
  three renderers (`@taujs/react`, `@taujs/vue`, `@taujs/solid`) are one coordinated train -
  upgrade the paired packages together. No application source changes: `reactRenderer()`,
  `vueRenderer()` and `solidRenderer()` keep their exact synchronous signatures, and the
  render-module contract does not move.

  What changes underneath:

  - the renderer-contribution brand is the protocol discriminator; v2 is the lazy protocol
    and the only one the server accepts. A v1 (eager) contribution - an older renderer
    against this server - fails at boot and build with an error naming the renderer package
    and the required upgrade
  - renderer factories no longer import their compiler machinery at declaration time. The
    compiler contribution is loaded through an async loader invoked only by build and
    development; a production process never resolves the compiler toolchain
    (`@vitejs/plugin-react`, `@vitejs/plugin-vue`, `vite-plugin-solid`, and Solid's Babel
    stack all leave the production module graph)
  - the contribution type is a discriminated union on `managedCompilation`: a managed
    renderer (React/Solid) carries `loadCompiler`, a non-managed renderer (Vue) carries
    `loadEnvironmentPlugins` - exactly one, enforced structurally and at runtime
  - Vue's plugin pack stays FRESH per Vite environment exactly as before; only the module
    import behind the loader is cached
  - no `@taujs/server` peer metadata is declared by the renderers: measurement showed npm's
    handling of an optional-but-mismatched peer is topology-dependent (warning on a two-step
    add, but a hard `ETARGET` failure on a fresh install while the range is unsatisfiable
    from the registry), so the pairing is enforced by the runtime protocol check alone -
    which is the authoritative failure in every topology

  Declaring a renderer without its compiler peers installed now succeeds (identity is
  synchronous and peer-free); the compiler peer is demanded, by name, only when build or
  development actually loads the compiler.

## 0.6.1

### Patch Changes

- [#53](https://github.com/aoede3/taujs/pull/53) [`1e7e13a`](https://github.com/aoede3/taujs/commit/1e7e13aced04821775d297adbede165902c1561a) Thanks [@aoede3](https://github.com/aoede3)! - Correct route-data failure ownership. `attr.data` now awaits service dispatch, so a service
  rejection receives the same classification and HTML-response hint as a handler or invalid-result
  failure. Data resolution classifies but does not log. The SSR and streaming response terminals emit
  one `component: 'fetch-initial-data'` response record - a stackless warning for expected domain,
  validation and auth failures, or an error with a stack otherwise - while HTTP conversion, trace
  recording, aborts and teardown remain unconditional if logging fails. Service-call and renderer
  advisory diagnostics remain separate intentional records. Application-supplied `details.logged`
  no longer influences terminal logging. The internal route-data resolver is simplified to one awaited
  handler-validation-dispatch path; head and deferred-data semantics are unchanged. React now
  preserves the original route-data rejection through its server-side store so the streaming terminal
  can retain that classified failure's ownership.

## 0.6.0

### Minor Changes

- [#43](https://github.com/aoede3/taujs/pull/43) [`25a1dfe`](https://github.com/aoede3/taujs/commit/25a1dfe5305c61192f9342033aa03e91da05fb79) Thanks [@aoede3](https://github.com/aoede3)! - RFC 0007 - governed deferred route data.

  A `render: 'streaming'` route can now declare response-owned work that may complete after
  rendering begins, beside the critical `attr.data` snapshot:

  ```ts
  {
    path: '/products/:id',
    attr: {
      render: 'streaming',
      meta: {},
      data: serviceData('catalogue', 'product', ({ id }) => ({ id })),
      deferred: {
        reviews: serviceData('reviews', 'forProduct', ({ id }) => ({ id })),
      },
    },
  }
  ```

  The host starts each named loader exactly once per request, outside the component tree, after
  route policy has accepted the request. The selected renderer projects the named promise onto its
  own Suspense/resource primitive, so late boundary HTML arrives through the framework's own
  streaming and patch mechanism - τjs owns no patch protocol, exposes no browser data runtime and
  issues no client refetch. Hydration is seeded from the existing end-of-stream write site.

  **`@taujs/server`**

  - `attr.deferred` on the streaming arm only, with boot hard errors for an `ssr` route, a
    non-plain-object record, a non-function entry and a key failing `^[A-Za-z][A-Za-z0-9_]*$`.
  - `DeferredDataOf` and `DeferredDataAttributes` exported from `@taujs/server/config`, so a
    component-facing accessor is typeable from `typeof route` with no re-declared payload shape.
  - A settled entry is a stable snapshot: one serialisation attempt at settlement, whose retained
    bytes are what the renderer, the trace and the hydration seed all describe. A value that cannot
    cross that boundary is detail-free `failed` everywhere, with one payload-free operator warning.
  - The request graph gains an optional per-route `deferred` array and its `usedBy` contribution;
    traces gain a per-key `deferredData` outcome. Both are additive within schema v1, and a late
    outcome reaches the on-disk trace artefact. No new MCP tool.

  **`@taujs/react`, `@taujs/vue`, `@taujs/solid`**

  - React and Vue: `useDeferredData`, `useDeferredDataResult`, `createDeferredAccessor`,
    `DeferredDataError`, `DeferredResult`.
  - Solid: `useDeferredData`, `createDeferredAccessor`, `DeferredDataError`, `DeferredAccessor` -
    its engine has real server-side error boundaries, so the throwing read already completes the
    response and no result accessor is needed.
  - Each package gains one response-level `streamOptions.deferredTimeoutMs` deadline: positive
    finite only, validated at renderer construction, defaulting to 15000ms.

  **Authoring notes**

  - Vue streams in order, so in an in-order renderer place deferred boundaries AFTER the independent
    content that should stream immediately - a boundary awaiting a deferred value stalls every byte
    behind it. React streams out of order and is unaffected.
  - An unconsumed entry whose loader rejects after the response terminal reads as `aborted`, not
    `failed`.

  Routes that declare no `deferred` are unchanged, byte for byte.

## 0.5.1

### Patch Changes

- [#31](https://github.com/aoede3/taujs/pull/31) [`8b00a97`](https://github.com/aoede3/taujs/commit/8b00a976e9f77ccd8db27d98ac0e4c1faf1483d2) Thanks [@aoede3](https://github.com/aoede3)! - Debug hydration logging no longer includes the route-data payload or the store object

  `hydrateApp`'s `enableDebug` logging previously emitted `Initial data loaded: <payload>` and
  `Store created: <store>`. A supplied logger may forward to a server sink (for example Pino), so
  those lines could disclose request data. They are removed - only lifecycle messages
  (started/succeeded/failed) are logged now, aligning `@taujs/react` and `@taujs/vue` with
  `@taujs/solid`, which never logged the payload.

## 0.5.0

### Minor Changes

- [#28](https://github.com/aoede3/taujs/pull/28) [`c61c3c1`](https://github.com/aoede3/taujs/commit/c61c3c1a54f44b977725f858e2b88e684d6d3ab9) Thanks [@aoede3](https://github.com/aoede3)! - Renderer v1: declare an app's framework with a required singular `renderer:`

  **BREAKING CHANGE.** Existing apps must migrate (see Migration below): every app now needs a
  `renderer:` field, and any direct `renderStream` caller must move `cspNonce` from the removed
  positional argument onto `opts`. The bump is `minor` because these packages are pre-1.0, where a
  minor is the semver-correct level for a breaking change; it is nonetheless breaking for consumers.

  Every app now declares a REQUIRED singular `renderer:` - an opaque contribution from
  `reactRenderer({ project })` (`@taujs/react/renderer`) or `vueRenderer()`
  (`@taujs/vue/renderer`). `renderer:` is required at runtime: an app without a valid
  renderer fails at boot and build. The `plugins` array returns to meaning ordinary Vite
  plugins only.

  React is a JSX renderer with scoped compiler ownership (the host computes each framework's
  scope after seeing all apps and constructs a correctly-scoped compiler, with a fail-closed
  ownership diagnostic); Vue supplies its `pluginVue` pack fresh per environment without
  ownership machinery. Every declared renderer ships a render module that is
  identity-validated against its declaration (both `renderSSR` and `renderStream` are
  brand-checked - at boot in production, after `ssrLoadModule` in development) with a hard
  error and migration guidance on a mismatch. There is no incomplete-renderer mode.

  The shared render-options bag is now a named `RenderOptions` on both `renderSSR` and
  `renderStream`, carrying `cspNonce` (authoritative; the positional stream argument is
  removed) and the host-resolved `shouldHydrate`, delivered on both rendering strategies.

  Migration:

  - Replace `plugins: [pluginReact()]`/`plugins: [pluginVue()]`-style framework wiring with
    `renderer: reactRenderer({ project: './tsconfig.json' })` / `renderer: vueRenderer()`.
  - Raw `pluginReact()`/`pluginVue()` remain exported and portable for plain-Vite/standalone use.
  - Entry-server files are unchanged: `createRenderer(...)` now brands its returned functions
    so the host can validate framework identity.
  - If you consume `renderStream` directly, pass `cspNonce` via `opts.cspNonce` instead of the
    removed positional argument.

## 0.4.0

### Minor Changes

- [#21](https://github.com/aoede3/taujs/pull/21) [`93c4b53`](https://github.com/aoede3/taujs/commit/93c4b537e4ea0c88a540bffe789ef25b0678657a) Thanks [@aoede3](https://github.com/aoede3)! - RFC 0004 (H2): `headContent` receives the route's resolved `attr.head` payload as
  `headData?: H` on BOTH strategies - streamed pages get dynamic `<head>` data for the first time.
  `createRenderer` gains a defaulted third generic (`createRenderer<T, R, H>`; every existing call
  site compiles unchanged) and `HeadContext` gains the optional `headData` field beside the
  untouched `data: T` (whose semantics are identical to before on both strategies). `headData` is
  optional in the type by contract: `undefined` when the route declares no `attr.head` and when the
  head loader degraded under the server's signed policy - handle it (typically by falling back to
  `meta`). Escape `headData`-derived values with `escapeHtml` like any other dynamic head value.

  Contract regularisation: the render functions' contract-facing parameter types are now
  honestly BROAD (`Record<string, unknown>` data/headData, `unknown` routeContext) with one
  documented internal narrowing seam per value - a renderer instantiated with NON-default generics
  is now provably assignable to `@taujs/server`'s contracts under strictFunctionTypes, pinned by a
  new non-default conformance type test (the previous default-only test masked this gap). App-facing
  typing is unchanged or better: callbacks stay fully narrow-typed via the generics.

## 0.3.0

### Minor Changes

- [#15](https://github.com/aoede3/taujs/pull/15) [`b1fa96e`](https://github.com/aoede3/taujs/commit/b1fa96e04b3e3dc57180f1e59460159074ce7ca9) Thanks [@aoede3](https://github.com/aoede3)! - R2-02: export `escapeHtml` and document the `headContent` raw-HTML contract.

  - **New export `escapeHtml(value)`** (from the package root) — escapes the five HTML-sensitive
    characters (`& < > " '` → `&amp; &lt; &gt; &quot; &[#39](https://github.com/aoede3/taujs/issues/39);`), so it is safe for both element text AND
    attribute values (single- and double-quoted). Non-string input is coerced via `String(value)`.
    Ships the helper the head-management guide previously told users to hand-roll (and whose hand-rolled
    version missed `'`).
  - **`headContent` contract JSDoc** on the `createRenderer` option and `HeadContext`: the return value
    is written into `<head>` as RAW HTML and is intentionally NOT auto-escaped, so any value
    interpolated from services/user input must be escaped with `escapeHtml`.

  No render-path behaviour change. `minor` for the additive export.

### Patch Changes

- [#15](https://github.com/aoede3/taujs/pull/15) [`da705dc`](https://github.com/aoede3/taujs/commit/da705dc9b6b16e1f1142fc9004bb34d8e9de7df9) Thanks [@aoede3](https://github.com/aoede3)! - R0-01: make `renderStream().done` crash-safe by default. `createStreamController` now
  pre-attaches a no-op rejection handler to its settled promise, so an unobserved `done` can
  never raise `unhandledRejection` - which Node's default mode escalates to a
  process-terminating `uncaughtException` - when a stream aborts fatally. Consumers who
  `await done` still receive the fatal error. A child-process regression test (run under
  Node's default rejection mode) proves the process no longer exits on an unobserved rejection.

- [#15](https://github.com/aoede3/taujs/pull/15) [`2796218`](https://github.com/aoede3/taujs/commit/27962189f05be03569a2b8f3d9c02daa97f798b9) Thanks [@aoede3](https://github.com/aoede3)! - R0-02: classify benign stream errors by ORIGIN, not by message substring. `isBenignStreamErr`
  now takes a `source: 'socket' | 'render'`. Only socket/writable-origin errors — by `err.code`
  (`ECONNRESET`, `EPIPE`, `ERR_STREAM_PREMATURE_CLOSE`, `ERR_STREAM_DESTROYED`), an `AbortError`
  name, or an exact node/undici socket message — are treated as benign client disconnects;
  render-origin errors are never benign by shape. An application error whose message merely
  contains "aborted"/"premature" (or carries a spoofed `code`) is no longer swallowed as a
  disconnect. The `DEFAULT_BENIGN_ERRORS` regex and `wireWritableGuards`' `benignErrorPattern`
  option are retired.

  Interim behaviour: a render-origin disconnect-lookalike now routes to the error path (fatal
  until the R1-01 streaming rework makes post-shell errors log-only) instead of being silently
  dropped — an observable error beats silent data loss.

- [#15](https://github.com/aoede3/taujs/pull/15) [`27ccf74`](https://github.com/aoede3/taujs/commit/27ccf741ebb71b8a0e8492c2264049ad1df4aecd) Thanks [@aoede3](https://github.com/aoede3)! - R0-03: `enableDebug` now gates only log VERBOSITY, not error visibility. In `createUILogger`,
  `warn` and `error` always route — to the provided logger if any, else `console.warn`/
  `console.error`; only `log` is silenced when `enableDebug` is false.

  **Behaviour change:** production consumers that did not enable debug will now see renderer
  warnings and errors (data-promise rejections, stream/`onHead`/`onShellReady` callback errors,
  missing root element, recoverable hydration errors) on their logger/console. This is the intended
  observability fix (RFC S2), not a regression. Call sites explicitly wrapped in `if (enableDebug)`
  (e.g. the CSR-fallback "no initial data" notice) remain debug-only. Note: `benignAbort`'s warning
  on a client disconnect is now visible too and may be frequent under load — filter by level if
  undesired.

- [#15](https://github.com/aoede3/taujs/pull/15) [`55ace30`](https://github.com/aoede3/taujs/commit/55ace30371dccde96cc8151c17ec838a11c3b700) Thanks [@aoede3](https://github.com/aoede3)! - R0 gate recheck fix — a throwing host `onError` callback can no longer veto stream
  cleanup/settlement:

  - **Renderers** (`@taujs/react`, `@taujs/vue`): every fatal path now routes through a single
    helper that invokes the host `onError` under `try/catch` (the throw is logged and swallowed) and
    ALWAYS runs `controller.fatalAbort`. So a throwing callback — or one called from a shell timer or
    a writable EventEmitter listener — can neither skip cleanup / `done` settlement nor escape as an
    `uncaughtException`; the ORIGINAL render error stays the rejection reason. React additionally no
    longer double-fires `onError` for a fatal writable error.
  - **Server** (`@taujs/server`): the streaming render `onError` callback is now non-throwing for an
    arbitrary/hostile `unknown`. Telemetry (message / kind / normalise / reason) is extracted through
    safe, never-throwing helpers and belted, so formatting a hostile error (a throwing `message`
    getter or `Symbol.toPrimitive`) can no longer prevent the deterministic response teardown
    (500 / socket destroy).

- [#15](https://github.com/aoede3/taujs/pull/15) [`243056d`](https://github.com/aoede3/taujs/commit/243056d7d9bb2a0d23e92ed9596ead1011aafa98) Thanks [@aoede3](https://github.com/aoede3)! - R0 recheck-2 fix: React's `renderToPipeableStream` `onError` no longer coerces the error before
  reaching the crash-safe `failFatal` helper. It previously did `String((err)?.message ?? '')` at
  the top of the callback, so a hostile framework error (an object with a throwing `message` getter,
  or a `message` whose `Symbol.toPrimitive` throws) threw at that line BEFORE `failFatal` — skipping
  `controller.fatalAbort` (no cleanup, `done` never settled) and escaping React's asynchronous
  renderer callback as an uncaught exception. The raw error is now passed to the non-throwing UI
  logger and routed straight to `failFatal`, so settlement/cleanup always run with the original error.

- [#15](https://github.com/aoede3/taujs/pull/15) [`9bbc4b7`](https://github.com/aoede3/taujs/commit/9bbc4b70ee9ab069bd8688338018cace9b753a2d) Thanks [@aoede3](https://github.com/aoede3)! - R0 gate-review fixes:

  - **Server:** the streaming render `onError` is the renderer's FATAL channel and is now trusted —
    benign classification uses ACTUAL request-abort state, not the shape (`code`/`name`/exact
    message) of an application-controlled error. This closes an origin-blind reclassification at the
    renderer/server join: a render/data failure that happens to look like a disconnect (e.g.
    `code: 'EPIPE'`, `name: 'AbortError'`, or the exact message `"aborted"`) now enters the failure
    path and is recorded, instead of being silently treated as a client disconnect.
  - **Renderers** (`@taujs/react` upstream, `@taujs/vue` byte-identical drift-copy): the shared UI
    logger is now NON-THROWING — formatting arbitrary `unknown` values (`BigInt`, circular objects,
    symbols, a throwing `toJSON`/`Symbol.toPrimitive`) and calls to a user-provided logger method are
    isolated, so a diagnostic on an error path can never break control flow. The stream controller
    additionally cleans up and settles `done` even if its logger throws. Together these make R0-03's
    always-on `warn`/`error` safe for arbitrary thrown values.

- [#15](https://github.com/aoede3/taujs/pull/15) [`dc39b32`](https://github.com/aoede3/taujs/commit/dc39b327733df45999a2c685fced48161b748078) Thanks [@aoede3](https://github.com/aoede3)! - R1-01: rework `renderStream` so late-resolving route data can no longer be lost or hang the
  response, and so render errors are classified honestly.

  - **Bounded end-gate.** React pipes into a delegating sink that forwards every write to the real
    writable (React still drives backpressure against it) but DEFERS `end()` until the store's route
    data has settled, raced against a new `dataTimeoutMs` option (default 30000ms). A never-settling
    loader now fails the response deterministically instead of holding it — and its sockets/listeners —
    open. Final data is delivered exactly once from the gate, replacing the previous thrown-thenable
    retry dance. Fixes the silent data-loss class where the stream could finish serializing `{}` before
    late data arrived.
  - **`onRenderError` (new, advisory, non-fatal).** React's `onError` fires for EVERY render error,
    including post-shell boundary errors it recovers client-side. Treating that as fatal over-aborted
    otherwise-recoverable responses. `onError` no longer fails the response; render errors are surfaced
    through a new `onRenderError({ error, phase, recoverable })` callback (`phase` is observed timing,
    never a fatality signal). Fatality stays with `onShellError` / shell-timeout / writable guards.
  - **`onHead` is now fatal.** It commits the response head and connects the sink; a throwing `onHead`
    can no longer leave a half-committed response streaming into an unconsumed head.
  - **Internal store readiness.** `createSSRStore` attaches its settle promise under a package-internal
    symbol (not part of the public `SSRStore<T>` type) so the gate can await readiness without a public
    `ready` surface. The Suspense throw mechanism is unchanged.
  - **Abort-safe end-gate.** A client disconnect (or manual `abort()`) DURING the data wait now clears
    the armed data-timer promptly, suppresses delivery, and never `end()`s a torn-down writable — so it
    cannot leak the timer/closure or fire a spurious/duplicate fatal `onError` after settlement. A
    loader that resolves to `undefined` becomes a clean fatal instead of a hung response.
  - **Liveness is bounded even when a `<Suspense>` consumer suspends forever.** The route-data deadline
    is now armed at shell commit, INDEPENDENT of React calling the sink's `end()`. A `useSSRStore()`
    consumer suspending on never-settling data keeps React's stream open (so React never ends), but the
    response is still bounded by `dataTimeoutMs` and torn down deterministically.
  - **A fatal always rejects `done`, even if the host `onError` re-entrantly aborts.** `failFatal` now
    claims the terminal fatal state before invoking the (isolated) host callback. Previously, a host
    `onError` that synchronously aborted the passed `AbortSignal` (as the server does) let the
    re-entrant benign-cancel win the one-shot controller and RESOLVE `done`, silently downgrading a
    fatal — contradicting the `RenderStreamHandle` contract.

  - **Data deadline teardown is controller-owned, not `'close'`-dependent.** The route-data deadline is
    disarmed by controller cleanup on any termination (its idempotent `disarm` is composed into the
    cleanup), with the writable's `'close'` as a secondary signal — a writable created with
    `emitClose: false` is destroyed without emitting `'close'`, so relying on that event would retain the
    timer/listener until `dataTimeoutMs`.

  New public surface: `onRenderError` callback, `RenderErrorInfo` type, and the `dataTimeoutMs` stream
  option. `Writable` is kept a type-only import so this server-only renderer never pulls `node:stream`
  into a client bundle (mirrors `@taujs/vue`). Verified against real `react-dom/server` by an 18-test
  integration suite (post/pre-shell error timing, bounded gate, store-error, onHead, backpressure,
  abort-during-data-wait, undefined-data, suspend-forever liveness, re-entrant-abort, emitClose:false
  deadline teardown, Suspense intact).

- [#15](https://github.com/aoede3/taujs/pull/15) [`d50527c`](https://github.com/aoede3/taujs/commit/d50527c51b1120de5c6a7591f2342b3c5cb1de10) Thanks [@aoede3](https://github.com/aoede3)! - Fix: the internal hydration commit reporter now WRAPS the app instead of sitting beside it.

  React's `useId` is tree-position sensitive: a SIBLING of the app shifts every `useId` value in the app,
  so the sibling reporter introduced with the hydration-observability work made the client tree's ids
  diverge from the SSR markup (which renders the app without it) - a hydration mismatch for any app using
  `useId`. The reporter is now a pass-through wrapper: it adds tree DEPTH only (which `useId` ignores) and
  no extra DOM, so a `useId` app hydrates with no mismatch. First-commit detection (onSuccess /
  hydration:success) is unchanged.

- [#15](https://github.com/aoede3/taujs/pull/15) [`48574c1`](https://github.com/aoede3/taujs/commit/48574c1b99b731c4fcadf832636eff15e49dc8c1) Thanks [@aoede3](https://github.com/aoede3)! - R2-01: make client-side render failures observable and the success signal honest.

  - **One root-error adapter, wired to BOTH roots.** A single adapter object is passed to `hydrateRoot`
    AND `createRoot`: `onUncaughtError` (a render error with no boundary — the real, ASYNC client-error
    channel that a sync try/catch around `hydrateRoot`/`createRoot` cannot see) routes to a single
    failure path; `onCaughtError` (boundary-handled) and `onRecoverableError` (auto-recovered mismatch)
    are logged only, never treated as bootstrap failures. Previously the hydrate path had only a
    sync-only try/catch (which never fired for real async render errors) and the CSR path had NO error
    routing at all.
  - **Provable success.** `onSuccess` / `hydration:success` now fire on the FIRST ROOT COMMIT (an
    internal reporter effect), not synchronously when `hydrateRoot` returns (React root work is async,
    so the old signal was false). Documented semantics: "first root commit — does NOT claim every
    `<Suspense>` boundary hydrated". This fires slightly LATER than before (at commit).
  - **CSR path now reports.** A CSR-fallback mount now emits `onSuccess` on commit and `onHydrationError`
    on an uncaught render error — but NO beacon events (a CSR mount is not a hydration; vue parity).
  - **Single settlement.** Exactly one of `onSuccess` | `onHydrationError` fires per `hydrateApp` call
    (first commit vs first uncaught error wins); later signals are telemetry, logged only.
  - **Missing root** now routes to `onHydrationError` + a `hydration:error` beacon (error-without-start,
    vue precedent) instead of logging and returning silently.
  - **Global error surfacing preserved.** Overriding `onUncaughtError` replaces React's default, which
    re-surfaces uncaught errors globally. `onUncaughtError` now mirrors React's `reportGlobalError`:
    prefer `globalThis.reportError`, else dispatch a cancelable `window` `ErrorEvent` — so
    `window.onerror`-based monitoring (Sentry/Bugsnag globalHandlers) keeps seeing uncaught render
    errors — including after hydration has settled, and on runtimes/older browsers without
    `reportError` — on top of the taujs bootstrap routing.
  - **Lifecycle callbacks are isolated observers.** `onStart` / `onSuccess` / `onHydrationError` throws
    are logged and swallowed. This is load-bearing: `onSuccess` runs inside the reporter's React effect
    and `onHydrationError` inside the root `onUncaughtError` handler, so an un-isolated throw would enter
    React's root-error domain (a throwing `onSuccess` could tear the committed root down while success
    had already "won" settlement). An observability hook can no longer destroy the root it observes.

  Beacon event names are unchanged (`hydration:start|success|error`); `emitDevHook` stays
  dev-only/no-throw. `HydrateAppOptions` is fully JSDoc'd. Verified against real `react-dom/client` in
  jsdom (async error timing, first-commit success, StrictMode single-fire, mismatch recoverability).

- [#15](https://github.com/aoede3/taujs/pull/15) [`6376532`](https://github.com/aoede3/taujs/commit/63765320666d7252cc1e2a7b744878ee43226b4a) Thanks [@aoede3](https://github.com/aoede3)! - R2-04: plumb React's `identifierPrefix` through the renderer and hydrator so multi-root pages get
  stable, collision-free `useId` values.

  - `createRenderer({ identifierPrefix })` is passed to `renderToString` (SSR) and
    `renderToPipeableStream` (streaming).
  - `hydrateApp({ identifierPrefix })` is passed to BOTH `hydrateRoot` and the CSR-fallback `createRoot`.

  It must be identical on the server and client for a given root (React requires this, or `useId`
  hydration mismatches). Set it when rendering more than one taujs root on a page (the app-per-boundary
  / micro-frontend model) so each root's ids are disjoint. Additive option, no behaviour change when
  unset. Both surfaces are JSDoc'd; a server-derived default from `appId` is left as an R3-03 note.

- [#15](https://github.com/aoede3/taujs/pull/15) [`4dda857`](https://github.com/aoede3/taujs/commit/4dda857432473f2b8ccefe72c9e5e43e8b4c2d2b) Thanks [@aoede3](https://github.com/aoede3)! - R3-01: contract conformance test, and fix a peer contract that broke `npm install` for scaffolded apps.

  - **Fixes a broken install.** The `@vitejs/plugin-react` peer was `^5.1.2` while `create-taujs`
    scaffolds `^4.6.0`, so a freshly generated React app hard-failed `npm install` with ERESOLVE. The
    range is now `^4.6.0 || ^5.0.0`. NB `peerDependenciesMeta.optional` permits a peer to be ABSENT; it
    does NOT relax its version range when the peer is present, so marking tooling optional did not fix
    this on its own.
  - **Peer contract corrected.** Runtime peers `react` / `react-dom` are now REQUIRED (they were marked
    optional, yet the root entry imports them) with an honest `^19.0.0` floor - the previous `^19.2.3`
    was a devDependency mirror that needlessly blocked the whole React 19.0.x and 19.1.x lines. Tooling
    peers (`vite`, `typescript`, `@vitejs/plugin-react`) are now OPTIONAL, with `vite` lowered to `^7.0.0`
    (the old `^7.3.1` floor rejected vite 7.2.x even though the tooling is optional).
  - **Types the published `.d.ts` needs are now declared** as optional peers: `@types/react`,
    `@types/react-dom` (the `react` package ships no types, and `dist/index.d.ts` imports from it) and
    `@types/node` (the root types reference `node:stream`). Previously undeclared, so a TypeScript
    consumer could silently degrade `React` to `any` under `skipLibCheck`.
  - **Contract conformance test** (`src/test/contract.test-d.ts`, tsc-enforced via `typecheck`, outside
    the vitest glob): proves `createRenderer(...)` satisfies `@taujs/server`'s `RenderModule` with ZERO
    casts, and pins the `renderStream` RETURN shape against `RenderStreamHandle` in both directions -
    function assignability alone can hide a capability gap through width-subtyping. Verified to bite:
    narrowing a param, dropping `done` from the renderer's return, and weakening the contract itself
    (making `done` optional) each fail `typecheck`; the last is caught ONLY by the return-shape
    assertions, which the plain module assertion tolerates.
  - `"sideEffects": false` and a real `description` (was a placeholder).

  No runtime source change.

- [#15](https://github.com/aoede3/taujs/pull/15) [`54d373e`](https://github.com/aoede3/taujs/commit/54d373e7b9d4160af2bcb56d693a497aec8ecf6f) Thanks [@aoede3](https://github.com/aoede3)! - R3-02: three contained hygiene fixes in the store and utils.

  - **Error normalisation.** A rejected data load that threw a STRING produced a quoted message
    (`'"boom"'`), and one that threw a CIRCULAR object made `JSON.stringify` THROW inside the store's
    error handler - turning a data-load failure into an unhandled rejection. The store now normalises via
    the same pattern as `@taujs/vue`: an `Error` passes through unchanged, a string keeps its message
    unquoted, an object is JSON-stringified, and an unserialisable value falls back to `String(error)`
    without throwing.
  - **`useSSRStore` reads the store directly.** Removed `useMemo(() => deferred, [deferred])` (an identity
    memo - a no-op by definition) and `useDeferredValue`, which was introduced with no stated rationale, is
    relied on by no test, has no `@taujs/vue` equivalent, and measurably cost an extra render pass per
    update while serving one-render-stale data. Consumers now observe `setData` immediately. The Suspense
    path is unaffected (suspension happens inside `useSyncExternalStore`, before any value reaches the
    removed hooks).
  - Deleted the dead `utils/index.ts` barrel (`export * from './'` - self-referential, exported nothing,
    imported by nothing).

- [#15](https://github.com/aoede3/taujs/pull/15) [`b1fedd4`](https://github.com/aoede3/taujs/commit/b1fedd43fc48d9810e2ec7f009fd1dd0270bb4d7) Thanks [@aoede3](https://github.com/aoede3)! - R3-05 (Q6): client bundles no longer include `react-dom/server`. The dist previously shipped as a
  single module whose top-level imports coupled the SSR renderer into the client entry, so every
  production browser bundle of `import { hydrateApp } from '@taujs/react'` retained react-dom's CJS
  browser server build (measured: -49% raw / -48% gzip after the fix, with `react-dom/server`
  provably absent from the module graph). The dist now preserves the source module graph (explicit
  `.js` specifiers + unbundled build); the public API, exports map, and `create-taujs` scaffold are
  unchanged - no consumer migration needed. Durable guards added: a module-graph absence test that
  builds a real production browser bundle, and a specifier-extension lint test. Also documents the
  official `useSyncExternalStore` suspension caveat on `useSSRStore` (R3-03 §0).

- [#15](https://github.com/aoede3/taujs/pull/15) [`b3305c5`](https://github.com/aoede3/taujs/commit/b3305c50815e54e6fa5995cca228c8a99432cabb) Thanks [@aoede3](https://github.com/aoede3)! - R3-06 (Q3, Policy A): the `ssr` strategy now renders COMPLETE HTML via `prerenderToNodeStream`
  instead of `renderToString`. Previously any `React.lazy`/`use()` subtree was SILENTLY replaced by
  its Suspense fallback plus a client-render marker, with zero diagnostics - the page lost its SSR
  content. Behaviour change to note: a route that was accidentally fast because it silently dropped
  its lazy content now correctly waits for it, bounded by the new `ssrOptions.prerenderTimeoutMs`
  (default 10s; `0` = wait forever). On deadline expiry a page whose shell completed is served with
  its unfinished boundaries in the fallback state (the client completes them after hydration; an
  advisory warning is logged) and a page whose shell never completed fails the request instead of
  serving a blank page. Output for non-suspending trees is byte-identical to `renderToString`
  (pinned by test), route data is unaffected (the server resolves it before rendering), and the
  `RenderSSR` server contract is untouched. Requires no consumer migration.

  Gate-review hardening: `ssrOptions.prerenderTimeoutMs` is validated at `createRenderer` (a
  positive finite number, `0`, or `Infinity`; anything else throws a `TypeError` instead of
  silently waiting forever), and the prerender API is imported from the CONDITIONAL
  `react-dom/static` subpath so browser bundlers resolve a browser-safe build - the earlier
  Node-only subpath produced browser-compatibility warnings (and could hard-fail stricter
  bundlers) even though final bundle bytes were clean.

- [#15](https://github.com/aoede3/taujs/pull/15) [`cfbcfae`](https://github.com/aoede3/taujs/commit/cfbcfae85bb44991989704d2711982cf24bf6024) Thanks [@aoede3](https://github.com/aoede3)! - R3-08 (S2): an explicit `setData` now supersedes the store's in-flight initial promise. Previously
  a LATE loader rejection flipped the store to `'error'`, made `getSnapshot` throw, and tore down a
  tree already committed with the explicitly-set data (uncaught render error, DOM wiped); a late
  loader resolution silently overwrote the explicit value. Both settlements are now ignored once
  `setData` has run. Unreachable via taujs's own paths (`hydrateApp` builds the store from resolved
  data) - this hardens the public `createSSRStore`. The internal readiness promise still settles
  when the loader does, so the streaming end-gate is unaffected (pinned by test).

## 0.2.1

### Patch Changes

- [#10](https://github.com/aoede3/taujs/pull/10) [`c8712a6`](https://github.com/aoede3/taujs/commit/c8712a655909512d044bc4baccbedc1312fe4237) Thanks [@aoede3](https://github.com/aoede3)! - Mark the `onFinish` render callback as `@deprecated` in its JSDoc (it is a legacy alias of
  `onAllReady`); use `onAllReady` instead. Documentation-only; no behaviour change.

## 0.2.0

### Minor Changes

- [#6](https://github.com/aoede3/taujs/pull/6) [`bc98103`](https://github.com/aoede3/taujs/commit/bc981030836f811028518b0d2c471e3d04c1c5b9) Thanks [@aoede3](https://github.com/aoede3)! - P0B-04: `hydrateApp` emits internal dev-only lifecycle events (`hydration:start` / `hydration:success` / `hydration:error`) through `window.__TAUJS_DEVTOOLS_HOOK__` when the server-injected dev script has set it. User callbacks are unchanged and always run (internal emission first, user callback second); a missing or throwing hook can never affect hydration. CSR-fallback mounts deliberately emit nothing — mounting fresh is not a hydration, and the trace's `client` field stays an honest null.

v0.1.9 - 20/05/2026

feat: Fix `createSSRStore()` exposing stale `status` and `lastError` values.

v0.1.8 - 14/01/2026

feat: @vitejs/plugin-react shim for preamble streaming
chore: update packages

v0.1.7 - 11/01/2026

feat: remove resolve route data

v0.1.6 - 29/12/2025

feat: rename \_\_taujs/data to \_\_taujs/route as explicit route data contract

v0.1.5 - 01/12/2025

feat: align streaming ownership boundary to template

v0.1.4 - 01/12/2025

feat: routeContext

v0.1.3 - 23/11/2025

feat: hydration csr data provider wrapped when empty data; tests

v0.1.2 - 23/11/2025

feat: RouteData, tests; coverage
feat: logger alignment with taujs/server; tests
feat: isolating HeadContext; providing export

v0.1.1 - 25/10/2025

feat: Optimise hot paths

v0.1.0 - 20/10/2025

feat: optimisation
feat: Streaming backpressure; semantics; coverage
feat: Logger; streaming updates; coverage
feat: useDeferredValue in store; render head data snapshots
feat: debug logger; associated tests
chore: update vite; vitest

v0.0.8 - 15/08/2025

feat: cspNonce addition + tests

v0.0.7 - 10/07/2025

chore(deps): pin taujs/server to 0.3.0

v0.0.6 - 05/07/2025

feat: SSRDataStore error handling
test: SSRDataStore error handling
test: plugin coverage

v0.0.5 - 30/06/2025

feat: Integrate build plugin helper; tsup config

v0.0.4 - 18/06/2025

feat: SSRRender head resolution timing

v0.0.3 - 18/06/2025

feat: SSRRender head resolution timing; align SSRender + SSRServer
chore(deps): bump brace-expansion from 2.0.1 to 2.0.2

v0.0.2 - 10/06/2025

feat: Update README

v0.0.1 - 10/06/2025

Initial taujs-react
