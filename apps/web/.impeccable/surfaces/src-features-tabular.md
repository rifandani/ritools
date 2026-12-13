---
version: 1
slug: "src-features-tabular"
primary_target: "src/features/tabular"
related_targets: ["src/routes/tabular.tsx"]
---

# Tabular (/tabular)

## Job and audience

Mode: **Operate**. A person opens a supplier list, a stock export, or a workbook
received from a colleague. They need to check values, correct a range, find rows,
and download a new file. They can use a spreadsheet but need no account or
desktop installation. Success is a correct export whose scope and losses are
clear before download. Each open Table File has its own File Tab, Active Sheet,
and Edit History.

The promise is “View, edit, and convert table files on your device.” The file and
edits stay in this tab. Files and edits do not survive reload or route change.
The input file is never overwritten. Do not call a download a saved session.

## Selected direction

Extend the existing Expose surface and Persona 5 visual system in
[DESIGN.md](../../DESIGN.md). Use the shell bar's Ransom name, Container, Button, Search
Field, Select, Menu, Modal/Sheet, Note, Progress, and explainer patterns. The
table occupies the full available content width. A compact open-file strip sits
above it. A permanent settings sidebar would reduce the work area and is not
needed for this task.

The issue already fixes the world and the composition: shared Expose patterns,
table first, compact input, reachable mobile actions. This is a constrained
extension; there is no new visual-world interview or concept tournament. The
confirmed product decisions supply the scope.
The source files were inspected because the context launch incorrectly treated
the route `/tabular` as a filesystem root. No missing product context is inferred.

Brand expression stays in the shell brand strip, Ransom name, square controls, 2px cell
rules, 3px major divisions, and printed focus/selection marks. Use Archivo for
controls and text. Use Martian Mono for row numbers and counters. Cell data uses
the body face, not a second monospace theme. Red selection has an outline and
active-cell bracket; changed cells also have a dot and accessible “Edited” text.
Warnings have words and a symbol, not hue alone. Use existing CSS role tokens
and map grid CSS variables to them. No blue grid theme or private palette ships.

## Sequence and hierarchy

1. Shared banner and skip link outside `main#content`; the breadcrumb trail ends in the Ransom "Tabular".
2. Empty input: Browse/drop, accepted formats, Open a sample. Once a file is
   open, the input stands down and the frame takes the drop.
3. Workbook values-only Note at the top of the editor. Show stored-result and
   unresolved counts, not a dismissible one-time secret.
4. File Tab strip: every open Table File in order, the active tab, its close
   mark, and a plus mark to open another file. The strip scrolls sideways on a
   phone. It is not the Sheet list.
5. Toolbar: Sheet menu and search first; Undo/Redo and Export next.
   The trigger names the open Sheet. The panel holds the file name, size, Sheet
   count, Open file, and Close file, then every Sheet in file order with its row
   count and Hidden/Very hidden. The Sheet list is a labelled menu, not a row of
   tabs that overflows on a phone.
5. No printed count line. The live region announces matching and total rows and
   columns for assistive technology.
6. Editor: sticky column headers and row-number rail; two-axis scrolling inside
   a bounded region. Below it, the active-cell address and value summary;
   Alt+Backspace reverts that cell.
7. Export strip: explicit Export Scope, Sheet name(s), row counts, Copy, Export.
   Export opens settings and counts; it does not immediately download.
8. Split strip: one line of explanation and a Split button. It opens the
   CSV Splitter with Rows per Part, delimiter, counts, file names, and Download.
9. Download receipt and explainer: values-only losses, local processing, temporary
    session, first engine download, cache lifetime, and offline recovery.

Column and row menus carry the structural actions, so right-click is a primary
path for them. Sheet names, headers, values, and names
are untrusted text. Never render their HTML, auto-link a cell, or use a name as
a DOM identity.

## Layout matrix and captures

The disposable [surface source](../../../../artifacts/tabular/surface.html)
uses illustrative data. It shows the proposed structure, not a functional Tool.

| Width / mode | Structure | Capture |
| --- | --- | --- |
| 1440 / light | Full-width editor; selector/search left; history/structure right; export below | [PNG](../../../../artifacts/tabular/evidence/1440-light.png) |
| 1440 / dark | Same structure; Carbon/Carbon Raised, Paper text, light Text Red | [PNG](../../../../artifacts/tabular/evidence/1440-dark.png) |
| 390 / light | Name in the shell bar; wrapped file actions; selector and full-width search; editor scrolls internally | [PNG](../../../../artifacts/tabular/evidence/390-light.png) |
| 390 / dark | Same stacking; raised editor and token-based focus/warning marks | [PNG](../../../../artifacts/tabular/evidence/390-dark.png) |

At 390 px, the page width remains 390 px. Keep `min-width: 0` on every editor
ancestor. The data rectangle can be wider than the page; its scroll container
must not enlarge the page. Row height is at least 44px on touch layouts. Toolbar
controls wrap and keep a 44px target. A dialog fits the visual viewport and can
scroll above the software keyboard. Do not pin a bottom bar over the keyboard.
If mobile export actions become sticky, reserve their full height and hide that
bar while a dialog owns focus. The action moves focus to the real export
controls before starting work, as Expose does for its mobile action.

At 1440 px, use the shared 48px gutter and available width. Keep descriptions
under 75ch, while the table uses the full width. Column widths start at 144px,
clamp to 80–640px, and can be resized by pointer. Resizing is view state and stays outside Edit History.

## Editing and input

