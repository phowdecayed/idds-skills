# Accessibility

## IDDS
Source: https://design.inadigital.go.id/foundation/accessibility/

Target: **WCAG 2.2 AA** and **WAI-ARIA**. The IDDS audit names these as the areas still being
improved, so check them yourself even with official components: **focus visibility, text
contrast, color as the only status signal, keyboard navigation consistency.**

From the writing page (https://design.inadigital.go.id/foundation/writing/): use POUR; alt text for images, captions for video; large enough targets with
space between them; everything works without a mouse; test with people of different backgrounds and abilities; avoid "klik saja" or "sangat mudah".

## Skill convention

- Semantic elements: `header`, `nav`, `main`, `footer`, `button` for actions, `a` for
  navigation, real `table`/`th`.
- One `h1`, ordered headings, a skip link to `#konten-utama`.
- Every input has a visible label; placeholder is not a label. Associate help and error text
  (`aria-describedby`, `aria-invalid`), and check the rendered DOM: not every IDDS component
  does this for you.
- Contrast 4.5:1 for text; 3:1 for large text, UI boundaries and icons that act as controls. Safe token choices are in
  `color-system.md`.
- Status = color plus text (and icon when useful).
- Visible focus on everything: `focus-visible:outline-none focus-visible:ring-2
  focus-visible:ring-primary-primary focus-visible:ring-offset-2`.
- Targets at least 24×24px (WCAG 2.2), 44px preferred for citizen mobile screens.
- Modal and drawer: focus in, trapped, Escape closes when safe, focus returns.
- Do not require drag (file upload needs a button) or memory puzzles to log in; allow paste
  into password and OTP fields.
- After a failed submit, show a summary and move focus to the first invalid field.
- IDDS CSS shortens animations under `prefers-reduced-motion`; do the same in custom motion.
- Accordion keyboard (IDDS component accessibility page): Space/Enter toggles, arrow keys move
  between headers. Verify in the rendered component.
