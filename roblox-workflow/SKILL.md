---
name: roblox-workflow
description: How to work on Sam's Roblox games (Rojo + Rokit + luau-lsp repos, Roblox Studio MCP) without breaking his session — syncing code into the one open place, rojo serve hygiene, playtesting without hijacking his camera, Creator Store asset slots, sound, decor, numbers and economy balance. Use this for ANY task in a Roblox game repo or with the Roblox_Studio MCP tools: building features, fixing bugs, syncing to Studio, playtesting, adding models, decorating, tuning prices or pacing, even when the request doesn't mention Studio. Pair it with `roblox-game` for general Luau/API know-how.
---

# Roblox workflow

These are the house rules for Sam's Roblox games. Each one exists because breaking it cost a session. The game
repo's own `CLAUDE.md`, `docs/` and repo skills (for example a `<game>-style` skill) override anything generic, so read
them first.

## 1. Start of a task

1. Read the repo's `CLAUDE.md` and the docs it points to (DESIGN, ARCHITECTURE, BALANCE).
2. Check the memory note for this game for status, ids and the open to-do list.
3. `list_roblox_studios` → confirm the open place is **this** game before touching it.
4. Tooling: Rokit tools live in `~/.rokit/bin` (prefix `PATH` in Git Bash). Type-check with luau-lsp the way the repo's
   CI does. Repo files are LF, so write bytes from Python, not text mode.

## 2. Getting code into Studio

- **One place, one window.** Push changes into the place Sam has open. Never `rojo build` a new `.rbxl` copy to
  open next to it. If a fresh build is really needed, ask him to close the old window and reuse the same file name.
- **One `rojo serve` at a time.** His Rojo plugin connects to whatever is on port 34872 and overwrites that
  place's scripts with it. Before work moves to another game, `taskkill //F //IM rojo.exe`. Start the right
  project's server only when he's in that place.
- Rojo sync = `rojo serve` in a background shell, then Sam clicks Connect and picks "keep what's in the repo". There
  is no MCP action for connecting.
- Rojo `default.project.json` properties overwrite Studio when it connects (Lighting.Technology, StreamingEnabled…). Put
  property changes in the project file, not in Studio.
- No Rojo? Patch each script's `Source` with `execute_luau` in Edit mode, using minimal unique string replacements
  generated from the git diff. Studio's Assistant HTTP allowlist usually blocks localhost, so the `http.server` pull
  route may be dead.
- **Always verify a sync:** compare every changed script's length (or hash) in Studio against the repo file.
- `save_place` on a Team Create place saves a Roblox version; it doesn't publish. Publishing is Sam's call (Alt+P).

## 3. Playtesting next to Sam

- Never move his camera (`screen_capture` with a custom camera) or teleport his character while his playtest is
  running. He calls it "cutscenes".
- Stopping his playtest **is** fine (`start_stop_play` false) when you need Edit mode to sync, insert or screenshot.
- Verify through data: `execute_luau` reads, `get_console_output`, raycasts. Modules required from `execute_luau`
  are fresh copies, not the running game's, so read live state from instances, attributes or the GUI.
- Never start a server-only run with `RunService:Run()`. Stopping it once closed Studio and saved runtime junk into the place.
- No game audio while testing: keep an empty `RbxCharacterSounds` LocalScript to mute footsteps.
- When Studio is minimized or in the background, or the PC is locked, the 3D view renders black and `video_capture` hangs. Check
  a single frame before trusting captures. Don't run `execute_luau` and `video_capture` in parallel.
- To click HUD buttons with `user_mouse_input`, first give them unique Names from the client.

## 4. Models and assets

- **Use Creator Store assets.** Don't hand-build stand-ins. Models go into `ServerStorage.Assets` /
  `ReplicatedStorage.Assets` slots by name, and the ids go in `assets.json`. If no good model exists, leave the slot empty.
- Pick models from a thumbnail contact sheet (thumbnails API + PIL), then `insert_asset`.
- **After every insert, list descendants and strip scripts.** Free models often hide backdoors and obfuscated GUIs.
- Skip procedural "cube3D" / ProceduralModel store items. They need their scripts and won't generate.
- Check models face the right way (use a `Yaw` attribute or rotate) before reporting.

## 5. Look and feel

- **Decor is design, not prop spam.** Write the composition first: paving or plaza, paths from the entrances, a
  centrepiece, symmetric lamps and planters, furniture that faces something sensible. Then place a *few* nice models. Preview
  it in Edit mode and look at the screenshot yourself before reporting.
- **Sound: nothing high-pitched, ever.** No dings, chimes, bells, clinks, sparkles or ringing swings. Use low thuds,
  whooshes and deep impacts, and keep PlaybackSpeed ≤ 1. Skip store audio whose title says chime/ding/bell/gem/crystal/sparkle/ring.
- **Music:** no string instruments. Use Roblox's licensed APM library.
- **Numbers:** whole numbers below 1000 (costs ceil, earnings floor). Suffixes like `1.2K` are fine. Durations
  are decimal seconds ("1.7s"), never milliseconds.
- **Rebrand = recolor.** Applying new branding means swapping colours and logos, not redesigning the layout.
- If Sam pastes a reference screenshot, match it exactly.

## 6. Balance is the game

- Treat the economy as one system. Each area's content must pay for the multiplier the next area needs.
- Idling (AFK, auto modes) must never skip an area, for **every** currency.
- Fix pacing problems with money, never with hard locks or gates.
- Passes and perks speed players up. Don't nerf paid speed-ups to protect free players (Sam: "I want to make money").
- **Verify with the repo's sim or tuner, not by eye.** Read the balance doc, change the numbers, re-run the sim or tests,
  and report engaged vs AFK times per area. If the repo has a generated tuning file, regenerate it; don't hand-edit it.

## 7. Funnel-driven fixes

When Sam shares analytics, find the single biggest drop-off step first. Fix it by making the step
before it faster or clearer (first purchase pop, tutorial step, cheaper first upgrade), sim the change, and log
the new events you'll need to measure it next time.

## 8. Windows git quirk

The `git` on PATH in PowerShell may be devkitPro's msys build, which breaks worktrees. Use
`C:\Program Files\Git\cmd\git.exe`, or Git Bash. Commit through Bash.