Click/tap selects a cell. Double-click, Enter, F2, Space, or typing starts inline
editing. Printable typing replaces the draft only when composition is not active.
Enter commits and moves down; Shift+Enter or Alt+Enter adds a newline; Tab commits
and moves right; Shift reverses direction. Escape cancels and restores focus to
the same cell. A same-value commit is no Edit. Reaching the final cell never
creates a row implicitly.

The inline editor is a labelled textarea with no separate dialog or expand action.
During IME composition, Enter/Tab/Escape belong to the IME. Commit only after
`compositionend`; do not dispatch on both composition end and blur. Blur commits
once unless Cancel has already run.

Shift+arrows extends a rectangular selection in Current View order. Shift+click
extends from the anchor. Drag selects with edge auto-scroll. On touch, hold a
cell, then drag to extend. Selection is geometric UI state backed by stable
row/column IDs; it is reset on search/sort or Sheet change.
Copy works through Ctrl/Cmd+C, and paste through Ctrl/Cmd+V. Copy writes the
selected range as quoted TSV, the same text as an export, and says how many rows
it copied. Paste writes the whole block as one Edit. A block that does not fit
the selection is rejected with its reason and no cells change. Never interpret
HTML.

Column header menus give Rename header, Insert before/after, and Delete. The
row-number header adds a row at the end. Header rename is an inline labelled
text field opened from the menu or with F2; duplicates and blanks are allowed.
Undo shortcuts are Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z; Ctrl+Y is an additional redo
shortcut. Alt+Backspace reverts the active cell when it holds a source value.
While a textarea owns focus, its native draft undo stays local until
commit.

## Export controls

Use one export panel for format, Export Scope, Sheet/count list, delimiter,
newline, BOM, JSON shape, and Spreadsheet-safe text. Show only relevant settings;
never silently keep an incompatible Whole Workbook scope after choosing CSV.
Ask the user to choose Current View or Whole Sheet. Current View is the initial
default. Do not suggest that selection controls export scope.

Explain automatic array JSON for duplicate/blank headers or headers off. Show
the changed output-cell count and samples for Spreadsheet-safe text. **Exact
values** is an explicit alternative. The workbook values-only notice and stale
result warning appear again before creating a download. Unresolved/format-limit
plans show recovery links and disable Create download. On success, announce
counts and focus Download. Keep the download available until another export,
an Edit, session replacement, or navigation invalidates it.

## CSV Split

A strip directly below the toolbar holds one line of explanation and the
**Split** button with the scissors icon. It is available for every open
Table File and every Sheet. The panel is a compact modal: Rows per Part
(default 1,000), delimiter, the exact data-row and Part counts, the last-Part
row count, the first and last file names, the dialect, and the header rule.

The Split reads the Whole Sheet, not the Current View. A workbook repeats the
values-only Note. Unresolved values, zero data rows, zero columns, and an
invalid row count disable Create download and explain the fix. The primary
action creates the download directly: one Part is a CSV file, and more than one
Part is one ZIP built on the device. The receipt shows the Part and row counts
and keeps Download again. A ZIP failure is named and creates no file.

## CSV Merge

The toolbar holds **Merge** directly after **Split**, with the
stacked-rows icon. It opens the CSV Merger. The source list starts empty. **Add
files** and **Add the open file** sit above it. Each source row is a numbered
rule with the file name, archive or Sheet name, row and column counts, and
square Move up, Move down, and Remove buttons. Buttons keep a 44px touch target.
The list wraps at 390 px; the row actions never hide in a context menu.

Below the list: the **First row is a header** switch with one explanation line,
the BOM switch, and the delimiter and line-ending selects. The plan prints the
header order (12 labels, then `+N more`), the blank-cell count, the file name,
and the dialect. Notes cover a positional
fallback, headers off, workbook values, unresolved values, a ZIP failure, and an
empty plan. The primary is **Create download**. The modal focuses **Add files** on open. Close returns focus
to the Merge button.

The panel is wider than the Split panel (`2xl`) but keeps the same square rules,
bracket focus, and note grammar. A long list scrolls inside the modal body, not
the page. The modal fits the visual viewport above the mobile keyboard.

## CSV Dedupe

The toolbar holds **Dedupe** directly before **Split**, with the
stacked-squares icon. It opens the Dedupe panel. A Dedupe removes rows from the
Active Sheet as one Edit, so undo restores every removed row.

The panel compares all columns or chosen columns. It shows the data row count,
the duplicate row count, and the rows to keep before any change. A change to the
columns recounts. Values match on displayed text exactly; case and spaces count.
The header row is never removed, and the first row of each repeat stays. The
primary action names the count (**Remove N rows**) and is disabled for zero
duplicates, zero data rows, or zero columns. The panel reads the Whole Sheet,
not the Current View. Close returns focus to the Dedupe button.

## Accessibility and state contract

Use WCAG 2.2 AA in both modes. Focus has a visible bracket/outline. The grid has
one entry tab stop, a labelled name, correct total row/column counts, absolute
indices, and a stable logical active-cell address under virtualization. Keep
the active cell mounted or restore it when it returns. Do not focus a recycled
node by viewport index. A focus fallback must announce the row change.

Announce open/read/export phases and counts politely. Use assertive announcements
only for blocking failures. Do not announce every virtual row or search keystroke.
Debounce search by 150ms and announce only the latest result. With reduced motion,
use composed Ransom letters and stationary progress text. No table-entry motion.

The state and focus contract, the copy, and the format policies are part of this
brief. Follow the measured gates. A DOM accessibility snapshot alone is not a
screen-reader pass.
