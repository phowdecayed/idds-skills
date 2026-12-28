# Security policy

## Supported versions

Only the latest commit on `main` gets fixes.

## Report a vulnerability

Do not put exploit details in a public issue. Use **Security → Report a vulnerability** on
this repository. If that button is missing, open an issue that only asks for a private
contact channel.

Include the affected file, how to reproduce it and what an attacker gains.

## In scope

- Instructions in this skill that could make an agent leak data, run unsafe commands or
  weaken security in the code it writes.
- Scripts and pages shipped here: `scripts/`, `assets/`, `templates/`, `tests/`.

## Out of scope

Vulnerabilities in the `@idds/*` packages or the IDDS website: report them to the IDDS team,
not here.

## Using the skill safely

The skill contains instructions and scripts that your agent may run. Read them before you
install, and do not give the audit script a page whose content you would not let an agent
read.
