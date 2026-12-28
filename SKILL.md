---
name: idds
description: ALWAYS invoke for any screen, page, form, table, dashboard or UI copy of an Indonesian government or public-service product, even when nobody names a design system (dinas, instansi, OPD, pemda, pemkab, pemkot, kelurahan, kecamatan, desa, kementerian); portal layanan, pengaduan warga, perizinan, pendaftaran, bansos, surat keterangan, login/OTP, admin. Applies to buat, rapikan, ubah, perbaiki tampilan, audit, tulis pesan error, tema warna instansi. Invoke it before or together with brainstorming, design, frontend or UX-writing skills, because it holds the INA Digital Design System (IDDS) rules, verified @idds/react, @idds/vue, @idds/styles APIs, UI audit and brand tokens. Also for any mention of IDDS, INA Digital, INAgov or design.inadigital.go.id. Not for private-sector or personal sites, or when the user requires another design system.
---

# INA Digital Design System (IDDS)

**Version 2.2.0** · Verified 2026-12-28 against design.inadigital.go.id, `@idds/react` 1.6.74,
`@idds/vue` 1.6.71, `@idds/styles` 1.6.43. An operational map of IDDS, not a replacement for it.

## Source of truth

When sources disagree, trust them in this order:

1. Type definitions of the **installed** package (`node_modules/@idds/*/dist/**/*.d.ts`).
2. The official docs site (design rules).
3. The packages' own `AGENT.md` and JSDoc examples. They contain stale props.
4. This skill.

The API moves fast. If the installed version differs from the one above, check the `.d.ts`
before using a prop, and read https://design.inadigital.go.id/getting-started/release-notes/.

**Do not run `npx @idds/react init-ai` (or `@idds/vue`) without asking.** It writes AI rules
into the project and, in 1.6.74, **overwrites** `.github/copilot-instructions.md` and
`.cursor/rules/idds-<framework>.mdc` without checking. `CLAUDE.md` is only appended to and
`AGENT.md` only created when missing. If the user wants it, save the existing files first.

In the rule files, a section marked **IDDS** restates the official docs (URL given).
A section marked **Skill convention** is this skill's advice; do not present it as an IDDS rule.

## Before writing any UI

**A project that already uses another UI kit** (MUI, Ant, shadcn, Bootstrap, ...) keeps it:
fix or extend the screen with that kit, apply the IDDS writing and accessibility rules, and
say that IDDS components are an option. Switch only when the user asks (`migrate`).

For `build` and `migrate` (a new screen or component, or moving a page to IDDS), no code file
is created or changed until `idds-requirements.md` exists in the project (`workflows/build.md`
step 2; `workflows/migrate.md`). Small fixes, `theme` and `clarify` do not need the file.

Creating or changing a screen or component: **open `workflows/build.md` first** and write its
requirement table before code. Skipping it is how pages end up using IDDS components while
breaking IDDS page rules (footer, logo, chip row, card width, empty state). Passing the
checkers is not compliance.

Invoked with no task: ask what to build or audit, plus framework and institution. Do not
propose changing this skill unless the user asks for that.

## Traps that fail silently

A wrong class renders nothing and no error appears, so check these every time.

| Wrong | Right | Why |
|---|---|---|
| `p-24` for 24px | `p-6` | IDDS `spacing-24` is Tailwind `6`. `p-24` is 96px |
| `bg-surface-primary` | `bg-background-primary` | there are no `surface` tokens |
| `bg-success-subtle`, `text-error-500` | `bg-positive-50`, `text-negative-600` | scales are `guide`, `positive`, `warning`, `negative` |
| `bg-primary-600` for brand actions | `<Button>` or `bg-primary-primary` | the brand shade differs per brand |
| `text-content-positive` small text on white | `text-positive-600` | `content-positive` is 2.35:1 |
| `border-stroke-secondary` as a subtle border | `border-stroke-primary` | `primary` is the light one |
| `<Button variant="danger">` | `<Button hierarchy="primary">` in a confirm dialog | no danger hierarchy exists |
| `<Chip>` as a filter row | wrap it and force one scrolling row (`templates/shared/idds-fixes.css`) | it wraps by default |
| `<Card>` without `mediaSrc` | `CardPlain` | an empty media box is rendered |
| `TextField` for addresses or notes | `securityConfig={{ enableXssProtection: false }}` (module constant) + server validation | `Pondok = 1` becomes `Pondok &#x3D; 1` |
| trusting `Drawer` to be a dialog | `useDrawerDialog` from `templates/shared/idds-a11y.js` | no dialog role, focus is not moved |
| `Tabs`, `Dropdown`, `EmptyState` imports | `TabHorizontal`, `BasicDropdown` (`ActionDropdown` menu is invisible in 1.6.74), your own markup | not exported |

## Commands

Match the request to a command and follow its file. Users may name it or just describe it.

