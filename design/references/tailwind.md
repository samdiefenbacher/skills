# Tailwind mapping

Use this in Tailwind projects instead of hand-writing CSS. Keep `tokens.css` variables in the global stylesheet, since the theme below points at them. Copy the component classes from `tokens.css` into `@layer components` too, or use the utility recipes further down.

## Tailwind v4 (`app.css`)

```css
@import "tailwindcss";
@import "./tokens.css";           /* the variables + base from this skill */

@theme {
  --color-bg: #07080a;
  --color-ink: #ffffff;
  --color-accent: #ff6363;
  --color-info: #56c2ff;
  --color-gray-1: #9c9c9d;
  --color-gray-2: #6a6b6c;
  --color-line-solid: #2f3031;

  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --radius-xs: 4px; --radius-sm: 6px; --radius-md: 8px; --radius-lg: 10px;
  --radius-xl: 16px; --radius-2xl: 30px;

  --text-display: 48px;  --text-display--line-height: 1.05; --text-display--letter-spacing: -0.04em; --text-display--font-weight: 500;
  --text-section: 32px;  --text-section--line-height: 1.2;  --text-section--letter-spacing: -0.025em; --text-section--font-weight: 500;
  --text-eyebrow: 12px;  --text-eyebrow--line-height: 16px; --text-eyebrow--letter-spacing: 0.12em;

  --shadow-btn-primary: 0 0 0 2px rgba(0,0,0,.5), 0 0 14px rgba(255,255,255,.19), inset 0 -1px .4px rgba(0,0,0,.2), inset 0 1px .4px #fff;
  --shadow-btn-secondary: inset 0 1px 0 rgba(255,255,255,.05), 0 0 0 1px rgba(255,255,255,.25), inset 0 -1px 0 rgba(0,0,0,.2);
  --shadow-chip: inset 0 0 0 .5px rgba(255,255,255,.1), inset 0 0 10px rgba(255,255,255,.024);
  --shadow-window: 0 12px 24px 6px rgba(0,0,0,.2);
  --shadow-hl: inset 0 1px 0 rgba(255,255,255,.06);
}
```

## Tailwind v3 (`tailwind.config.js`)

```js
export default {
  theme: {
    extend: {
      colors: { bg: '#07080a', accent: '#ff6363', info: '#56c2ff', 'gray-1': '#9c9c9d', 'gray-2': '#6a6b6c', 'line-solid': '#2f3031' },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'], mono: ['"JetBrains Mono"', 'ui-monospace'] },
      borderRadius: { xs: '4px', sm: '6px', md: '8px', lg: '10px', xl: '16px', '2xl': '30px' },
      fontSize: {
        display: ['48px', { lineHeight: '1.05', letterSpacing: '-0.04em', fontWeight: '500' }],
        section: ['32px', { lineHeight: '1.2', letterSpacing: '-0.025em', fontWeight: '500' }],
        eyebrow: ['12px', { lineHeight: '16px', letterSpacing: '0.12em', fontWeight: '500' }],
      },
      boxShadow: {
        'btn-primary': '0 0 0 2px rgba(0,0,0,.5), 0 0 14px rgba(255,255,255,.19), inset 0 -1px .4px rgba(0,0,0,.2), inset 0 1px .4px #fff',
        'btn-secondary': 'inset 0 1px 0 rgba(255,255,255,.05), 0 0 0 1px rgba(255,255,255,.25), inset 0 -1px 0 rgba(0,0,0,.2)',
        chip: 'inset 0 0 0 .5px rgba(255,255,255,.1), inset 0 0 10px rgba(255,255,255,.024)',
        window: '0 12px 24px 6px rgba(0,0,0,.2)',
        hl: 'inset 0 1px 0 rgba(255,255,255,.06)',
      },
    },
  },
};
```

## Utility recipes

| Element | Classes |
|---|---|
| Page | `bg-bg text-white font-sans antialiased` |
| H1 | `text-display max-sm:text-[36px]` |
| H2 | `text-section max-sm:text-[26px]` |
| Lead | `text-lg leading-normal text-white/50` |
| Eyebrow | `font-mono text-eyebrow uppercase text-accent` |
| Caption | `text-xs font-medium text-white/40` |
| Primary button | `inline-flex h-9 items-center gap-2 rounded-md bg-[#e6e6e6] px-3 text-sm font-medium tracking-[.2px] text-[#2f3031] shadow-btn-primary transition hover:bg-white active:translate-y-px` |
| Secondary button | `inline-flex h-9 items-center gap-2 rounded-md bg-gradient-to-b from-white/[.03] to-white/10 px-3 text-sm font-medium shadow-btn-secondary transition active:translate-y-px` |
| Ghost button | `inline-flex h-[30px] items-center gap-1 rounded-md bg-white/10 px-2 text-sm text-white/75 hover:bg-white/15 hover:text-white` |
| Chip | `inline-flex h-[30px] items-center gap-1.5 rounded-lg pl-1.5 pr-2.5 text-sm text-white/35 shadow-chip aria-pressed:bg-white/[.07] aria-pressed:text-white/90` |
| Bento card | `rounded-2xl border border-white/[.04] bg-white/[.02] p-6` |
| Row | `flex items-center gap-3 rounded-[15px] border border-white/[.04] bg-white/[.03] px-5 py-4` |
| Panel | `rounded-xl border border-line-solid bg-[linear-gradient(137deg,#111214_4.87%,#0c0d0f_75.88%)]` |
| Raised panel | `rounded-xl border border-line-solid shadow-hl bg-[linear-gradient(137deg,#222326_4.87%,#151619_75.88%)]` |
| Glass nav | `sticky top-3 mx-auto max-w-[1204px] rounded-xl border border-white/[.06] bg-[linear-gradient(137deg,rgba(17,18,20,.75)_4.87%,rgba(12,13,15,.9)_75.88%)] px-8 py-4 shadow-[inset_0_1px_1px_rgba(255,255,255,.15)] backdrop-blur-[5px]` |
| Kbd | `inline-flex h-5 min-w-5 items-center justify-center rounded-sm px-1 text-[11px] text-white/60 shadow-[inset_0_0_0_1px_rgba(255,255,255,.2)]` |
| Input | `h-[42px] rounded-md border border-white/5 bg-white/5 px-3 text-sm placeholder:text-white/40 hover:border-white/[.08]` |
| Window | `overflow-hidden rounded-md bg-[linear-gradient(rgba(38,38,38,.96),rgba(30,30,30,.96))] text-[13px] shadow-window ring-1 ring-white/[.06]` |
| Fade bottom | `[mask-image:linear-gradient(#000_55%,transparent)]` |
| Section spacing | `py-24 md:py-40` |
