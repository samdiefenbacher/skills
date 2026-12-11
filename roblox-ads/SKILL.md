---
name: roblox-ads
description: Make and run Roblox Sponsored ad creatives that get clicked — the thumbnail formula that wins at tile size, generating the art with Codex (`codex exec` + image refs), checking it at 240 px, swapping creatives in Roblox Ads Manager, and reading CTR and ad plays correctly. Use this whenever the user wants new ads, ad art, sponsored/ad thumbnails, "my ads aren't getting clicks", asks to compare ad CTR, swap or pause creatives, or set up a Roblox ad campaign. For promo videos use `tiktok-promo` instead.
---

# Roblox Sponsored ads

Sponsored ads show on the Roblox Home page as small 16:9 tiles, about 240–300 px wide, next to roughly 20 other games.
The only job of the art is to win that glance. Everything below comes from A/B results on real campaigns.

## 1. The formula

**What won (≈3.5–5% CTR):**

- **One big subject, close to the camera,** filling most of the frame. A before/after works best: a sad "LVL 1"
  thing → big arrow → a glowing "LVL 999" mega version.
- **An excited face,** facing the camera: hands on cheeks, mouth wide open. Never a back view.
- **The classic yellow "noob" avatar** (yellow head and hands, blue torso, green legs). Everyone recognizes it at tile size.
- **The payoff on screen:** huge green numbers, cash, coins, loot.
- **A 3–4 word headline** in chunky cream letters with a dark outline, on a ribbon banner. "UPGRADE IT ALL!"
- **Bright, warm, high-key colours.** On-season touches (Santa hats in December) help.

**What lost (≈1–2.5%):**

- Wide scenic shots and logo thumbnails.
- Dark scenes (deep purple or navy space). They turn to mush at tile size, and so does a dark-clothed avatar on a dark background.
- Art that doesn't show what's special about the game.

## 2. Making the art with Codex

1. Collect refs in the game repo's `art/ads/`: the winning ads from any of the user's games, the previous set for
   this game, and a character ref.
2. Write `brief.md` from `assets/brief-template.md`. Cover: what the game is in two sentences, *why* the last set lost,
   the fixed rules, then each image shot by shot with its exact file name and headline.
3. Run from that folder: `codex exec -i ref1.png -i ref2.png - < brief.md`.
4. Codex's sandbox often can't write into the repo, so copy the results from
   `~/.codex/generated_images/<session>/` yourself. Keep the PNG master and export a `.jpg` for upload.
5. **Check every image at tile size.** Downscale it to 240 px wide and Read it. If you can't read the subject and
   headline instantly at that size, regenerate.
6. Keep the bottom-right corner free of anything important, since Roblox overlays UI there.

## 3. Ads Manager mechanics

- You can't remove a live creative. Pause it with the per-creative toggle in the campaign drawer on the
  manage page.
- Add creatives via Edit → Creatives "+" → Add creative → Upload media. That tab's hidden file input accepts
  Claude-in-Chrome `file_upload`. Uploaded images then appear under "Select from library" in other campaigns.
- Put new creatives into every relevant campaign, and pause the old ones only once a new one is clearly ahead.

## 4. Measuring

- Wait out the ~24 h learning phase before comparing CTR.
- Compare creatives within the same campaign. Audiences differ a lot between campaigns ("Kids & Select" runs far lower).
- Ads Manager's Plays column lags up to 48 h. For ad plays, use **Analytics → Acquisition**.
- Watch clicks → plays, not just CTR. If the experience is age-gated (16+, which applies until it has enough highly engaged
  players) and the campaign targets all ages, most clicks can't play. One game converted only ~13% of clicks this way,
  vs ~37% for an all-ages game. Fix the targeting or the audience gate before blaming the art.
- Record each set's results (CTR per creative, impressions, clicks → plays) in the game's memory or docs so the
  next set starts from the data.
