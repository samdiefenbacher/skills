---
name: design
description: Sam's house design language for any UI he asks Claude to build or restyle, modeled on Raycast's marketing site (raycast.com/core-features/ai) — near-black canvas, white-at-opacity text hierarchy, Inter + JetBrains Mono eyebrows, glassy hairline-bordered surfaces, tactile light primary buttons, sharp small-radius cards, product-UI "window" mockups, and a single restrained red accent. Use this skill whenever Sam asks to design, style, restyle, polish, or "make it look good" for a landing page, marketing site, web app, dashboard, settings page, pricing page, component, Artifact page, or Svelte/React/HTML UI — or says "Raycast style", "dark and sleek", "premium dark UI", or "use my design skill" — unless the project already has its own established design system he wants kept.
---

# Design (Raycast-style design language)

A dark, quiet, precise aesthetic: the page is almost black, content is white at different opacities, every surface is a faint translucent layer with a hairline border and a 1px top highlight, and color shows up only as a small red accent. It should feel like a well-made native macOS app, not a template.

**Reference:** https://www.raycast.com/core-features/ai (measured Dec 2026). Borrow the *language*: tokens, spacing, materials, rhythm. **Never** copy Raycast's name, logo, product copy, screenshots, or 3D artwork into Sam's projects.

## Files in this skill

| File | Use it for |
|---|---|
| `references/tokens.css` | Drop-in CSS variables + base component classes. **Start every build by pasting or importing this.** |
| `references/components.md` | Recipes with exact values: nav, buttons, chips, cards/bento, app-window mock, command palette, kbd, segmented control, pricing, FAQ, footer, inputs, badges. |
| `references/tailwind.md` | Tailwind v3/v4 theme mapping and class recipes, for Tailwind projects (Svelte/React). |
| `assets/example.html` | A complete reference page using every pattern. Open it to see the target look; copy sections from it. |

## The eight rules

1. **Near-black canvas, never pure black or gray.** Page `#07080A`. Cards sit on it as *layers*: `rgba(255,255,255,0.02–0.05)` fills or a 137° gradient `#111214 → #0C0D0F`. No mid-gray panels.
2. **Hierarchy by white opacity, not by color.** Headings `#fff`, lead/body `rgba(255,255,255,.5)`, captions `.4`, disabled or inactive `.35`, labels `.6`. Never reach for colored text to create hierarchy.
3. **Hairlines + top highlight = material.** Surfaces get a `1px solid rgba(255,255,255,.06–.08)` border *and* an inset top highlight `inset 0 1px 0 rgba(255,255,255,.06–.15)`. This is what makes things look like glass instead of flat boxes.
4. **One accent, used sparingly.** Red `#FF6363` for eyebrow labels, one glowing "selected" element per section, and ambient art. Blue `#56C2FF` only for tiny "New" badges. Everything else is grayscale. If a screen has more than ~3 red things, remove some.
5. **Inter, medium weight, tight tracking at size.** Display headings are weight 500 (not bold) with negative letter-spacing (−0.04em at 48px, −0.025em at 32px). Body is 400. Eyebrows are JetBrains Mono, 12px, uppercase, +0.12em, red.
6. **Show the product.** Instead of stock imagery or icon grids, show real UI: a framed app window, a command palette, a list of rows, a chat bubble. These mockups *are* the illustrations. Fade them out at the edges with `mask-image`.
7. **Generous, calm rhythm.** Sections are separated by 120–170px of empty space. Content is narrow: section intros center at ~450px wide, bento grids at ~1020px, the nav at 1204px. Let it breathe.
8. **Sharp corners.** Radii stay small: 8px for the biggest cards, 6px for nav and panels, 4–5px for buttons, inputs and chips, 2–3px for rows and tags. Nothing fully round except avatars and dots. Use the `--r-*` tokens; never reintroduce 16–30px rounding.

## Workflow

