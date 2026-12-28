# Icons, Logo, Effects, Overlay, Illustration

Sections restate **IDDS** pages; sentences marked "(skill)" are this skill's advice.

## Icons
Source: https://design.inadigital.go.id/foundation/iconography/

Library: **Tabler** (`@tabler/icons-react`, `@tabler/icons-vue`).

| Size | Stroke |
|---|---|
| 24px (primary) | 2px |
| 20px (primary) | 1.5px |
| 16 / 14 / 12px | 1.25px |
| 64px area (empty states only) | 5px |

(skill) Tabler defaults to stroke 2, so pass `stroke={1.5}` or `stroke={1.25}` at smaller sizes.
One color per icon. Do not reshape icons or mix in another style; ask the design team for
missing ones.

## Logo
Source: https://design.inadigital.go.id/foundation/logo/

Minimum height 32px on screen. Clear space on all sides at least the height of the "gov"
letters. Use the black, white or grey versions on difficult backgrounds. No low contrast,
distortion, rearrangement, perspective, shadow, glow or emboss.
The images show the brand blue on white or light neutrals and white on near-black; a light
blue logo on a dark blue background is shown as wrong (skill: use white on brand blue). (skill) Never draw or generate a
substitute government logo; use a labelled placeholder until the official file is supplied.

## Effects
Source: https://design.inadigital.go.id/foundation/effects/

| Shadow | For | Utility (skill convention) |
|---|---|---|
| Focused: tight, sharp | cards, buttons, forms; keeps them on the surface | `shadow-sm` |
| Float: wide, soft | tooltip, dropdown, floating button, modal; hover lift | `shadow-lg` |

The utilities are approximations. The Effects images draw Focused as a halo with no offset
(`0 0 4px 6px rgb(31 31 31/.04), 0 0 6px rgb(31 31 31/.1)`) and Float as
`0 4px 6px -2px rgb(10 13 18/.03), 0 12px 16px -4px rgb(10 13 18/.08)`.

## Overlay
Source: https://design.inadigital.go.id/foundation/overlay/

Used to focus attention (modal, drawer, bottom sheet) or block interaction (loading).
Not too dark, not too light; the official example is about 48%, like `background-overlay`. (skill) IDDS components bring their own; custom ones use
`bg-background-overlay`.

## Illustration
Source: https://design.inadigital.go.id/foundation/illustration/

Principles: trustworthy, clear and simple, human and warm, inclusive (culture, gender, age),
consistent yet adaptable. Style: geometric plus organic shapes, rounded corners, line art.

- Types: **Hero** (narrative: onboarding, home, banner; front or top view), **State**
  (empty, error, success), **Spot** (small supporting graphics).
- Color: **static** colors on main objects (never change with theme), **dynamic** colors on
  supporting objects (follow the brand).
- Use everyday metaphors; avoid abstract, overly technical, stern or intimidating scenes.

- Avoid text inside images. State illustrations are 280×210 (4:3).
- **Spot** illustrations have no living characters, use **dynamic colors only**, 1:1, about
  50-150px.

Skill convention: illustration comes from the official IDDS assets or the product's design
team. Do not substitute stock art or emoji; leave a labelled placeholder.
