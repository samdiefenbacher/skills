---
name: design
description: Sam's house design language for any UI he asks Claude to build or restyle. "Synthesis" style, chosen through two rounds of his Design Lab ratings — near-black canvas, warm off-white text at opacities, a heavy blackletter display face (Grenze Gotisch) for wordmark/H1/H2 with Hanken Grotesk + Fragment Mono, a ruled-grid layout with mono section rails, flat 1px-bordered panels with mono header strips, 2px corners, ONE solid accent (ember by default), snappy functional motion, dark only, and zero glow, gradients or frosted glass. Includes Console (dense app) and Foundry (industrial) modes plus palette/voice presets. Use this skill whenever Sam asks to design, style, restyle, polish, or "make it look good" for a landing page, marketing or company site, web app, dashboard, settings page, pricing page, component, Artifact page, or Svelte/React/HTML UI — or says "use my design skill" / "my style" — unless the project already has its own established design system he wants kept.
---

# Design (Synthesis)

A dark, flat, engineered look with a bit of gothic attitude. The page is a framed 1280px sheet divided into cells by 1px rules. Each section opens with a mono "rail" (`02 · FEATURES · … · 6 tools`). Headlines are huge, bold blackletter; everything else is a clean grotesk with mono labels. Surfaces are flat fills with 1px borders and a mono header strip. One hot accent appears as **solid** colour (a word, an index, a status dot, a selected state). Never as light.

This replaced the earlier Raycast-style skill in Dec 2026, after Design Lab rounds 1–2 (`../design-lab/FINDINGS.md`). Sam rated Synthesis **love** on every aspect.

## Files

| File | Use it for |
|---|---|
| `references/tokens.css` | Variables, palette + voice presets, base, type, frame/rail/cells, buttons, nav, panels, controls. **Start every build here.** |
| `references/components.md` | Recipes with exact values: page skeleton, rail, section head, cells, buttons, nav, mockup window, inputs, chips/badges, alerts/toast/modal, table, stats, tabs, FAQ, CTA, footer, motion. |
| `references/modes.md` | Console (dense app mode), Foundry (industrial mode), Hexed voice, Fogbound (resume), and what was rejected. |
| `references/tailwind.md` | Tailwind v3/v4 theme mapping and class recipes. |
| `assets/example.html` | The base, fully built (r2-01). Open it to see the target and copy sections from it. |
| `assets/console.html`, `assets/foundry.html`, `assets/hexed.html` | Reference builds for the modes. |

## The rules

1. **Dark only.** `--bg #0A0A0B`, surfaces step up flatly (`#131315`, `#18181B`, `#202024`). Text is `#F4F1EC` at .74 / .52 / .32. Sam rejected light themes (round 2: "no"). Only add a light block where a platform forces one (Artifacts), and keep dark as the default.
2. **No glow, no gradients, no frosted glass. Anywhere.** "I hate glow so much." "Feels so AI." No `box-shadow` glows, no gradient fills or text, no `backdrop-filter`, no aurora/mesh backgrounds, no decorative noise. The only soft shadow allowed is under a floating toast, menu or modal.
3. **One accent, solid.** Ember `#E5432F` by default. It marks the section index, one word of the H1, live/active states, the selected item's inset bar, status dots, chart highlights. Hover/active on neutrals is **inversion** (off-white fill, ink text), not colour.
4. **Blackletter carries the headlines.** Grenze Gotisch 700 for the wordmark, H1 (`clamp(50px,10.4vw,152px)/.86`) and H2 (`clamp(40px,5.4vw,76px)/.92`). Everything else is Hanken Grotesk (body 15px/1.6, H3 600 18px) and Fragment Mono (labels 11px uppercase +.08em). Blackletter is all-in or out: using it as a one-word garnish over a condensed grotesk was rated "no".
5. **Ruled grid, left-aligned.** A 1280px frame with left/right rules; sections divided by 1px rules; content in `.cells` (1px gaps on a `--line` background). Section = rail → sec-head (H2 cols 1–7, aside 9–12) → cells. No centered hero-plus-bento skeleton, no giant empty gaps.
6. **Flat panels with mono header strips.** Every card, mockup, code block and modal: 1px border, flat fill, a 32–34px `--s1` strip with mono text on top. Mockup "traffic lights" are 8px outlined squares.
7. **Sharp.** `--r: 2px` everywhere. Checkboxes, radios, switch thumbs, range thumbs and "lights" are squares. Circles only for avatars and status dots.
8. **Snappy, functional motion.** 110ms colour/border/background transitions, press = `translateY(1px)`. Motion has to mean something: a typed command, a live timer, a blinking caret, a toast sliding 8px. No scroll reveals, load fades, parallax, drifting or tilting.

