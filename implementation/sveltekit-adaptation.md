# Implementation: SvelteKit Adaptation

## Purpose

Use this guide when applying IDDS principles in SvelteKit applications.

As of this skill version, IDDS publishes packages for React, Vue and plain JavaScript (`@idds/js`), not Svelte. For SvelteKit, use IDDS as a design reference and implement local Svelte components that follow IDDS principles, tokens, patterns, and accessibility requirements.

Do not claim official Svelte package support unless it is explicitly documented by IDDS.

---

## Recommended Approach

1. Define IDDS-aligned tokens.
2. Build local Svelte components.
3. Mirror the IDDS prop names.
4. Keep accessibility behavior built in.
5. Use Tailwind token mapping where helpful.
6. Document component usage.

---

## Suggested Folder Structure

```txt
src/
├── lib/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.svelte
│   │   │   ├── TextInput.svelte
│   │   │   ├── Select.svelte
│   │   │   ├── Checkbox.svelte
│   │   │   ├── Radio.svelte
│   │   │   ├── Alert.svelte
│   │   │   ├── Badge.svelte
│   │   │   ├── Card.svelte
│   │   │   ├── Modal.svelte
│   │   │   ├── Drawer.svelte
│   │   │   ├── Table.svelte
│   │   │   ├── Pagination.svelte
│   │   │   ├── Stepper.svelte
│   │   │   └── FileUpload.svelte
│   │   ├── layout/
│   │   └── patterns/
│   ├── tokens/
│   │   ├── colors.ts
│   │   ├── spacing.ts
│   │   └── typography.ts
│   └── utils/
├── routes/
└── app.css
```

---

## Component API Rules

Mirror IDDS prop names instead of raw styling props.

Example Button props:

```ts
type ButtonHierarchy = 'primary' | 'secondary' | 'tertiary' | 'link'
type ButtonSize = 'sm' | 'md' | 'lg'
```

Avoid:

```svelte
<Button color="blue" padding="17px" shadow="big" />
```

Prefer:

```svelte
<Button hierarchy="primary" size="md">Kirim Pengajuan</Button>
```

---

## Example Button Component Direction

```svelte
<script lang="ts">
  export let hierarchy: 'primary' | 'secondary' | 'tertiary' | 'link' = 'primary'
  export let size: 'sm' | 'md' | 'lg' = 'md'
  export let disabled = false
  export let loading = false
  export let type: 'button' | 'submit' | 'reset' = 'button'
</script>

<button
  {type}
  {disabled}
  aria-busy={loading}
  class="idds-button"
  data-hierarchy={hierarchy}
  data-size={size}
>
  {#if loading}
    <span aria-hidden="true">Memproses...</span>
  {:else}
    <slot />
  {/if}
</button>
```

---

## Token Strategy

Install `@idds/styles` and reuse the real tokens; do not copy hex values.

```ts
// src/routes/+layout.svelte <script>
import '@idds/styles/base' // --ina-* variables, brands, dark mode
import '../app.css' // copy of the skill's assets/idds-theme.css
```

```svelte
<!-- src/app.html -->
<html lang="id" data-brand="inagov" data-theme="light">
```

Local components then use the same utilities as React (`bg-primary-primary`,
`text-content-primary`, `border-stroke-primary`). Read `vanilla-idds.md` before using it (package bugs). `@idds/js` is an alternative for widgets
such as date pickers.

---

## SvelteKit Layout Rules

For government apps:

- Use route groups for public and admin areas.
- Use server-side validation for official forms.
- Use progressive enhancement for forms.
- Avoid JavaScript-only critical flows where possible.
- Keep HTML semantic.

Suggested routing:

```txt
src/routes/
├── +layout.svelte
├── +page.svelte
├── layanan/
│   ├── +page.svelte
│   └── [slug]/+page.svelte
├── status/+page.svelte
└── admin/
    ├── +layout.svelte
    ├── +page.svelte
    ├── pengajuan/+page.svelte
    └── pengguna/+page.svelte
```

---

## AI Implementation Rules

When generating SvelteKit code, the AI must:

- State that this is an IDDS adaptation, not official package usage.
- Use tokens instead of arbitrary classes.
- Use accessible Svelte components.
- Provide loading/error/empty states.
- Use Indonesian UI copy.
- Keep layout calm and government-appropriate.
- Avoid generic SaaS decoration.

---

## Review Checklist

- Is the implementation honest about adaptation status?
- Are components reusable?
- Are props semantic?
- Are tokens centralized?
- Are components accessible?
- Are states implemented?
- Is the UI visually aligned with IDDS principles?
