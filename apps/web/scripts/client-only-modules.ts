import type { Plugin } from "vite";

/**
 * Modules that only the browser ever runs. Each one is reached through a
 * dynamic `import()` inside an event handler or effect, never during render,
 * so the server never evaluates it. Rolldown still follows those imports into
 * the Vercel Function, which pulls in Shiki's grammars (via `@pierre/diffs`)
 * and the EmbedPDF engine. On the server build these files become a stub.
 */
const CLIENT_ONLY = [
  "/src/features/cleave/components/cleave-result.tsx",
  "/src/features/cleave/cleave.session.ts",
  "/src/features/cleave/cleave.library.browser.ts",
  "/src/features/folio/components/folio-viewer.tsx",
] as const;

const STUB = `throw new Error("This module runs only in the browser.");\nexport {};\n`;

const isClientOnlyModule = (id: string): boolean => {
  const file = id.split("?")[0]?.replaceAll("\\", "/") ?? "";
  return CLIENT_ONLY.some((suffix) => file.endsWith(suffix));
};

/** Production server builds only; dev, tests and the client build are untouched. */
export const clientOnlyModules = (): Plugin => ({
  name: "client-only-modules",
  apply: "build",
  enforce: "pre",
  applyToEnvironment: (environment) => environment.config.consumer === "server",
  load(id) {
    return isClientOnlyModule(id) ? STUB : null;
  },
});
