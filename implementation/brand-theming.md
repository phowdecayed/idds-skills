# Brand Theming

**Status: custom themes are outside official IDDS guidance.** The IDDS site documents
`setBrandTheme` with `inagov`, `panrb`, `bkn`, `lan`, `bgn` and `default` only (`inaku` and
`inapas` ship in the packages but are not listed there). `setCustomTheme` is exported by the packages but is
not documented there (checked 2026-12-28). Before a custom theme goes to production, say this
to the user and have them confirm with the institution and the INA Digital team.

## Which path

| Institution | Do |
|---|---|
| Has a shipped theme (`inagov`, `panrb`, `bkn`, `lan`, `bgn`, `inaku`, `inapas`) | `setBrandTheme(name)` + that brand's Tailwind CSS. Do not generate anything |
| Other, official color known | generate a custom theme (below) |
| Color unknown | ask; meanwhile use `inagov` and say so |

Never invent an institution's color. Use the value from its brand manual or the user.

## Generate

Interactive: open `../assets/theme-configurator.html` in a browser (presets, custom hex,
light and dark preview, contrast table, copyable CSS, setup and JSON).

Command line:

```bash
node <skill-dir>/scripts/brand-theme.mjs --primary '#0f766e' --name dinas-x --out src/theme-brand.css
```

Exit code 1 means a contrast pair failed. The brand color is not changed silently; add
`--suggested` to use the darker action shade it proposes, and tell the user.

The 25-900 scale is an approximation built from the shipped brands (**skill convention**).
An institution's official palette, if it has one, wins.

## Install (React; Vue is the same with `@idds/vue`)

```ts
import '@idds/react/index.css'
import './main.css'        // assets/idds-theme.css; any brand import maps the utilities
import './theme-brand.css' // generated
import { setCustomTheme } from '@idds/react'

document.documentElement.setAttribute('data-ina-brand', 'dinas-x')
setCustomTheme({ name: 'dinas-x', colors: {} })
```

## Why it is built this way (verified on 1.6.74)

- Importing `@idds/react` runs an initializer that writes the default (near black) primary
  colors **inline** on `<html>`. CSS alone cannot override them; `setCustomTheme` with
  `colors: {}` removes them.
- Colors passed in `colors` are set inline, so they also override dark mode. Keeping the
  values in CSS lets dark mode work.
- `setBrandTheme('something-unknown')` silently falls back to `default`.
- `setCustomTheme` ignores `colors` when `name` is a shipped brand.
- Keys in `colors` are converted by hyphenating capitals only: use `'primary-500'`
  (`primary500` would become the useless `--ina-primary500`) and `primaryPrimary`.
- In dark mode the Button text is `#141414`, so the dark action shade must be light.

## When the brand color cannot be an action color

Light brands (yellow, amber, lime) fail with white text. Offer the suggested darker shade for
buttons and keep the original only as an accent area with dark text (`#1f1f1f`, fixed, because
`content-primary` turns light in dark mode). Never use `primary-500` as small text without
checking it.

No institution name given: use a placeholder name, say so, and ask.

## Check

Toggle dark mode, hover and focus the primary button, and open a selected tab, checkbox and
pagination: they all read `--ina-primary-*`. A brand hue close to red, green or amber needs
icons and text on every status.
