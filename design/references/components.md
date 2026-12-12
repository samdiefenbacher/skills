# Component recipes (Synthesis)

Exact values from `assets/example.html` (Design Lab r2-01, rated **love** on every aspect). Class names match `tokens.css`. Open the example for the full markup and JS; copy from it rather than reinventing.

---

## Page skeleton (marketing / landing)

```
[Nav: sticky solid bar, bottom rule, framed 1280px: mark + wordmark | links | actions]
[Frame: 1280px with 1px left/right rules. Every section below lives inside it.]
  [Hero: tag row → huge H1 (blackletter, one accent word) | split grid 4fr copy / 8fr product shot on --s1]
  [Section ×N:  rail (index · name · … · meta)  →  sec-head (H2 left, aside right)  →  cells]
  [Stats: 4 cells, big grotesk numerals]
  [Tabs: vertical tab list 4fr | panel 8fr on --s1]
  [FAQ: 5fr intro | 7fr accordion with mono indices]
  [CTA: 7fr giant H2 | 5fr form on --s1]
[Footer: cells grid 4fr brand + 4×2fr link columns, then mono foot bar]
```

Headings are **left-aligned**. Don't center the page. Sections sit flush against each other, divided by 1px rules: rhythm comes from the rails and the grid, not from 150px of empty space.

## Rail (section opener)

40px mono strip, uppercase, `.08em` tracking, `--tx-3`. Spans separated by 1px rules:
`<div class="rail"><span class="rail-idx">02</span><span>Features</span><span class="rail-meta">6 tools</span></div>`.
The index is the only accent on the rail.

## Section head

12-col grid, `padding: var(--pad-y) var(--gut)`, bottom rule, `align-items: end`. H2 spans cols 1–7, a short paragraph or link spans 9–12. Stacks below 900px.

## Cells

`.cells` = grid with `gap: 1px; background: var(--line)`; children get `background: var(--bg)`. That draws perfect rules between cells at any column count. Hover a cell → `background: var(--s1)` (110ms). Typical: 3 feature cells, 4 stat cells, 6 logo cells.

## Feature cell

Padding `24px var(--gut) 32px`, column gap 16px: top row (mono index left, badge right) → mini UI (168px tall, 1px `--line` border, `--s1` fill, radius 2) → H3 → 14.5px body `--tx-2`. On hover the cell goes `--s1` and its mini UI flips to `--bg`.

## Buttons

| Variant | Use | Recipe |
|---|---|---|
| `.btn-primary` | Main CTA | `--tx` fill, `--ink` text, 38px, 600 14px, radius 2. Hover `#fff`. |
| `.btn-accent` | Brand CTA when the project's accent is the brand | `--accent` fill, `--on-accent` text. Use instead of primary, never next to it. |
| `.btn-secondary` | Second action | Transparent, 1px `--line-2` border. Hover **inverts**: `--tx` fill, `--ink` text. |
| `.btn-ghost` | Toolbar, tertiary | Transparent, `--tx-2`; hover `--s2`. |
| `.btn-danger` | Destructive | Accent outline + accent text; hover fills accent. |

Sizes: sm 30px, default 38px, lg 46px. Press = `translateY(1px)`. No shadows, no gradients.

## Nav

Sticky, `top: 0`, solid `--bg`, bottom rule across the full width; inner bar 60px, framed with left/right rules. Mark (22px) + wordmark (blackletter 30px) → links 14px/500 `--tx-3` (hover `--tx`) → actions pushed right (ghost "Log in" + primary). Under 880px: links hide, a 38px square menu button opens a panel of full-width rows with mono hints.

## Product mockup ("win")

1px `--line-2` border, radius 2, `--bg` fill, 13px UI text. Header **strip**: 32px, `--s1`, mono 11px `--tx-3`, three 8px **square** outlined "lights", title, right-aligned meta (live counts in accent). Inside: sidebar 172px (mono 10px section labels; selected item = `--s3` + `inset 2px 0 0 var(--accent)`), timeline blocks on `--s2`, the current block with an accent border + `inset 3px 0 0 accent`, a mono timer in accent, a command line at the bottom (`--s1`, accent prompt, blinking block caret). Put the mockup on an `--s1` stage, not on art.

## Panel header strip (`.cell-h`)

34px, `--s1`, mono uppercase label left with an accent index (`data-n`), meta right. Use it on every panel, card, code block and modal: it's the signature detail.

## Inputs & choices

`.inp`: 38px, `--bg`, 1px `--line-2`, radius 2; hover border `--tx-4`; focus border `--tx` + inset 1px ring (no glow). Error = accent border + accent help text. Checkbox/radio: 16px **squares**, checked = accent fill (radio = accent inner square). Switch: square track 38×22, square thumb, on = accent track. Segmented: `--line-2` frame, pressed = `--tx` fill with ink text. Range: 2px track, accent fill, 14×20 square thumb.

## Chips, badges, pills, status

Chip 28px outlined; pressed = accent fill. Badges are mono 10.5px uppercase: `New` = accent fill, `Beta` = outline, `Pro` = `--tx` fill. Status pills are mono with a 6px dot: done = `--tx` dot, in progress = accent dot, blocked = accent outline + hollow dot.

## Alerts, toast, modal

Alert: 1px `--line` border with a 3px left border (info `--tx-4`, ok `--tx`, warn accent); error = accent border + `--accent-wash` fill. Toast: `--s2`, 3px accent left border, the one place a soft shadow is allowed (`0 10px 30px rgba(0,0,0,.55)`), slides 8px in 120ms. Modal: `--s1`, header strip on `--bg`, `rgba(5,5,6,.82)` backdrop (no blur), mono stat row, footer with right-aligned actions.

## Table

Full-bleed in the frame. `th` = mono 11px uppercase on `--s1`; rows 14px with `--line` rules, hover `--s1`. Numbers in mono `--tx-2`. Inline bars are 6px flat rects (accent only for the winner). Foot bar in mono `--tx-3`.

## Stats

4 cells; numeral `600 clamp(48px,5.2vw,72px)` **grotesk** (not blackletter) with `-.045em` tracking and tabular figures; unit in a smaller `--tx-3` span.

## Tabs

Vertical list (4fr) beside a panel (8fr on `--s1`). Each tab: mono index + 20px/600 title + 14px line. Selected = `--s1` + `inset 3px 0 0 accent`, index in accent. Under 900px the list becomes a horizontal scroller with an accent underline.

## FAQ accordion

Grid 5fr/7fr. Rows: 40px mono index column, 17px/600 question, square plus/minus icon built from two 2px bars (minus turns accent when open). Answer indented to the text column, `--tx-2`, max 70ch.

## CTA

7fr giant H2 (`clamp(44px,6.4vw,96px)`) | 5fr form on `--s1` (46px input + button). Success state = accent-bordered box with a square accent check tile.

## Footer

Cells grid: brand column (52px wordmark + one line) and 4 link columns (mono 11px headers `--tx-4`, links 14px `--tx-2`). Foot bar below: mono 11.5px `--tx-4`, copyright left, status/legal right.

## Motion

110ms colour/background/border transitions. Press `translateY(1px)`. Functional motion only: a typed command, a live timer, a blinking caret, a toast sliding 8px. **No** scroll reveals, fades-in on load, parallax, floating, tilt or ambient loops.
