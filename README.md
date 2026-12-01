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

> fix: run Monday morning's disaster recovery drill in staging after it supplied its own disaster

The generated entry is 95 characters of UTF-8 text with no trailing newline.

## Why this line works

The `fix:` prefix and the move to staging read like a real commit after a recovery drill disrupted production. The punchline turns the drill into the cause of the disaster it was meant to rehearse. That reversal gives a plausible Monday morning outage a fresh twist in a single glance.
