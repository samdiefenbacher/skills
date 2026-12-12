# Findings

## Round 1 (2026-12-09)

Ratings: 02 Vigil like · 03 Reliquary meh · 04 Vellum no · 05 Monolith like · 06 Nightglass no ·
07 Requiem no · 08 Hex like · 09 Fogbound like · 10 Atelier like · 01 Control unrated.

What the ratings say:

- **Glow and gradients are out, completely.** "I hate glow so much" (08), "the gradients, eh" (02), 06 (aurora + frosted glass) was "gross, feels so AI". No ambient glows, no gradient backdrops, no blur glass.
- **Heavy, characterful display faces win.** Type kept on Grenze Gotisch (02), Big Shoulders (05), Jacquard 24 (08), Gloock (09). Dropped on thin high-contrast serifs: Cormorant (03), Bodoni (10), Cinzel (07). Blackletter is loved but "won't be used for every project".
- **Near-black + one hot accent.** Color kept only on 02 (ember), 05 (orange), 08 (magenta). Dropped on umber/gold, sage, crimson/bone, cyan/lilac, and black-and-white with a red accent.
- **Snappy motion only.** Motion kept where it was instant/functional (02, 05, 08: typing, hard state changes). Dropped where it was ambient or slow (fades, drifting fog, letter slide-ins, tilt).
- **Sharp and flat.** Shape kept on every sharp variant, dropped on the rounded one. Surfaces kept on flat panels, hairline rules and hard offset shadows.
- **Move away from the centered Raycast skeleton.** Layout dropped on 02 (the control's skeleton), kept on ruled grids (05), terminal panels (08), split (09), magazine (10), asymmetric editorial (03).
- **Keep 02's top bar.**
- **Too much:** seductive / ceremonial / 2002 (07), costume manuscript (04).
- **Separate modes:** 05 Monolith should be its own design space for certain apps. 09 Fogbound suits a resume site.

## Round 2 plan

One new base (r2-01 Synthesis) built from the winners, then nine single-variable diffs from it:
display face (Jacquard, Pirata One, Gloock, gothic-only-as-accent), accent (magenta, cobalt, none),
light vs dark, density, magazine layout, and a refined industrial mode.

## Round 2 results (rated 2026-12-10, applied 2026-12-12)

Ratings: r2-01 Synthesis **love** (every aspect kept) · r2-02 Hexed **love** · r2-03 Foundry **love** ·
r2-04 Ironclad like (type + colour kept) · r2-06 Console like (every aspect kept, "try some new palettes with this") ·
r2-08 Monochrome like · r2-07 Broadsheet meh · r2-10 Gloock Night meh · r2-05 Bone **no** (colour, layout dropped) ·
r2-09 Accent Gothic **no**. No per-section picks were saved; the verdicts are the picks.

What changed in the `design` skill:

- **Synthesis is the new base.** Grenze Gotisch display, Hanken Grotesk, Fragment Mono, ruled grid with mono rails, flat 1px panels with mono header strips, 2px radius, ember as a solid accent, snappy motion. `design/assets/example.html` is r2-01.
- **Blackletter is all-in.** Pixel blackletter (Jacquard 24) and Pirata One also landed, so they're voice presets. Gothic-only-as-garnish was rejected, and a heavy serif in its place was only "meh".
- **The accent is swappable.** Ember, magenta and cobalt all scored, and so did no accent at all. They're now palette presets. Sam wants more palettes tried.
- **Dark only.** The light translation of the base was rejected outright.
- **Modes:** Console (dense, app-first) and Foundry (industrial, hard offset shadows) are kept as named modes in `design/references/modes.md`.
- **Brand override rule** added for company/client sites: keep the structure, swap the accent and, if blackletter clashes with the logo, the display face.

Round 3 idea: palette exploration on the Console mode (Sam's note on r2-06).
