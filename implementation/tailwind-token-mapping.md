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

Copy `../assets/tailwind-v3.config.js` to `tailwind.config.js` (verified with 3.4.19), keep the
normal `@tailwind base/components/utilities` stylesheet, and import `@idds/react/index.css` in
the entry file. Either import order worked for `Button`.

```js
import idds from '@idds/styles/tailwind/ts/idds'
import brand from '@idds/styles/tailwind/ts/inagov' // default exports, flat keys
```

- The official getting-started page imports `iddsColorToken` and `panrbTokens` from
  `@idds/react`. Neither exists (the exports are `iddsColorTokens` and `panrbColorTokens`),
  so that snippet yields no colors.
- Opacity modifiers (`bg-primary-primary/50`) produce nothing in v3, because the tokens are
  CSS variables. Use a solid shade, or move to v4.
- `text-content-*`, `bg-background-*`, `border-stroke-*` work as in v4.

## Motion (skill convention)

`transition-colors duration-200` on interactive elements. IDDS overlays animate themselves.

For a custom institution theme, replace `setBrandTheme` with the steps in `brand-theming.md`.
