# Endgame Field Notes

A small, local-first flashcard trainer for beginner chess endgames. Study six positions covering king-and-pawn ideas and rook endings: the opposition, the square of the pawn, rook-pawn draws, the Lucena setup, the Philidor defense, and active rooks behind passed pawns.

Each card shows a chessboard and its FEN (Forsyth–Edwards Notation), asks a plain-language question, and reveals a short explanation and takeaway. Filter by topic, move through the deck, or shuffle the current group. The board is a visual aid; the cards teach principles rather than ask an engine to find a best move.

Created by **Asdale Dynamics, LLC**. Licensed under the MIT License.

## Run it

Requirements: Node.js 20 or newer. No packages need to be installed.

```sh
npm run build
python3 -m http.server 8000 --directory dist
```

Open <http://localhost:8000> in a browser. Stop the local server with `Ctrl+C`. The finished `dist/` folder is a static site: it can also be hosted by any static-file host. The site makes no network requests and uses system font fallbacks, so a locally served copy does not need internet access.

## Test and build

```sh
npm test       # FEN parser and flashcard data tests
npm run build  # validate card FENs and create dist/
npm run check  # run both
```

The build copies the static HTML, CSS, and JavaScript into `dist/`; it does not bundle or minify them. `dist/` is generated and is not committed.

## FEN in the cards

The included parser checks the six FEN fields, board dimensions and piece symbols, active color, castling and en-passant field syntax, move counters, and the presence of one king per side. It converts the board to 64 squares so the trainer can draw it. It is not a chess rules engine: it does not determine whether a position is reachable, legal, winning, or drawn. Treat each position and explanation as a study prompt, not tournament analysis.

## Accessibility and privacy

The trainer uses semantic buttons, keyboard focus indicators, responsive layout, and reduced-motion preferences. It stores no progress or personal information and uses no analytics, accounts, external APIs, or third-party assets.
