# build: new screen or component

The default for any new UI. "The checkers pass" is **not** "it follows IDDS": the checkers
only find some mistakes. Work through the five steps.

**Gate:** your first edit is the file `idds-requirements.md` (step 2), written by itself in
its own tool call. No code file is created, copied or changed before that call has finished,
however small the page is. A table written together with the code plans nothing.

## 1. List the parts

Write down every part the screen will have (header, search, filter, card list, empty state,
footer, ...), including parts the user did not name but the screen needs.

## 2. Write the requirement table, before any code

For each part: read the file in the map below **now** (not from memory), then write one row:
`id | part | IDDS requirement | source file | how you will build it | status`. Save it as
`idds-requirements.md` in the project root (status empty) and show it to the user when you
can. Copy `id` from the map (several rows may share one, e.g. two forms); the audit matches
on it.

| id | Part | Must have (IDDS) | Read |
|---|---|---|---|
| `header` | Header / navbar | logo left, 4-5 menus, main action | `patterns/navigation.md` |
| `footer` | Footer | logo, short description, link columns, social links; columns collapse on mobile; no primary CTA | `patterns/navigation.md` |
| `sidebar` | Sidebar | expanded and collapsed, labels ≤2 words, ≤2 levels | `patterns/navigation.md`, `patterns/admin-panel.md` |
| `search` | Search | contextual placeholder, × to clear, "no result" message | `patterns/navigation.md` |
| `chips` | Filter chips | one horizontally scrollable row, none preselected, several allowed, a way to clear the selection | `rules/components.md` + recipe below |
| `chips` | Choice chips (one category, "Semua") | one row, exactly one selected by default | `rules/components.md` + recipe below |
| `cards` | Cards | vertical 240-400px wide, horizontal 320-720px; equal widths; 1-2 lines of text | `rules/components.md` + recipe below |
| `empty` | Empty state | illustration or icon, title, description, action where useful | `patterns/empty-state.md` |
| `buttons` | Buttons | one primary per screen, verb label | `rules/components.md` |
| `form` | Form, upload | visible label, helper, specific errors, all states | `patterns/public-service-form.md` |
| `auth` | Login, OTP | official order | `patterns/login-register.md`, `patterns/otp.md` |
| `screen` | Dashboard, registration, article catalog | composition of the official live screen | `patterns/official-examples.md` |
| `text` | Body text | 50-60 characters per line: about `max-w-[28rem]` at 16px (`max-w-prose` gives about 80) | `rules/typography.md` |
| `table` | Table | cell and pagination rules | `patterns/table-management.md` |
| `dashboard` | Dashboard | metrics, comparisons, detail | `patterns/dashboard.md` |
| `content` | Articles, FAQ, 404 | | `patterns/content.md`, `patterns/faq.md`, `patterns/404-section.md` |
| `overlay` | Drawer, modal, sheet | widths, one level | `rules/components.md`, `implementation/known-gaps.md` |
| `assets` | Icons, logo, illustration | Tabler; never draw a government logo | `rules/visual-assets.md` |
| `copy` | All copy | Indonesian, sentence case buttons, "Anda" | `rules/writing-tone.md` |

Also read `implementation/component-api.md` and `implementation/tailwind-token-mapping.md`
(traps) and `implementation/known-gaps.md` (package bugs) for any code.

**Landing and service-catalogue pages:** IDDS has no landing-page pattern. Header, footer,
search, chips, cards and empty state follow the rules above; hero and section order are your
own composition, and you say so. Start from `templates/publik/`.

## 3. Build

**After the table: copy these, do not read them** (reading costs context and changes nothing):

```bash
cp <skill-dir>/assets/idds-theme.css src/main.css          # then set its brand
cp <skill-dir>/templates/shared/idds-fixes.css <skill-dir>/templates/shared/idds-a11y.js src/
```

The hooks in `idds-a11y.js`: `useDrawerDialog(open, panelClassName, label)`,
`usePaginationLabels(ref)`, `useChipPressed(ref)`; each `ref`
wraps the component. Run the audit and checker scripts without opening their source. In
`templates/`, open only the file that matches a part you are building.

- Do not drop a required part because an asset is missing: put a **labelled placeholder** for
  a logo, image or illustration ("Logo instansi", "Ilustrasi"). Mark a logo placeholder with
  `data-logo` so the audit can find it. State illustrations are 280×210.
- Do not bend a component with CSS to dodge a rule (hiding a card's media area, removing its
  width limit). Use another component or your own markup, and record it.
- With a sticky header, give focusable content `scroll-margin-top` so it is never hidden
  under it.
- Cover loading, empty, no-result, error, success and disabled states. After an action that
  removes the focused control (retry, clear filter), move focus somewhere sensible.
- Put a live region (`role="status"`) in the page before its text changes. `Alert` already
  has `role="alert"`; `Toast` is not announced, so never make it the only message.
- Footer links that do not exist yet: keep the labelled slot with `data-placeholder` instead of
  inventing a dead link.

Package gaps (1.6.74): before using `Chip`, `Drawer`, `Pagination`,
`Accordion` or `Alert`, import `templates/shared/idds-fixes.css` and take the matching hook
from `templates/shared/idds-a11y.js`. Search with `TextField`, not `InputSearch` (it loses typed characters). `Card` without `mediaSrc` still renders an empty media
box: with no image use `CardPlain` (it has its own padding) and cap the width at 400px
(`max-w-[400px]`).

## 4. Check

1. `python3 <skill-dir>/scripts/check_idds.py <src>`, the build, and the type checker if the
   project uses TypeScript.
2. Run `node <skill-dir>/scripts/audit-page.mjs <url> --requirements idds-requirements.md`
   (375px and 1280px). It adds an `audit` column: findings per row, or "check by hand". It
   only sees the rendered state, not loading, error or dialogs, and never proves a row. It
   exits 1 while a status is empty or a row marked met has a finding. Without Playwright, run
   `assets/audit-page.js` in a browser tool.
3. Look at the page yourself at both widths and go through `idds-requirements.md`
   **row by row**, filling the status column.
   Check interaction too: keyboard, open/close, empty search.

## 5. Report

Fill the statuses, then run the audit command of step 4 **once more, as the last thing**: the
file you hand over must have the `audit` column and the command must exit 0.

Give the table from `idds-requirements.md` back with a status per row: **met**, **deviates** (why) or **not checked**.
List assumptions (brand, sample data, placeholders) and your own compositions. Never write
"sesuai IDDS" for the whole page when any row is not "met".
