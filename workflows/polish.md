# polish: last pass before release

Keep behavior, content and information architecture. Fix, do not redesign.

1. Run `audit` passes 1-3.
2. Fix in this order: broken tokens/APIs → accessibility → states → spacing and type →
   copy → details.
3. Details worth checking: alignment to one grid; equal gaps between equal things; one card
   style; icons one size and stroke per context (`../rules/visual-assets.md`); numbers
   right-aligned; long names and large values wrap or truncate with full text available;
   hover, focus, active and disabled on everything clickable; no layout shift on load.
4. Screenshot before and after; list what changed.
