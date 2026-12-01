# The Monday Morning Commit Message

[![make.fun competition](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59) [![make.fun rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/QGYB/makefun-monday-commit/rank.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59) [![make.fun reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/QGYB/makefun-monday-commit/reward.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

This make.fun entry explains a Monday morning production outage in one Git commit message. The program writes that single line as UTF-8 to `entry.txt`.

## Run locally

From this directory, run with Node 22.18 or later:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/monday-out node main.ts
```

This writes `/tmp/monday-out/entry.txt`. Running `node main.ts` with `MAKEFUN_OUTPUT_DIR` unset writes `/output/entry.txt`.

## Entry

> fix: prod broke Monday morning because my cleanup job drops any table unused for 48 hours and it turns out our customers have weekends

The generated entry is 134 characters of UTF-8 text on one line with no trailing newline, inside the 1 to 200 character gate.

## Why this line works

- **It plainly answers the brief.** `fix: prod broke Monday morning because` says what broke and when before the joke starts, so it reads as a real commit message explaining a Monday morning outage.
- **The laugh is in the last three words.** A cleanup job that drops tables unused for 48 hours sounds sensible until "our customers have weekends" reveals that this describes every table in the database by Monday morning.
- **The excuse is plausible.** Over-eager retention scripts are real, and the dry "it turns out" is how an engineer admits to one at 9am.
- **Monday is the cause, not the setting.** The outage could only happen after a weekend, so the line is not a generic bug with "Monday" bolted on.
- **It is quick and new.** One clause of setup, one of punchline, and no coffee, intern or Friday-deploy excuse.
