# Known package gaps

Observed in Chromium with `@idds/react` 1.6.74, `@idds/vue` 1.6.71, `@idds/js` 1.6.9 and
`@idds/styles` 1.6.43. One row per component. Names in the **Probe** column are tested by
`tests/gaps.mjs`; `manual` rows are not. On a newer version run `npm run gaps:latest` in
`tests/` and delete the workaround for anything reported fixed.

Hooks and CSS named below live in `../templates/shared/idds-a11y.js` and
`../templates/shared/idds-fixes.css`.

## React

| Component | Probe | Problem | Workaround |
|---|---|---|---|
| `Accordion` | `accordion.closed-focusable` | content of a closed item stays focusable | `idds-fixes.css` |
| `ActionDropdown` | `actiondropdown.menu-hidden` | menu stays `visibility: hidden`; the hidden menu can also widen the page | `BasicDropdown` (`trigger`, `content`), or add `.ina-action-dropdown .ina-action-dropdown__menu--visible{opacity:1;visibility:visible;pointer-events:auto}` |
| `Alert` | `alert.mobile-10px`, `alert.caution-contrast` | message is 10px on mobile; `critical` title about 3.6:1, `caution` title about 1.7:1 | `idds-fixes.css` |
| `Avatar` | `avatar.initials-10px` | `size={32}` renders initials at 10px on mobile widths | use 40 or larger for initials |
| `Badge` | `badge.neutral-dark` | `variant="neutral"` text equals its background in dark mode | use `info`, or override in dark mode |
| `Button` | `button.sm-10px`, `button.dark-contrast`, `button.hover-contrast` | `size="sm"` label is 10px on mobile; primary text about 3.5:1 in dark mode for `inagov` and drops below 4.5:1 on hover | `md` for mobile actions; dark override in `component-api.md`; hover and dark override in `idds-fixes.css` |
| `Card` | `card.empty-media` | without `mediaSrc` an empty media box stays | `CardPlain`, max width 400px |
| `CardPlain` | `cardplain.stretches` | flex column, so buttons and badges stretch; has its own padding (12px mobile) | `items-start`; no extra `p-*` |
| `Chip` | `chip.no-pressed`, `chip.wraps` | no `aria-pressed`; wraps onto several lines | `useChipPressed` + `.chips-row` |
| `DatePicker` | `datepicker.crash` | default mode `range` without `selected` crashes the render (`a is not iterable`) | `mode="single"` or `selected={[]}` |
| `Drawer` | `drawer.no-dialog` | no `role="dialog"`, focus stays on the page (scroll lock and `Escape` work). `left`/`right` become a bottom panel on narrow screens | `useDrawerDialog`; use `position="bottom"` there |
| `InputSearch` | `inputsearch.clear-unfocusable`, `inputsearch.inline-onchange`, `inputsearch.strips-punctuation` | clear control is a `div` (no name, no tab stop); `onChange` runs from an effect, so an inline handler loops; typed punctuation is removed (`PS-2026-0148` becomes `PS20260148`) | `useSearchClear`; `useCallback`; use `TextField` to search ticket numbers, emails or addresses |
| `Pagination` | `pagination.unnamed-arrows` | arrow buttons have no accessible name | `usePaginationLabels`; report upstream |
| `PhoneInput` | `phoneinput.small-target` | with Tailwind preflight the country button is 18px high on mobile | report upstream |
| `SelectDropdown` | `selectdropdown.unlabelled` | the visible label is not associated with its input | check with the audit; if it matters use a native `<select>` with a `<label>` |
| `Alert` (dark) | `alert.dark-description`, `alert.info-contrast` | description about 1.1:1 on the light box in dark mode; `info` title 4.35:1 in both modes | `idds-fixes.css` |
| `Chip` (color) | `chip.dark-unreadable`, `chip.filled-selected-contrast` | unselected chips are white on white in dark mode; filled selected about 2.8:1 | `idds-fixes.css` |
| `Badge` (brand) | `badge.brand-contrast` | soft brand badge below 4.5:1 | `idds-fixes.css` |
| `RadioInput` (dark) | `radio.dark-label` | group label stays dark on a dark page | `idds-fixes.css` |
| `TextField` (dark) | `textfield.dark-error-contrast` | error text and required mark about 4.49:1 | `idds-fixes.css` |
| Clear (×) icons of inputs | `textfield.clear-icon-contrast` | about 2.5:1 since 1.6.74 (`content-tertiary`) | `idds-fixes.css` |
| `Stepper` | `stepper.inactive-contrast` | labels and numbers of later steps about 2.5:1 | `idds-fixes.css` |
| `TextField`, `TextArea`, `PasswordInput` | `textfield.label-id`, `textfield.no-invalid` | `id` comes from the label, so "Kata sandi" breaks `aria-describedby`; no `aria-invalid` | pass an `id` without spaces and `aria-invalid` |
| Any input | `input.placeholder-contrast`, `input.required-contrast` | placeholder about 2.5:1; required mark and error text about 4.1:1 | `idds-fixes.css`; never put required information only in a placeholder |
| `Toast` | `toast.not-announced` | no `role`/`aria-live` | also show a persistent `Alert` or inline status |
| Mobile type | manual | several components render 12px text and text fields are about 36px high | package default; raise it only for information users must read, and record it |

## Vue

`Drawer` has `role="dialog"` and takes focus. Rows not listed here were not tested in Vue.

| Component | Probe | Problem | Workaround |
|---|---|---|---|
| `Accordion` | `vue.accordion-double` | `@toggle` calls the handler twice | `:on-toggle` |
| `Card` | `vue.card-empty-media` | without media an empty box stays | `CardPlain` |
| `Chip` | `vue.chip-double`, `vue.chip-wraps` | `@select` fires twice; wraps | `:on-select`; `.chips-row` |
| `Pagination` | `vue.pagination-english` | arrow labels are in English | override, or report upstream |
| `Table` | `vue.table-double` | `@row-click` fires twice | `:on-row-click` with `row-clickable` |
| `TabHorizontal` | `vue.tabs-double` | `@change` fires twice | `:on-change` |

## Plain JS (`@idds/js`)

| Component | Probe | Problem | Workaround |
|---|---|---|---|
| ESM entry | `js.initall-throws` | `initAll()` throws a `ReferenceError` | use the IIFE bundle |
| `Table` | `js.table-sortable` | `sortable: true` throws | leave it off and sort the data yourself |
| `showToast` | `js.toast-html` | title and message are inserted as raw HTML | escape every dynamic value |

More `@idds/js` traps that are not probed: `vanilla-idds.md`.
