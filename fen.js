const PIECES = new Set("pnbrqkPNBRQK");

export function parseFen(fen) {
  if (typeof fen !== "string") throw new TypeError("FEN must be a string");
  const fields = fen.trim().split(/\s+/);
  if (fields.length !== 6) throw new Error("FEN must contain six fields");

  const [placement, sideToMove, castling, enPassant, halfmove, fullmove] = fields;
  const ranks = placement.split("/");
  if (ranks.length !== 8) throw new Error("FEN piece placement must contain eight ranks");

  const board = [];
  for (const rank of ranks) {
    const rankSquares = [];
    for (const symbol of rank) {
      if (/^[1-8]$/.test(symbol)) {
        rankSquares.push(...Array(Number(symbol)).fill(null));
      } else if (PIECES.has(symbol)) {
        rankSquares.push(symbol);
      } else {
        throw new Error(`Invalid piece placement character: ${symbol}`);
      }
    }
    if (rankSquares.length !== 8) throw new Error("Each FEN rank must describe exactly eight squares");
    board.push(...rankSquares);
  }

  if (board.length !== 64) throw new Error("FEN piece placement must describe 64 squares");
  if (!["w", "b"].includes(sideToMove)) throw new Error("FEN active color must be 'w' or 'b'");
  if (castling !== "-" && (!/^(?!.*(.).*\1)[KQkq]+$/.test(castling))) {
    throw new Error("Invalid FEN castling availability");
  }
  if (enPassant !== "-" && !/^[a-h][36]$/.test(enPassant)) {
    throw new Error("Invalid FEN en passant target square");
  }
  if (!/^\d+$/.test(halfmove) || !/^[1-9]\d*$/.test(fullmove)) {
    throw new Error("FEN move counters must be non-negative and positive integers");
  }
  if (board.filter((piece) => piece === "K").length !== 1 || board.filter((piece) => piece === "k").length !== 1) {
    throw new Error("FEN position must contain exactly one king of each color");
  }

  return {
    board,
    sideToMove,
    castling,
    enPassant,
    halfmoveClock: Number(halfmove),
    fullmoveNumber: Number(fullmove)
  };
}
