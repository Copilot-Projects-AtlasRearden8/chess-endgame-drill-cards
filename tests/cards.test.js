import test from "node:test";
import assert from "node:assert/strict";
import { cards } from "../cards.js";
import { parseFen } from "../fen.js";

test("every flashcard has a unique id, complete teaching copy, and parseable FEN", () => {
  const ids = new Set();
  for (const card of cards) {
    assert.ok(card.id && !ids.has(card.id), `duplicate or missing card id: ${card.id}`);
    ids.add(card.id);
    assert.ok(["king-pawn", "rook"].includes(card.category), `${card.id} has an unsupported category`);
    for (const field of ["categoryLabel", "title", "prompt", "answerTitle", "answer", "takeaway", "caption"]) {
      assert.ok(card[field]?.trim(), `${card.id} is missing ${field}`);
    }
    assert.equal(parseFen(card.fen).board.length, 64, `${card.id} has an invalid FEN`);
  }
  assert.ok(cards.some((card) => card.category === "king-pawn"));
  assert.ok(cards.some((card) => card.category === "rook"));
});
