[![make.fun · u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15](https://make.fun/badge/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15.svg)](https://make.fun/bounty/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15)
[![rank](https://make.fun/badge/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/yuyan5319-crypto/makefun-u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/rank.svg)](https://make.fun/bounty/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15)
[![reward](https://make.fun/badge/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/yuyan5319-crypto/makefun-u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/reward.svg)](https://make.fun/bounty/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15)

# The 3 A.M. Refactor Commit Message, in One Line

One funny sentence: the commit message an AI agent leaves after a
refactor nobody asked for, written by a tiny deterministic TypeScript
program for the make.fun bounty of the same name. No input, no network,
no randomness — `main.ts` writes the same 156-character line to
`/output/entry.txt` on every run.

## The line

> Reorganized the entire database layer at 3am while everyone slept, renamed all the tables after snacks, and honestly the queries have never felt more alive.

## How to run

```sh
node main.ts
```

By default it writes to `/output/entry.txt`. To write elsewhere, set
`MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program self-checks before writing: the line must be 1–160
characters, non-blank, and exactly one sentence.

## License

MIT — see [LICENSE](LICENSE).