## Presets and overrides

- **Palettes** (`<html data-palette>`): `ember` (default, loved), `magenta` `#FF2E88` (loved), `cobalt` `#3D5AFE` (liked), `mono` (no accent hue, emphasis by inversion; liked). Sam asked to try new palettes, especially for Console UIs, so vary them across projects instead of always using ember.
- **Voices** (`<html data-voice>`): default Grenze/Hanken/Fragment; `hexed` = Jacquard 24 / IBM Plex Sans / IBM Plex Mono (loved); `ironclad` = Pirata One / Familjen Grotesk / JetBrains Mono (liked).
- **Brand override.** When a project has its own logo and colours (a company site, a client product), keep the structure, materials, motion and rules, and swap in:
  - the brand colour as `--accent` (with a contrast-checked `--on-accent`);
  - a display face that matches the logo if blackletter would clash. Pick a heavy, characterful face in the same spirit (e.g. an extended or condensed grotesk at 700–900), never a thin serif.
  - If the brand colour is the CTA, use `.btn-accent` for the primary action.
- **Modes**: Console for apps and dashboards, Foundry for industrial/dev-tool energy. See `references/modes.md`.

## Workflow

1. **Check the project.** If it has a design system Sam wants kept, map onto it. If it has a brand, plan the override first (accent + display face).
2. **Pick mode, palette and voice.** Default to base + ember + default voice for marketing pages, Console for apps. Say which you picked in one line.
3. **Load tokens and fonts.** Paste `tokens.css`. Google Fonts link at its top; self-host the woff2 files for public production sites (strict CSP, no third-party requests in the privacy policy).
4. **Build from `assets/example.html` and `components.md`.** Reuse its rails, cells, strips and controls exactly; don't invent new radii, shadows or spacing.
5. **Show the product.** Real UI mockups (window with strip, sidebar, timeline, table, command line) built from the project's actual features beat icons or stock imagery. For company sites, show the work (projects, services as spec cells, process) with the same panels.
6. **Verify in a browser** at 1440 and 390px: screenshot, compare against `assets/example.html`, run the checklist.

## Don't

- Don't use glow, gradients, blur, glass, neon outer shadows or "AI" auroras. This is the hardest rule.
- Don't use thin or elegant serifs (Cormorant, Bodoni, Cinzel) or a magazine/broadsheet layout as the default.
- Don't go "seductive", ceremonial, manuscript-costume or 2002 (round 1 rejects).
- Don't center everything or leave 150px voids between sections.
- Don't round corners past 2px or use pill buttons.
- Don't use more than one accent hue, or use the accent for big background areas (beyond small solid fills like a chip, badge or check tile).
- Don't animate for decoration.
- Don't copy the example's "Nocturne" brand, copy or data into real projects.

## Done checklist

- [ ] Background `#0A0A0B` (or the palette's), dark only; no gradient, glow, blur or glass anywhere.
- [ ] Wordmark/H1/H2 in the display face; body grotesk; labels mono uppercase.
- [ ] One accent hue, used as solid fills/text only; neutral hovers invert.
- [ ] Page is a framed ruled grid; each section opens with a rail; headings left-aligned.
- [ ] Panels have 1px borders and a mono header strip; radius 2px; square controls.
- [ ] Primary CTA is the off-white `.btn-primary` (or `.btn-accent` for a brand CTA), one per view.
- [ ] Motion is 110ms state changes plus functional animation only; `prefers-reduced-motion` respected.
- [ ] Works at 375–390px: rails drop meta, grids stack, nothing overflows horizontally.
- [ ] Focus: 2px accent outline, offset 2px.
- [ ] Artifact pages still meet `artifact-design` (the light block in `tokens.css` is a fallback only).
