# Header, Navbar, Sidebar, Footer, Search

**IDDS**, from `https://design.inadigital.go.id/pattern/<slug>/guide/`. IDDS ships no
component for these: compose them with tokens and IDDS controls.

**IDDS search:** show search history on focus and keep the query in the field after submitting.

## Header (`header`)
Page or site header: identity, navigation, main action. Variants: left, center, floating,
bottom (mobile). In the left variant the logo is on the left and navigation on the right. 3-5 main items; CTA noticeable but not oversized; sticky where helpful.

## Navbar (`navbar`)
Logo left; 4-5 menus; optional search, icons and profile; a submenu variant for grouped
destinations.

## Sidebar (`sidebar`)
For apps with many sections. Expanded and collapsed states. Labels at most 2 words,
relevant icons, frequent items on top, at most 2 levels (the page also mentions 2-3).
States: default, hover, selected. Not on onboarding or short focused forms.

## Footer (`footer`)
Logo, short description, link columns, social links (on the right on desktop). Columns become accordions on mobile.
No primary CTA.

## Search (`searchbar`)
Variants: plain, with button, with results, with history, with result chips. Contextual
placeholder ("Cari dokumen", not "Cari..."), instant suggestions, a clear "no result"
message, and a × to clear. Component: `InputSearch` (words only: it removes punctuation, so use `TextField` for codes; its × needs `useSearchClear`, see
`../templates/shared/idds-a11y.js`).

## Skill convention
- Mobile: sidebar → `Drawer` from the left; keep a visible menu button.
- Mark the current page with `aria-current="page"` and a non-color cue.
- First focusable element is a skip link to the content.
- See `../templates/shared/` for a working React shell.
