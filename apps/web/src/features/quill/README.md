# Quill

Quill implements [issue 52](https://github.com/rifandani/ritools/issues/52). It keeps a Markdown Library in this browser profile and site origin. It does not edit the files that a user imports.

## Application interface

`Quill` is the Effect service. `makeQuill` builds the same application with replaceable storage, clock, identity, preferences, and export resources. The page calls its operations through Effect Atoms. No component writes records. The Node tests use this interface. Browser tests use the public page controls.

IndexedDB has separate `entries` and `bodies` stores. The tree reads metadata; opening a document reads its body. A write checks expected revisions and commits metadata and content in one transaction. A save is complete only after `oncomplete`. A conflict keeps the local text and the stored text. Save as another document commits the local text under a new ID.

The service keeps pending text and document-specific undo and redo in memory. Autosave waits 650 ms after an edit. Document switches and route navigation flush pending edits. The page also flushes when hidden and warns before unload while work is uncommitted. A crash before commit can still lose recent edits.

Stored records use versioned Effect Schemas. Invalid records remain in storage; readable records remain available. Raw storage recovery opens the existing IndexedDB version without a migration, including a version that this app cannot open for editing. It does not reset the database.

## Markdown and rendering

The Markdown adapter owns the Tiptap profile and its derived document model. It checks known token kinds and compares values before and after serialization. Opening, reading, and exporting do not serialize the source back into storage. An unchanged Markdown download uses the Import Original bytes. Source edits use UTF-8 and bypass the visual serializer.

The text alignment menu follows Numbered list. It applies left, center, or right alignment to the current source line or selected lines. Right-to-left text toggles direction. The commands use `<div align="left|center|right" dir="rtl">` blocks with either or both attributes. The reader parses their Markdown content and applies only these attributes. Repeated commands update the enclosing block. Formatting remains in the saved source and Markdown download.

Frontmatter, other HTML, comments, MDX, unknown tokens, failed parses, and uncertain round trips remain protected. An explicit conversion places the current source in a Markdown code block. The panel shows the affected content and explains this result. The conversion and a separate recovery copy commit together before visual editing starts. It does not replace the Import Original.

In Split view, a border separates the source and the reader. Drag the border, or focus it and use the arrow keys, to change the pane widths between 20% and 80%. Shift and an arrow key move the border by a larger step; Home and End go to the limits. Double-click the border or press Enter to show two equal panes. On a narrow screen, the panes stack and the border is not shown.

Click a rendered block figure (a Mermaid diagram or block math) to open it in the zoom view. The scroll wheel or a trackpad pinch zooms at the pointer, from 50% to 800% of the fitted size. Drag or use the arrow keys to move a zoomed figure. The buttons zoom in, zoom out, and fit the figure; `+`, `-`, and `0` do the same. Type a percent in the zoom level field and press Enter, or move the focus, to go to that level; the view keeps it between 50% and 800%. Escape in the field cancels a typed value. A double-click zooms in or fits. Escape, the close button, or a click outside the panel closes the view. The zoom view shows the Mermaid SVG, so lines and labels stay sharp at all levels.

Split and Read render supported Markdown even when the document cannot safely round-trip through visual editing. Frontmatter remains a code block. A parse failure keeps the full source visible. Preview models never replace the saved source or the Import Original.

### HTML in the reader

Split and Read show a GitHub-like set of HTML elements. `quill.html.ts` owns the allowlist. It turns raw HTML in the preview model into `htmlElement` nodes, and the reader creates each element with React. The reader never sets HTML as a string, so the browser does not parse the source.

| Kind | Elements |
| --- | --- |
| Dropdowns | `details`, `summary` |
| Text | `a`, `abbr`, `b`, `bdi`, `bdo`, `br`, `cite`, `code`, `del`, `dfn`, `em`, `i`, `ins`, `kbd`, `mark`, `q`, `s`, `samp`, `small`, `span`, `strike`, `strong`, `sub`, `sup`, `time`, `tt`, `u`, `var`, `wbr` |
| Blocks | `blockquote`, `div`, `figcaption`, `figure`, `h1`–`h6`, `hr`, `p`, `pre` |
| Lists | `ol`, `ul`, `li`, `dl`, `dt`, `dd` |
| Tables | `table`, `caption`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td` |
| Ruby | `ruby`, `rt`, `rp` |

Only these attributes stay: `align` (left, center, right, justify), `dir` (ltr, rtl, auto), `lang`, and `title` on all elements; `open` on `details`; `colspan` and `rowspan` on `td` and `th`; `start` and `reversed` on `ol`; `datetime` on `time`; and `href` on `a`. An `href` must be an `http:`, `https:`, or `mailto:` link, or a Document Link. The reader opens it like a Markdown link. Other links show only their text. Entities are decoded before a check. Quill removes all other attributes, such as `style`, `class`, `id`, `src`, and event handlers.

A `details` element is closed until a click on its `summary`, or until it has the `open` attribute. Markdown between the opening and closing tags renders as Markdown when blank lines separate it from the tags, as on GitHub. Dropdowns can nest. A Document Link to a heading in a closed dropdown opens the dropdown. Figures in a dropdown open in the zoom view. Unclosed elements close at the end of their container. A closing tag without an opening tag stays literal code.

`img`, `picture`, `source`, `video`, `audio`, and `track` show an inert reference with the tag source. They never make a request. All other tags, such as `script`, `style`, `iframe`, `object`, `embed`, `form`, `input`, and `svg`, stay literal code. HTML comments are not shown. HTML in a code block or code span stays code. Visual editing still treats all HTML as protected content, and Markdown export keeps the source text.

Images are inert references. External links require a click. Relative Markdown links resolve against Library paths; rename and move do not rewrite them. KaTeX disables trust commands. Mermaid syntax renders locally with Pele in a dedicated Worker. Pele supports all Mermaid diagram types; it escapes labels and filters links, images, and styles. The Worker turns off links and images, refuses document configuration, and refuses active SVG output. Rendering has a 30000-character, 200-line, 200-edge work budget and a four-second rendering deadline. The parent terminates a stalled Worker. Failed figures keep their labeled source.

## Exports

Markdown, folder ZIP, and Library ZIP keep source text. A Library Backup also keeps recovery data. Each run freezes its pending text. Library exports read stored bodies in one readonly transaction and check the metadata revisions.

Quill does not export DOCX or PDF. Markdown download remains available after a save failure.

## Library Backup version 1

A Library Backup is a classic ZIP with ordinary current Markdown paths and explicit empty folder entries. Its reserved `.quill/manifest.json` contains:

- `version: 1`;
- `records`, an array with one record per retained Library item;
- each record's versioned `entry`, its `body` for a document or `null` for a folder, and its ordinary ZIP `path` or `null` for Trash;
- each body contains current source, revision, Import Original bytes and text, and retained conversion recovery copies.

Trash and recovery data live in the reserved manifest. This ZIP is distinct from ordinary Markdown ZIP export. Current files can be read without Quill.

Restore validates the central and local ZIP paths before decompression. It refuses traversal, absolute paths, duplicate paths, reserved path collisions, unknown versions, inconsistent records, missing files, and resource failures. It also counts actual decompressed bytes while reading. Safety budgets are 256 MiB for the archive and expanded content and 32 MiB for the manifest. ZIP64 is not accepted. These are restore safety limits, not Library limits.

Restore commits all records into a new folder in one transaction. It assigns new IDs and keeps existing work. A refused restore makes no partial change.

## Offline assets and checks

The editor, reader, diagram Worker, and writers load on demand. The service worker caches same-origin static chunks and font assets after use. A warm capability works offline while retained. A cold failure keeps the source and reports that the capability is unavailable offline.

Run `bun typecheck`, `bun test:unit`, `bun lint`, and `bun web build` from the repo root. Browser checks are in `e2e/quill.spec.ts`. The production service worker checks are in `e2e/quill.offline.spec.ts`; use the existing `PW_OFFLINE` workflow or CI configuration. The tests inspect actual Markdown and ZIP downloads. The representative Library check imports 100 prose documents and records total source bytes, import time, document switch time, and reload time; these measurements are evidence for that device and build, not performance guarantees.

### Local check measurements

On 2026-11-03, a local Chromium development run imported 100 prose documents (411090 Markdown bytes) in 1363 ms. Switching to document 100 took 398 ms; reloading the selected document took 1784 ms. These numbers include Playwright control and assertion time on this Mac. The production output includes a 607.42 kB CodeMirror chunk (207.83 kB gzip) and a 1596.86 kB diagram Worker. They load on demand. They do not establish a device-independent limit or target.
