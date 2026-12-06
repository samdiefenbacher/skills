---
name: tiktok-promo
description: Plan, record and edit short vertical promo videos (TikTok, YouTube Shorts, Instagram Reels) for a game or app — hook ideas, shot lists, recording gameplay (Roblox Studio via the Studio MCP video_capture tool, or other screen captures), and cutting raw clips into a captioned 1080x1920 MP4 with ffmpeg. Use this whenever the user wants a TikTok, Short, Reel, promo clip, trailer, teaser, "something to post", gameplay footage for social media, or asks to record a video of their game, even if they don't say "TikTok".
---

# TikTok promo videos

The goal is a short vertical video that makes a stranger stop scrolling, understand the game in a few
seconds, and want to try it. You plan it, record the footage, cut it with `scripts/make_tiktok.py`, check it,
and hand the file to the user. **You never post it** — publishing is the user's call and happens in the TikTok
app, where they also pick the sound.

## 1. Plan before recording

Write a short plan (in chat, or `promo/<slug>/plan.md` in the project) before touching the game:

- **One idea per video.** "Every step costs money" or "the boss is a cow in a UFO" — not a feature tour.
  Several ideas = several videos. Offer 3 different concepts when asked for "a TikTok" and let the user pick,
  or make the one that fits best if they said to just go.
- **Hook in the first 1–2 seconds**, in both picture and caption. The opening frame must already be moving
  and interesting (no logos, no loading, no menus). Hook formats that work for games:
  - Escalation / number go up: "Day 1 vs Day 30", "$1 → $1 Trillion", a counter exploding.
  - Absurd premise stated plainly: "I made a staircase to Pluto and every step costs money".
  - Challenge or question: "Can you reach Pluto without rebirthing?", "Rate my tower 1–10".
  - Satisfying loop: collecting, merging, upgrades popping, things filling up.
  - Reveal / payoff: start on the question, hold the answer for the last 2 seconds.
- **Length 12–30 s.** Shorter loops rewatch better. Cut every shot to 1–3 s unless the motion itself is the
  payoff. End on something that loops back to the start or on the game name.
- **Shot list**: for each shot, what's on screen, camera move, how long, caption. Mix wide establishing shots,
  close action, and UI moments (big numbers, rewards).

Read `references/hooks-and-captions.md` when writing hooks/captions or picking a concept.

## 2. Record

- Roblox Studio: follow `references/roblox-capture.md` (playtest + `video_capture` + a scripted camera,
  HUD on/off, restoring everything afterwards). Never take over the camera while the user is playing
  themselves — check the Studio state first.
- Anything else (web app, desktop app): ask the user for a screen recording, or use whatever capture tool
  the session has. Any landscape or portrait MP4 works as input.
- Record each shot as its own clip, with ~1 s of slack at both ends — trimming is free, re-recording isn't.
- Copy raw clips out of temp folders into the project's `promo/<slug>/raw/` straight away; capture
  temp folders get cleaned up.

## 3. Edit with Remotion (the default; this is what Sam loved)

Animated titles are what make the video. Plain burned-in captions look cheap. Edit in Remotion, starting from
`assets/remotion/Composition.tsx`. That's the "stairs to Pluto" short Sam called "SOO GOOD", and it has the
building blocks:
- `PopTitle`: big outlined words that spring in one at a time, with key words in colour.
- `Clip`: a landscape gameplay clip filling the 9:16 frame, with a crop offset, a slow zoom and a punch-in on each cut.
- `StepCosts`: floating "-$" numbers. `CashCounter`: a number that climbs through the suffix names to the
  real total, inside a dark panel.
- `EndCard`: the game icon, the name, and "play free on Roblox".

Setup: `npx -y create-video@latest --yes --blank --no-tailwind <name>` in `promo/`, then `npm install`,
`npx remotion add @remotion/google-fonts`. Replace `src/Composition.tsx` with the template, and put the clips in
`public/raw/` and the icon in `public/`. Use the game's own UI font for the titles (Fredoka for Space Tower).

Loop: check frames with `npx remotion still <Comp> out/stills/f<N>.jpg --frame=<N> --scale=0.25` across every
shot, and tile them into one sheet to look at. Fix the framing (subject cut off, title over a busy area, zoom off
target), then render with `npx remotion render <Comp> out/<slug>.mp4 --codec=h264 --crf=18`.

Shape that worked (19 s): 6 shots of ~3 s each. Hook title on shot 1. One short title per shot, at the top
(y≈260). One "number go up" moment. A payoff line ("for now."). An end card.

## 3b. Quick cut with `scripts/make_tiktok.py` (fallback)

Use this for a fast draft or a plain cut without Node. Write a `cut.json` (format in the script's docstring)
and run:

```bash
python <skill-dir>/scripts/make_tiktok.py promo/<slug>/cut.json --sheet
```

Paths in cut.json resolve from the current directory (or `"base_dir"`). Output is 1080x1920, 30 fps, H.264 +
AAC, `+faststart` — ready to upload.

- `"mode": "fit"` keeps the whole landscape frame in the middle over a blurred fill, with room for captions
  above and below. Best for UI-heavy shots and anything where the edges matter.
- `"mode": "crop"` fills the whole screen with a centre crop (`crop_x` slides the window 0..1). Best for
  character/close action. Check nothing important is cut off.
- `"smooth": true` motion-interpolates low-fps captures (Studio records ~15 fps) to 30. It's slow (~10–15 s of
  render per second of video), so cut and check with it off, then do the final render with it on.
- `"speed"` per clip: 1.5–3 for grinding/progress, 0.5 for a hit or reveal.
- `"audio": false` (default) gives a silent track. Music goes on in the TikTok app — don't bake in
  copyrighted music. Keep game audio (`true`) only when the sound effects are the point.
- Captions: short (≤ 6 words per card), `pos` top / center / lower (all inside TikTok's safe zone, clear of
  the right-hand buttons and bottom caption area). Default font is Impact; any .ttf path works.

## 4. Check, then hand over

- Look at `<output>_sheet.jpg` (6 frames across the video) — captions readable, nothing important cropped,
  no HUD junk or dev-only UI, first frame strong. Fix and re-render until it's right.
- Run `ffprobe` on the output if anything looks off (should be 1080x1920, 30 fps, 12–60 s).
- Give the user: the MP4 path, a one-line description of each video, a suggested post caption + 3–5
  hashtags, and a suggestion for the kind of sound to add. Don't upload or post anything yourself.
