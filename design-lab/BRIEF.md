# Design Lab — shared brief (round 1)

Ten full landing pages for the same fictional product, each in a different design direction.
Sam will compare them side by side in a hub page (iframes) and rate what he likes, so we can
sharpen his `design` skill (`../design/SKILL.md`). **Content and section order are identical across
all ten; only the design changes.** That's what makes the comparison fair.

## Output rules (all variants)

- One self-contained file: `design-lab/vNN.html` (your number). Start with `<!doctype html>`, `<html lang="en">`,
  `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width,initial-scale=1">`, a `<title>`.
- Fonts: **Google Fonts only** (`fonts.googleapis.com` stylesheet link). Always give a fallback stack.
- No other external resources: no images from the web, no icon CDNs, no frameworks. Inline SVG icons,
  CSS art, canvas. Vanilla JS in one inline `<script>` at the end. (Scripts from cdnjs are allowed but not needed.)
- No `localStorage`, no `alert/confirm/prompt`, no `window.print`, no forms that actually submit (`preventDefault`).
- Must work at 375px wide with **no horizontal scroll**, and look great at 1440px. Gutters ≥16px.
- Respect `prefers-reduced-motion`. Visible focus states. Close every tag.
- Single theme is fine: each variant commits to its own palette. Set `color-scheme` to match.
- Define all tokens in a `:root` block at the top of the `<style>`, with a one-line comment naming the direction.
- Everything visible at rest. Scroll-reveal animations must start from a visible state (never stuck at opacity 0).
- Every section below gets the exact `id` listed, so the hub can deep-link (`v03.html#pricing`).
- No emoji as decoration. No lorem ipsum. Don't use any real brand's name or logo.
- When done, extract the inline script and run `node --check` on it if node is available. Fix errors.

## Product

**Nocturne** — a focus and planning app for people who do their best work late at night.
Tagline options (pick one as the H1, may lightly adapt line breaks): "Your best hours start after dark." /
"Plan the night. Own the morning."

Features (use all six, same names):
1. **Night Plan**: drag tomorrow's tasks into tonight's blocks; Nocturne sizes them to your energy curve.
2. **Deep Focus**: a full-screen session timer that mutes notifications and dims everything else.
3. **Quiet Inbox**: messages wait in one calm queue until your session ends.
4. **Energy Curve**: learns when you actually focus well and schedules hard work there.
5. **Morning Brief**: a one-page recap at 7am of what you finished and what's next.
6. **Shortcuts**: every action has a key. `Ctrl K` opens the command bar.

Stats: `2.4M` focus sessions logged · `38 min` average session · `91%` finish their night plan · `4.9` average rating (12k reviews).

Social proof (fictional orgs): Halcyon Labs, Northwind Studio, Marrow & Vane, Quillfeather, Ashgrove, Lumen Press.

Testimonials:
- "I stopped fighting my sleep schedule and started planning around it. My output doubled." — Ines Okafor, illustrator
- "The Quiet Inbox alone is worth it. I answer email once, at midnight, and I'm done." — Teo Marsh, backend engineer
- "Morning Brief is the first thing I read. It tells me exactly where I left off." — Priya Lund, PhD candidate

Pricing (monthly / yearly toggle; yearly = 2 months free):
- **Dusk** — Free. 3 night plans a week, Deep Focus timer, basic shortcuts.
- **Midnight** — $8/mo ($80/yr). Unlimited plans, Quiet Inbox, Energy Curve, Morning Brief. ← featured
- **Coven** — $14/user/mo ($140/yr). Everything in Midnight, shared night plans, team focus stats, admin controls.

FAQ (accordion, first one open):
- Does Nocturne work if I'm not a night owl? → Yes. Energy Curve learns your real focus hours, whenever they are.
- What happens to notifications during a session? → They queue in Quiet Inbox and arrive together when you stop.
- Can I import tasks? → From plain text, CSV, and most task apps through the import screen.
- Is my data private? → Plans and sessions sync end-to-end encrypted. We never sell or train on your data.

## Sections, in this order, with these ids

