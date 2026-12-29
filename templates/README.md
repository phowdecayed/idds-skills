# Templates (React)

For dashboard, registration and article catalog, composition follows
`../patterns/official-examples.md`.

Starting points built with IDDS components and semantic HTML. Data is sample data.

| Folder | Screen | Shows |
|---|---|---|
| `publik/` | public landing / service catalogue | header with logo slot, footer, search, scrolling chip row, cards, empty state |
| `shared/` | app shell | sidebar, mobile drawer menu, top bar, skip link |
| `dashboard/` | component adoption | date pickers, trend cards, bar chart, agency filters, sortable table, pagination, detail drawer |
| `formulir/` | registration | standalone card, validation, busy and success states, optional Google sign-up |
| `katalog-artikel/` | article list | category chips, photo cards, optional title search, empty state, pagination |

`shared/idds-a11y.js` and `shared/idds-fixes.css` fill package gaps (dialog, labels, chip row).

The catalog uses six sample photos from the [IDDS article demo](https://design.inadigital.go.id/playground/react/articles).
Replace them and the sample stories before publishing. Pass `imageSrc` to resolve
image IDs to URLs and `searchable` to enable title search.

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

### Dashboard

The [INAgov example](https://design.inadigital.go.id/playground/react/dashboard)
supplies the visual reference and the [demo logo](https://design.inadigital.go.id/_astro/inagov.Cn0sNh44.svg).
Replace the logo, alt text, links and notification state before using the sidebar in another product.
Pass `user`, `logoSrc`, `rows` and a synchronous `report({ period, date, range })` selector
to `Dashboard`. The selector returns three metrics and six values in the order of
`CATEGORIES`. Dates use `dd/MM/yyyy`. The included selector simulates date changes.
The 100 sample rows repeat ten agencies with example units to demonstrate pagination.
Use unique numeric IDs, numeric progress and rupiah amounts, and replace the example
statuses with your service’s labels. Filters and sorting operate on the supplied rows.

### Registration

Use `Formulir` directly, without the playground sidebar. Pass a `register` handler
and set `termsHref` and `privacyHref` to the product’s policy pages. The template
uses a linked notice and no longer sends an `agreed` field. If explicit consent is
required, retain the checkbox and its validation in your integration.

Pass `onGoogle` to start your Google sign-up flow. Omitting it hides the divider and
button. The static preview illustrates this option. The country flag loads at runtime.
