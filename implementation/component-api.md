# Component API (verified)

Read from the type definitions of `@idds/react` 1.6.74 and `@idds/vue` 1.6.71 (2026-12-28).
The packages ship `AGENT.md` with several props that do not match those types
(Badge `text`, Stepper `activeStep`, TabHorizontal `tabs`, Skeleton `variant`, TextField
`errorMessage`, ...). **Check `node_modules/@idds/<pkg>/dist/**/<Component>*.d.ts` when unsure.**

## React

| Component | Props that matter |
|---|---|
| `Button` | `hierarchy` primary\|secondary\|tertiary\|link\|custom · `size` 2xl\|xl\|lg\|md\|sm · `prefixIcon` `suffixIcon` · native button props (no `type` set, so inside `<form>` it submits). **No `loading`, no danger** |
| `ButtonGroup` | `options` (required; no children) · `value` · `onChange` |
| `TextField` | `value` · `onChange(value, event?)` (a string, not an event) · `label` `placeholder` `helperText` · `status` neutral\|error\|warning\|success + `statusMessage` · `size` sm\|md\|lg · `prefixIcon` `suffixIcon` · `maxLength` `showCharCount` `showClearButton` · native input props |
| `TextArea` | like TextField without `size`/`onClear` · `minRows` (3) `maxRows`; `rows` is overridden by autosize |
| `PasswordInput` | `value` `onChange(value)` `label` `status` `statusMessage` `helperText` |
| `PhoneInput` | `value` `onChange(value)` `label` `defaultCountry` `status` `statusMessage` `required` |
| `InputSearch` | `value` `onChange(value)` `placeholder` `debounce` `label` — **avoid**: loses typed characters (`known-gaps.md`); use `TextField` |
| `OneTimePassword` | `value` `onChange` `length` 3-8 · `onComplete` `error` `helperText` `title` `description` |
| `SelectDropdown` | `options[{label,value}]` · `selected` · `onSelect(value)` · `label` `required` `error` (boolean, no message) `multiple` `searchable` `disabled` |
| `Checkbox` | `checked` · `onChange(boolean)` · `label` `subtext` `indeterminate` `invalid` |
| `RadioInput` | `label` `value` `options` `onChange(value)` `orientation` `error` `helperText` |
| `Toggle` | `checked` `onChange(boolean)` `size` sm\|md · needs `aria-label` or a visible label |
| `DatePicker` | `mode` single\|range\|multiple (default range) · `selected`: **strings** `dd/MM/yyyy` · `onChange` · no error/helper prop |
| `FileUpload` | `label` `title` `description` `multiple` `maxSize` (bytes) `allowedExtensions` `maxFiles` · `onChange(files, errors)` `onRemove` |
| `SingleFileUpload` | `title` `accept` `maxSize` `status` `progress` · `onChange(file, error)` |
| `Chip` | `options[{label,value}]` · `selected` · `onSelect` · `multiple` · `size` small\|medium · `variant` filled\|outline |
| `Badge` | children · `variant` brand\|info\|warning\|success\|error\|neutral · `type` soft\|fill · `size` sm-xl |
| `Alert` | `variant` neutral\|info\|success\|**caution**\|**critical** · `title` `message` · `dismissible` `onDismiss` |
| `Toast` / `useToast` | wrap in `ToastProvider` · `toast({ state: 'default'\|'positive'\|'destructive', title, description, duration })` · without the provider it silently does nothing |
| `Modal` | `open` `onClose` `title` `size` sm\|md\|lg\|xl\|full · `closeOnBackdrop` |
| `useConfirmation` | wrap in `ConfirmationProvider` · `await confirm({ title, message, confirmText, cancelText, confirmClassName })` → boolean · without the provider it resolves `false`, so the action never runs |
| `Drawer` | **`isOpen`** `onClose` · `position` right\|left\|top\|bottom · `title` `width` |
| `BottomSheet` | `open` `onClose` `locked` (all required) |
| `Tooltip` | `basic` renders `title` only (`description` and `content` are ignored) · `variant` basic\|light\|dark\|media · `placement` |
| `Spinner` | `size` (number) · `spinnerOnly` · `color` · `title` `subtitle` |
| `Skeleton` | `width` `height` (strings) · `rounded` · `color` |
| `ProgressBar` | `progress` 0-100 · `variant` primary\|secondary\|success\|warning\|error · `height` |
| `Stepper` | `steps[{label}]` · **`currentStep`** (0-based) · `orientation` · `errorSteps` · `onStepClick` |
| `TabHorizontal` / `TabVertical` | **`items[{value,label}]`** · `value` · `onChange(value)` |
| `Breadcrumb` | `items[{label,href?,onClick?}]` · `maxLength` |
| `Pagination` | `currentPage` `totalPages` `pageSize` `pageSizeOptions` `onPageChange` `onPageSizeChange` (all required) · `fullWidth` |
| `Table` | `columns[{header,accessor,render?,sortable?,className?}]` · `data` or `fetchData` · `total` `loading` `emptyState` `selectable` `rowKey` `showSearch` `searchPlaceholder` `showPagination`. No `Table.Row` subcomponents |
| `Accordion` | `title` `children` `defaultOpen` or `open` + `onToggle` (group with `AccordionGroup`) |
| `Avatar` | `src` `alt` `initials` · `size` 16\|24\|32\|40\|48 (number) · `shape` |
| `Card` | `variant` basic\|horizontal\|overlay · `title` `description` `mediaSrc` `mediaAlt` `showButton` `buttonText` **`onButtonClick`** (the CTA does nothing without it) · children |
| `ActionDropdown` | `label` `items[{label,onClick,icon,type}]` `placement` — **menu invisible in 1.6.74**, see `known-gaps.md` |