1. `#nav` — logo/wordmark (design one in CSS/SVG), links (Features, Pricing, Changelog, Docs), a secondary and a primary button. Mobile: collapses to a menu button that toggles a panel.
2. `#hero` — eyebrow, H1, lead paragraph, primary + secondary CTA, fine print ("Free for 14 days · No card needed"). **Hero visual: a convincing app-window mockup** of Nocturne built in HTML/CSS: sidebar, tonight's plan with time blocks (21:30–23:00 etc.), a running Deep Focus timer (e.g. 24:17), a few task rows with checkboxes/tags.
3. `#logos` — the six fictional orgs as styled wordmarks.
4. `#features` — the six features. Layout is yours (bento, list, editorial, cards...). At least 3 get a mini UI mockup.
5. `#stats` — the four stats.
6. `#tabs` — a working tabs component ("Plan / Focus / Review") swapping a panel of content + mockup.
7. `#components` — **a component sheet**, clearly laid out, all styled in this variant's language:
   - Buttons: primary, secondary, ghost, destructive, disabled; small/medium/large; one with icon; one loading.
   - Inputs: text with label + helper, email in error state, select, textarea, search with `Ctrl K` kbd hint.
   - Checkbox, radio group, toggle switch, range slider (working), segmented control (working).
   - Chips/tags (one active), badges (New, Beta, Pro), status pills (Done, In progress, Blocked).
   - Avatar group (initials), progress bar, a tooltip on hover, keyboard keys (`Ctrl` `K`).
   - Alerts: info, success, warning, error.
   - A button that shows a **toast**, and a button that opens a **modal** (closable with Esc and backdrop click).
   - Breadcrumb and pagination.
   - A small code block (e.g. a JSON export of a night plan).
8. `#table` — a data table "Last 7 nights": Date, Plan, Focus time, Sessions, Completion (with mini bars), Status pill. 7 rows, plausible data. Horizontal scroll inside its own container on mobile.
9. `#testimonials` — the three quotes.
10. `#pricing` — monthly/yearly toggle that actually switches prices; three tiers, Midnight featured.
11. `#faq` — working accordion.
12. `#cta` — closing call to action band with an email input + button (on submit: show inline "You're on the list" state).
13. `#footer` — wordmark, 4 link columns, small print, a small "Made at 2:14am" style detail.

## Quality bar

Treat it like a real studio pitch: specific, polished, cohesive, with real typographic hierarchy and
considered spacing. The direction must be **unmistakable** from the first screen and carried through
every component (buttons, inputs, table, toast all speak the same language). Restraint where the
direction calls for it, richness where it calls for it.

---

# Round 2 house rules (from Sam's round 1 ratings — see FINDINGS.md)

Same product, copy, sections and ids as above. File name is `r2-NN.html`. These rules are **hard constraints**
on every round 2 variant, on top of its own spec:

- **No glow. No gradients. Anywhere.** No radial/linear/conic gradients (backgrounds, buttons, text, borders,
  masks that fade content, ambient art). No colored blurred `box-shadow`/`text-shadow`/`filter: drop-shadow`
  halos. No `backdrop-filter` frosted glass. Sam: "I hate glow so much".
- **Shadows:** none, or a hard offset shadow with 0 blur when the spec says so. A subtle neutral shadow under a
  floating modal/toast is the only exception.
- **Sharp:** radius 0–3px. Circles only for avatars and status dots.
- **Flat surfaces:** solid fills one step off the background, 1px solid borders, hairline rules.
- **Snappy, functional motion only:** state changes ≤150ms, instant hover inversions, typing/counting effects,
  a live timer. **No** slow fades, scroll reveals, drifting/ambient animation, parallax, tilt, letter slide-ins.
- **One saturated accent** (unless the spec says none), used as solid fill or solid text, never as a glow.
- **Top bar:** use Sam's favorite nav from round 1, `v02.html` `#nav`, as the structural reference (wordmark
  left, plain links, a quiet "Log in" + a light solid "Start free" button, sticky, 1px bottom border).
  Restyle it in your variant's type and color.
- **Not centered-Raycast:** avoid the centered-intro + centered-H1 + bento skeleton. Headings left-aligned,
  layouts structured on a visible or implied grid.
- **Display face is the personality, body stays clean.** Display/gothic faces only at display sizes.
- Reference files you may open for ideas: `v02.html` (nav, Grenze treatment), `v05.html` (ruled grid, hard
  shadows, density), `v08.html` (terminal panel headers, component sheet). Do not copy their glow/gradients.
