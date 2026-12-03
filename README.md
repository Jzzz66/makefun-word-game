# Ladder Letters

An original word-ladder game. Change **one letter** at a time, climb from the start word to the target word, and try to match par.

Open `game/index.html` in any browser — it is fully self-contained (no network, no build step).

## Rules

- You are given a 4-letter **start** word and a 4-letter **target** word.
- Each step: change exactly **one letter** of the current word to form a new real word from the built-in word list.
- Reach the target word to win. **Par** is the shortest possible number of steps.
- A **Hint** reveals which letter to change next, but costs +1 step.
- **Undo** takes back your last step.
- Score rewards few steps, few hints, and fast finishes.

## Controls

- On-screen keyboard, or your physical keyboard (letters, Backspace, Enter).
- **Daily** starts today's puzzle (same for everyone, seeded by date) and builds your day streak.
- **New puzzle** starts a random practice puzzle.

## Wordplay

The fun is in the detours: going from COLD to WARM in 4 steps (COLD → CORD → WORD → WARD → WARM) feels like a small magic trick, and finding a shorter ladder than your friends is the bragging right. Every puzzle in the game was verified solvable with a breadth-first search over the built-in 925-word list, and par is that shortest path.

Design notes: instant color/shake feedback on every move, a progress bar showing letters matched with the target, a visible step/par counter, a daily puzzle with a streak, and a copyable result line for sharing.

## Files

- `game/index.html` — the whole game (HTML/CSS/JS, no dependencies)
- `screenshots/` — start, mid-game, and win screens
- `LICENSE` — MIT
- `transcripts.md` — build notes
