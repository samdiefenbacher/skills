# Design Lab

A workbench for sharpening the [`design`](../design/) skill. Each round builds the same landing page
(a fictional app, Nocturne) in several design directions, then rates them side by side.

| File | What it is |
|---|---|
| `BRIEF.md` | Shared content, sections and tech rules every variant follows. Same copy everywhere, so only the design differs. |
| `specs.json` | The variables behind each variant: fonts, palette, radius, surfaces, density, layout, motion, gothic level. |
| `v01.html` … `v10.html` | The variants. `v01` is the control: the design skill exactly as written. |
| `hub.src.html` | The comparison hub: gallery, full-page viewer (desktop/mobile), section-by-section compare, summary. |
| `build.mjs` | `node build.mjs` inlines `specs.json` into the hub and writes `index.html`. |

The hub is published as a claude.ai Artifact with the variants as supporting files. Ratings, section picks and notes
are saved in the artifact's database, so Claude can read them back and fold the winners into `design/SKILL.md`.
Opened locally, the hub saves to the browser instead.

## Round 1 directions

01 Control · 02 Vigil (blackletter headings on the control) · 03 Reliquary (umber + Cormorant + gold) ·
04 Vellum (manuscript, light) · 05 Monolith (brutalist) · 06 Nightglass (rounded frosted glass) ·
07 Requiem (cathedral Cinzel + crimson) · 08 Hex (pixel blackletter terminal) · 09 Fogbound (light sage, Gloock) ·
10 Atelier (fashion editorial, Bodoni)
