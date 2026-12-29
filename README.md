# IDDS Skill: INA Digital Design System for AI agents

Guidance and tools for AI coding agents that build or review Indonesian government and
public-service UI with the [INA Digital Design System](https://design.inadigital.go.id).
It maps the official rules, records package APIs as verified, and marks its own advice as
"skill convention". It does not replace the official documentation.

**Version 2.4.0** · verified 2026-12-28 · `@idds/react` 1.6.74, `@idds/vue` 1.6.71,
`@idds/styles` 1.6.43.

## Registration form with and without the IDDS skill

Both screenshots show the same five fields at 660 px wide. The left example uses
plain HTML and CSS. The right uses the skill’s [registration template](templates/formulir/).

| Without the skill | With the IDDS skill |
|:---:|:---:|
| ![Buat Akun form with plain phone and password fields](assets/screenshots/register-without-idds.png) | ![Buat akun Anda with a +62 selector, phone privacy notice and full-color Google sign-up logo](assets/screenshots/register-with-idds-google.png) |

The IDDS example marks required fields, explains why the service needs a phone number,
and shows the eight-character minimum before the user types a password.
The card follows the [official registration example](https://design.inadigital.go.id/playground/react/form-submission)
without the playground sidebar. The screenshot shows the optional Google button
enabled through the [template’s `onGoogle` callback](templates/README.md#registration).

## Dashboard and article catalog

The plain HTML/CSS examples and the React templates use the same sample data
and viewport (1272 × 842 px). Select any screenshot to enlarge it.

### Dashboard

| Without the skill | With the IDDS skill |
|:---:|:---:|
| ![Plain dashboard with three metrics and a period dropdown](assets/screenshots/dashboard-adoption-without-idds-neutral.png) | ![Template with trend cards, two date pickers and a six-bar adoption chart](assets/screenshots/dashboard-adoption-with-idds-neutral.png) |
| ![Plain agency table with percentages and amounts](assets/screenshots/dashboard-agencies-without-idds-neutral.png) | ![Template with agency filters, circular progress, status badges and pagination](assets/screenshots/dashboard-agencies-with-idds-neutral.png) |

The first row compares the overview. The second shows the agency table below the chart.
The [React template](templates/dashboard/) follows the [official dashboard](https://design.inadigital.go.id/playground/react/dashboard)
with three trend cards, a period selector and six vertical bars. Its table uses native
filter menus and darker initials for contrast. The logo, agencies and figures are sample data.

### Article catalog

| Without the skill | With the IDDS skill |
|:---:|:---:|
| ![Plain catalog with category buttons and full article titles](assets/screenshots/catalog-without-idds-neutral.png) | ![Template catalog with category chips and three columns of illustrated cards](assets/screenshots/catalog-with-idds-neutral.png) |
| ![Last articles and numbered page buttons](assets/screenshots/catalog-page-without-idds-neutral.png) | ![Final row of cards, 12 rows per page and page 1 of 3](assets/screenshots/catalog-page-with-idds-neutral.png) |

The [React template](templates/katalog-artikel/) follows the [official articles example](https://design.inadigital.go.id/playground/react/articles).
Each card shows an image, a one-line title and up to two lines of summary.
The second row shows the bottom of the first page, with 12 articles per page.
The logo, images, agencies and articles are placeholders.

## What you can ask

| Ask | What happens |
|---|---|
| "Audit tampilan halaman ini" | static check, rendered-page check, findings with rules and fixes |
| "Buat tema warna untuk instansi kami, #0f766e" | brand scale, contrast report, CSS and setup code |
| "Buatkan form pengajuan / dasbor" | IDDS components, states and Indonesian copy |
| "Rapikan copy / responsif / edge case" | `clarify`, `adapt`, `harden` |
| "Pindahkan UI ini ke IDDS" | `migrate` |

## Theme configurator

Open `assets/theme-configurator.html` in a browser: pick a shipped brand or enter a hex
color, see light and dark previews and contrast results, copy CSS, setup code or JSON.

```bash
node scripts/brand-theme.mjs --primary '#0f766e' --name dinas-x --out theme-brand.css
```

## Audit tools

```bash
python3 scripts/check_idds.py src/                 # tokens, imports, props (no dependencies)
node scripts/audit-page.mjs http://localhost:5173  # needs playwright in your project
node scripts/audit-page.mjs http://localhost:5173 --requirements idds-requirements.md
```

`assets/audit-page.js` also runs in DevTools or any browser tool: call `IddsAudit()`.
Both are heuristics; confirm findings.

## What is inside

```txt
SKILL.md          entry point: triggers, traps, commands, file routing
workflows/        build, audit, theme, polish, clarify, harden, adapt, migrate
rules/            principles, color, type, spacing, components (26), visual assets,
                  accessibility, writing, anti-slop
patterns/         page patterns mapped from the official pattern guides
implementation/   verified component API, Tailwind setup, theming, React, Vue, vanilla JS, shadcn, Svelte
templates/        React screens (incl. public page), package-gap fixes, static previews
assets/           Tailwind theme CSS, theme generator and configurator, page audit
scripts/          checker, theme CLI, page audit runner (fills the requirement table)
tests/            browser and gap tests, trigger evals (CI in .github/)
checklists/       review criteria
```

## Install

### 1. Install

The easiest and recommended way to install this skill is using the `skills` CLI:

```bash
# Install to your active project (default)
npx skills add phowdecayed/idds-skills

# Install globally to your agent's global skills directory
npx skills add phowdecayed/idds-skills -g
```

Alternatively, you can manually copy the repository files into your project's or agent's skills directory:

```bash
# option A — copy to a project (e.g. for OpenCode, Cursor, Cline)
mkdir -p ./my-project/.agents/skills/idds
cp -r * ./my-project/.agents/skills/idds/

# option B — install to the agent's global skills folder (e.g. for OpenCode)
mkdir -p ~/.config/opencode/skills/idds
cp -r * ~/.config/opencode/skills/idds/
```

### 2. Use it

Just describe the task; the skill routes itself. To force it: "pakai skill idds, audit
halaman pengajuan di src/pages/Pengajuan.tsx".

## Updating the skill

Source of truth is design.inadigital.go.id and the installed package types. When a package
version changes: read the
[release notes](https://design.inadigital.go.id/getting-started/release-notes/), then update `implementation/component-api.md`, `scripts/idds_exports.json` and
`implementation/known-gaps.md` (`npm run gaps:latest` in `tests/`), then re-run `npm test`.

If you installed an earlier version, reinstall: old copies still teach wrong tokens and
imports.

## Origin

Started from
[halimdirgantara/ina-digital-design-system-skills](https://github.com/halimdirgantara/ina-digital-design-system-skills)
and rebuilt in 2.0.

## Project

- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)

## References

- [Foundation](https://design.inadigital.go.id/foundation)
- [Components](https://design.inadigital.go.id/components)
- [Getting started](https://design.inadigital.go.id/getting-started/overview/)
