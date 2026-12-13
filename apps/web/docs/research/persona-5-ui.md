# Persona 5 and Royal UI study for Ritools

Phase 1 · Proposal for approval · Baseline `8093874`

## Summary

1. The [title] uses red for a large figure and blue for the current choice.
2. The [pause] menu puts ten commands on one diagonal against a silhouette.
3. The [item] list keeps a common edge and moves one red band.
4. The [class] dialogue keeps the lines level inside a tilted frame.
5. The [pause] labels mix case, width and serif forms within one word.
6. The [phone] frame gets depth from a second hard edge.
7. The [burst] choices use different outlines as well as different fills.
8. The [date] grid gives the selected day a separate piece of paper.
9. The [battle] gauges repeat the same two positions for each person.
10. The [launch trailer][film] lands a word in two frames. Keep that emphasis for rare events.

## Evidence and limits

Primary material includes the [Atlus gallery](https://atlus.com/atlus-titles/p5r/), [Japanese site](https://p5r.jp/), [original manual][rank] and [Royal store](https://store.steampowered.com/app/1687950/Persona_5_Royal/). Publisher images are [class], [cafe], [hp], [sp], [weak], [phone], [burst], [map] and [rank]. The trailer is the store's Launch Trailer (Unrated). Other image links are secondary captures. The [save] and [card] examples come from mod pages. Their composition and pixels describe those images only. They cannot verify original assets. No art book pages were available for verification.

The samples cover visible interface roles, not every scene, platform or effect. I decoded the original files to 8-bit RGB, counted exact pixel triples and inspected the flat fields. For thin accents I grouped saturated pixels by hue within the stated region. The [class], [cafe], [phone], [burst], [map], [hp] and [sp] frames are separate 1920 × 1080 captures. A JPEG mode is evidence of the displayed color. It cannot establish an engine constant. The plan below is my recommendation.


[class]: https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/ss_663171dc3afce8fe987e57e8659f91b69faa39bc.1920x1080.jpg?t=1783356822
[cafe]: https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/ss_ddcc016b8e5c434ccbd1a89c0157ce73acf905ae.1920x1080.jpg?t=1783356822
[hp]: https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/ss_38d09e40dd56df43a1bb083dc94e27cb1360b526.1920x1080.jpg?t=1783356822
[sp]: https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/ss_cfa96c0c9a983689b48cc679ddc63cfe373c2b9a.1920x1080.jpg?t=1783356822
[weak]: https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/ss_ed4f15d50417a60b5d4b712c8eb0ea1d8ba876bc.1920x1080.jpg?t=1783356822
[phone]: https://p5r.jp/resources/img/top/ss/royal3_sec1_ss5_4e007dbae1b656be1eef58c5d9aa55f8.jpg
[burst]: https://p5r.jp/resources/img/top/ss/royal3_sec2_ss2_b535fc906438dfbafedf6d3faa76d1bf.jpg
[map]: https://p5r.jp/resources/img/top/ss/royal3_sec3_item1_ss_059adf75a4583c492bb4125cc718a29a.jpg
[rank]: https://atlus.com/persona5/manual/ps4/img/021.jpg
[title]: https://i.imgur.com/jZcpim0.png
[pause]: https://miro.medium.com/v2/resize%3Afit%3A1400/1%2AY17fcN5SpijR55XfgQMbCA.jpeg
[item]: https://cdn-ak.f.st-hatena.com/images/fotolife/t/taru_taruman/20230601/20230601132442.jpg
[config]: https://volx.jp/wp-content/uploads/2022/10/persona-5-royal-keyboard-setting.jpg
[save]: https://images.gamebanana.com/img/ss/mods/652dd5d261b0e.jpg
[shop]: https://livedoor.blogimg.jp/west_and_east/imgs/d/c/dc57efbb.jpg
[stats]: https://rpgoverload.com/wp-content/uploads/2022/11/persona-5-social-stat-levels-1024x576.jpg
[date]: https://assets.st-note.com/img/1695645180501-AhDCqOYfUR.jpg
[battle]: https://assets.st-note.com/production/uploads/images/18366431/6ce4159dd7ae4a1f4144997af46d5330.jpg
[blue]: https://image.jeuxvideo.com/medias-md/158481/1584809916-2147-capture-d-ecran.jpg
[bond]: https://www.ggrecon.com/media/juioo0v1/persona-5-royal-confidant-guide-prison-master-igor-fool-1.jpg
[wait]: https://i.kinja-img.com/gawker-media/image/upload/t_original/hztcnioeanhhk0hpny2r.gif
[result]: https://stat.ameba.jp/user_images/20221022/19/amamiyasouta1211/99/a3/j/o0954056515192030620.jpg
[card]: https://gamebanana.com/mods/embeddables/410067?variant=sd_image
[film]: https://video.akamai.steamstatic.com/store_trailers/1687950/506609/4ee1371464ce2149f69f89c36b9f906e369db2f1/1750725763/dash_h264.mpd?t=1722428147

## 1. Color and contrast

Names with ref- are samples only. Count means linked captures that contain this exact RGB in the sample, not independent publishers. Test ink is a contrast test, not necessarily the original foreground. See the [WCAG formula](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio).

| Study token | RGB | Role and sample | Count | Test ink | Ratio |
|---|---|---|---:|---|---:|
| ref-black | #000000 | Panel [class] [cafe] [phone] [burst] | 4 | #FFFFFF | 21.00:1 |
| ref-white | #FFFFFF | Letter and contour [class] [cafe] [phone] [burst] | 4 | #000000 | 21.00:1 |
| ref-red | #FE0000 | Item cursor [item] and burst fill [blue] | 2 | #000000 | 5.21:1 |
| ref-field | #D70000 | Title silhouette [title] | 1 | #FFFFFF | 5.40:1 |
| ref-phone | #D00000 | Message field [phone] | 1 | #FFFFFF | 5.70:1 |
| ref-choice | #FA0001 | Active spike [burst] | 1 | #000000 | 5.07:1 |
| ref-map | #F00001 | Map slash [map] | 1 | #000000 | 4.71:1 |
| ref-setting | #FE0024 | Active line [config] | 1 | #000000 | 5.24:1 |
| ref-save | #F60100 | Save row [save] | 1 | #000000 | 4.92:1 |
| ref-cursor | #0060FF | Active title command [title] | 1 | #FFFFFF | 5.10:1 |
| ref-fringe | #08E5FF | Right edge of first entry [pause] | 1 | #000000 | 13.66:1 |
| ref-room | #242E73 | Left curtain below chain [blue] | 1 | #FFFFFF | 12.26:1 |
| ref-rank | #FFFF08 | Rank art in lower middle inset [rank] | 1 | #000000 | 19.56:1 |
| ref-bond | #6A0004 | Red field behind rank panel [bond] | 1 | #FFFFFF | 13.01:1 |
| ref-stat | #FDA702 | Center star [stats] | 1 | #000000 | 10.70:1 |
| ref-shop | #F3FF09 | Active price row [shop] | 1 | #000000 | 19.12:1 |
| ref-sunday | #8E0000 | Left date column [date] | 1 | #FFFFFF | 9.77:1 |
| ref-saturday | #01868F | Right date column [date] | 1 | #000000 | 4.81:1 |
| ref-hp | #66FFED | Lower right gauge [hp] | 1 | #000000 | 17.09:1 |
| ref-sp | #FF64FF | Lower right gauge [hp] | 1 | #000000 | 8.52:1 |
| ref-impact | #FF5D00 | Impact field [weak] | 1 | #000000 | 6.82:1 |

The [phone], [burst] and [map] reds differ even within one publisher gallery. In [pause], white letters sit on black scraps beside red. In [item], black letters sit on white and the red band cuts through the list. In [save], white on red competes with black on white. In [date], red on a near-black field makes the Sundays hard to read. Even the gauge samples shift from cyan and pink to #77FADB and #F86AE2 in [sp] (one frame each, lower right). Do not use a single sampled red as a global replacement.

**Proposed pairs.** Keep the [current tokens](../../DESIGN.md#colors). White on #FE0000 gives 4.03:1. White on Poster Red #D7001A gives 5.38:1. Ink #0B0B0B on Poster Red gives 3.66:1, so reserve that pair for large marks. Text Red #B80016 on Paper #F6F4EF gives 6.26:1. Dark Text Red #FF5468 on Carbon #161514 gives 5.84:1 and on Ink gives 6.30:1. Ink on Paper gives 17.91:1. Keep red for action. Keep danger separate. Borrow the shape of the yellow [shop] marker without adding a second meaning to warning.

## 2. Type by role

[Famitsu's CEDEC report](https://www.famitsu.com/news/201711/13145540.html) (secondary) describes early choices of color, logo and type. It does not identify a font file. [FindFont](https://www.findfont.co/famous-fonts/persona-5-font) (secondary) reports conflicting Arial and Futura matches. Neither proves a license or an identity. The following matches are visual choices. Sizes are bytes on disk in [public/fonts](../../public/fonts/). See the [five license files](../../public/fonts/licenses/).

| Game role | Original face or visible form | Open match | License | WOFF2 bytes | Decision |
|---|---|---|---|---:|---|
| Logo in [trailer][film] | Unverified, heavy inclined mark | Anton for narrow capitals | SIL OFL | 18,612 | Keep the Ritools wordmark |
| Commands [battle] | Unverified, heavy condensed sans | Anton for display, Archivo bold for actions | SIL OFL | 18,612 / 90,104 | Keep both |
| Dialogue [class] | Unverified, broad upright text | Archivo at normal width | SIL OFL | 90,104 | Keep for reading |
| Amounts [pause] | Unverified, narrow emphatic figures | Martian Mono at 75% width | SIL OFL | 38,492 | Keep aligned columns |
| Dates [date] | Unverified, very heavy block digits | Anton for visual comparison, Martian Mono for actual digits | SIL OFL | 18,612 / 38,492 | Keep one numeral face |
| Cut letters [pause] | Unverified, thick slabs and fine serifs beside sans | Alfa Slab One and Abril Fatface with Anton and Archivo | SIL OFL | 19,052 / 13,156 plus shared files | Keep all four |

Add and remove no faces. Incremental transfer is 0 bytes. Preserve the [card painter's font mapping](../../src/core/libs/brand/faces.ts).

## 3. Letter construction

In [pause] at 600 px wide, the initial C of Confidant is about 20 px high and nearby small letters are about 12 px. The top of Skill falls about 7 px across 90 px (4°). Individual capitals lean in opposite directions. From the stems of the first S and final L the apparent range is roughly −10° to +10° (visual estimate, ±5°, including the glyph slant). The white forms share a broken black contour. The active word has red and cyan edges. The [trailer][film] at 16.7 s also puts black letters on gold and white on black, with different baselines.

[Ransom](../../src/core/components/ui/ransom.tsx) already supplies accessible plain text, hidden visual chips, word fit and assembly. [cutWords](../../src/core/libs/ransom-cut.ts) supplies mixed case, four faces at 0.86–1.06 em, four stocks, cuts, baseline shifts and −4°/0°/+4° tilt. Keep the seed and pinned names. Try one shared 2 px backing along a short name, with a single 8° accent chip per word at most. Reserve space in [both renderers](../../src/core/libs/brand/ransom-layout.ts). Never outline the counters of small letters. Remove the backing first if a word does not fit.

## 4. Shapes and angles

Measurements use 600 px wide copies, origin at top left. Take atan(rise/run), rounded to the nearest degree. Allow about 2° for irregular edges.

| Reference | Endpoints in px | Angle from horizontal |
|---|---|---:|
| [class] top dialogue edge | (200,267) to (480,237) | −6° |
| [date] note edge | (354,166) to (527,136) | −10° |
| [battle] level strip | (18,55) to (226,11) | −12° |
| [battle] upper command direction | (83,176) to (129,201) | +29° |

The [battle] strip has parallel long edges and cut ends. The [blue] chains run behind irregular spikes. [Pause][pause] uses dots in hair, repeated stripes inside stars, torn changes of direction and a solid hand. The [map] uses long opposing wedges. These examples exceed the [two angles](../../DESIGN.md#shapes). Keep 4° tilt and 16° from vertical for cuts. Add 8° as a compromise for display frames. Allow free vertices only inside decorative bursts. Use small CSS patterns on the outer field, clear of text and chart proof marks.

## 5. Depth

In [class], a thin white contour separates the black bubble from the scene. A white speaker label crosses the contour. In [phone], the white paper extends beyond black on one side. In [pause], the hand covers the backdrop and the type covers the hand. Reproduce this order with an isolated wrapper, an inert backing at (2,2) px or (4,4) px for posters, a solid face and live text. Use an opposite-color edge on ink. Clip only decoration. Leave the focus bracket above all layers. No blur, simulated light or change to hit bounds.

## 6. Composition

In [pause] the list starts near x=250 and ends near x=175 at 600 px width. The right half carries cropped oversized type. In [class] the text starts near x=212 while the date stays in the top left. In [shop] prices share a right edge. Use a large cropped decorative duplicate only on posters. Keep the actual heading intact. At 390 px remove the duplicate and put the action below the heading. At 1440 px allow the decoration to cross an empty margin. Preserve the [Component Catalog grid](../../.impeccable/surfaces/src-master-design.md) and the [Tool Catalog](../../GLOSSARY.md) reading order.

## 7. Screen mapping and gap analysis

The current column follows [DESIGN.md](../../DESIGN.md), [global CSS](../../src/core/styles/globals.css), the [component barrel](../../src/core/components/ui/index.ts) and the [development catalog](../../src/master-design/registry.ts). I checked the running [Component Catalog](../../src/routes/master-design.tsx) and its 11 Category headings. The last column specifies Ritools behavior.

| Area | Current | Game evidence | Decision and reason |
|---|---|---|---|
| Color | Warm paper, carbon, two reds | [title] changes cursor hue | Keep pairs. Invert the face to show priority. |
| Type | Five families | [class] separates display and reading | Keep all. Weight and width give enough contrast. |
| Ransom | Separate seeded chips | [pause] common contour | Add a backing to join short names. |
| Shapes | Square rules and tabs | [burst] spikes, [phone] stepped edges | Add a cut to the tab and one burst on a poster to mark the result. |
| Angles | 4° and 16° | [date] near 10° | Add 8° for display only to limit variation. |
| Depth | Rules and fields | [class] stacked plates | Add hard offsets for hierarchy. |
| Layout | Equal cells | [pause] asymmetric list | Keep cells. Change only empty margins to preserve scanning. |
| Motion | 280 ms drop, 340 ms slam | [film] rapid landing | Shorten repeated entry to reduce delay. |
| Main and pause | Navbar rail, sidebar, ruled menus | [title] horizontal choices, [pause] descending stack | Change navbar and sidebar active edge. Give menu and list box one cut cursor without moving rows. |
| Cursor | Bracket, foot and strike | [item] full band | Add a wedge on hover, retain focus corners, show selected check and foot, collapse backing on press. Separate simultaneous states. |
| Speech | Square tab and ruled notes | [class] speaker tab and tail | Change popover and tooltip tab ends. Give toast and note a flat title strip so the message stays level. |
| Confirm and system | Framed overlay | [blue] separate choices, [save] system band | Change dialog and modal title edge, sheet and drawer leading plate. Keep actions in DOM order and return focus. |
| Dates | Segments, grid and invalid outline | [class] weather chip, [date] torn marker | Add a static header chip to calendar and date picker. Keep date field level and hollow invalid days distinct. |
| Stats and ranks | Patterned radar and numeric measures | [stats] five axes, [rank] step, [bond] rank number | Keep radar chart marks. Add a fixed endpoint to meter and progress bar, use tracker segments for steps. Preserve a text value. |
| Commands | Toolbar and joined buttons | [battle] rays and paired gauges | Keep toolbar and button group linear for keyboard use. Cut the active edge. Label progress bar and meter separately. |
| Shop | Cell rules and row foot | [shop] price band, [item] icon column | Keep table values aligned. Give grid list a leading marker, tag group a check and badge an inverse edge. |
| Waiting and outcome | Loader, skeleton and local poster | [wait] repeated silhouette, [card] emblem, [result] totals | Change loader to an original moving cut. Keep skeleton still. Give 404, error, empty and offline pages one large mark and clear recovery text. |
| Settings | Individual state marks | [config] aligned values and one active band | Keep switch position, checkbox tick, radio dot and slider thumb. Use an inset marker on select and tabs to show current choice. |

## 8. Motion

In the [30 fps launch trailer][film], count frames from 16.000 s, starting at zero. The second word enters at frame 4 and fits at 6. The lower word enters at 18 and fits at 20. Both changes take about 67 ms (±33 ms). At frame 34 the color edges split. The same [trailer][film] shows an in-game result. Starting at 33.800 s, the yellow baseball banner appears at frame 15, grows from about 60 to 98 px in a 155 px wide copy by frame 21 and returns to about 76 px by frame 23. That gives about 200 ms of growth and 67 ms of recoil. The peak is about 1.29 times the settled width. Use much less movement for a Tool. In the battle shot starting at 26.600 s, the white impact appears at frame 11 and clears by frame 20, about 300 ms. Avoid this flash entirely.

The secondary [loading GIF][wait] has 15 frames at 30 ms each, or 450 ms per loop. These are media timings. The clips do not establish cursor, shake, wipe or shard timing or the original easing curves. In the [translated staff interview](https://personacentral.com/persona-5-interview-ui-design-sound-music/), the team describes animation per entry and immediate menu response.

| Motion | Proposed duration and curve | Use |
|---|---|---|
| Cursor snap | Immediate state, 80 ms ease-out for a 2 px settling move | Follow the current row. Cancel on the next key. |
| Press and release | 60 ms linear down, 90 ms ease-out back | Move the face toward the backing. Keep the target still. |
| Panel | 160 ms cubic-bezier(0.16,1,0.3,1), 100 ms ease-in exit | Move 6 px. Focus does not wait. |
| Slam and overshoot | 220 ms ease-out, scale 1.06 to 0.99 at 75% to 1 | Once on a large success mark. |
| Slash wipe | 180 ms ease-out | Translate a pre-cut decorative strip once on a poster. |
| Shake, flying shards and repeated color splits | 0 ms | Exclude. They interrupt reading and can obscure errors. |

Only transform and opacity may animate. Remove existing color and shadow transitions in affected [utilities](../../src/core/styles/globals.css). Under reduced motion render the final state immediately, including the loader and off-screen names.

## 9. Sound and action feedback

[Atlus sound staff](https://game.criware.jp/interview/persona5/) describe how they processed recordings and library effects. The [menu interview](https://personacentral.com/persona-5-interview-ui-design-sound-music/) describes the response to opening a menu. I could not isolate an original sound for each input in the mixed trailer. This mapping specifies visual feedback only. Add no audio or haptics.

| Action | Visible reference | Silent response |
|---|---|---|
| Open or dismiss | [phone] framed overlay | Reveal the plate or restore the trigger bracket. |
| Move | [item] cursor band | Put the wedge at the new row immediately. |
| Choose or confirm | [config] current value | Depress the face and leave a check beside the value. |
| Reject | [blue] dim options | Show the reason beside the hollow control. Keep focus visible. |
| Wait or finish | [wait] loop and [result] totals | Show a status label, then a fixed total and success mark. |

## 10. Accessibility risks

Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) for conformance. The project adds stricter requirements for touch, motion and labels.

| Risk | Check and correction |
|---|---|
| Low contrast on [date] and [item] | [1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum) and [1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast). Test normal text ≥4.5:1 and large text, essential edges and marks ≥3:1 on every ground. |
| Hue alone in gauges | [1.4.1](https://www.w3.org/TR/WCAG22/#use-of-color). Pair labels, lengths and patterns. Keep a double edge for invalid, strike and disabled semantics for disabled. |
| Small or slanted controls | [2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum) generally requires 24 CSS px with exceptions. Use 44 × 44 px targets. Rotate decoration only. |
| Clipped words or hidden focus | [1.4.10](https://www.w3.org/TR/WCAG22/#reflow), [2.4.7](https://www.w3.org/TR/WCAG22/#focus-visible), [2.4.11](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum). Check 320 CSS px, zoom and both Locales. Wrap labels. Keep a solid forced-colors outline and scroll focused rows into view. |
| Flash, shake or endless loops | [2.3.1](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold) and [2.2.2](https://www.w3.org/TR/WCAG22/#pause-stop-hide). Use zero flashes. Stop decorative loops within five seconds and retain the status text. |
| Visual order conflicts with keys | [2.1.1](https://www.w3.org/TR/WCAG22/#keyboard) and [4.1.3](https://www.w3.org/TR/WCAG22/#status-messages). Keep React Aria roles, labels, keyboard handling, selection, focus return and live status. Test arrows and Escape as well as Tab. |

## Proposed rule text

Only these [named rules](../../DESIGN.md) need edits. Update each in the first batch that uses it.

- **The Two Angles Rule → The Display Angle Rule** (batch 1). “Use 4° for a tilt and 16° from vertical for a slash. Use 8° only for display frames and accent chips. Burst vertices and icon paths can use other angles. Keep controls and reading text level.”
- **The Print Has No Lift Rule** (batch 1). “Separate surfaces with a rule or a field. A primary action, a heading or an overlay may have one solid 2 px backing. A poster may use 4 px. Keep the backing flat and clear of focus. Do not use shadows or blur.”
- **The Ransom Rule** (batch 2). “Keep cut letters for Component Entry titles, Category headings, Tool names, drawer titles and Squeeze outcome words at poster scale only. Keep Batch outcomes in Group Label with status ink. Use plain Heading for dialog and sheet titles. Keep labels, inputs, numbers and body text plain. A word may have one 8° chip and a shared contour. Omit the contour if it prevents fit. Keep the plain name available to assistive technology.”
- **The Local Poster Rule** (batch 8). “Keep the zero and the 16° bar. Allow one burst behind the zero. Let the message wrap. Keep the recovery action outside the decoration.”

Keep the Own-Hue, Two-Reds, Ground, Same Cut, Strict Grid, Inside Bracket and all other rules. Update the family index and diagonal prohibition with batch 1. Keep square tabs without triangle arrows. Preserve every chart pattern.

## Color modes

Keep light and dark modes and the current user preference. Use Paper and Ink for long work in light mode, Carbon and Paper in dark mode. Keep the red and ink grounds independent of the mode. On red use white words and a white marker with a dark inner edge. On ink use Paper words and dark-mode Text Red for emphasis. Give portalled content its own explicit surface. Verify [ground overrides](../../src/core/styles/globals.css) before changing them. This keeps the same identity on posters and leaves dense Tools calm.

## Phase 2 batches

One commit per batch. Paths start at `apps/web`. Component stems refer to `src/core/components/ui/*.tsx` unless specified. Check callers in `src/features` and `src/routes` first. Keep exports, props and variants. Use CSS and original SVG geometry only. No new UI dependency or game assets.

1. **Foundations** — `DESIGN.md` and `src/core/styles/globals.css`. Add the display angle, 2/4 px backings, motion variables and reduced-motion overrides. Keep the fonts, type scale and accessible color pairs.
2. **Names** — `ransom`, `heading`, `brand-wordmark`, `masthead`, `src/core/libs/ransom-cut.ts` and `src/core/libs/brand/ransom-layout.ts`. Check their unit tests and the SVG output for deterministic fit.
3. **Actions** — `button`, `button-group`, `toggle`, `toggle-group`, `link` and `toolbar`. Check focus with selected and pressed together.
4. **Inputs** — `field`, `text-field`, `input`, `textarea`, `search-field`, `number-field`, `select`, `native-select`, `combo-box`, `multiple-select`, `tag-field`, `checkbox`, `radio`, `switch`, `slider`, `choice-box`, `input-otp` and `color-*`. Preserve native editing and invalid marks.
5. **Navigation** — `navbar`, `sidebar`, `breadcrumbs`, `tabs`, `tab-strip.ts`, `pagination`, `menu`, `dropdown`, `context-menu` and `command-menu`. Check pointer and keyboard cursors separately.
6. **Overlays and feedback** — `dialog`, `modal`, `sheet`, `drawer`, `popover`, `tooltip`, `note`, `src/features/toast/components/app-toaster.tsx`, `loader`, `skeleton`, `progress-bar`, `progress-circle` and `meter`.
7. **Data** — `card`, `table`, `grid-list`, `list-box`, `tree`, `badge`, `tag-group`, `avatar`, `description-list`, `leaderboard`, `tracker`, `calendar`, `range-calendar`, `date-*`, `time-field`, `bar-list`, `chart` and `*-chart`. Verify fixed value columns and legends.
8. **Shell and posters** — `src/core/providers/router/fallbacks.tsx`, `src/core/components/shell/app-shell.tsx`, `src/routes/__root.tsx`, `src/core/styles/globals.css`, empty views in `table` and `grid-list`, and `public/offline.html`. Check recovery without network access.
9. **Documentation** — Reconcile `DESIGN.md`, `.impeccable/surfaces/src-master-design.md`, `src-routes-index-tsx.md` and affected `src-features-*.md` notes in that directory with the final catalog.

Before edits save baseline captures outside Git. After each batch run `bun run typecheck` and `bun run test:unit` in the app, `bun run lint` at root and relevant [Playwright suites](../../e2e/). Verify changed entries at 390 and 1440 px, both modes, both special grounds, both Locales, reduced motion and keyboard focus. Fix failures before proceeding. Explain intentional test changes in the commit. At completion repeat captures, check the Tool Catalog, all ten Tool routes and offline page, then run `bun run build` and check the main chunk against 2 MiB. Keep the [catalog lazy](../../src/routes/master-design.tsx).

## Open questions

1. Approve the four rule edits, including the 8° display exception and the poster burst?
2. Keep both modes, all five fonts and the current accessible red pairs as proposed?
3. Limit the one-time slam to large success marks, or use static results everywhere?

