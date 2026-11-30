# @workspace/web

## Vercel deployments

Hobby teams get 10 GB of Deployment Storage, so each deployment is kept small:

- Vercel builds skip Nitro's precompressed `.gz` copies (`compressPublicAssets` in `vite.config.ts`). Vercel's CDN compresses responses itself.
- `scripts/client-only-modules.ts` keeps browser-only modules (Cleave's diff renderer and Shiki grammars, Folio's EmbedPDF viewer) out of the Vercel Function. They load through dynamic `import()` in event handlers, so the server never runs them.
- `vercel.json` sets an Ignored Build Step, `scripts/vercel-ignore-build.sh`. Production always builds. A preview skips the build only when nothing under `apps/web`, `packages`, the root `package.json`, `bun.lock`, `bunfig.toml` or `tsconfig.json` changed since the branch's last deployed commit (`VERCEL_GIT_PREVIOUS_SHA`). Docs, ADRs, CI and agent config changes alone skip it. If that commit is unknown, it builds.

## Maintenance

- /improve-codebase-architecture
- /improve-codebase-architecture to use /effect ecosystem in both FE and BE

## Todo

### Core

- /grill-with-docs work on new tool called "XXX" (recommend me better name, similar to what we already have).
- Optimize performance, make sure all libraries that's used is lazy loaded, if there's any error when loading the library, make sure we display toast error like "X library failed to load — check network or ad-blocker"

Answers all ur questions automatically with ur best recommendations, except critical questions.

/implement X (use deepseek v4.1 flash MAX only)

### XXX

I want a local XXX

Features:

- A

When building UI, make sure to follow existing patterns in other pages, unmask is the most similar one

Libraries (you can recommend me better libraries that's more modern, smaller, faster, performant, etc, especially if it's WASM which i'm not familiar with):

Resources:

- A
