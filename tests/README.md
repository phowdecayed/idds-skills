# Tests

Needs Node 22 or newer and Python 3.

```bash
cd tests
npm run setup      # pinned packages and Chromium
npm test           # static checks and templates in the browser
npm run gaps       # is every known gap still there in the pinned packages?
npm run gaps:latest # same, with the newest @idds/* (lockfile untouched)
npm run preview    # regenerate templates/preview
```

- `browser.test.mjs` checks the templates **with** their workarounds. The accepted findings
  there come from the packages; change a number only when you know why it changed.
- `probes.mjs` checks the packages **without** workarounds. Every row of
  `implementation/known-gaps.md` has a probe there, or says `manual`.
- `evals/` checks when the skill triggers; see `evals/README.md`.

Not covered: `assets/tailwind-v3.config.js` (checked by hand with tailwindcss 3.4.19),
`assets/theme-configurator.html`, `patterns/` and `rules/` wording, dark mode screens.

The suite passes in Chromium, WebKit and Firefox. Playwright's Firefox does not start on
macOS 27.3; run it in the official image instead, on a copy of the repository:

```bash
docker run --rm --ipc=host -v "$COPY:/repo" -w /repo/tests mcr.microsoft.com/playwright:v1.66.1-noble \
  bash -c 'apt-get update -qq && apt-get install -y -qq python3 && npm ci && BROWSER=firefox npm test'
```

After upgrading a pinned version: update `known-gaps.md`, run `npm test` and `npm run gaps`.
