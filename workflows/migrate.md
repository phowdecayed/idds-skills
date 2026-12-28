# migrate: move an existing UI to IDDS

1. Inventory: components in use, hard-coded colors, spacing, icon sets, other UI kits.
2. **Gate:** before changing any code file, write `idds-requirements.md` in the project root:
   the table from `build.md` steps 1-2 for every screen, plus a "current state" column (keep the `id` column): swapping components alone leaves page rules (footer, logo, chip row, card
   width, empty state) unmet.
3. Map each to IDDS with `../implementation/component-mapping.md`; list what has no
   equivalent. Add this map and the order of work to `idds-requirements.md` and show it before
   editing.
4. Migrate in slices that each leave the app working (a one-page app may be a single slice): tokens and fonts → brand theme →
   primitives (button, inputs) → feedback → tables and navigation → pages.
5. After each slice run the checker, the build and existing tests; compare screenshots.
6. Keep behavior and meaning of the copy. Do fix what the writing rules require (all-caps
   buttons, "No data", missing labels) and list old → new in the report. Where an IDDS rule needs content the page
   does not have (logo, footer links, illustration), ask or use a labelled placeholder.
   Remove replaced dependencies only when nothing imports them.
7. Run the audit with `--requirements` (`build.md` step 4), fill the status column of `idds-requirements.md` and report each screen with it: met, deviating, not checked.