1. **Check the project first.** If it already has a design system (Tailwind theme, CSS vars, component lib), map these tokens onto it rather than fighting it. If Sam wants his existing look kept, don't apply this skill.
2. **Load the tokens.** Paste `references/tokens.css` (or the Tailwind mapping) into the project's global styles. Load fonts: Inter (400/500/600) and JetBrains Mono (500) from Google Fonts or the project's font pipeline.
3. **Lay out with the page skeleton** (below), choosing sections that fit the content. Don't invent new spacing or radii; use the token scale.
4. **Build components from `references/components.md`.** Copy values exactly, especially the button and chip shadow stacks; they carry the look.
5. **Make product mockups** for the hero and feature cards from real app content (Sam's actual features, plausible data).
6. **Run the checklist** at the bottom before calling it done. When possible, screenshot the result in a browser and compare it side by side with `assets/example.html`.

## Page skeleton (marketing / landing)

```
[Floating glass nav: 1204px max, 6px radius, sticky, 12px from top]
[Hero: centered H1 48px (2 lines max) → lead 16–18px @.5 → primary button → mono fine print @.4]
[Hero visual: app window mock on dark abstract art, wide (1060–1204px), soft shadow]
[Chip row: example prompts/use-cases, first chip active]
[Bento: 2-col grid of 8px-radius cards, each = mini mockup + H3 + 1–2 line description]
[Feature section ×N: eyebrow (mono, red) → H2 32px → lead @.5; alternate centered and two-column text/visual]
[Privacy/trust: 2×2 small cards]
[Pricing: segmented toggle → 3 cards, middle one elevated + lighter gradient]
[FAQ: centered 700px column, rows with hairline dividers + chevrons]
[Ambient red diagonal glow → footer: 6 link columns + newsletter row]
```

For **apps and dashboards** (not marketing): use the same tokens, but drop the big section gaps. The app shell *is* the "window mock": 240px sidebar with 13px items (selected = `rgba(255,255,255,.1)`, radius 2–3px), toolbar row, content area on `#07080A` or the window gradient, cards at radius 5–8px. Put a command bar (⌘K/Ctrl K) at the top center. Show kbd hints next to actions.

## Type scale

| Role | Size / line-height | Weight | Tracking | Color |
|---|---|---|---|---|
| Display H1 | 48 / 1.05 | 500 | −0.04em | #fff |
| Section H2 | 32 / 1.2 | 500 | −0.025em | #fff |
| Card / feature H3 | 16 / 1.5 | 500 | −0.015em | #fff |
| Lead | 18 / 1.5 | 400 | +0.01em | .5 |
| Body | 16 / 1.5 | 400 | 0 | .5 |
| Small / card body | 14 / 1.5 | 400 | 0 | .4 |
| UI label / button | 14 / 16px | 500 | +0.2px | — |
| Row title | 14 / 20px | 500 | −0.01em | #fff |
| Meta / caption | 12 / 18px | 500 | −0.01em | .4 |
| App-chrome text | 13 / 16px | 400–500 | 0 | #fff / .6 |
| Eyebrow | 12 / 16px, **JetBrains Mono**, uppercase | 500 | +0.12em | #FF6363 |
| Price | 64 / 1 | 600 | 0 | #fff (unit in mono 14px @.4) |

On mobile (<640px): H1 36px, H2 26px, lead 16px. Keep the tracking ratios.

## Don't

- Don't use pure `#000`, flat `#1a1a1a` panels, or visible gray borders like `#333` at full opacity.
- Don't bold headings (700+). 500 is the display weight; 600 only for prices and FAQ questions.
- Don't use colorful gradients, purple/blue "AI" glows, or emoji as decoration.
- **Don't put gradients on text or UI.** No gradient-filled headings, numbers, stats, step numbers, badges, borders, or buttons. Multi-color gradient text is the #1 tell of AI-generated design. Text is solid white at a token opacity, or solid accent for one or two small things. A gradient may live in at most **one** place per page, and only in ambient art (a hero backdrop or glow), never in type or controls.
- Don't stack accents. If a project wants a second brand color, use it as a flat color in one role (e.g. the primary button), not blended with the first.
- Don't give every card the red glow. One focal glow per view.
- Don't use drop shadows on dark cards for elevation; use lighter fills plus hairlines. Big soft shadows are only for floating windows and popovers.
- Don't center long paragraphs; center only short intros (2 lines max).
- Don't use stock photos or generic illustrations; build UI mockups instead.
- Don't use Raycast's logo, name, copy, or artwork.

## Done checklist

- [ ] Body background is `#07080A`; there is no pure black or flat gray panel anywhere.
- [ ] Every text color is white at one of the token opacities (or the red/blue accent).
- [ ] Headings are weight 500 with negative tracking; eyebrows are mono, uppercase, and red.
- [ ] Cards have a hairline border, a translucent fill, and (for raised ones) a top inset highlight.
- [ ] Primary CTA is the light tactile button (`#E6E6E6`, dark text, 4-layer shadow). Only one per view.
- [ ] Red appears in ≤3 places per screen.
- [ ] No gradient text, gradient buttons, or gradient borders anywhere; at most one gradient on the page, in background art only.
- [ ] At least one real product mockup (window, palette, rows) instead of generic imagery.
- [ ] Section spacing ≥120px on desktop; content widths follow 450 / 700 / 1060 / 1204.
- [ ] Corners are sharp: no radius above 8px (except circles), using the `--r-*` tokens.
- [ ] Hover states: background/border/color transitions at 150ms; press = `translateY(1px)` at 100ms.
- [ ] Works at 375px wide: nav collapses, bento becomes 1 column, no horizontal scroll.
- [ ] Focus rings are visible: `0 0 0 2px #07080A, 0 0 0 4px rgba(255,99,99,.6)`.
- [ ] If it's a claude.ai Artifact, `artifact-design` still applies. Its light-mode requirement is met by the `[data-theme="light"]` block in `tokens.css`.
