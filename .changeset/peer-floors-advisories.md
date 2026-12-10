---
'@taujs/server': minor
'@taujs/react': minor
'@taujs/vue': minor
'@taujs/solid': minor
'@taujs/create-taujs': patch
---

Raise peer floors past published security advisories. Released as `minor` under the repository's pre-1.0 convention, because an existing install below a new floor will report a peer conflict.

**You must upgrade to `fastify ^5.12.8`, `vite ^8.3.7` and, for `@taujs/vue`, `vue` and `@vue/server-renderer ^3.5.46`.**

- `vite ^8.3.7` (`@taujs/server`, `@taujs/react`, `@taujs/vue`, `@taujs/solid`): Vite 8.2.0 to 8.2.4 and 8.3.0 to 8.3.6 are affected by a critical advisory (GHSA-p4f5-76q4-ffq7), and earlier 8.x releases by several dev-server file-access advisories.
- `fastify ^5.12.8` (`@taujs/server`): Fastify 5.8.0 to 5.12.7 are affected by a denial-of-service advisory (GHSA-3qgw-9275-xf8w), and earlier releases by validation and header-handling advisories fixed in 5.12.1 to 5.12.6.
- `vue` and `@vue/server-renderer ^3.5.46` (`@taujs/vue`): Vue below 3.5.42 is affected by an SSR attribute XSS (GHSA-g2v6-rqmx-r4w6), and below 3.5.46 by an SSR denial of service (GHSA-4vq7-jqv7-j374).

`create-taujs` generates projects with the new floors.
