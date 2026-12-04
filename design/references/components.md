# Component recipes

Exact values measured from raycast.com/core-features/ai. Class names refer to `tokens.css`. Each recipe lists the parts that carry the look; keep those values unless there's a reason to change them.

---

## Floating glass nav

- Sticky, `top: 12px`, centered, `max-width: 1204px`, height ~60–76px, `padding: 16px 32px` (16px 16px on mobile).
- Background `var(--panel-glass)` + `backdrop-filter: blur(5px)` (use 12px when content scrolls under it).
- `border: 1px solid var(--line)`, `border-radius: 16px`, `box-shadow: var(--hl-top-strong)`.
- Left: logo mark (20px) + wordmark at 15px/600. Center: links at 14px/400, `var(--text-body)`, hover `#fff`, gap 28px. Right: "Log in" text link + **one** `.btn-primary` (36px tall, with a platform icon if relevant).
- Mobile (<860px): hide center links and show a 36px `.btn-ghost` menu button that opens a full-width sheet with the same glass material.

## Buttons

| Variant | Use | Recipe |
|---|---|---|
| `.btn-primary` | The one main CTA per view | `#E6E6E6` bg, `#2F3031` text, radius 8, 8×12 padding, 14/500 +0.2px, 4-layer `--shadow-btn-primary` (dark outer ring, soft white glow, inner bottom shade, inner top white highlight). Hover → `#fff`. |
| `.btn-secondary` | Secondary CTA, pricing card buttons | Vertical gradient `rgba(255,255,255,.03) → .1`, white text, `--shadow-btn-secondary` (1px white-25% ring + inner highlights). Full-width inside cards. |
| `.btn-ghost` | Inline "Explore ↗", "Documentation ↗" | `rgba(255,255,255,.1)` bg, radius 8, 6×8 padding, 30px tall, 14/400, trailing `↗` for external links or `→` for internal ones. |
| Text link | "See all supported models ↗", "Learn more →" | 14/500, `var(--text-label)` → `#fff` on hover, arrow glyph after a thin space. |

Press state for all: `transform: translateY(1px)` over 100ms.

## Chips (prompt / use-case pills)

- `.chip`: 30px tall, radius 10, padding `1px 10px 1px 6px`, 14/400.
- Leading 16px app icon in a 4px-radius square.
- Inactive: transparent, text `.35`, hairline via `--shadow-chip`. Active: `rgba(255,255,255,.07)`, text `.9`.
- Lay them out in a wrapping row, gap 8px, centered under the hero visual. Clicking one swaps the mockup above it.

## Bento feature cards

- 2-column grid, gap 30px (16px on mobile), max width 1020–1060px.
- `.card`: `rgba(255,255,255,.02)` fill, radius **30px**, padding 24px, very faint border `rgba(255,255,255,.04)`.
- Structure: text first (`.h3` + `.small` description, max 2 lines), then a mini-mockup that bleeds toward the bottom edge and fades out with `.fade-bottom`. Or put the mockup on top and the text at the bottom (alternate between cards).
- Mockup ideas: a file tree in a 10px-radius inner panel (`rgba(255,255,255,.02)` + border `.08`); a stack of `.row`s (scheduled tasks: title 14/500 + meta 12/500 @.4, 30px icon tile); a grid of small agent/persona pills (`rgba(255,255,255,.024)`, radius 10, padding 6/10/6/6, 12/500 title + 11/400 subtitle @.4), with the outer ones faded.
- Cards vary in height. Pair a tall card with two short ones for rhythm.

## App-window mockup (hero)

- Outer "desktop": a wide frame (1060–1204px) with dark abstract art behind it (see *Ambient art*), radius 12, `overflow: hidden`, optional 30px taskbar strip at the bottom (`rgba(0,0,0,.55)`, clock text 11px).
- Window: `.window` (`linear-gradient(rgba(38,38,38,.96), rgba(30,30,30,.96))`, radius 8, `--shadow-window`), ~1020×600 on desktop.
- Title bar 36px: three 14px icon buttons at left (@.5), centered or left-aligned title 13/500, right-side model or status label 12px @.5.
- Sidebar 240px: group labels 13/500 @.6 with a 14px folder icon; items 13/400 white, 32px tall, radius 4, selected `rgba(255,255,255,.1)`; date group headers 11px @.4.
- Content: user message is a right-aligned bubble (`rgba(255,255,255,.05)`, radius 14, padding 6×12, 14px) with inline **mention tags** (`rgba(255,255,255,.1)`, radius 4.76, 12px, leading 12px icon). Assistant status lines are 14px @.4 with a tiny count badge. "Thinking…" is @.33.
- Composer: 40px bar pinned 8px from the bottom, `#333` + subtle top-to-bottom gradient, radius 4, placeholder "Ask anything, @ tools, or / for commands…" @.4, leading `+` and trailing mic icon.

## Command palette

- Width 430–640px, `.window` material, radius 12.
- Search row 56px: 18px/350-weight input text, placeholder @.4, left icon, right "Action ⇥" hint with `.kbd`.
- Section label 11px @.6 ("Suggestions", "Commands").
- Rows 38px: 20px icon tile (radius 5), title 13/500 white + subtitle 13/400 @.5, right-aligned type label 12px @.5. Selected row `rgba(255,255,255,.1)`, radius 4–8.
- Footer bar 40px, top hairline: left icon, right "Open Command ↵ | Actions Ctrl K" using `.kbd`.
- The list fades at the bottom (`.fade-bottom`) when it's used as an illustration.

