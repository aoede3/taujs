---
'@taujs/mcp': patch
---

`@taujs/mcp` now requires `@modelcontextprotocol/server` 2.3.0 or later and `zod` 4.6.6 or later. Both raised floors move past published advisories: earlier server SDK releases could deliver one HTTP client's messages to another when a server or transport instance was shared, and earlier zod releases could exhaust memory validating oversized constrained collections. The bundled `taujs-mcp` command speaks stdio and is unchanged in behaviour.
