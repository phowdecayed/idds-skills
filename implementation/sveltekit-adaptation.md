# Implementation: SvelteKit Adaptation

IDDS publishes packages for React, Vue and plain JavaScript (`@idds/js`), not Svelte. A
SvelteKit app therefore **adapts** IDDS: say so in the README and in your report.

## Styles

Install `@idds/styles` and reuse its variables; do not copy hex values.

```ts
// src/routes/+layout.svelte <script>
import '@idds/styles/base' // --ina-* variables, brands, dark mode
import '../app.css' // copy of the skill's assets/idds-theme.css
```

```svelte
<!-- src/app.html -->
<html lang="id" data-brand="inagov" data-theme="light">
```

Utilities are then the same as in React: `bg-primary-primary`, `text-content-primary`,
`border-stroke-primary`.

## Components

| Need | Choose |
|---|---|
| button, input, card, badge, table | your own Svelte component on native elements |
| date picker and other complex widgets | `@idds/js`, after reading `vanilla-idds.md` and `known-gaps.md` |

Give your component the IDDS prop names (`hierarchy`, `size`, `disabled`), not styling props,
so a later switch is cheap and reviewers can compare with the official docs. The example uses
Svelte 5 syntax. `type` defaults to `button`; pass `type="submit"` to send a form.

```svelte
<script lang="ts">
  let { hierarchy = 'primary', size = 'md', type = 'button', loading = false, children, ...rest } = $props()
</script>

<button {type} class="idds-button" data-hierarchy={hierarchy} data-size={size} aria-busy={loading} {...rest}>
  {#if loading}Memproses…{:else}{@render children()}{/if}
</button>
```

Style `.idds-button` with the variables above, and keep the visible focus ring.

## Forms

Use form actions with server-side validation, then enhance them. A request should still
submit without client JavaScript.

## Check

The rendered audit (`scripts/audit-page.mjs`) works on any framework. Rules that look for
IDDS class names do not apply to your own components, so review those by hand.
