# Articles and Content Cards

**IDDS**, from `https://design.inadigital.go.id/pattern/<slug>/guide/`.

## Blog post (`blog-post`)
Header (category, title, author, date, reading time) → content → related articles.
32px between blocks on desktop, 24px on mobile (`gap-8` / `gap-6`).

## Blog section (`blog-section`)
Section title, cards, "see more" link. 3-4 columns on desktop, stacked on mobile; equal card
sizes; left or center aligned.

## Card data (`card-data`)
Title, amount, trend information, icon, optional chart. Labels 2-3 words. *Highlight*
metrics for single values, *chart* metrics when the trend matters.

## Skill convention
- Components: `Card` (or a plain `article` when there is no image), `Badge` for category,
  `Pagination` past 20 items. Card rules: `../rules/components.md`.
- A trend needs a comparison period and a word or icon, not color alone.
- Reading column 50-60 characters (`max-w-prose` or narrower).
- Example: `../templates/katalog-artikel/`.

## IDDS examples

Blog post header order: category, reading time, title, description, date, author. Related
articles carry "Lihat Semua" at the top right. A divider with 32px above and below separates
blog-post blocks.
