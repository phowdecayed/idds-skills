# Screen review criteria

Used by `../workflows/audit.md`. Judge what you can see; write "not checked" for the rest.

| Area | Ask of the screen | How to check | Rule source |
|---|---|---|---|
| Intent | Can a first-time user say what to do here from the `h1` and the first paragraph? | read the top of the page only | `../rules/writing-tone.md` |
| Actions | Is there one primary button, and do the others look quieter? | count `primary` per view | `../rules/components.md` |
| Order | Does the thing the user came for appear before supporting content, at 375px too? | screenshot both widths | `../rules/design-principles.md` |
| Spacing | Do gaps come from the IDDS scale, with tighter gaps inside a group than between groups? | rendered audit, `spacing-off-scale` | `../rules/spacing.md` |
| Type | Do sizes come from the scale, with heading levels that do not skip? | inspect headings | `../rules/typography.md` |
| Color | Is brand color kept for action and identity, and status color always paired with text? | view in grayscale | `../rules/color-system.md` |
| Components | Is an IDDS component used where one exists, and known gaps patched? | `check_idds.py`, `../implementation/known-gaps.md` | `../rules/components.md` |
| States | Are loading, empty, no-result, error, success and disabled designed where they can happen? | force each one | `../workflows/harden.md` |
| Data | Does every number show its period and source, with nothing invented? | trace each value | `../rules/anti-ai-slop.md` |
| Restraint | Would anything be missed if this gradient, icon or card were removed? | remove it and look | `../rules/anti-ai-slop.md` |
