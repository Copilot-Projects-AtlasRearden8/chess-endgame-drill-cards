import test from "node:test";
import assert from "node:assert/strict";
import { parseFen } from "../fen.js";

test("parses a FEN position into a board ordered from rank eight to rank one", () => {
  const position = parseFen("4k3/8/8/4P3/8/8/8/4K3 w - - 3 12");
  assert.equal(position.board.length, 64);
  assert.equal(position.board[4], "k");
  assert.equal(position.board[28], "P");
  assert.equal(position.board[60], "K");
  assert.equal(position.board[0], null);
  assert.equal(position.sideToMove, "w");
  assert.equal(position.halfmoveClock, 3);
  assert.equal(position.fullmoveNumber, 12);
});

test("rejects malformed FEN placement, turn, counters, and missing kings", () => {
  const invalidFens = [
    "8/8/8/8/8/8/8/7K w - - 0 1",
    "8/8/8/8/8/8/8/4K1Kk w - - 0 1",
    "9/8/8/8/8/8/8/4K2k w - - 0 1",
    "8/8/8/8/8/8/8/4K2k x - - 0 1",
    "8/8/8/8/8/8/8/4K2k w - - -1 1",
    "8/8/8/8/8/8/8/4K2k w - - 0 0",
    "8/8/8/8/8/8/8/4K2k w KK - 0 1"
  ];

  for (const fen of invalidFens) assert.throws(() => parseFen(fen), { name: "Error" });
  assert.throws(() => parseFen(null), TypeError);
});

test("rejects FEN strings with incomplete fields or an invalid en-passant square", () => {
  assert.throws(() => parseFen("8/8/8/8/8/8/8/4K2k w - - 0"));
  assert.throws(() => parseFen("8/8/8/8/8/8/8/4K2k w - e4 0 1"));
});
