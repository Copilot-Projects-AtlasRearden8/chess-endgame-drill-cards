export const cards = [
  {
    id: "opposition",
    category: "king-pawn",
    categoryLabel: "King & pawn",
    title: "The opposition",
    prompt: "The kings face each other with one empty square between them. White is to move. Who has the direct opposition, and what should White try to do?",
    fen: "8/8/4k3/8/3PK3/8/8/8 w - - 0 1",
    answerTitle: "The player who is not to move holds it",
    answer: "With one square between the kings, Black has the direct opposition because White must move. White should step the king aside and look for a route around the black king; the point is to create an entry square, not to keep the kings lined up forever.",
    takeaway: "When kings face each other across an odd number of squares, the side not to move has the opposition.",
    caption: "White to move"
  },
  {
    id: "square-of-the-pawn",
    category: "king-pawn",
    categoryLabel: "King & pawn",
    title: "The square of the pawn",
    prompt: "Can the distant king catch this pawn if White pushes immediately? Estimate the pawn's square before counting moves.",
    fen: "4k3/8/8/4P3/8/8/8/7K w - - 0 1",
    answerTitle: "Count diagonally, not one move at a time",
    answer: "Imagine a square from the pawn to its promotion rank, with the same number of files across as ranks high. If the defending king can step into that square, it can usually catch the pawn; if not, the pawn races through. Here the black king is already in the square.",
    takeaway: "The pawn's square shrinks by one rank each time it advances.",
    caption: "White to move"
  },
  {
    id: "rook-pawn",
    category: "king-pawn",
    categoryLabel: "King & pawn",
    title: "The rook-pawn trap",
    prompt: "White has a king and an h-pawn against a king near the corner. Is this automatically winning?",
    fen: "8/5k1K/7P/8/8/8/8/8 w - - 0 1",
    answerTitle: "A corner can be a fortress",
    answer: "Rook-pawns have fewer promotion squares to aim for. If the defender reaches the h8 corner and the attacking king cannot force it out, the position may be drawn—even with an extra pawn. The attacking king must support the pawn and avoid trapping its own side.",
    takeaway: "Before pushing a rook-pawn, check whether the defender can occupy its promotion corner.",
    caption: "White to move"
  },
  {
    id: "lucena-bridge",
    category: "rook",
    categoryLabel: "Rook ending",
    title: "Build a bridge",
    prompt: "White's king and pawn are ready to promote, but the defending rook can keep checking. What does the stronger side need?",
    fen: "7r/k3P3/4K3/8/8/8/8/3R4 w - - 0 1",
    answerTitle: "The Lucena position",
    answer: "This is the classic winning setup: the attacking king is in front of its pawn and the rook can help shield it. The winning method is to use the rook to build a 'bridge' against checks, then let the king shelter behind it as the pawn advances. Exact rook moves depend on the checking distance.",
    takeaway: "In a rook ending, promotion often needs a shelter from checks—not just a free path.",
    caption: "White to move"
  },
  {
    id: "philidor-defense",
    category: "rook",
    categoryLabel: "Rook ending",
    title: "Hold the third rank",
    prompt: "Black is defending against a rook and pawn. Which rank should the defending rook control before the pawn advances?",
    fen: "8/8/r3k3/4P3/4K3/8/8/R7 b - - 0 1",
    answerTitle: "The Philidor defense",
    answer: "The defending king blocks the pawn while the rook guards from the third rank (the sixth rank from Black's side in this diagram). When the pawn advances and cuts off the king, the rook can switch to checks from behind. This is a key drawing setup.",
    takeaway: "Defend from a distance: king in front of the pawn, rook ready to check from behind.",
    caption: "Black to move"
  },
  {
    id: "rook-behind-pawn",
    category: "rook",
    categoryLabel: "Rook ending",
    title: "Rooks belong behind passers",
    prompt: "The e-pawn is passed. Which rook is already placed to help it advance, and where should the other side look for counterplay?",
    fen: "k6r/8/8/4P3/8/8/8/K3R3 w - - 0 1",
    answerTitle: "Behind your passer; active against theirs",
    answer: "The white rook is behind its own passed pawn, supporting each advance. The black rook is active on the seventh rank, where it can threaten pawns and limit the opposing king. Rooks are strongest when they have a clear job, not when they sit passively in front of a pawn.",
    takeaway: "A rook behind its own passer supports it; activity matters more than simply guarding.",
    caption: "White to move"
  }
];
