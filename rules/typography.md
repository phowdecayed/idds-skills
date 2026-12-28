# Typography

## IDDS
Source: https://design.inadigital.go.id/foundation/typography/

Font: **Inter**. Icons: Tabler. (The docs site uses its own display font for headings; that
is not the product font; an observation, not from the foundation page.)

| Style | Size / line height | Letter spacing | Utility* |
|---|---|---|---|
| Display Large | 52 / 56 | -2% | `text-display-lg` |
| Display Small | 44 / 48 | -2% | `text-display-sm` |
| Heading H1 | 40 / 48 | 0 | `text-h1` |
| Heading H2 | 36 / 44 | 0 | `text-h2` |
| Heading H3 | 32 / 40 | 0 | `text-h3` |
| Heading H4 | 28 / 36 | 0 | `text-h4` |
| Heading H5 | 24 / 32 | 0 | `text-h5` |
| Body Large | 20 / 28 | 0 | `text-body-lg` |
| Body | 18 / 26 | 0 | `text-body` |
| Body Small | 16 / 24 | 0 | `text-body-sm` |
| Caption | 14 / 20 | 0 | `text-caption` |
| Caption Small | 12 / 16 | 0 | `text-caption-sm` |
| Caption Extra Small | 10 / 12 | 0 | `text-caption-xs` |

\* Utilities come from `assets/idds-theme.css`. `@idds/styles` ships color tokens only.

Capitalization:
- **Title Case:** page titles, feature names, campaign titles.
- **Sentence case:** button labels, system messages, form fields, body content.
- **ALL CAPS:** official abbreviations and identification codes only.

Alignment: left or center (right for RTL); never justified. Line length 50-60 characters.

## Skill convention

- One `h1` per page; heading levels follow structure, not size. On mobile, step the visual
  size down (`text-h3 md:text-h2`) and keep the element.
- Weights: 400 body, 500 labels, 600 headings. `index.css` loads Inter 400 only, so load
  500-700 as `assets/idds-theme.css` does.
- Product UI mostly uses 16px (body) and 14px (dense UI, helper text). Keep 10px for rare
  microcopy; no essential information below 14px.
- Metric values may be larger than their label; the label stays readable.
