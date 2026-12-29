# IDDS Skill: INA Digital Design System for AI agents

Guidance and tools for AI coding agents that build or review Indonesian government and
public-service UI with the [INA Digital Design System](https://design.inadigital.go.id).
It maps the official rules, records package APIs as verified, and marks its own advice as
"skill convention". It does not replace the official documentation.

**Version 2.3.0** · verified 2026-12-28 · `@idds/react` 1.6.74, `@idds/vue` 1.6.71,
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

Each row shows the same viewport (1272 × 842 px). The plain HTML/CSS examples
use the same sample data as the React templates. The last column shows the
[official IDDS examples](https://design.inadigital.go.id/implementation) with their own data,
captured on 2026-12-29. Select any screenshot to enlarge it.

### Dashboard

| Without the skill | With the IDDS skill | Official IDDS dashboard |
|:---:|:---:|:---:|
| ![Plain dashboard with three metrics and a period dropdown](assets/screenshots/dashboard-adoption-without-idds.png) | ![Template with trend cards, two date pickers and a six-bar adoption chart](assets/screenshots/dashboard-adoption-with-idds.png) | ![Official INAgov dashboard overview](assets/screenshots/dashboard-reference.png) |
| ![Plain agency table with percentages and amounts](assets/screenshots/dashboard-agencies-without-idds.png) | ![Template with agency filters, circular progress, status badges and pagination](assets/screenshots/dashboard-agencies-with-idds.png) | ![Official INAgov agency table and pagination](assets/screenshots/dashboard-agencies-reference.png) |

The first row compares the overview. The second shows the agency table below the chart.
The [React template](templates/dashboard/) follows the [official dashboard](https://design.inadigital.go.id/playground/react/dashboard)
with three trend cards, a period selector and six vertical bars. Its table uses native
filter menus and darker initials for contrast. All figures are sample data.

### Article catalog

| Without the skill | With the IDDS skill | Official IDDS catalog |
|:---:|:---:|:---:|
| ![Three columns of text cards with category buttons and search](assets/screenshots/articles-without-idds.png) | ![Two columns of articles with category tabs, title search, authors and dates](assets/screenshots/articles-with-idds.png) | ![Official catalog with category chips and three columns of photo cards](assets/screenshots/articles-reference.png) |

Both catalogs let readers choose a category. At this width, the [template](templates/katalog-artikel/)
uses tabs, title search and two columns of text cards with authors and dates.
The [official catalog](https://design.inadigital.go.id/playground/react/articles)
uses category chips and three columns of image cards with shorter excerpts.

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
