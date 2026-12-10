# @taujs/vue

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

- [#134](https://github.com/aoede3/taujs/pull/134) [`cf15845`](https://github.com/aoede3/taujs/commit/cf1584570c99bd9ab4769fe564da041e8fa99fd2) Thanks [@aoede3](https://github.com/aoede3)! - Raise the TypeScript peer floor to `^5.6.2`.

  `@vitejs/plugin-vue` 6's published declarations require TypeScript 5.6 or later to parse; a consumer on TypeScript 5.5.x that reaches the `/renderer` or `/plugin` entry could not typecheck. The declared floor now matches the measured minimum, so the peer range no longer advertises a combination that fails to compile.

## 0.8.2

### Patch Changes

- [#98](https://github.com/aoede3/taujs/pull/98) [`90d896b`](https://github.com/aoede3/taujs/commit/90d896b3f221bc9554889c89c8352077fe12504c) Thanks [@aoede3](https://github.com/aoede3)! - `streamOptions.shellTimeoutMs` is validated, with an upper bound Node can actually honour

  An invalid `shellTimeoutMs` was accepted silently and handed straight to `setTimeout`. Node stores a delay as a 32-bit signed integer and clamps an out-of-range or `NaN` delay to one millisecond, so `NaN`, `-1`, `Infinity` or any value above 2_147_483_647 did not mean "no bound": the shell watchdog fired almost immediately and failed every render whose shell suspended at all. `Infinity` and the out-of-range values additionally emitted a `TimeoutOverflowWarning` on every request. An untyped value may also coerce rather than clamp - `'10'` becomes a ten-millisecond delay, not one - which is a different symptom but the same absence of a contract.

  `streamOptions.shellTimeoutMs` is now validated at the factory: `0` and `Infinity` are sentinels meaning no bound, anything else must be a positive number of milliseconds no greater than 2_147_483_647, and anything else again is a `TypeError` naming the option. The sentinels are documented on the public type rather than only in internal comments.

  The shell timer arms only for a finite positive delay, so a sentinel means what it says. A per-call `shellTimeoutMs` passed to `renderStream` is validated at that boundary too: it never passes through the factory, and without this an invalid override would have moved from firing the watchdog immediately to silently disabling it, which is quieter and worse.

  The rule is pinned by a shared conformance vector that `@taujs/react`, `@taujs/vue` and `@taujs/solid` each run in their own test environment, including the exact message text.

## 0.8.1

### Patch Changes

- [#83](https://github.com/aoede3/taujs/pull/83) [`007cc3a`](https://github.com/aoede3/taujs/commit/007cc3a157cb0e4d055de3d6284946a1a1b12e36) Thanks [@aoede3](https://github.com/aoede3)! - docs(vue): document what the throwing deferred read does to a streamed response

  `useDeferredData()` described a rejection only as reaching Vue's native error channel, and its
  caveat described the client-side consequence as a hydration mismatch. On a streamed response the
  outcome is different: if the read reaches its deadline after the response has begun, the response
  ends before `__INITIAL_DATA__`, the deferred envelope, the bootstrap script and the terminal event
  are written, so the page cannot hydrate at all.

  Both the renderer reference and the `useDeferredData` JSDoc now say so, and the neighbouring
  `useDeferredDataResult` JSDoc was rewritten in the same register while the file was open. Both
  ship in the published declarations, so the corrections reach editor tooltips as well as the
  documentation site.

  No runtime, type or behavioural change: `useDeferredDataResult()` remains the read to prefer for
  any entry that may fail, because it resolves to a complete, failed or aborted result and lets the
  response finish normally.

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

- [#31](https://github.com/aoede3/taujs/pull/31) [`d2abc7d`](https://github.com/aoede3/taujs/commit/d2abc7db344facfb19e7c89c9fe8ac52189a97ff) Thanks [@aoede3](https://github.com/aoede3)! - `hydrateApp` now calls `onSuccess` after a successful CSR-fallback mount

  Previously `onSuccess` fired only on the hydrate path; a successful client-side render fallback (no
  SSR snapshot) established the application root but never reported it. It now calls `onSuccess(app)`
  exactly once after a successful `app.mount(...)` on the CSR path, matching `@taujs/react`, whose
  `onSuccess` already observes both hydrate and CSR root establishment. The CSR path still emits no
  hydration beacon and no `onStart` (a CSR mount is not a hydration), and the observer stays isolated:
  a throw is logged and the mounted app remains.

- [#31](https://github.com/aoede3/taujs/pull/31) [`8b00a97`](https://github.com/aoede3/taujs/commit/8b00a976e9f77ccd8db27d98ac0e4c1faf1483d2) Thanks [@aoede3](https://github.com/aoede3)! - `hydrateApp` no longer reverses a settled hydration success

  Vue emitted `hydration:success` / `onSuccess` immediately after `mount()` but kept its
  error-attribution phase open until the next tick, so an error surfaced through
  `app.config.errorHandler` in that window could still emit `hydration:error` and call
  `onHydrationError` for an already-successful hydration. A single-settlement guard now marks the
  attempt settled **before** emitting success, so any subsequent error in that window is log-only - it
  never emits a second beacon or reverses the success. Exactly one of `onSuccess` | `onHydrationError`
  settles per call.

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

- [#21](https://github.com/aoede3/taujs/pull/21) [`567ac68`](https://github.com/aoede3/taujs/commit/567ac68a7d4c258ebe229dad768070658eb8e976) Thanks [@aoede3](https://github.com/aoede3)! - RFC 0004 (H6, adoption signed): `headContent` receives the route's resolved `attr.head` payload
  as `headData?: H` - vue's single, pre-render head build (timing unchanged, by design) can now see
  dynamic data on BOTH strategies, closing the gap where the renderer-agnostic `attr.head` route
  config was silently dead on vue. `createRenderer` gains a defaulted third generic
  (`createRenderer<T, R, H>`; existing call sites compile unchanged) and `HeadContext` gains the
  optional `headData` field beside the untouched `data: T`. `headData` is `undefined` when the
  route declares no `attr.head` and when the head loader degraded under the server's signed
  policy, so handle it (typically by falling back to `meta`); escape `headData`-derived values
  with `escapeHtml`.

  Contract regularisation (the react H2 model): the render functions' contract-facing parameter
  types are now honestly broad with documented internal narrowing seams, and the conformance type
  test additionally instantiates NON-default generics - closing vue's own latent
  strictFunctionTypes assignability gap that the default-only test masked.

## 0.3.0

### Minor Changes

- [#15](https://github.com/aoede3/taujs/pull/15) [`1ce47a8`](https://github.com/aoede3/taujs/commit/1ce47a8516d22217b02463549d5beb0a2df2aff0) Thanks [@aoede3](https://github.com/aoede3)! - R2-02: export `escapeHtml` and document the `headContent` raw-HTML contract.

  - **New export `escapeHtml(value)`** (from the package root) — escapes the five HTML-sensitive
    characters (`& < > " '` → `&amp; &lt; &gt; &quot; &[#39](https://github.com/aoede3/taujs/issues/39);`), text- AND attribute-safe (single- and
    double-quoted). Non-string input is coerced via `String(value)`. Byte-identical to `@taujs/react`'s
    helper (enforced by the utils drift guard).
  - **`headContent` contract JSDoc** on the `createRenderer` option and `HeadContext`: the return value
    is written into `<head>` as RAW HTML and is intentionally NOT auto-escaped, so any value
    interpolated from services/user input must be escaped with `escapeHtml`.

  No render-path behaviour change. `minor` for the additive export.

### Patch Changes

- [#15](https://github.com/aoede3/taujs/pull/15) [`622160f`](https://github.com/aoede3/taujs/commit/622160f469c14dccfe5bb72e74c5636f440015c3) Thanks [@aoede3](https://github.com/aoede3)! - R0-01: make `renderStream().done` crash-safe by default - a byte-identical drift-copy of the
  `@taujs/react` fix (`utils/Streaming.ts` is kept in sync by the drift guard).
  `createStreamController` pre-attaches a no-op rejection handler so an unobserved `done` can
  never crash the process (via `unhandledRejection` → `uncaughtException`) when a stream aborts
  fatally; consumers who `await done` still receive the error. Mirrored child-process regression
  test included.

- [#15](https://github.com/aoede3/taujs/pull/15) [`726ae14`](https://github.com/aoede3/taujs/commit/726ae143252b33e45bca51519115d0f3380c73eb) Thanks [@aoede3](https://github.com/aoede3)! - R0-02: origin-aware benign-error classification (byte-identical drift-copy of the `@taujs/react`
  `Streaming.ts` change). `isBenignStreamErr(err, source)` treats only socket/writable-origin
  errors (by `code`, `AbortError` name, or exact socket message) as benign disconnects; the sink's
  `destroy` path is render-origin and so is never benign by shape. Real client disconnects continue
  to be handled benignly via the writable guards ('socket') and the AbortSignal.

  Interim behaviour: a render-origin disconnect-lookalike now routes to the fatal path instead of
  being silently dropped.

- [#15](https://github.com/aoede3/taujs/pull/15) [`052bcf9`](https://github.com/aoede3/taujs/commit/052bcf99e0d75f94f9f0b176d6c20e624d892b72) Thanks [@aoede3](https://github.com/aoede3)! - R0-03: `enableDebug` now gates only log VERBOSITY, not error visibility (byte-identical
  drift-copy of the `@taujs/react` `Logger.ts` change). `createUILogger`'s `warn` and `error`
  always route — to the provided logger if any, else `console`; only `log` is silenced when
  `enableDebug` is false. `createVueErrorHandler` therefore now reports Vue errors to the logger
  even without debug enabled.

  **Behaviour change:** production consumers that did not enable debug will now see renderer
  warnings and errors (Vue errors, data-promise rejections, callback errors, missing root element,
  hydration warnings) on their logger/console. This is the intended observability fix (RFC S2), not
  a regression. Call sites explicitly wrapped in `if (enableDebug)` remain debug-only.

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

- [#15](https://github.com/aoede3/taujs/pull/15) [`0290170`](https://github.com/aoede3/taujs/commit/02901706062342824319c0825e01b9da775cf109) Thanks [@aoede3](https://github.com/aoede3)! - R2-03: close the two vue-side sweep items (twin of react's R2-01/R2-02).

  - **Missing root is now reported.** A missing root element in `hydrateApp`'s bootstrap previously
    logged and returned silently; it now also emits a `hydration:error` beacon and calls
    `onHydrationError` (mirroring react's R2-01). It emits an error WITHOUT a preceding `hydration:start`
    (hydration never began; vue already does this for a setupApp failure). The `onHydrationError` call is
    isolated so a throwing observer cannot escape bootstrap.
  - **Bootstrap attributes are escaped (SEC2).** The manually-written streaming bootstrap `<script>` now
    passes its `src` (bootstrapModules) and `nonce` (cspNonce) through the shared `escapeHtml`.
    Defence-in-depth: `escapeHtml` is a no-op on clean module URLs and base64 nonces, so the tag is
    byte-unchanged for valid input.

  No behaviour change on the success path. Vue's existing hydration-phase/single-settlement machinery is
  unchanged (the missing-root case precedes it).

- [#15](https://github.com/aoede3/taujs/pull/15) [`3e7e34b`](https://github.com/aoede3/taujs/commit/3e7e34bc50ce6d2b2aa57eb11a2ac3b80c6ad8ab) Thanks [@aoede3](https://github.com/aoede3)! - Gate R2 review: fix four Vue lifecycle defects that the React hardening work had already fixed but
  which were never backported. No change on any success path.

  - **A fatal stream error can no longer be downgraded to a benign completion.** `fail` now claims the
    terminal fatal state (`controller.fatalAbort`) BEFORE invoking the host `onError`. The server's
    `onError` synchronously calls `ac.abort()`, and that same `AbortSignal` is wired to the renderer's
    benign-cancel path, so the callback-first ordering let the re-entrant benign abort win the one-shot
    controller and RESOLVE `done` for a fatal render failure, breaking the `RenderStreamHandle` contract.
  - **A throwing `onHead` is now fatal, not advisory.** `onHead` is operationally required: at the server
    boundary it commits the response prefix and connects the renderer's stream to the HTTP response. Vue
    previously warned and carried on, writing application bytes into an unconnected sink and yielding a
    malformed "successful" response with no head or body. It now enters the fatal path, stops before
    rendering, and `done` rejects with the callback error (parity with React).
  - **Hydration observers are isolated.** `onStart` / `onSuccess` / `onHydrationError` throws are logged
    and swallowed everywhere (hydrate, CSR, missing-root). Previously a throwing `onStart` was misread as
    a hydration failure and PREVENTED the app mounting; a throwing `onSuccess` manufactured a
    `hydration:error` for an attempt that had already emitted `hydration:success`; and a throwing
    `onHydrationError` escaped `hydrateApp` from inside a catch block.
  - **Final-data observers are isolated independently.** A throwing `onAllReady` or `onFinish` no longer
    reaches the data-rejection path (turning resolved data plus a completed render into a fatal stream
    failure), and a throwing `onAllReady` no longer suppresses the legacy `onFinish` alias.

- [#15](https://github.com/aoede3/taujs/pull/15) [`4dda857`](https://github.com/aoede3/taujs/commit/4dda857432473f2b8ccefe72c9e5e43e8b4c2d2b) Thanks [@aoede3](https://github.com/aoede3)! - R3-01: peer contract corrections and a strengthened contract conformance test.

  - **Peer contract corrected.** `vue` is now a REQUIRED peer alongside `@vue/server-renderer` (it was
    marked optional, yet the root entry imports it). Tooling peers (`vite`, `typescript`,
    `@vitejs/plugin-vue`) remain OPTIONAL, with ranges widened so they no longer reject working setups:
    `vite` `^7.0.0` (was `^7.1.9`), `typescript` `^5.5.0`, `@vitejs/plugin-vue` `^5.0.0 || ^6.0.0`. NB
    `peerDependenciesMeta.optional` permits a peer to be ABSENT; it does NOT relax its version range when
    the peer is present.
  - **`@types/node` is now declared** as an optional peer - the published root `.d.ts` references
    `node:stream` (the `renderStream` sink), which was previously an undeclared type dependency.
  - `"sideEffects": false`.
  - **Contract test strengthened** (test-only): `contract.test-d.ts` now pins the `renderStream` RETURN
    shape against `RenderStreamHandle` in both directions, derived from the CONCRETE renderer output
    rather than the contract-typed alias (deriving it from the annotated module made the assertion a
    tautology). Catches a contract weakening the plain module assertion tolerates.

  No runtime source change.

- [#15](https://github.com/aoede3/taujs/pull/15) [`4b22613`](https://github.com/aoede3/taujs/commit/4b22613fd75e04d5d8a02e01277685e51a65d355) Thanks [@aoede3](https://github.com/aoede3)! - R3-05 (Q6): the dist now preserves the source module graph (explicit `.js` specifiers + unbundled
  build), matching `@taujs/react`. For vue this is structural hardening, not a defect fix - client
  bundles already tree-shook `@vue/server-renderer` to ~0 bytes; the unbundled graph removes the
  latent dependence on that build staying tree-shakeable. A module-graph guard test now pins the
  absence (builds a real production browser bundle of the client entry and asserts zero rendered
  `@vue/server-renderer` bytes), plus a specifier-extension lint test. No API change.

- [#15](https://github.com/aoede3/taujs/pull/15) [`4190023`](https://github.com/aoede3/taujs/commit/4190023ce955420f009ef40096fe76f39f5ea404) Thanks [@aoede3](https://github.com/aoede3)! - R3-07 (S1): harden the public `ready` promise against unhandled rejections. A user-constructed
  store (`createSSRStore` is public API) whose loader rejects and whose `ready` is never observed
  previously produced an `unhandledRejection` - a process-terminating crash under Node's default
  mode. A no-op rejection handler is now pre-attached at creation; `await store.ready` still
  rejects with the loader error for consumers who observe it, and a recovering `setData` leaves
  `ready` rejected (promises settle once - now pinned by tests). Regression proven in a child
  process under default rejection flags (the R0-01 methodology).

- [#15](https://github.com/aoede3/taujs/pull/15) [`7a1531d`](https://github.com/aoede3/taujs/commit/7a1531d161e49e6da9563e0ebd87db24e756e6ad) Thanks [@aoede3](https://github.com/aoede3)! - R3-08 (S2, twin of the react fix): an explicit `setData` now supersedes the store's in-flight
  initial promise. Previously a LATE loader rejection flipped `status` to `'error'` (contradicting
  the explicitly-set data in every reactive consumer, with a misleading "Failed to load initial
  data" log) and a late loader resolution silently overwrote `data.value`. Both settlements are now
  ignored once `setData` has run. `ready` semantics are unchanged (`setData` already resolved it).

## 0.2.0

### Minor Changes

- [#10](https://github.com/aoede3/taujs/pull/10) [`609cece`](https://github.com/aoede3/taujs/commit/609ceceb4f62263f6714a303447166bdc17aba61) Thanks [@aoede3](https://github.com/aoede3)! - First release of `@taujs/vue` (V2-01): framework-agnostic Vue SSR primitives — the
  transport layer for server-side rendering and hydration, sharing the τjs render-surface and
  streaming protocol. Provides `createRenderer` (`renderSSR` + in-order streaming
  `renderStream`), a Vue-native SSR data store (`createSSRStore`, `useSSRData`,
  `useSSRDataAsync` under `<Suspense>`, `useSSRStore`, `useSSRReady`, `useSSRStatus`),
  `hydrateApp` with hydration-error handling and a DevTools beacon twin, `setupApp` app-instance
  customization on every render/mount path, `<Teleport>` collection on `renderSSR`, and
  `pluginVue` (via `@taujs/vue/plugin`). Standalone and runtime-agnostic; ESM-only.
