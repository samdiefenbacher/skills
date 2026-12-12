# Tailwind mapping

For Tailwind projects. Keep `tokens.css` in the global stylesheet: the theme below points at its variables, so palette and voice presets (`data-palette`, `data-voice`) and brand overrides keep working. Copy the component classes from `tokens.css` into `@layer components`, or use the recipes below.

## Tailwind v4 (`app.css`)

```css
@import "tailwindcss";
@import "./tokens.css";

@theme inline {
  --color-bg: var(--bg);
  --color-s1: var(--s1);
  --color-s2: var(--s2);
  --color-s3: var(--s3);
  --color-line: var(--line);
  --color-line-2: var(--line-2);
  --color-tx: var(--tx);
  --color-tx-2: var(--tx-2);
  --color-tx-3: var(--tx-3);
  --color-tx-4: var(--tx-4);
  --color-ink: var(--ink);
  --color-accent: var(--accent);
  --color-accent-hi: var(--accent-hi);
  --color-on-accent: var(--on-accent);

  --font-disp: var(--f-disp);
  --font-sans: var(--f-sans);
  --font-mono: var(--f-mono);

  --radius: 2px;            /* the only radius; use rounded (and rounded-full for dots/avatars) */
}
```

## Tailwind v3 (`tailwind.config.js`)

```js
const v = (n) => `var(--${n})`;
export default {
  theme: {
    extend: {
      colors: {
        bg: v('bg'), s1: v('s1'), s2: v('s2'), s3: v('s3'), line: v('line'), 'line-2': v('line-2'),
        tx: v('tx'), 'tx-2': v('tx-2'), 'tx-3': v('tx-3'), 'tx-4': v('tx-4'), ink: v('ink'),
        accent: v('accent'), 'accent-hi': v('accent-hi'), 'on-accent': v('on-accent'),
      },
      fontFamily: { disp: v('f-disp'), sans: v('f-sans'), mono: v('f-mono') },
      borderRadius: { DEFAULT: '2px' },
      transitionDuration: { DEFAULT: '110ms' },
    },
  },
};
```

## Recipes

| Element | Classes |
|---|---|
| Page | `bg-bg text-tx font-sans text-[15px] leading-[1.6] antialiased` |
| Frame | `mx-auto max-w-[1280px] border-x border-line max-sm:border-x-0` |
| H1 | `font-disp font-bold text-[clamp(50px,10.4vw,152px)] leading-[.86] tracking-[-.012em]` |
| H2 | `font-disp font-bold text-[clamp(40px,5.4vw,76px)] leading-[.92]` |
| H3 | `font-sans font-semibold text-lg leading-snug tracking-[-.01em]` |
| Lead | `text-lg leading-[1.55] text-tx-2 max-w-[46ch]` |
| Label / rail text | `font-mono text-[11px] uppercase tracking-[.08em] text-tx-3` |
| Rail | `flex h-10 items-stretch border-b border-line font-mono text-[11px] uppercase tracking-[.08em] text-tx-3 [&>span]:flex [&>span]:items-center [&>span]:border-r [&>span]:border-line [&>span]:px-4` |
| Cells grid | `grid gap-px bg-line [&>*]:bg-bg` |
| Primary button | `inline-flex h-[38px] items-center gap-2 rounded bg-tx px-4 text-sm font-semibold text-ink transition-colors hover:bg-white active:translate-y-px` |
| Accent button | `inline-flex h-[38px] items-center gap-2 rounded bg-accent px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hi active:translate-y-px` |
| Secondary button | `inline-flex h-[38px] items-center gap-2 rounded border border-line-2 px-4 text-sm font-semibold transition-colors hover:border-tx hover:bg-tx hover:text-ink` |
| Panel | `rounded border border-line-2 bg-bg` |
| Panel header strip | `flex h-8 items-center gap-3 border-b border-line bg-s1 px-3 font-mono text-[11px] text-tx-3` |
| Selected list item | `bg-s3 text-tx shadow-[inset_2px_0_0_var(--accent)]` |
| Input | `h-[38px] w-full rounded border border-line-2 bg-bg px-3 text-sm placeholder:text-tx-4 hover:border-tx-4 focus:border-tx focus:shadow-[inset_0_0_0_1px_var(--tx)] focus:outline-none` |
| Chip (pressed) | `h-7 rounded border border-line-2 px-[11px] text-[13px] font-medium text-tx-2 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent` |
| Table header | `bg-s1 font-mono text-[11px] uppercase tracking-[.08em] text-tx-3 border-b border-line` |
| Focus | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent` |

Never use Tailwind's `bg-gradient-*`, `shadow-lg`-style soft glows on cards, `backdrop-blur`, or `rounded-lg`+ on anything but avatars and dots.
