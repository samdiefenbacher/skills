# Modes

The base (Synthesis) covers most work. Three variants were rated well enough to keep as named modes. Each one keeps the base's rules (dark, flat, sharp, one accent, no glow or gradients, snappy motion) and changes only what's listed.

## Console: dense, app-first (r2-06, "like", every aspect kept)

Use for web apps, dashboards, admin panels, internal tools, and app-first landing pages.

- Density: sections 56–72px apart, UI text 13–14px, nav 48px, frame up to 1360px, 24px gutter.
- The hero is a large working app window that dominates the first screen, with a smaller H1 beside or above it.
- Blackletter only on the wordmark and the H1. Section H2s are Hanken Grotesk bold.
- Extra tokens: `--s0: #0E0E10` (app chrome), `--t5: rgba(244,241,236,.12)` (faint fills), `--shadow-float: 0 10px 28px rgba(0,0,0,.55)` for popovers and menus only.
- Sam's note: "try some new palettes with this". When building a Console UI, offer an alternate palette (magenta or cobalt) or a project brand colour rather than defaulting to ember every time.
- Reference: `assets/console.html`.

## Foundry: industrial (r2-03, "love")

Use for developer tools, infrastructure dashboards, spec-heavy product pages, and anything that should feel engineered and loud.

- Type: **Big Shoulders Display** 800–900, uppercase headlines; **Archivo** body; **Space Mono** labels. No blackletter.
- Colour: `--bg #0C0C0C`, `--panel #171717`, `--fg #F2F2F2`, `--muted #A3A3A3`, `--dim #6E6E6E`, `--line #333333`, signal orange `--accent #FF5A1F` used as **solid blocks**.
- Material: 0px radius, 2px borders, **hard offset shadows with zero blur** (`6px 6px 0 var(--accent)`, `4px 4px 0 var(--fg)`). On press the button translates by the shadow offset and the shadow collapses to 0.
- Layout: dense, visible 12-col grid lines, spec-sheet blocks, marquee logo strip. 70ms transitions.
- Disabled buttons: dashed 2px border, no shadow.
- Reference: `assets/foundry.html`.

## Hexed voice (r2-02, "love")

Not a mode but a voice: the base structure with **Jacquard 24** (pixel blackletter) for wordmark/H1/H2, **IBM Plex Sans** body, **IBM Plex Mono** UI chrome, and the magenta palette (`data-voice="hexed" data-palette="magenta"`). Hover = colour inversion. Use for games, creative tools, music, anything that can be a little weird. Reference: `assets/hexed.html`.

## Fogbound (round 1 v09, "like")

Sam: "good for a resume website maybe". A calm split layout with the heavy serif **Gloock**. Only for personal/resume pages. Not a general option: Gloock on dark product pages was "meh" (r2-10).

## Not modes (rejected)

- **Light theme** (r2-05 Bone): "no". Don't offer light themes; ship dark.
- **Magazine / broadsheet layout** (r2-07): "meh".
- **Gothic only as garnish** (r2-09, condensed grotesk headings with blackletter on one word): "no". If blackletter is in, it carries the H1 and H2.
