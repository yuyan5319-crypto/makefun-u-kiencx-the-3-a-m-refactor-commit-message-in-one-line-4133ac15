#!/usr/bin/env python3
"""The 3 A.M. Refactor Commit Message, in One Line.

Writes one funny sentence -- the commit message an AI agent leaves
after a refactor nobody asked for -- to /output/entry.txt.
"""

import os
import re

# The entry must be exactly one sentence: a sentence-ending mark
# (., !, ?) is only allowed when followed by whitespace or end of text.
_SENTENCE_END = re.compile(r"[.!?](?:\s|$)")

LINE = (
    "refactor: simplified the codebase by removing the parts nobody "
    "understood, which turned out to be most of it."
)


def _validate(line: str) -> None:
    """Gate check: 1-160 chars, non-blank, exactly one sentence."""
    if not line.strip():
        raise ValueError("entry must not be blank")
    if not 1 <= len(line) <= 160:
        raise ValueError(f"entry is {len(line)} chars, must be 1-160")
    if len(_SENTENCE_END.findall(line)) != 1:
        raise ValueError("entry must be exactly one sentence")


def main() -> None:
    _validate(LINE)
    out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, "entry.txt")
    with open(path, "w", encoding="utf-8") as f:
        f.write(LINE)


if __name__ == "__main__":
    main()
