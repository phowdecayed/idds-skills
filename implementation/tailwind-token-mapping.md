# Tailwind and Tokens

## Setup (Tailwind v4)

1. Install: `npm i @idds/react tailwindcss @tailwindcss/vite @tabler/icons-react`
   (Vue: `@idds/vue`, `@tabler/icons-vue`). With pnpm also add `@idds/styles`.
2. Copy `../assets/idds-theme.css` to your main stylesheet and pick the brand import.
3. In the entry file:

```ts
import '@idds/react/index.css' // component CSS and --ina-* variables
import './main.css'
import { setBrandTheme } from '@idds/react'
setBrandTheme('inagov')
```

The token utilities resolve to `--ina-*` variables, which come from the component CSS.
Without that import (or `@idds/styles`' own CSS) colors are empty.

## What exists

| Utility family | Names |
|---|---|
| Surfaces | `bg-background-primary` `-secondary` `-tertiary` `-overlay` |
| Text | `text-content-primary` `-secondary` `-tertiary` `-guide` `-positive` `-negative` |
| Borders | `border-stroke-primary` `-secondary` `-tertiary` |
| Brand | `primary-25` … `primary-900`, `primary-primary` (needs the brand import) |
| Status | `guide-*` `positive-*` `warning-*` `negative-*` (50-900) |
| Spacing | standard Tailwind scale (`p-6` = 24px), see `../rules/spacing.md` |
| Type | `text-h1`…`text-caption-xs` (from `idds-theme.css`) |

There is **no** `surface`, `-subtle`, `success`, `error`, `info` or `content-disabled` token.

`idds.css` redefines Tailwind's `white`, `black`, `neutral`, `blue`, `red`, ... with IDDS
values, and `white`/`black` invert in dark mode.

Component CSS is unlayered, so it beats utilities: a `className` on an IDDS component may
not override its padding or color. Wrap the component instead, or use `!` deliberately.

## Tailwind v3

```js
// tailwind.config.js — export names are *ColorTokens (the docs' `iddsColorToken` is wrong)
import { iddsColorTokens, inagovColorTokens } from '@idds/react'

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,vue}'],
  theme: { extend: { colors: { ...iddsColorTokens, ...inagovColorTokens } } },
}
```

Importing the component package into a config file can fail on its CSS; if so, import from
`@idds/styles/tailwind/ts/idds` and `.../inagov`. Not verified on v3.

## Motion (skill convention)

`transition-colors duration-200` on interactive elements. IDDS overlays animate themselves.

For a custom institution theme, replace `setBrandTheme` with the steps in `brand-theming.md`.
