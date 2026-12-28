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
1. `h1` + one-line description; date-range `DatePicker` top right (below the title on mobile).
2. Three metric cards: label, large value, trend line with arrow and context, colored icon
   block top right.
3. Chart card: title, segmented period control left, date picker right, bar chart in blue
   steps, legend below.
4. Table card: search left, filter dropdowns right; checkbox column; avatar + name +
   subtext; circular progress with percent; status badge with text; amount; "Lihat Detail"
   button; footer with rows per page left and page controls right.

## Form
One centered card (about 530px): title, description, fields in one column with required
asterisk, helper under phone and password, full-width primary button, "Atau" divider,
outlined Google button, consent line. Use a third-party sign-in only if the product has one.

## Article catalog
`h1` + description, category chips, grid of 3 image cards (about 300px; image, one-line
truncated title, two-line description), `Pagination` with rows per page.

## Differences from the guide pages
- The category chips are choice chips ("Semua" selected, deselected when another is picked),
  but they wrap at 375px; the chip guide asks for one scrollable row.
- The chart uses one color per category plus a legend that repeats the axis labels.
