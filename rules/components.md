# Component Rules (all 26)

**IDDS**, from `https://design.inadigital.go.id/components/<slug>/guide/`. Notes marked
"(skill)" are additions. Exact props: `../implementation/component-api.md`.

## Actions

**Button** (`button`) — sizes 56, 48, 44, 40, 32px (`2xl`…`sm`). One primary per screen and
per dialog. Verb labels, short. Icons left or right for repeated tasks; link style for
navigation. Overflow menu for lower-priority actions; stack vertically when space is tight.

**Button Group** (`button-group`) — related options, horizontal or vertical; single selection
(e.g. Harian / Mingguan / Bulanan) or icon set. For chart ranges and toolbars.

**Dropdown** (`dropdown`) — many options in little space. Short clear labels, limited items,
scroll when long, menu width equals trigger width.

## Input

**Text Input** (`text-input`) — Text Field for short values, Text Area for long ones (never for
email, phone or one word). Field heights 56, 48, 44, 40; area 180, 164, 148, 132.
States: default, hover, focus, warning, error, success, disabled.

**Checkbox** (`checkbox`) — zero or more of several; indeterminate for partial groups; the
label is clickable too.

**Radio Button** (`radio-button`) — exactly one; all options visible; radio left of plain
labels, right of card or row labels.

**Toggle** (`toggle`) — applies immediately, no save step or confirmation. Never a CTA.
Label must say what it switches.

**Date Picker** (`date-picker`) — single or range. Helpful placeholder ("Pilih tanggal"),
clear active/inactive contrast, show month or year view one at a time. Year view shows 6-10.

**File Upload** (`file-upload`) — *Upload Field* (drag and drop) when upload is the page's main
task; *Upload Button* inside a longer form. State accepted types and size. States: uploading,
uploaded, error. When only one file is allowed, disable further uploads once it is chosen. Show at most 5 items, then "Lihat Selengkapnya". Errors say how to fix.

**Chip** (`chip`) — filled or outline; 36px or 24px (the 1.6.74 component renders 32px and 24px, as the spec images show). Choice chips keep one selected by default;
filter chips start unselected and allow several. Always in a set, horizontally scrollable,
most used first. Short noun labels, capitalized words, icons only if they mean something.

## Feedback

**Alert** (`alert`) — persistent important message near the top of the content. Neutral,
information, success, warning, error. At most 3 lines; few at a time.

**Toast** (`toast`) — short temporary feedback; one at a time; may carry an undo action. Not for
critical messages or anything needing confirmation. Neutral, positive, error.
(skill: the docs' sample "Oops! Something went wrong." breaks the writing rules; write what
failed and what to do.)

**Modal** (`modal`) — blocking, one purpose. *Alert*: one action, no dismiss. *Confirm*: two
actions. *Task*: short form or detail with a close button. Message at most 3 lines. One
primary button. Task modals may hold a form or a process, but keep it short.

**Drawer** (`drawer`) — supporting content. Desktop side panel 420-520px. Mobile bottom sheet
min 280-320px (40-45% height), max 90%. Never open a sheet from a sheet.

**Tooltip** (`tooltip`) — brief help on icons, abbreviations, new features; on hover and focus;
one at a time. Variants basic, light, dark, media; also guided tours. Light tooltips on dark areas, dark tooltips on light areas.

**Loading** (`loading`) — *Spinner* under 3 seconds; beyond that *Skeleton* shaped like the
final layout, or *Progress Bar* showing real progress (never looping).

## Display

**Accordion** (`accordion`) — one panel open at a time; short informative titles; do not stack
many. For FAQ and extra detail.

**Avatar** (`avatar`) — photo, else two uppercase initials, else placeholder. 1:1 images; only
the system sizes.

**Badge** (`badge`) — status or category, 1-2 words, next to its subject. Not clickable.
Brand, info, success, warning, error, neutral.

**Card Content** (`card-content`) — *Basic* (image, title, description, CTA), *Overlay* (text on
image with gradient scrim; keep contrast), *Horizontal*. Vertical 240-400px wide, horizontal
320-720px; equal widths in a row; 1-2 lines of text.
(skill: do not mix variants in one row.)

**Chart** (`chart`) — Line for trends over time, Bar for comparing categories, Pie for share of
a whole. Tooltip with label and value; consistent colors; avoid many similar hues.

**Table Cell** (`table-cell`) — types: text, input, dropdown, icon action, status, button,
value, checkbox, progress, menu (⋮). Height 40px, up to 80px with subtext. Checkbox first
column, menu last. Icon actions: at most 3, 20px, 16px apart, with tooltip. Buttons: at most 2
(32px high; `size="sm"` in code), more go into the menu. Numbers right-aligned. Show status
with a status cell, not a colored row.

## Navigation

**Breadcrumb** (`breadcrumb`) — at most 4 links, middle ones collapse into a dropdown; first
and last always visible; truncate with "…" past 24 characters (full text in the dropdown);
sentence case; top of child pages.

**Tab Menu** (`tab-menu`) — related sections of one page, short content each. Horizontal by
default; vertical for many or long labels. Label at most 32 characters, never past two lines.

**Stepper** (`stepper`) — sequential process; completed, active, incomplete. Horizontal for
short flows, vertical for long step content. Use at most 3-5 steps (the same page also says
horizontal suits 2-6).

**Pagination** (`pagination`) — for more than 20 items; never when everything fits on one page. Default
variant for lists; table variant adds rows-per-page and "Halaman X dari Y".

## Source precedence

Installed package, then the site's page text, then images and Figma. Where an image disagrees
with the text, keep the text and verify the rendered component. Sizes read from spec images:
`component-specs.md` (needed only for custom builds).
