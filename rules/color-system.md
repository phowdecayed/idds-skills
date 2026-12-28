# Color System

## IDDS
Source: https://design.inadigital.go.id/foundation/color/

Three families, each with one job:

| Family | Job |
|---|---|
| Brand | institution identity: header, primary button, core product elements |
| Sentiment | system status: success, warning, error |
| Neutral | background, text, icon, divider |

Content meaning: **red** negative or destructive · **green** success, good progress,
confirmation · **grey** neutral text, background, borders · **blue** guidance and information.

Rules: keep a text and its icon in the same color family · solid color for text, never a
gradient · support light and dark mode with the same hierarchy ·
apply product colors before switching brand mode.

## Tokens (from `@idds/styles`)

Use as Tailwind utilities (`bg-`, `text-`, `border-`, `ring-`).

| Token | Light | Use |
|---|---|---|
| `background-primary` | #ffffff | page and cards |
| `background-secondary` | #fdfbfb | subtle section |
| `background-tertiary` | grey ~#f2f2f2 | hover, inset |
| `background-overlay` | #1f1f1f7a | modal/drawer scrim |
| `content-primary` | #1f1f1f (16.5:1) | main text |
| `content-secondary` | #525252 (7.8:1) | secondary text |
| `content-tertiary` | #a3a3a3 (2.5:1) | decoration and disabled only |
| `content-guide` | #0968f6 (4.9:1) | informational link/text |
| `content-negative` | #f02d2d (4.1:1) | icons, borders, large text |
| `content-positive` | #3cc14e (2.35:1) | icons and fills only |
| `stroke-primary` | #e5e5e5 | default border and divider |
| `stroke-secondary` | #737373 | emphasized border |
| `stroke-tertiary` | #1f1f1f | strongest border |

Scales `25/50…900`: `primary-*` (brand) and `guide-*`, `positive-*`, `warning-*`,
`negative-*` (50-900). `primary-primary` is the brand's main action color.
Primitive scales (`blue-*`, `green-*`, `neutral-*`, ...) exist for charts and illustration;
prefer the semantic names elsewhere.

Readable status text:

| Mode | success | warning | error |
|---|---|---|---|
| Light | `text-positive-600` | `text-warning-600` | `text-negative-600` |
| Dark | `dark:text-content-positive` | `dark:text-warning-500` | `dark:text-content-negative` |

`positive-600`, `warning-600` and `negative-600` drop below 4.5:1 on the dark background, so
pair them with the dark variant (`assets/idds-theme.css` defines `dark:`).
`bg-white` and `text-white` invert in dark mode.

## Brands

`setBrandTheme(name)` sets `data-brand` on `<html>`.

| Brand | Institution | `primary-primary` | White text on it |
|---|---|---|---|
| `inagov` | INAgov | #196bcd | 5.2:1 |
| `panrb` | Kementerian PANRB | #b42b2d | 6.3:1 |
| `bkn` | Badan Kepegawaian Negara | #de1d5e | 4.7:1 |
| `lan` | Lembaga Administrasi Negara | #2663a3 | 6.2:1 |
| `bgn` | Badan Gizi Nasional | #0058ff | 5.5:1 |
| `inaku` | INAku | #06264d | 15:1 |
| `default` | none | #141414 (near black) | 18:1 |

`inapas` (#cc1515) ships CSS but is not in the `BrandName` type.

**Skill convention:** `default` is intentionally neutral: near-black primary buttons are correct there. If the
product should look blue, choose `inagov`. For an institution without a theme, a custom
theme is possible (`../implementation/brand-theming.md`) but is **not in official IDDS
guidance**: confirm with the institution and the INA Digital team, and do not invent a brand.
Keep one brand per product.

Red brands (`panrb`) sit close to the error color, so error states there need icon and text,
not color alone.

## Skill convention

- Most of the screen is neutral; brand marks the primary action and active state.
- Status mapping:

| Status | Badge `variant` | Label |
|---|---|---|
| Draft | `neutral` | Draf |
| Submitted | `info` | Terkirim |
| Waiting / in verification | `warning` | Menunggu Verifikasi |
| Needs revision | `warning` | Perlu Perbaikan |
| Approved / done | `success` | Disetujui / Selesai |
| Rejected | `error` | Ditolak |
| Cancelled | `neutral` | Dibatalkan |
| Expired | `neutral` | Kedaluwarsa |

In 1.6.74 `Badge variant="neutral"` is unreadable in dark mode. If the product has dark mode,
override its text color there or use `info`, and keep the word.
