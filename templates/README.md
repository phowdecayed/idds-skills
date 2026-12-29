# Templates (React)

For dashboard, registration and article catalog, composition follows
`../patterns/official-examples.md`; the dashboard and article templates illustrate code patterns and differ in layout.

Starting points built only from exported IDDS components. Data is sample data.

| Folder | Screen | Shows |
|---|---|---|
| `publik/` | public landing / service catalogue | header with logo slot, footer, search, scrolling chip row, cards, empty state |
| `shared/` | app shell | sidebar, mobile drawer menu, top bar, skip link |
| `dashboard/` | operator dashboard | metrics, tabs, comparison chart with tooltips, table, drawer (bottom sheet on mobile), loading and error |
| `formulir/` | registration | standalone card, validation, busy and success states, optional Google sign-up |
| `katalog-artikel/` | article list | tabs, search, cards, empty state, pagination |

`shared/idds-a11y.js` and `shared/idds-fixes.css` fill package gaps (dialog, labels, chip row).

Copy the folder you need plus `shared/`, set up CSS as in
`../implementation/tailwind-token-mapping.md`, then add the theme:

```tsx
import '@idds/react/index.css'
import './main.css' // copy of ../assets/idds-theme.css
import { setBrandTheme } from '@idds/react'
setBrandTheme('inagov')
```

Replace sample data, logo text, routes and the `register`/`onRetry` handlers.

**Static previews:** `preview/*.html` are rendered from these components (component CSS
comes from unpkg, so they need a network). They show layout, not interaction.

Vue: port using the prop table in `../implementation/component-api.md`.


### Registration

Use `Formulir` directly, without the playground sidebar. Pass a `register` handler
and set `termsHref` and `privacyHref` to the product’s policy pages. The template
uses a linked notice and no longer sends an `agreed` field. If explicit consent is
required, retain the checkbox and its validation in your integration.

Pass `onGoogle` to start your Google sign-up flow. Omitting it hides the divider and
button. The static preview illustrates this option. The country flag loads at runtime.
