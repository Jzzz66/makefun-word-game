# Build transcripts — Ladder Letters

Task: make.fun "Build a Word Game People Want to Play" (entry repository with playable word game code, rules/controls/wordplay notes, self-contained with no network, OSI license, screenshots, transcripts).

## Design research (2026-12-03)

Web research on word-game design highlighted: instant comprehension (understand the loop in seconds), immediate visible feedback for every input, variable reward from color/progress feedback, a one-puzzle-per-day architecture with streaks for return habit, and a shareable result format. Sources consulted: septle.org word-game design article, anything.com mobile game design principles, gamemechanics.pro engagement mechanics.

## Original design

"Ladder Letters" is an original implementation of the classic word-ladder concept (change one letter at a time): all code, layout, word list, and puzzles were written for this entry; no existing game's code or assets were copied.

- Built-in list of 925 common 4-letter words.
- 10 puzzles (e.g. COLD→WARM, HEAD→TAIL, LOVE→HATE), each verified solvable by breadth-first search; par = shortest path length.
- Features: daily date-seeded puzzle + streak (localStorage), random practice puzzles, on-screen and physical keyboard, instant valid/invalid feedback (pop/shake, progress bar), hint (+1 step), undo, timer, score, copyable result line.
- Fully self-contained: single HTML file, no network requests, no external assets.

## Verification (local, 2026-12-03)

- JS syntax check passed (`node --check`).
- Network-reference scan: no URLs, fetch, XHR, or external src/href.
- Logic test: simulated full games along the BFS path for all 10 puzzles — every step valid, target reached; invalid moves (same word, 2-letter change, non-listed word, wrong length) all rejected.
- Screenshots rendered locally (start / mid-game / win states) in `screenshots/`.

## Not done (by design)

No account registration, login, GitHub repository creation, or submission was performed; those steps remain with the account holder.