## Kbd

`.kbd`: 20×20 minimum, radius 6, inset 1px ring `rgba(255,255,255,.2)`, 11px @.6. Group keys with 4px gap: `Ctrl` `K`. Use ⌘ on macOS-facing copy and Ctrl on Windows-facing copy.

## Section header

```html
<div class="intro">
  <span class="eyebrow">Quick AI</span>
  <h2 class="h2">Ask anything, anytime, anywhere</h2>
  <p class="lead">One or two short lines. Never three.</p>
</div>
```

Two-column variant: left column (max 450px) holds eyebrow + H2 + lead + 2–3 sub-features (`.h3` 15px + `.small`) + a text link. Right column holds the mockup. Alternate sides between sections.

## Icon tile grid (integrations / models)

- 3×3 (or 5×5 with faded outer ring) of 80px tiles, gap 16px, radius 25%.
- Tile: `rgba(49,49,49,.1)` + `--shadow-tile`; monochrome logo at 36px, `rgba(255,255,255,.6)`.
- The **center** tile is the focal one: `--shadow-tile-focus` (red outer glow + red inner glow), logo pure white.
- Fade the edges with a radial mask: `mask-image: radial-gradient(closest-side, #000 60%, transparent)`.

## Small trust/feature cards (2×2)

`.card` at radius 16, padding 20px, `.h3` 15px + `.small`. Equal-height rows, gap 16–20px. Follow with a centered text link ("Learn more about … →").

## Pricing

- Optional segmented toggle on top: pill container `rgba(255,255,255,.04)`, border `.06`, padding 4 (or a 62px tall dark-gradient toggle with radius 31 for a hero-style toggle). Discount badge: white pill, dark text, 11px/600 ("-20%").
- 3 columns inside a `.panel` (radius 16, border `#2F3031`). The **middle** card is a `.panel-raised` that sticks out 10px above and below the row, padding 48×32.
- Card: name 20/600, tagline 14/500 `#9C9C9D`, tier switcher (`.segmented`), price `64px/600` + unit `/ month` in mono 13px @.4, strikethrough old price `#6A6B6C`, then a full-width button (primary only in the featured card, secondary elsewhere).
- Feature list: 14px rows with a 14px circle-check icon @.5, title 14/500 white, description 14/400 @.5, "New" `.badge-new` inline.
- Enterprise strip below: a wide `.panel` split into a feature-list area and a right block with "Custom Pricing" 22/600 + a secondary button.

## FAQ

- Header: centered H2 at 20/500 + subtitle at 20/500 `#6A6B6C` directly below (no gap).
- Column max 700px, rows separated by `1px solid var(--line)`, padding 20px 0.
- Question 16/600 white; chevron 14px @.6 at right, rotates 180° over 180ms when open.
- Answer 15/400 @.5, line-height 22px; links inside are `#78787C` with underline.
- Use `<details>/<summary>` with `summary::-webkit-details-marker{display:none}`.

## Ambient art & glows

- **Hero backdrop:** dark, glossy, abstract shapes (diagonal glass shards, chrome ribbons) in near-black with a few red highlights. Without a 3D render, fake it with CSS: stacked `linear-gradient(115deg, transparent 40%, rgba(255,60,60,.55) 50%, transparent 60%)` strips on `#07080A`, blurred 1–2px, plus a `radial-gradient(60% 50% at 50% 0%, rgba(255,255,255,.06), transparent)` sheen.
- **Pre-footer glow:** 4–5 parallel diagonal red streaks centered above the footer divider, fading upward, about 400×120px. This is the page's sign-off.
- **Focal glow:** `0 0 100px 20px rgba(255,73,57,.25)`. One per section at most.

## Footer

- Top border `1px solid var(--line)` full-bleed.
- 6 columns (2 on mobile), column header 14/500 white, links 14/400 @.5 with 12px row gap, hover `#fff`, external links get a small `↗`.
- Bottom row, separated by a hairline: "Subscribe to our newsletter." 14/500 + 14px @.5 description at left; `.input` (email) + `.btn-secondary` "Subscribe" at right, with 11px @.4 consent text below.

## Inputs & forms

`.input`: 42px, radius 8, `rgba(255,255,255,.05)` fill, border `.05` (hover `.08`), focus = `--focus-ring`. Labels 13/500 @.6, 6px above. Help text 12px @.4. A solid light input (`rgba(255,255,255,.9)` with dark text) works as a submit button inside a form row.

## Badges & tags

- "New": `.badge-new` (blue `#56C2FF`, 10/500).
- Mention tag (inside chat): `rgba(255,255,255,.1)`, radius 4.76, 0×4 padding, 12px, leading app icon.
- Count bubble: 14px circle, `rgba(255,255,255,.1)`, 10px @.6.

## Motion

- Hover: color, background, and border over 150ms. Shadow over 200ms ease-in-out.
- Press: `translateY(1px)` over 100ms.
- Section reveal: `.reveal`, opacity plus 12px rise over 300ms ease-out, triggered by IntersectionObserver at 15%.
- Demo mockups: type the prompt character by character (~35ms/char), then show status lines one at a time (400–700ms apart). Loop or swap when a chip is clicked.
- Respect `prefers-reduced-motion` (tokens.css already does).