| Command | When | File |
|---|---|---|
| `build` | any new screen or component (default) | `workflows/build.md` |
| `audit` | "cek / review / audit tampilan ini" | `workflows/audit.md` |
| `theme` | brand colors, color tokens, a theme for an institution | `workflows/theme.md` |
| `polish` | final pass before release | `workflows/polish.md` |
| `clarify` | labels, errors, microcopy | `workflows/clarify.md` |
| `harden` | edge cases, states, real data | `workflows/harden.md` |
| `adapt` | mobile, tablet, desktop | `workflows/adapt.md` |
| `migrate` | change an existing page or app to IDDS | `workflows/migrate.md` |

Tools (run from the project; paths are relative to this skill's directory):

| Tool | Does |
|---|---|
| `scripts/check_idds.py <src>` | finds classes, imports and props that fail silently |
| `scripts/audit-page.mjs <url>` or `assets/audit-page.js` | checks the rendered page |
| `assets/theme-configurator.html` | interactive brand color configurator (open in a browser) |
| `scripts/brand-theme.mjs --primary '#...'` | the same generator from the command line |

IDDS documents only the shipped brands. A generated custom theme is this skill's extension;
tell the user so.

## Workflow

1. **Find the context:** framework, installed IDDS version, institution brand, primary user.
   If the institution is unknown, ask; meanwhile use `inagov` and say it is provisional.
2. **Follow the command file** above (`workflows/build.md` for anything new).
3. **Build with IDDS components first.** Write your own only where IDDS has none.
4. **Report** what was met, what deviates and what was not checked.

## What to read

Reading the rows that match the screen is required, not optional.

| Task | Read |
|---|---|
| Any code | `implementation/component-api.md`, `implementation/known-gaps.md`, `implementation/tailwind-token-mapping.md` |
| Choosing or using a component | `rules/components.md`, `implementation/component-mapping.md` |
| Color, type, spacing | `rules/color-system.md`, `rules/typography.md`, `rules/spacing.md` |
| Icons, logo, illustration, shadow, overlay | `rules/visual-assets.md` |
| UI copy (Indonesian) | `rules/writing-tone.md` |
| Accessibility | `rules/accessibility.md` |
| New design or redesign | `rules/design-principles.md`, `rules/anti-ai-slop.md` |
| Dashboard, registration form, article catalog | `patterns/official-examples.md` (the live IDDS screens) first |
| Dashboard, metric cards | `patterns/dashboard.md` |
| Table / data management | `patterns/table-management.md` |
| Back office layout | `patterns/admin-panel.md` |
| Header, navbar, sidebar, footer, search | `patterns/navigation.md` |
| Public-service form, upload | `patterns/public-service-form.md` |
| Login, register / OTP | `patterns/login-register.md`, `patterns/otp.md` |
| Empty state / 404 / FAQ / articles | `patterns/empty-state.md`, `patterns/404-section.md`, `patterns/faq.md`, `patterns/content.md` |
| Cross-component flows (confirm, drill-down, validation) | `patterns/component-interactions.md` |
| React / Vue / shadcn / SvelteKit | `implementation/<name>.md` |
| Full-page starting point (React) | `templates/README.md` |
| Tailwind v3 | `assets/tailwind-v3.config.js`, `implementation/tailwind-token-mapping.md` |
| Custom brand theme | `implementation/brand-theming.md` |
| Review | `checklists/` |

`assets/idds-theme.css` is the Tailwind v4 stylesheet to copy into a project.

## IDDS principles

Consistent and recognizable · Gives certainty · Represents users · Simplifies complexity ·
Inclusive by default. Details: `rules/design-principles.md`.

**Skill convention:** the result should look like a public-sector product: calm, legible, predictable. Gradients,
glassmorphism, decorative icons and invented metrics work against that.

Mock data is fine when the user asks for a prototype; label it as sample data.

## Output

For code requests, deliver the code and a short note on brand, assumptions and what was not
verified.

Reviews and redesigns use the report format in `workflows/audit.md`.

## With other UI skills

Skills such as `impeccable`, `ui-ux-pro-max` or `frontend-design` help with UX critique,
responsive behavior, motion restraint and general craft. On an IDDS product:

- IDDS decides fonts, colors, spacing, radius, components, icons and tone. Ignore their
  suggestions for new palettes, font pairings or visual styles.
- Keep their accessibility, interaction and state checks; where stricter than IDDS, apply
  them and label them as not being IDDS rules.
- Bolder, maximalist or "delight" treatments conflict with a calm public service; do not
  apply them unless the user asks for a campaign page and accepts leaving the system.
- They are optional. This skill works alone.

## Frameworks

Official packages: React (`@idds/react`), Vue (`@idds/vue`), and `@idds/js` for plain JS
(read `implementation/vanilla-idds.md` first: it has package bugs).
There is no official Svelte package: adapt, and say it is an adaptation.
