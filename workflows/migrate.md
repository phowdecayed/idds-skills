# migrate: move an existing UI to IDDS

1. Inventory: components in use, hard-coded colors, spacing, icon sets, other UI kits.
2. Map each to IDDS with `../implementation/component-mapping.md`; list what has no
   equivalent. Show this map and the order of work before editing many files.
3. Migrate in slices that each leave the app working: tokens and fonts → brand theme →
   primitives (button, inputs) → feedback → tables and navigation → pages.
4. After each slice run the checker, the build and existing tests; compare screenshots.
5. Keep behavior and copy unchanged unless asked. Remove replaced dependencies only when
   nothing imports them.
