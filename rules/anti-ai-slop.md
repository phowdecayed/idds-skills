# Anti AI Slop

**Skill convention.** Slop looks polished at first glance and fails on structure, real data
and states. IDDS rules it builds on: no gradient on text, one primary action per screen,
one icon color, no unexplained empty screens.

## Ask of every element
What does the user do or decide with it? If nothing, remove it.

## Common failures and the fix

| Slop | Fix |
|---|---|
| Gradient or blob background, glassmorphism | neutral surface |
| Welcome hero on an admin page | page title, description, the work |
| 8-12 equal metric cards | 3-5 ranked by the decision they support |
| Invented numbers and trend arrows | real data, or clearly labelled sample data |
| Chart with no period or unit | title, period, unit, text summary |
| Icon in a tinted square on every card | icon only where it aids recognition |
| Thick colored left border on cards | uniform `border-stroke-primary` or `shadow-sm` |
| Several card styles on one page | one style |
| `shadow-2xl` everywhere | Focused or Float (`visual-assets.md`) |
| Gray-on-gray helper text | `content-secondary` |
| Emoji as icons or illustration | Tabler icon or official illustration |
| Card that lifts but does nothing | hover effects only on clickable things |
| Only the happy path | loading, empty, no-result, error, success, disabled |
| "Something went wrong", "Submit successful" | specific Indonesian copy |
| "Empower your workflow" | what the service does |
| Hand-built clone of an IDDS component | import the component |

## Before finishing
- Would an operator recognize their real work in this screen?
- Would a citizen know what to do next?
- Does it still work with 0 rows, 10,000 rows, and a 60-character name?
