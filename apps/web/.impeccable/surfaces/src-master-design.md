---
version: 1
slug: "src-master-design"
primary_target: "src/master-design"
related_targets: ["src/core/styles/globals.css","src/routes/__root.tsx"]
---

# Component Catalog (/master-design)

## Scope

- Surface: the Component Catalog at `/master-design`, development only. A production build answers 404.
- Mode: Operate. A developer or designer scans 99 Component Entries, each with 1 to 10 Variant Showcases, filters with `?q=`, and checks every state in light and dark.
- Check every Component Entry at 390px and 1440px, in light and dark modes and on red and ink grounds. Test keyboard focus separately from hover.
- Redesign. The IntentUI look (Inter, blue primary, zinc, rounded) is the anti-reference.

## Direction contract

THESIS: The catalog is a ransom note pinned to a print shop wall. Names are assembled from cut-out letters on paper chips; everything else is set in plain print with hard rules. It refuses the docs-site default of a gray sidebar, a blurred top bar, and soft rounded cards.

OWN-WORLD: Red #D7001A, ink #0B0B0B, paper #F6F4EF, white. The shell brand strip is red. The Category rail uses ink. The content uses paper or carbon. Zero radius. 2px ink rules. Controls are printed marks: outline at rest, solid when pressed, struck through when disabled, a heavy bracket on focus. Use 4deg tilt, 8deg display accents and 16deg cuts. One numerals face in fixed columns for every number. Semantic colors never borrow the brand red.

STORY: The visitor sees which Category and Component Entry they are in, reads each name at once, and compares every Variant Showcase in a strict grid. They trust the system because each state reads by shape, not only by color.

FIRST VIEWPORT: The shared shell places the wordmark on red and the preferences at the foot of the sidebar. Below it, the ink rail at left (280px) with the catalog name pinned over the Category list, where one red route stroke runs from the active Category to the active Component Entry. The content column holds a sticky paper filter bar (search at left, count at right, 3px ink rule under it), then the first Category heading in ransom chips at poster scale, cropped off the right edge, then the first Component Entry title in ransom chips over its showcase grid. On phones the rail becomes a top menu button in the filter bar.

FORM: Ransom Calling Card, first on the ordered list, kind assigned, code-led, seed key 79d27ab4. Signature interaction: ransom assembly. One interior chip in each word of four or more letters uses the display angle. Chips settle in 260ms with at most 160ms of stagger. under reduced motion they hold the composed state.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints

- WCAG 2.2 AA in both modes. Small text on red is white. Ransom headings expose the plain name to assistive technology.
- Self-hosted, open-licensed fonts only. No Google Fonts import (offline PWA). Each precache file stays under 2 MiB.
- React Aria behavior, keyboard models, component props and APIs, i18n, routes, and product copy facts stay unchanged.
- Anti-goals: no copy of the game's screens, characters, logos, fonts, or calling-card art; no pause-menu costume; no gradients or glass; red is never the only signal for a state.

## Unresolved

- Stage 3+: restyle the remaining components by Category inside this system.
