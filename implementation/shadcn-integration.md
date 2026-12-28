# shadcn/ui and shadcn-vue beside IDDS

**Skill convention.** IDDS documents no shadcn integration.

1. If IDDS has the component, use IDDS. Replace existing shadcn duplicates on the screens
   you touch.
2. Use shadcn only for what IDDS lacks (command menu, popover, hover card, tree, collapsible
   sidebar).
3. Point shadcn's variables at IDDS tokens so those parts follow the brand.

After `assets/idds-theme.css`:

```css
@theme inline {
  --color-background: var(--ina-background-primary);
  --color-foreground: var(--ina-content-primary);
  --color-card: var(--ina-background-primary);
  --color-card-foreground: var(--ina-content-primary);
  --color-popover: var(--ina-background-primary);
  --color-popover-foreground: var(--ina-content-primary);
  --color-primary: var(--ina-primary-primary);
  --color-primary-foreground: #ffffff;
  --color-muted: var(--ina-background-tertiary);
  --color-muted-foreground: var(--ina-content-secondary);
  --color-accent: var(--ina-background-tertiary);
  --color-accent-foreground: var(--ina-content-primary);
  --color-destructive: var(--ina-negative-600);
  --color-destructive-foreground: #ffffff;
  --color-border: var(--ina-stroke-primary);
  --color-input: var(--ina-stroke-primary);
  --color-ring: var(--ina-primary-primary);
}
```

shadcn's init also writes `--color-*` and `:root` variables; remove those so one mapping
remains. shadcn's spacing classes follow the same 4px unit, so keep them when they land on
the IDDS scale and fix `p-5`, `gap-7` and similar.

For a searchable select, try `SelectDropdown searchable` before building a combobox.
