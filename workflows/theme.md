# theme: configure brand colors

Follow `../implementation/brand-theming.md`.

1. Ask which institution if unknown. Shipped brand → `setBrandTheme`; done.
2. Otherwise say that a custom theme is outside official IDDS guidance, then get the official
   color from the user.
3. Offer the configurator (`../assets/theme-configurator.html`) or run
   `../scripts/brand-theme.mjs`.
4. Report contrast results and warnings; let the user choose if the brand color fails.
5. Install, then verify light, dark and hover on a primary button.
