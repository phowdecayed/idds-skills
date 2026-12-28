# Trigger test

`node evals/run.mjs` (from `tests/`) starts one fresh `claude -p` session per prompt in an
empty directory and records whether the `idds` skill is invoked. It tests the **installed**
skill, so sync it first. Results vary between runs and models: rerun a failing prompt before
changing the description.

Not part of `npm test` or CI: it needs a signed-in CLI and spends tokens.

`trigger.json` was used to tune the description. `holdout.json` was not: keep it that way, and
report its score separately (`node evals/run.mjs holdout.json`).
