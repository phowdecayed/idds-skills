# Plain HTML/JS (`@idds/js`)

Checked with `@idds/js` 1.6.9 and `@idds/styles` 1.6.43 in Chromium. No type definitions
ship, so check `dist/index.iife.js` before using an option.

## Setup

Use the IIFE bundle, also inside bundled apps (copy it to the public folder). The ESM
`initAll()` throws a `ReferenceError` and leaves components dead. Pin versions.

```html
<html lang="id" data-brand="inagov">
<link rel="stylesheet" href="https://unpkg.com/@idds/styles@1.6.43/dist/index.min.css">
<!-- markup -->
<script src="https://unpkg.com/@idds/js@1.6.9/dist/index.iife.js"></script>
<script>/* your code: plain JavaScript, not TypeScript */</script>
```

In a bundler, `import '@idds/styles'` (`@idds/styles/index.css` does not resolve). Do not
import `@idds/js/style.css`: it uses other `ina-ss-*` classes.

## Usage

The bundle initializes the markup present at `DOMContentLoaded`. Do not call `initX()` again
for it; call the matching `InaUI.initX` once for elements added later.

```js
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
el.addEventListener('chip:select', (e) => e.detail.value) // not chip:change
InaUI.showToast({ title: esc(title), state: 'positive' }) // state, not variant
new InaUI.DatePicker('#date', { onChange }) // inline, right after the bundle
addEventListener('load', () => new InaUI.Table('#rows', { // only after load
  columns: [{ header: 'Nama', accessor: 'name', render: (r) => esc(r.name) }], // no sortable
  data,
}))
```

## Traps

| Trap | Do instead |
|---|---|
| Table `sortable: true` throws | leave it off; sort your data yourself |
| `showToast` and Table `render` insert raw HTML | escape every dynamic value |
| `.ina-file-upload` renders file names as HTML | use `.ina-single-file-upload` |
| `.ina-basic-dropdown` is not initialized by the bundle | write the open/close code |
| `initToggle` twice breaks keyboard toggling | initialize once |
| Toast has no `aria-live` | also show a persistent message |
| Drawer is `complementary`, focus stays outside | see below |
| No password reveal, input clear or keyboard tooltip | write them |
| Docs use unstyled `ina-button--hierarchy-*`, `--size-md` | `ina-button--primary ina-button--md` |
| Docs use `ina-text-field__icon--prefix` | `ina-text-field__prefix-icon` |
| Accordion markup from the package README does nothing | use `.ina-accordion__toggle` markup from the site |

Drawer: put `role="dialog" aria-modal="true" aria-labelledby="…"` in the markup. On
`drawer:open` set `inert` on the other `body` children and focus the close button; when the
drawer's `style.display` returns to `none`, remove `inert` and focus the trigger.

With the Tailwind browser CDN, token utilities only work after pasting
`@idds/styles/dist/tailwind/css/idds.css` into `<style type="text/tailwindcss">`.
