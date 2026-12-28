# Contributing

This skill guides AI agents. It is not an official IDDS product. Problems in IDDS itself
(packages or design.inadigital.go.id) go to the
[IDDS contribution form](https://tally.so/r/RGgNLv); problems in the skill go to this
repository.

## Content rules

- **Source of truth:** design.inadigital.go.id and the published package types. Cite the
  page or the package version.
- **Do not invent IDDS rules.** Mark advice of this project as "skill convention".
- **Verify APIs** in the installed package before writing them down.
- **Public repository:** no confidential material, secrets, personal data, or institution
  logos and brand assets.
- **UI copy** in examples is Indonesian; documentation is English.
- Keep `SKILL.md` short and put detail in the folder it routes to.

## Package gaps

A row in `implementation/known-gaps.md` needs a probe in `tests/probes.mjs` that
reproduces it on the bare package, and the other way around. Workarounds go in
`templates/shared/`.

## Test

Needs Node 24 and Python 3.

```bash
cd tests
npm run setup             # once
npm test                  # static and Chromium tests
npm run gaps              # known gaps still reproduce
npm run test:all-browsers # after `npm run setup:all`
```

If you change the description in `SKILL.md`, run the trigger evals too
(`tests/evals/README.md`; they call a model and cost money). Never tune the description to
`holdout.json`.

## Pull requests

- One topic per pull request, with a test for every fix or check.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org):
  `type(scope): description`.
- Add a line under "Unreleased" in `CHANGELOG.md`.
