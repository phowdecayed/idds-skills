# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Releases are
tagged from 2.1.0; earlier versions are the ones written in `SKILL.md`.

## [Unreleased]

## [2.4.0] - 2026-12-29

### Changed

- The dashboard template now follows the official component adoption example, with
  a collapsible sidebar, trend cards, date controls, vertical bars and a paginated
  agency table. The README compares both the chart and the table.
- The article catalog now shares the dashboard sidebar and uses category chips,
  responsive image cards and 12 articles per page.
- Sample content is neutral: a placeholder logo, drawn illustrations and fictional
  agencies and articles. The README screenshots were retaken.
- **Migration for copied dashboard templates**
  - `METRICS` and `BY_SERVICE` are gone. Pass `report({ period, date, range })`,
    which returns `{ metrics, points }`.
  - `points` is six numbers in `CATEGORIES` order. `ComparisonChart` no longer
    takes `unit`.
  - Rows are now `{ id, code, name, description, progress, status, amount }`, with
    numeric `id`, `progress` and `amount`.
  - `MetricCard` needs `index` (0 to 2) to choose its icon and color.
- **Migration for copied catalog templates** — Title search is off unless you pass
  `searchable`. Articles need an `image` ID, resolved through `imageSrc`.
- Both templates use `shared/BrandSidebar.jsx`. Pass `logoSrc` with your
  institution's official logo.

### Removed

- Screenshots of the official IDDS examples.

## [2.3.0] - 2026-12-29

### Added

- Pass `onGoogle` to `Formulir` to show a divider and a Google sign-up button
  with the full-color logo. The application handles authentication.
- The README compares plain HTML examples with the registration, dashboard and
  article catalog templates. Dashboard and catalog comparisons also include
  screenshots of the official IDDS examples.

### Changed

- Registration now follows the standalone card in the IDDS example. It uses a
  responsive single column, 44px inputs and a phone privacy notice. Check that
  the notice matches your service’s data-sharing practices before deployment.
- **Migration for existing forms** — The template now links to the terms and
  privacy policy and no longer sends `agreed` to `register`. Set `termsHref` and
  `privacyHref` to your policy pages. If your service requires explicit consent
  or your API expects `agreed`, keep the checkbox and its validation.

### Fixed

- The country selector and clear buttons in the registration form now have
  a minimum touch target of 24 × 24 px.

## [2.2.0] - 2026-12-28

### Fixed

- The templates search with `TextField`. `InputSearch` removes punctuation and, in Safari,
  drops and reorders typed characters.
- `icon-contrast` skipped icon buttons that carry screen-reader-only text.

### Added

- Known gap: `InputSearch` removes punctuation from typed text.
- Audit rule `icon-contrast` (3:1 for icon-only controls) and a fix for the pale clear icons
  of `@idds/react` 1.6.74.
- Warning that `init-ai` overwrites existing AI rule files, and the official release notes as a
  source.

## [2.1.0] - 2026-12-28

### Added

- Dark-mode contrast tests on a component gallery and the templates.
- Tests for the Tailwind v3 config and the theme configurator.
- `test:all-browsers` to run the suite in Chromium, Firefox and WebKit.
- Gap probes for `Alert`, `Chip`, `Badge`, `RadioInput` and `TextField` colors.
- `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`.

### Changed

- Rewrote checklists, page patterns, the SvelteKit guide and sample data that still carried
  text from the original repository.

### Fixed

- `assets/idds-theme.css` left the page white in dark mode while the text turned light.
- `templates/shared/idds-fixes.css`: contrast of package components, mostly in dark mode.
- Public page template: link color in dark mode.
- Drawer focus did not return to the opening button in Safari.

## [2.0.0] - 2026-12-28

A rebuild against design.inadigital.go.id and the published `@idds/*` packages.

### Added

- Audit: static checker, rendered-page audit and a requirement table that rejects false claims.
- Theme generator, configurator and command line tool for institution colors.
- Workflows: build, audit, theme, polish, clarify, harden, adapt, migrate.
- Vanilla JS guide, React templates, known-gaps list with probes, tests and CI.

### Changed

- Component, token and import guidance now matches the package types.
- Official rules are separated from skill conventions.
- The skill triggers on government and public-service UI even when IDDS is not named.

### Removed

- Old templates and guidance that taught tokens and imports that do not exist.

**Upgrading:** reinstall the skill. Copies of 1.x still teach wrong tokens and imports.

## [1.2.0] - 2026-07-14

### Added

- shadcn and shadcn-vue guide, OTP, FAQ and 404 patterns, component interaction pattern.
- Card content variants and mappings for transitions and loading skeletons.

## [1.1.0] - 2026-07-14

### Added

- Vue 3 guide.

## [1.0.0] - 2026-07-09

First release.
