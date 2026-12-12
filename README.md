# Skills

Claude Code skills by Sam Diefenbacher. Each folder is one self-contained skill: a `SKILL.md` plus any references and assets it needs.

| Skill | What it does |
|---|---|
| [`design/`](design/) | Sam's house UI style, "Synthesis", picked through two rounds of Design Lab ratings: near-black, warm off-white type, heavy blackletter headlines over a clean grotesk and mono labels, a ruled-grid layout with section rails, flat 1px panels with mono header strips, 2px corners, one solid accent, and no glow, gradients or glass. Ships with CSS tokens (palette and voice presets), component recipes, Console and Foundry modes, a Tailwind mapping, and full reference pages. |
| [`tiktok-promo/`](tiktok-promo/) | Plan, record and edit vertical promo videos (TikTok, Shorts, Reels) for a game or app: hook templates, Roblox Studio capture with a scripted camera, and an ffmpeg script that cuts clips into a captioned 1080x1920 MP4. Needs ffmpeg and Python. |
| [`hevy-coach/`](hevy-coach/) | A hypertrophy coach on top of your Hevy log (via a `hevy` MCP server): weekly check-ins, progression and stall checks, volume audits, routine edits that respect Hevy's API quirks, and calorie tweaks from the bodyweight trend. Saves a short check-in summary so the next session starts small. |
| [`roblox-workflow/`](roblox-workflow/) | House rules for working on Roblox games with Rojo and the Studio MCP: one place and one `rojo serve` at a time, verified syncs, playtesting without hijacking the player's camera, Creator Store asset slots with script stripping, sound and decor rules, and sim-verified economy balance. |
| [`roblox-ads/`](roblox-ads/) | Roblox Sponsored ads that get clicked: the thumbnail formula that wins at 240 px, a Codex brief template for generating the art, Ads Manager creative swaps, and how to read CTR and ad plays correctly. |

`design-lab/` is not a skill. It's the workbench used to sharpen `design`: the same landing page built in ten directions, compared and rated in a hub page. See [`design-lab/README.md`](design-lab/README.md).

## Install

Claude Code loads skills from `~/.claude/skills/<name>/`. Link a skill folder there so edits in this repo go live right away.

**Windows (PowerShell):**

```powershell
New-Item -ItemType Junction -Path "$HOME\.claude\skills\design" -Target "$HOME\Documents\GitHub\skills\design"
```

**macOS / Linux:**

```bash
ln -s ~/Documents/GitHub/skills/design ~/.claude/skills/design
```

Or copy the folder instead of linking it.

## Adding a skill

1. Create `<skill-name>/SKILL.md` with `name` and `description` frontmatter. The description decides when Claude uses the skill, so list the trigger phrases.
2. Put long material in `<skill-name>/references/` and files to copy in `<skill-name>/assets/`. Keep `SKILL.md` short.
3. Link it into `~/.claude/skills/` (see above), add a row to the table, and commit.

## Notes

The `design` skill's reference pages use a made-up product ("Nocturne") and say never to reuse its name, copy, or data in real projects.
