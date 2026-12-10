# @taujs/mcp

## 0.12.2

### Patch Changes

- [#210](https://github.com/aoede3/taujs/pull/210) [`8d67756`](https://github.com/aoede3/taujs/commit/8d67756b3e7a314d7ff7fc549d61230256b19cb0) Thanks [@aoede3](https://github.com/aoede3)! - `@taujs/mcp` now requires `@modelcontextprotocol/server` 2.3.0 or later and `zod` 4.6.6 or later. Both raised floors move past published advisories: earlier server SDK releases could deliver one HTTP client's messages to another when a server or transport instance was shared, and earlier zod releases could exhaust memory validating oversized constrained collections. The bundled `taujs-mcp` command speaks stdio and is unchanged in behaviour.

## 0.12.1

### Patch Changes

- [#191](https://github.com/aoede3/taujs/pull/191) [`75e42c8`](https://github.com/aoede3/taujs/commit/75e42c845e6f59b2274a06eb3f027c74f95ee36e) Thanks [@aoede3](https://github.com/aoede3)! - Development episodes carry a `devAssetsReady` timeline mark, recorded when Vite has loaded the render module and transformed the template for the request. The time between `matched` and `dataStart` is now attributable: on a boot's first request to an app it is mostly Vite's cold module load, not the route's loader. `EpisodeRecorder` gains the matching `devAssetsReady` method, and the MCP episode type and schema name the mark.

- [#191](https://github.com/aoede3/taujs/pull/191) [`3237b20`](https://github.com/aoede3/taujs/commit/3237b20e38f0e90b350e8f900629f3e18d097660) Thanks [@aoede3](https://github.com/aoede3)! - `taujs_who_calls_service` says in its note that `lastObservedAt` on an observed row is method-wide, like `methodCallCount`: the last time any route called the method, not the last time that route did.

## 0.12.0

### Minor Changes

- [#189](https://github.com/aoede3/taujs/pull/189) [`088960f`](https://github.com/aoede3/taujs/commit/088960fe316afde2f87072157bd4eb602b315bcd) Thanks [@aoede3](https://github.com/aoede3)! - Discover each dev boot's own node_modules/.taujs/boots/<bootId>/ folder; one live boot answers as before, several live boots refuse with multiple_active_boots naming each, a cleanly closed boot reads as closed, and a folder whose ids disagree is refused as substrate_inconsistent. A boot-folder marker without a state is invalid. An older root-only substrate still reads.

### Patch Changes

- [#189](https://github.com/aoede3/taujs/pull/189) [`1d52b5a`](https://github.com/aoede3/taujs/commit/1d52b5a29877e26828d9603ffffd7e80eaee8b91) Thanks [@aoede3](https://github.com/aoede3)! - When a renderer package ships no contracts, taujs_find_contract's refusal names the server render-module contract that specifies renderer behaviour.

## 0.11.0

### Minor Changes

- [#187](https://github.com/aoede3/taujs/pull/187) [`940d922`](https://github.com/aoede3/taujs/commit/940d922fed6f6ece0a8ae981a76f84e96573440d) Thanks [@aoede3](https://github.com/aoede3)! - Refuse unknown tool argument keys instead of stripping them, and explain closure-loader route data in taujs_overview and taujs_explain_route.

- [#187](https://github.com/aoede3/taujs/pull/187) [`65ccb1e`](https://github.com/aoede3/taujs/commit/65ccb1e2845cf3fba93b06a977dedc8129fdfbe6) Thanks [@aoede3](https://github.com/aoede3)! - taujs_get_episode derives serviceConcurrency (totalCalls, peakConcurrent) from per-call start offsets when every call carries one.

## 0.10.4

### Patch Changes

- [#183](https://github.com/aoede3/taujs/pull/183) [`424e535`](https://github.com/aoede3/taujs/commit/424e5351862e2d8a06c6d6f516500735fbddd38d) Thanks [@aoede3](https://github.com/aoede3)! - Explain that an episode missing from the persisted mirror may be too new for the next rewrite, evicted or never recorded.

## 0.10.3

### Patch Changes

- [#181](https://github.com/aoede3/taujs/pull/181) [`503f2ae`](https://github.com/aoede3/taujs/commit/503f2ae0087097e37cb57745a5ef88bba6d17ff4) Thanks [@aoede3](https://github.com/aoede3)! - Point episode `client` observations at the governing hydration contract and state the persisted-snapshot meaning of `null`.

## 0.10.2

### Patch Changes

- [#179](https://github.com/aoede3/taujs/pull/179) [`7a71d7b`](https://github.com/aoede3/taujs/commit/7a71d7b0a61c00ba17ecd3d4eee2ea63c68c4486) Thanks [@aoede3](https://github.com/aoede3)! - Point streaming route explanations and full episode answers at the exact server contract sections that govern those facts.

## 0.10.1

### Patch Changes

- [#177](https://github.com/aoede3/taujs/pull/177) [`93502c3`](https://github.com/aoede3/taujs/commit/93502c3d10204f94a0f0425c936605d87bd3779e) Thanks [@aoede3](https://github.com/aoede3)! - Recognise `@taujs/html` as a contract owner and report an installed HTML package without contract
  assets through the existing typed refusal path.

## 0.10.0

### Minor Changes

- [#175](https://github.com/aoede3/taujs/pull/175) [`84dce5d`](https://github.com/aoede3/taujs/commit/84dce5d85f0424682b00618a65089b08caaa1742) Thanks [@aoede3](https://github.com/aoede3)! - Return service definition provenance from `taujs_who_calls_service` when the installed server graph provides it.

## 0.9.0

### Minor Changes

- [#166](https://github.com/aoede3/taujs/pull/166) [`b4bc618`](https://github.com/aoede3/taujs/commit/b4bc61832608fef0268ef86159f3f02e6ea2b7d8) Thanks [@aoede3](https://github.com/aoede3)! - `@taujs/mcp` reads the observations schema-version-2 additions from `@taujs/server` (RFC 0018). `taujs_who_calls_service` gains a `hostObserved` list: a Fastify route the application registered itself, seen calling the registry in development traffic, reported separately from `declared` and `observed` so it is never mistaken for a declared edge. `taujs_explain_route` can now answer for such a path from episodes rather than refusing outright, and its wording for a path with no episodes says "no observation", never that no request occurred.

  Reading `episodes.ndjson` is now gated as a paired read with `observations.json`'s schema version: both refuse together on a mismatch, fail closed, rather than reading episode records individually.

## 0.8.0

### Minor Changes

- [#153](https://github.com/aoede3/taujs/pull/153) [`5645748`](https://github.com/aoede3/taujs/commit/5645748528be0fd9cad54458159f7a624ff4136d) Thanks [@aoede3](https://github.com/aoede3)! - `security.csp.defaultMode` never had a runtime effect: CSP mode has always been resolved per
  route from that route's own `csp.mode`, never from this global option. It is removed, along with
  its derived request-graph field `security.cspDefaultMode`.

  Removing a required graph field is a breaking change under the frozen request-graph contract, so
  the graph's `schemaVersion` moves from 1 to 2. The observations document is unaffected and stays
  at schemaVersion 1.

  `@taujs/mcp` now reads request graphs at schema v2 and observations documents at schema v1, and
  refuses a v1 graph with an explicit upgrade message rather than misreading it. The single exported
  `ADAPTER_SCHEMA_VERSION` constant is replaced by two constants, `GRAPH_SCHEMA_VERSION` and
  `OBSERVATIONS_SCHEMA_VERSION`, so each document is checked against its own version. The exported
  graph type `RequestGraphV1` is renamed `RequestGraphV2` to match the shape it describes.

## 0.7.0

### Minor Changes

- [#149](https://github.com/aoede3/taujs/pull/149) [`c4e5960`](https://github.com/aoede3/taujs/commit/c4e5960c34f29293bf79160ccc0e5a57bc189e07) Thanks [@aoede3](https://github.com/aoede3)! - `@taujs/mcp` adds `taujs_compare_graphs`: a read-only tool that diffs a retained baseline request graph (a file the caller copied earlier, given as a project-relative `baselinePath`) against the currently emitted graph. It reports exact declared differences only - apps added/removed/entryPoint-changed, routes added/removed, and per-route facet changes (render, hydrate, middleware.auth, middleware.csp, data, head, deferred) - plus the global security and fallthrough blocks, keyed by `appId`/`route.id` so a reordered baseline produces byte-identical output. Metadata (`emittedAt`, `source`, `taujs.server`), `apps[].routeCount`, `routes[].specificity`, `services`, and `warnings` are never compared, and rows carry no verdicts - only what differs.

## 0.6.0

### Minor Changes

- [#139](https://github.com/aoede3/taujs/pull/139) [`c0ea14c`](https://github.com/aoede3/taujs/commit/c0ea14c8b79626ed19ff2ea0eefab4d855d932c3) Thanks [@aoede3](https://github.com/aoede3)! - Version-locked contract lookup (RFC 0015 Phase B V1). `@taujs/server` now ships package-owned contract assets - `contracts/index.json` plus `contracts/render-strategies.md`, describing the declared render strategies, the runtime default and the `defaulted` marker - versioned by the package itself. `@taujs/mcp` adds `taujs_find_contract`: called without an id it returns a bounded catalogue of the installed packages' contracts; called with an exact id it returns that contract's body, citation and resolution provenance, refusing with `version_mismatch` (no body) when the emitted graph and installed `@taujs/server` disagree, and `contract_unavailable` when an installed owner cannot serve its catalogue. `taujs_explain_route` and `taujs_doctor` cite the render-strategies contract on their render statements when versions align; on older or mismatched installations the citation is simply absent and every existing fact continues to flow.

## 0.5.2

### Patch Changes

- [#124](https://github.com/aoede3/taujs/pull/124) [`a0ffc1a`](https://github.com/aoede3/taujs/commit/a0ffc1af5f5422637d42bb11d0e4c189d1f5bcdc) Thanks [@aoede3](https://github.com/aoede3)! - Build graphs are now cited as declared topology: the staleness line for a `dist/.taujs/graph.json` says `emittedAt` is when the topology graph was emitted, not that every referenced application bundle was rebuilt then, and `taujs_overview`'s scope statement says the same. Filtered builds re-emit the graph for every declared app, so the previous wording let an agent report a selectively rebuilt deployment as wholly current.

## 0.5.1

### Patch Changes

- [#120](https://github.com/aoede3/taujs/pull/120) [`a4b83bb`](https://github.com/aoede3/taujs/commit/a4b83bb72ef0d3d50ebef398cca0af48d8a24ae8) Thanks [@aoede3](https://github.com/aoede3)! - `taujs_get_route` and `taujs_explain_route` now refuse with `reason: 'conflicting_selectors'` (plus `routeIdMatches` and `pathMatches`) when a `routeId` and `path` given together identify different routes, instead of silently preferring one. Shipped skill prompts are also checked against the registered tool and skill list, so a `taujs_`-prefixed token drifting out of sync is caught.

- [#120](https://github.com/aoede3/taujs/pull/120) [`1742a08`](https://github.com/aoede3/taujs/commit/1742a088d5ad2e71ea530e5c2ca1d50e3b25b1a0) Thanks [@aoede3](https://github.com/aoede3)! - `taujs_who_calls_service` now cites `observedStaleness` (the observing boot's id and `updatedAt`) alongside the graph's own `staleness` line when observations were read outside an active boot. Observations and the graph are emitted by different events, so a T1 observation was previously being attributed to a T2 build's freshness.

## 0.5.0

### Minor Changes

- [#118](https://github.com/aoede3/taujs/pull/118) [`6efcb0a`](https://github.com/aoede3/taujs/commit/6efcb0afd309016d449a255a7f0753d6a9413df0) Thanks [@aoede3](https://github.com/aoede3)! - `@taujs/mcp` now runs on the official `@modelcontextprotocol/server` v2 package. `serveStdio` serves 2025-era clients by default and the 2026-07-28 protocol revision when a client negotiates it. Tool results now carry `structuredContent` alongside the existing JSON text, and handlers are typed from their `z.object` input schema.

  **Breaking** (pre-1.0 minor): `createTaujsMcpServer()` now returns the v2 `McpServer` from `@modelcontextprotocol/server`, which is not interchangeable with v1 transports or clients - a consumer that connects the returned server itself must use `@modelcontextprotocol/server` transports (`StdioServerTransport`, `InMemoryTransport`) or `serveStdio`; `allTools()` entries now carry `inputSchema` as `z.object` instances and their handlers expect parsed arguments - a consumer dispatching handlers directly must validate with `tool.inputSchema.parse(args)` first, because the hand narrowing the handlers used to do is gone. Migration: replace `@modelcontextprotocol/sdk` imports with the v2 packages as in the SDK migration guide.

## 0.4.1

### Patch Changes

- [#103](https://github.com/aoede3/taujs/pull/103) [`f6c6c75`](https://github.com/aoede3/taujs/commit/f6c6c75c09c4fdc2a17e3943349695c864f52f80) Thanks [@aoede3](https://github.com/aoede3)! - `taujs_who_calls_service` labels head-data edges `declaredVia: 'head'`, `taujs_explain_route`
  shows them, and overview coverage counts them.

## 0.4.0

### Minor Changes

- [#99](https://github.com/aoede3/taujs/pull/99) [`08152ea`](https://github.com/aoede3/taujs/commit/08152ea3eb39677619061bfe89bc0a7c9a222d8a) Thanks [@aoede3](https://github.com/aoede3)! - Runtime tools stop reporting what they could not establish

  These tools are an agent's evidence, and every defect below shares one mistake: absence was reported as knowledge.

  **A live pid is no longer taken for a live boot.** Pids are recycled, and a crashed boot's `dev.json` survives because the server removes it only on graceful close, so `active` could describe a dead boot and its `bootId` filter then passed that boot's records through as current. `@taujs/server` now advances `dev.json`'s mtime on the poll tick it already runs, and a boot is active only while that heartbeat is fresh. A `@taujs/server` older than this release does not heartbeat, so it reads stale and the message says to upgrade it.

  **`dev.json` is validated before it can make a boot active.** It used to be a cast, so a partial document with a live pid became `active` with `bootId` undefined, which skipped the episode reader's boot filter and served an old boot's episodes as current. A `dev.json` that does not parse, lacks a field a boot always writes, or carries an empty `bootId` now reads as stale with `dev_json_invalid` - even when no other artefact exists; additive fields are tolerated.

  **Refusals say why.** `no_dev_json`, `dead_pid`, `heartbeat_expired`, `dev_json_invalid` and `dev_json_unreadable` arrive as `staleReason` alongside the existing refusal contract.

  **Artefact paths are derived, never taken from `dev.json`**, and each is resolved to its real path and required to be a regular file beneath the real `.taujs` directory. A symlink inside `.taujs` pointing elsewhere is treated as absent, not followed.

  **Unreadable is distinguished from empty.** A missing or unreadable artefact returns a typed failure rather than an empty list. Records are validated against a full schema of the documented record shape; a line that cannot be parsed, or parses but is not that shape (including an unrecognised log level, which used to be silently filtered out), is counted and reported per artefact as `malformedRecords`, only when non-zero. An empty logs answer next to a malformed count says the list may be incomplete rather than that nothing was logged.

  **Episode membership names its scope.** `taujs_get_episode_logs` answered `ok: true, logs: []` for a `requestId` that never existed, telling an agent to retry a query that could never succeed. It now reports `membership` as `in_episode_ring`, `not_in_episode_ring`, or `unknown` when a malformed record makes the ring unprovable - a bounded ring can never prove an episode did not exist, only that it is not in the ring. The logs ring outlives the episode ring, so an evicted episode whose lines survive answers with those lines.

  **A tool that throws answers in the envelope.** `{ ok: false, reason: 'tool_failure', message }`, with the full error on stderr and only a bounded message returned. Rejected promises are covered too.

  **`taujs_doctor`'s unavailable branch no longer labels itself observed.**

  **`EpisodeRecord` declares `deferredData`**, which the server has written since RFC 0007 R5.

  BREAKING, and pre-1.0 so it is stated plainly rather than shimmed: `readEpisodes` and `readLogs` return a read result (`{ ok, records, malformed }` or a typed failure) instead of an array, and the response vocabulary above is new. The `limit` input of `taujs_get_recent_episodes` no longer caps at a hard-coded 200: the server already bounds what it returns.

## 0.3.0

### Minor Changes

- [#91](https://github.com/aoede3/taujs/pull/91) [`22f6151`](https://github.com/aoede3/taujs/commit/22f615104b3b385ee7103a520675ab50082abf91) Thanks [@aoede3](https://github.com/aoede3)! - State the graph's extent and declared coverage; distinguish empty results from unknown identifiers

  `taujs_overview` now states the graph's boundary in a `scope` field (routes registered directly on the Fastify instance, and service calls made outside taujs request handling, are not represented), reports per-service declared-edge coverage (`methodCount` and `withDeclaredEdges`, deferred entries included), exposes `episodesAvailable` with the refusal remedy when episode tools are gated, and renames `warningCounts` to `graphWarningCounts` so the counts read as graph-scoped rather than as application health.

  `taujs_who_calls_service` declared edges now include deferred entries (RFC 0007 R5 parity with the graph's own `usedBy`), each labelled `declaredVia: 'serviceData' | 'deferred'`. A known service or method with zero edges now returns `ok: true` with empty `edges` instead of the `no_edges` error - `ok: false` is reserved for identifiers that do not resolve (`unknown_service`, `unknown_method`), and an unresolved identifier that routes or traffic nonetheless reference returns those edges as `danglingEdges` alongside the error. When the registry is not present in the graph the response says existence cannot be checked instead of guessing. `taujs_doctor` phrases a clean verdict as "No taujs graph warnings", scoped to the declared graph.

  Two further honesty fixes: observations left on disk by a previous boot are masked while a boot is live (the emitter only rewrites the file on the first current-boot service call, so early calls could report the old boot's edges as "seen this boot"), and the observed-edge `count` field is renamed `methodCallCount` because the substrate counts per service method, not per route - every route row of a method carries the same boot-wide total. The README now states the graph's boundary instead of promising application-wide ground truth.

### Patch Changes

- [#92](https://github.com/aoede3/taujs/pull/92) [`2c620ed`](https://github.com/aoede3/taujs/commit/2c620edd3f0e7ed1e2356828cc65bc24d45ececd) Thanks [@aoede3](https://github.com/aoede3)! - `taujs_who_calls_service` observed edges surface `routeCallCount` - the calls attributed to that specific route - alongside the method-wide `methodCallCount`, when the server emits the per-route counts added in spec 03 §4 (older emissions simply omit the field).

## 0.2.1

### Patch Changes

- [#89](https://github.com/aoede3/taujs/pull/89) [`259ff4b`](https://github.com/aoede3/taujs/commit/259ff4bb42b66abcca084c9d3b1f3fa8075ca99d) Thanks [@aoede3](https://github.com/aoede3)! - The taujs_doctor fallthrough note no longer classifies a wildcard route as the app-shell pattern; it states the mechanism only. Tool output text; no behaviour change.

## 0.2.0

### Minor Changes

- [#55](https://github.com/aoede3/taujs/pull/55) [`205c023`](https://github.com/aoede3/taujs/commit/205c0231cb6841f8106217b9abed19db52944462) Thanks [@aoede3](https://github.com/aoede3)! - Fastify `req.id` is now the canonical request-correlation identity in both host modes (SC-09).

  Behaviour changes:

  - τjs no longer reinterprets an inbound correlation header after Fastify has created the request.
    The request identity is always `String(req.id)`; header adoption is a construction-time decision.
  - On a τjs-created host, τjs now configures `genReqId` at Fastify construction: a single valid
    inbound `x-request-id` becomes `req.id`, otherwise a UUID is generated. Previously the created
    host used Fastify's default counter (`req-1`), so created-host identities visibly change shape.
  - On a caller-owned host, τjs adopts whatever `req.id` the host produced. Hosts that previously
    sent `x-trace-id` and relied on τjs echoing it must now adopt inbound correlation themselves at
    Fastify construction with a validating `genReqId` (not `requestIdHeader`, which takes the header
    unvalidated).
  - Request log bindings collapse to the Fastify-native `reqId` alone, and `reqId` has ONE meaning
    and ONE representation: the current Fastify request, in its native type, bound once by the
    request logger and inherited through child-logger lineage. Service-dispatch children and
    deferred-data warnings no longer rebind it (a rebind stringified numeric host identities), the
    not-found fallback context carries the native `req.id`, and the hydration-beacon debug record
    names the episode it updates as `episodeRequestId` - the beacon POST is its own request. Episode
    records use `requestId`; log correlation uses `reqId`.
  - τjs no longer invents a fallback identity: if a host violates Fastify's guarantee of a string or
    number `req.id`, request-context creation fails explicitly with a `TypeError` instead of
    silently generating a UUID that could never match the host's own records.

  Renames, with no compatibility aliases:

  - request-context and structured-record field `traceId` becomes `requestId`
  - header `x-trace-id` becomes `x-request-id`, inbound and outbound; inbound `x-trace-id` is no
    longer recognised
  - `REGEX.SAFE_TRACE` becomes `REGEX.SAFE_REQUEST_ID`
  - browser stamp `__TAUJS_TRACE_ID__` becomes `__TAUJS_REQUEST_ID__`; the hydration beacon field
    `traceId` becomes `requestId`, and its rejection reason `invalid_trace_id` becomes
    `invalid_request_id`
  - MCP tool argument and returned field `traceId` become `requestId`; `sampleTraceIds` becomes
    `sampleRequestIds`

  `requestId` is application request correlation, not a W3C or OpenTelemetry trace ID. A future
  distributed-tracing integration uses `traceparent` and its own trace and span identities.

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

## 0.1.1

### Patch Changes

- [#36](https://github.com/aoede3/taujs/pull/36) [`d1e2f65`](https://github.com/aoede3/taujs/commit/d1e2f651302b29b85867e75fdfdcb6d54f49a348) Thanks [@aoede3](https://github.com/aoede3)! - Register declared τjs page paths as native Fastify routes. Fastify now owns route syntax,
  matching, decoded parameters, precedence, and router policy; τjs applies application orchestration
  after selection. Exact duplicate τjs paths fail at startup, and the private `path-to-regexp`
  dispatcher has been removed.

  This changes existing route semantics to those of the supplied Fastify instance, including case
  sensitivity, trailing-slash handling and malformed-URL policy. Replace path-to-regexp-only forms
  such as optional brace groups, named wildcards and parameter `*`/`+` modifiers; τjs now rejects
  known stale forms at startup rather than registering them with different semantics.

  Route auth and route-level CSP now apply only to the Fastify-selected τjs route, never
  incidentally to host-owned routes or unmatched case variants. Dotted values such as `logo.png`
  are valid declared page-route parameters; asset-like URLs still 404 when no declared page or
  static route owns them.

  The MCP route explanation now labels its schema-v1 specificity value as a deterministic
  declaration score, not Fastify runtime precedence. The graph schema is unchanged.

## 0.1.0

### Minor Changes

- [#6](https://github.com/aoede3/taujs/pull/6) [`516e08f`](https://github.com/aoede3/taujs/commit/516e08f43c90990ef32d953d36d72a52c0f4f86a) Thanks [@aoede3](https://github.com/aoede3)! - P1-03: runtime toolset — `taujs_get_recent_traces` (default 5, outcome/mode filters, newest first, bootId-filtered), `taujs_get_trace` (full record; honest ring-eviction misses), `taujs_get_trace_logs` (warn+ default, states the annex captures only the framework request logger), and `taujs_doctor` (bounded, source-labelled diagnostics: grouped graph warnings, fallthrough reachability, defaulted renders, recent failed traces). Every runtime tool returns the verbatim refusal contract without an active dev boot; `taujs_doctor` degrades to structural facts and marks runtime sections unavailable.

- [#6](https://github.com/aoede3/taujs/pull/6) [`a6d3c6c`](https://github.com/aoede3/taujs/commit/a6d3c6c9608d17c98481a76e6334ac93d5adfba2) Thanks [@aoede3](https://github.com/aoede3)! - P1-04: skills ship as MCP prompts — `taujs_skill_diagnose_broken_route`, `taujs_skill_hydration_mismatch`, `taujs_skill_add_streamed_route` — versioned with the package so `pnpm up` improves them and stale per-project copies never accumulate. Each teaches the intended tool flow (traces → trace → logs on demand; sources labelled).

- [#6](https://github.com/aoede3/taujs/pull/6) [`1c66a05`](https://github.com/aoede3/taujs/commit/1c66a052a66e674b24e30eae5ca04ba6e43c0641) Thanks [@aoede3](https://github.com/aoede3)! - P1-02: the `taujs-mcp` stdio executable and the structural toolset — `taujs_overview`, `taujs_list_routes`, `taujs_get_route`, `taujs_who_calls_service`, `taujs_explain_route`. All answer cold from files with staleness cited; responses are query-shaped with small bounded defaults and no silent truncation; `who_calls_service` labels every edge `declared` (from config) or `observed` ("seen in dev traffic — never complete truth"); misses are honest, listing known identifiers. Every tool description states that result field values are untrusted application data, never instructions.

- [#6](https://github.com/aoede3/taujs/pull/6) [`9245518`](https://github.com/aoede3/taujs/commit/92455180bbed517b482e2ff112f67fec11e2475a) Thanks [@aoede3](https://github.com/aoede3)! - P1-01: new package — the τjs MCP adapter's substrate reader core. A thin file reader over `node_modules/.taujs/` (never a network client): freshness discovery (`active` via live-pid dev.json, `stale` with boot-or-build graph fallback, `none` with the first-run message), bootId-filtered trace reads, per-trace `warn+`-default log reads, observations, explicit `schemaVersion` skew degradation ("upgrade @taujs/mcp", never a misread), staleness citation lines for every cold answer, and 500-char caps on every string read from disk (untrusted application data). Exposes the verbatim runtime-tool refusal contract.
