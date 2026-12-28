# Pattern: Admin Panel

For staff who process records. **Skill convention**: IDDS has no admin-panel pattern, so the
parts come from its sidebar, table and dashboard guides.

## Shell

| Width | Navigation | Contextual detail |
|---|---|---|
| Desktop | sidebar plus a slim top bar | drawer on the right |
| Mobile | top bar with a menu button that opens a drawer | bottom sheet |

- Sidebar: product or agency identity, grouped labelled items, a current item marked by more
  than color, and the unit the user is working in. Keep nesting shallow.
- Top bar: only what works everywhere (breadcrumb, search, help, account).
- Each page: a title naming the object ("Pengajuan Surat"), one line of context, at most one
  primary action.

## Choose the page type

| The officer wants to | Use |
|---|---|
| see what needs attention | `dashboard.md` |
| find and act on many records | `table-management.md` |
| decide one case | a detail page (below) |
| enter or change settings | a form with a save action |
| start from nothing | `empty-state.md` |

## Detail page

Order by the decision: identity and status, submitted data, attachments, decision controls,
history. History shows who, when, what changed and the decision note.

## Roles

Ask which roles exist; do not invent a hierarchy. Hide what a role can never do. Disable and
explain what it cannot do yet. The server must enforce both.

## Check

Keyboard reaches the sidebar; overlays manage focus; icon-only controls have names.
