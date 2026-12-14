#!/usr/bin/env python3
"""The Funniest One-Line Excuse for Being Late — writes the entry line to /output/entry.txt.

Deterministic: the entry is a fixed string; the program only validates it
(1-140 characters, not whitespace-only, UTF-8, single line) and writes it
with no trailing newline.
"""
import os

ENTRY = "Sorry I'm late — I got here at 8:40, held the door for the interview panel, and somehow got interviewed first. I start Monday."


def validate_entry(text):
    assert 1 <= len(text) <= 140, f"entry length {len(text)} out of range"
    assert text.strip(), "entry is whitespace only"
    assert "\n" not in text, "entry must be a single line"
    return text


def main():
    text = validate_entry(ENTRY)
    out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8", newline="") as f:
        f.write(text)


if __name__ == "__main__":
    main()
