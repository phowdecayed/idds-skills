# Templates (React)

Starting points built only from exported IDDS components. Data is sample data.

| Folder | Screen | Shows |
|---|---|---|
| `shared/` | app shell | sidebar, mobile drawer menu, top bar, skip link |
| `dashboard/` | operator dashboard | metrics, tabs, comparison chart with tooltips, table, drawer (bottom sheet on mobile), loading and error |
| `formulir/` | registration | field validation, error summary, busy button, success |
| `katalog-artikel/` | article list | tabs, search, cards, empty state, pagination |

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
