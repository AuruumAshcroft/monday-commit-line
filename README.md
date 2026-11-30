# monday-commit-line

One-sentence entry for make.fun's **The Monday Morning Commit Message** bounty: a small
program that writes the funniest git commit message explaining why production broke on
Monday morning to `entry.txt`.

[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/AuruumAshcroft/monday-commit-line/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/AuruumAshcroft/monday-commit-line/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

## The commit message

> fix: revert Friday 5pm deploy that wired prod to the staging database; it worked all weekend because no one was awake to use it

## How to run

Requires Node.js 22.18+ (type-stripping). From the repo root:

```sh
node main.ts
```

This writes a single line (no trailing newline) to `/output/entry.txt` — 127
characters, inside the bounty gate of 1–200 characters.
