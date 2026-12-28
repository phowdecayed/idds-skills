# Spacing and Radius

## IDDS
Source: https://design.inadigital.go.id/foundation/spacing/

| IDDS token | px | Tailwind unit |
|---|---:|---:|
| spacing-0 | 0 | `0` |
| spacing-2 | 2 | `0.5` |
| spacing-4 | 4 | `1` |
| spacing-8 | 8 | `2` |
| spacing-12 | 12 | `3` |
| spacing-16 | 16 | `4` |
| spacing-24 | 24 | `6` |
| spacing-32 | 32 | `8` |
| spacing-40 | 40 | `10` |
| spacing-48 | 48 | `12` |
| spacing-56 | 56 | `14` |
| spacing-64 | 64 | `16` |
| spacing-80 | 80 | `20` |
| spacing-128 | 128 | `32` |

The token number is **pixels**; the Tailwind class is pixels ÷ 4. `p-4`, `p-6` are correct
IDDS spacing.

Official layout values (from the blog-post pattern and table-cell component pages):
- Article page: 32px between header, content and related articles on desktop, 24px on mobile.
- Table icon actions: 16px between icons.

## Radius (from `@idds/styles`)

| Token | px | Tailwind |
|---|---:|---|
| `--ina-radius-base` | 4 | `rounded-sm` |
| `--ina-radius-md` | 6 | `rounded-md` |
| `--ina-radius-lg` | 8 | `rounded-lg` (IDDS Button) |
| `--ina-radius-xl` | 12 | `rounded-xl` |
| `--ina-radius-2xl` | 16 | `rounded-2xl` |
| `--ina-radius-full` | — | `rounded-full` |

## Skill convention

| Situation | Spacing |
|---|---|
| Icon to text | `gap-2` |
| Label to input | `gap-1` or `gap-2` |
| Between fields | `gap-4` or `gap-6` |
| Between form sections | `gap-8` or `gap-10` |
| Card padding | `p-4`, `p-6`, `p-8` |
| Card grid gap | `gap-4` or `gap-6` |
| Page padding | `px-4` mobile, `px-6`/`px-8` desktop |
| Major public-page sections | `py-20`, `py-32` |

Component sizes are not spacing: `h-10` (40px) and `w-60` (240px) are fine.
Controls are 32, 40, 44, 48 or 56px tall; let IDDS `size` props set them.
