# Project status

## Built

- Dependency-free, offline-friendly static chess endgame flashcard trainer.
- Six FEN-based study cards spanning king-and-pawn and rook endgame ideas.
- Responsive board display, topic filters, previous/next navigation, shuffle, and reveal/hide explanations.
- FEN parser, focused Node.js unit tests, and a static build that outputs to `dist/`.
- Beginner-oriented README and MIT LICENSE.

## Run

With Node.js 20+ and Python 3 available:

```sh
npm run build
python3 -m http.server 8000 --directory dist
```

Visit <http://localhost:8000>. Tests and build can be run together with `npm run check`.

## Verification

- `npm test` — passed (4 tests).
- `npm run build` — passed; copied the static site to `dist/` with six FEN-validated cards.
- No dependencies were installed.

## Known gaps

- No chess engine or legality/reachability analysis; the FEN parser validates notation structure only.
- The explanations are introductory reminders, not exhaustive analysis of every possible move.
- No progress tracking, installable PWA/service worker, or automated browser interaction tests.
