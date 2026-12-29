# Official reference screens

**IDDS** publishes three live React screens at https://design.inadigital.go.id/implementation
("Penerapan di Sistem Pemerintahan"), brand `inagov`. Read this before building a dashboard,
registration form or article catalog. Observed 2026-12-28 at 1280px and 375px.

| Screen | URL path (`/playground/react/…`) |
|---|---|
| Dashboard | `dashboard` |
| Form | `form-submission` |
| Article catalog | `articles` |

Use them for **composition**. Where they differ from a guide page, the guide text wins, and
they are not an accessibility reference (they show the same package gaps).

## Shared shell
Desktop: sidebar about 264px with the logo, collapse button and notification button on top,
menu items with 20px icons (selected: tinted background, brand text), user (avatar, name,
role, ⋮ menu) pinned to the bottom. Mobile: top bar with menu button left and avatar menu
right; the sidebar is hidden.

## Dashboard
Start with [Dashboard.jsx](../templates/dashboard/Dashboard.jsx) and its sidebar for
this composition. Use the sample INAgov identity only for the demo. For other products
replace the identity, metrics and agency data while preserving the layout.

1. `h1` + one-line description; date-range `DatePicker` top right (below the title on mobile).
2. Three metric cards: label, large value, trend line with arrow and context, colored icon
   block top right.
3. Chart card: title, segmented period control left, date picker right, vertical bars in blue
   steps, legend below.
4. Table card: search left, filter dropdowns right; checkbox column; avatar + name +
   subtext; circular progress with percent; status badge with text; amount; "Lihat Detail"
   button; footer with rows per page left and page controls right.

## Form
Use the registration card on its own. The sidebar belongs to the playground shell.
Only include app navigation when the host product calls for it.

- Center one responsive card (about 538px wide) with a subtle border and shadow.
  Use 32px padding on desktop and 16px on narrow screens.
- Left-align the title and description. Stack name, phone, email, password and
  confirmation in one column with required markers, 44px inputs and 24px gaps.
  Show the country selector, phone purpose and password requirements. The example
  uses “Informasi ini digunakan untuk menghubungi Anda dan tidak akan dibagikan
  kepada pihak lain.” Keep that assurance only if it matches the service’s data practices.
- Follow the full-width primary action with "Atau" and an outlined provider button
  only when sign-in is configured. Use the full-color Google logo for Google sign-up.
  End with linked terms and privacy text.
  Keep explicit consent controls when the product requires them.

## Article catalog
Start from `templates/katalog-artikel/KatalogArtikel.jsx` and `templates/shared/`.
- In the INAgov shell, mark Katalog Artikel active. Use “Artikel” as the page
  heading with a short introduction. Only add search when requested.
- Use single-select outline chips with “Semua” selected initially, followed by
  “Layanan Publik”, “Kebijakan & Regulasi” and “Panduan Pengguna”. Reset to
  page one when the category changes.
- Lay out three columns on wide screens, two on tablets and one on phones.
  Use 24px gaps and top-aligned 16:9 photos. Keep the full linked title in
  an h2, visually truncated to one line, with a two-line summary.
- For long lists, start with 12 articles per page. Place the page size on
  the left and page navigation on the right below the grid.

## Differences from the guide pages
- The category chips are choice chips ("Semua" selected, deselected when another is picked),
  but they wrap at 375px; the chip guide asks for one scrollable row.
- The chart uses one color per category plus a legend that repeats the axis labels.
