---
'@taujs/server': patch
---

`@taujs/server` now depends on `fastify-plugin` 6 and `@fastify/static` 11. No behaviour changes. `@fastify/static` 11 stops serving dotfiles by default, but τjs's default static registration never served them: it registers one route per file found at startup, and that scan skips dotfiles on both versions. A custom `staticAssets` registration brings its own `@fastify/static`, so this upgrade does not affect it.
