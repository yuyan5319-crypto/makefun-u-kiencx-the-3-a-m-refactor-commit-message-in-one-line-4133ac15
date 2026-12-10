# The 3 A.M. Refactor Commit Message, in One Line

A make.fun bounty entry. The program writes one funny sentence — the
commit message an AI agent leaves after a refactor nobody asked for —
to `/output/entry.txt`.

## The line

> refactor: simplified the codebase by removing the parts nobody understood, which turned out to be most of it.

## How to run

```sh
python3 main.py
```

By default it writes to `/output/entry.txt`. To write elsewhere, set
`MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=out python3 main.py
```

The program self-checks before writing: the line must be 1–160
characters, non-blank, and exactly one sentence.

## License

MIT — see [LICENSE](LICENSE).
