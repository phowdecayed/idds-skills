# adapt: responsive and input methods

Check 360, 768, 1024, 1280 px (Tailwind `sm` 640, `md` 768, `lg` 1024, `xl` 1280).

- One column on mobile; no page-level horizontal scroll.
- Sidebar becomes a drawer; side panel becomes a bottom sheet (`../rules/components.md`, Drawer).
- Tables: scroll inside their own container with a sticky identity or action column, or
  turn rows into cards. Do not drop data silently.
- Targets at least 24px, 44px preferred for citizen mobile; nothing depends on hover.
- Primary action reachable; sticky bars do not cover fields or the keyboard.
- Text zoom 200% and reflow at 320px keep everything usable.
