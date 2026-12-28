# Accessibility review criteria (WCAG 2.2 AA)

Used by `../workflows/audit.md`. IDDS targets WCAG 2.2 AA; details in `../rules/accessibility.md`.
The rendered audit finds only part of this, so do the keyboard and zoom rows by hand.

| Test | Passes when | Common failure |
|---|---|---|
| Tab through the page | every control is reached in reading order and focus stays visible | click handlers on `div`, hidden focus ring |
| Open an overlay | focus moves in, stays in, Escape closes, focus returns to the opener | `Drawer` without the hook in `templates/shared/idds-a11y.js` |
| Submit a form empty | each error names the field and the fix, and is tied to its input | color-only border, generic "Data tidak valid" |
| Inspect names | each input has a visible label; each icon button has a name | placeholder as label, unnamed pagination arrows |
| Read the structure | one `h1`, landmarks, lists and tables use real elements | headings chosen for size |
| Measure contrast | text 4.5:1; large text, control borders and control icons 3:1, in light and dark | placeholder, hover text, pale clear (×) icons |
| Zoom to 200% and use 320px width | nothing is cut off; only data tables scroll sideways | fixed heights, fixed widths |
| Touch on a phone | targets are comfortable and sticky bars hide nothing | 24px icon buttons side by side |
| Wait for a result | loading, success and failure are announced, not only drawn | toast as the only record of a critical event |

Report a screen reader as not checked unless you used one.
