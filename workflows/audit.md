# audit: check a UI against IDDS

Report only; change nothing unless the user asks. Criteria: `../checklists/`,
`../rules/`, the matching `../patterns/` file.

## 1. Inputs
| You have | You can verify |
|---|---|
| Source code | tokens, APIs, props, copy, semantics |
| Running URL | layout, contrast, targets, keyboard, responsive, dark mode |
| Screenshot only | hierarchy, copy, visual rules. **Not** code, keyboard, semantics, exact values: say so |

Note framework, IDDS version, brand and primary user first.

## 2. Passes
1. **Static:** `python3 <skill-dir>/scripts/check_idds.py <src>`. Read each hit; regex can be wrong.
2. **Rendered:** `node <skill-dir>/scripts/audit-page.mjs <url> [--dark]` (mobile + desktop,
   screenshots), or evaluate `../assets/audit-page.js` in your browser tool and call
   `IddsAudit()`.
3. **By hand:** Tab through the page (order, visible focus, Escape, focus return); force
   loading, empty, error and success states; read every string.
4. **Judgment:** one primary action? right component? status consistent? does the layout
   follow the pattern?
   Go through the part table in `build.md` row by row; report each as met, deviating or not
   checked.

## 3. Report
Verdict first (Ready / Needs revision / Blocked), then findings by severity:

| Severity | Meaning |
|---|---|
| Critical | a user cannot finish the task, or data or trust is at risk |
| Serious | WCAG AA failure or a clear IDDS violation users will notice |
| Moderate | inconsistency that slows or confuses |
| Minor | polish |

Verdict: any Critical → Blocked; any Serious → Needs revision; otherwise Ready. This
replaces the result templates at the end of the checklists.

Each finding: severity · evidence (`file:line` or screenshot and element) · source: an
**official IDDS URL**, a WCAG criterion, "package types" (missing export or prop), or
"skill convention" · concrete fix.

Then: what was checked, what was not, and what already complies (briefly). IDDS defines no
score; do not invent one. For a redesign request add recommended layout and component mapping.