Also exported: `AccordionCard`, `BasicDropdown`, `CardPlain`, `CircleProgressBar`,
`Collapse`, `Divider`, `FieldInputTable`, `List*`, `MonthPicker`, `YearPicker`, `TimePicker`,
`MultipleChoiceGrid`, `ThemeToggle`, `LinearProgressIndicator`, `TableProgressBar`,
`FormProvider` / `FormField` / `useForm`.

`index.ts` exports the authoritative list; `scripts/idds_exports.json` holds a snapshot.

## Text inputs rewrite some ordinary text

`TextField` and `TextArea` (React and Vue) run an XSS filter on by default. A value matching
`on\w+\s*=` is entity-encoded: typing `Pondok = 1` leaves `Pondok &#x3D; 1` on screen and in
state (verified in Chromium). Free-text fields (names, addresses, notes) should turn it off
and be validated and escaped **on the server**, which you need anyway:

```tsx
const PLAIN_TEXT = { enableXssProtection: false } // module level: a new object each render re-runs effects
// ...
<TextField value={address} onChange={setAddress} securityConfig={PLAIN_TEXT} />
```

## Vue differences

Vue uses `v-model` where React uses value/handler pairs.

| Component | Vue |
|---|---|
| Text inputs, `PhoneInput`, `InputSearch`, `OneTimePassword` | `v-model` |
| `Checkbox`, `Toggle`, `RadioInput`, `SelectDropdown`, `DatePicker` | `v-model` |
| `Modal`, `Drawer` | `v-model` (boolean) |
| `Pagination` | `v-model` = page · `@page-size-change` |
| `TabHorizontal` / `TabVertical` | `:items` `:value` + `:on-change` |
| `Stepper` | `:steps` `:current-step` |
| `Chip` | `:selected` + `:on-select` |
| `Table` | same props · `:on-row-click` `:on-selection-change` · `@fetch-params-change` |
| `Button` | `hierarchy`, never `variant` |

**Bind callbacks as kebab props (`:on-change`, `:on-select`, `:on-toggle`).** In 1.6.71
`@change` (tabs), `@select` (Chip) and `@toggle` (Accordion) call the handler **twice**
(verified in Chromium), and so do `Table` `@row-click` / `@selection-change` (use
`:on-row-click`). Row clicks also need `row-clickable`.

Vue props that differ from the React table above:

| Component | Vue |
|---|---|
| `TextField` | no `suffixIcon`; `prefix-icon` is a component prop, not a slot |
| `TextArea` | `rows` `resize`, not `minRows`/`maxRows` |
| `SelectDropdown`, `Checkbox` | `status` + `status-message`, not `error` / `invalid` |
| `DatePicker` | default mode `single` |
| `Drawer`, `Modal` | `v-model`; `#footer` renders only with `show-footer` |
| `FileUpload`, `SingleFileUpload` | no `v-model`; use `@change` |
| `BottomSheet` | `:open` `:locked` `@close` |
| `BasicDropdown` | `v-model:open`, slots `#trigger` `#content` |

`Alert`, `Badge`, `Toast` variants are the same as React. Vue has no `List*` or `FormProvider`.

## Patterns IDDS has no prop for

**Destructive action** — no danger hierarchy. Confirm first; the docs color the confirm
button with a class:

```tsx
const { confirm } = useConfirmation()
const ok = await confirm({
  title: 'Hapus pengajuan ini?',
  message: 'Pengajuan DS-2026-000123 akan dihapus dan tidak dapat dikembalikan.',
  confirmText: 'Hapus pengajuan',
  cancelText: 'Batal',
  // `!` is required: IDDS button CSS is unlayered and beats plain utilities.
  // text-white would turn near black in dark mode.
  confirmClassName: '!bg-negative-600 hover:!bg-negative-700 !text-[#ffffff]',
})
```

**Busy button** — no `loading` prop:

```tsx
<Button
  type="submit"
  disabled={busy}
  prefixIcon={busy ? <Spinner size={16} spinnerOnly color="inherit" /> : undefined}
>
  {busy ? 'Mengirim…' : 'Kirim pengajuan'}
</Button>
```

**Field error** — `status="error"` plus `statusMessage`. Pass an `id` without spaces:
otherwise React `TextField` derives it from the label and `aria-describedby` breaks. It does
not set `aria-invalid`; pass that yourself too.

**Empty state** — no component; see `../patterns/empty-state.md`.

**Dark mode button text** is `--ina-base-white`, which is `#141414` when
`data-theme="dark"`. These brands get low-contrast primary buttons there in 1.6.74 (about
3-4:1): `inagov` (its dark override points to the same #196bcd, about 3.5:1), `lan`, `bgn`
and `bkn`. Check it; a fix is `:root[data-theme='dark'][data-brand='inagov']{--ina-primary-primary:var(--ina-primary-300)}`
(skill convention, not official).

## Known gaps

Read `known-gaps.md` (next to this file) before using a component: React, Vue and plain JS
bugs with their workarounds.
