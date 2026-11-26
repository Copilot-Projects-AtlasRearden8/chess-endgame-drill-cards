import { cards } from "./cards.js";
import { parseFen } from "./fen.js";

const symbols = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟"
};
const state = { filter: "all", index: 0, revealed: false };
const elements = {
  board: document.querySelector("#board"),
  boardCaption: document.querySelector("#board-caption"),
  category: document.querySelector("#card-category"),
  number: document.querySelector("#card-number"),
  title: document.querySelector("#card-title"),
  prompt: document.querySelector("#card-prompt"),
  fen: document.querySelector("#card-fen"),
  answer: document.querySelector("#answer"),
  answerTitle: document.querySelector("#answer-title"),
  answerCopy: document.querySelector("#answer-copy"),
  takeaway: document.querySelector("#card-takeaway"),
  reveal: document.querySelector("#reveal-button"),
  promptLabel: document.querySelector("#prompt-label"),
  count: document.querySelector("#card-count"),
  previous: document.querySelector("#previous-button"),
  next: document.querySelector("#next-button")
};

function visibleCards() {
  return state.filter === "all" ? cards : cards.filter((card) => card.category === state.filter);
}

function drawBoard(fen) {
  const { board, sideToMove } = parseFen(fen);
  const fragment = document.createDocumentFragment();
  elements.board.setAttribute("aria-label", `Chess position, ${sideToMove === "w" ? "White" : "Black"} to move`);

  board.forEach((piece, index) => {
    const rank = 8 - Math.floor(index / 8);
    const file = index % 8;
    const square = document.createElement("div");
    square.className = `square ${(rank + file) % 2 === 1 ? "dark" : "light"}`;
    if (piece) {
      const pieceElement = document.createElement("span");
      pieceElement.className = `piece ${piece === piece.toUpperCase() ? "white" : "black"}`;
      pieceElement.textContent = symbols[piece];
      square.append(pieceElement);
    }
    if (file === 0 || rank === 1) {
      const coordinate = document.createElement("span");
      coordinate.className = "coordinate";
      coordinate.textContent = file === 0 && rank === 1
        ? `${String.fromCharCode(97 + file)}${rank}`
        : file === 0 ? String(rank) : String.fromCharCode(97 + file);
      square.append(coordinate);
    }
    fragment.append(square);
  });
  elements.board.replaceChildren(fragment);
}

function render() {
  const deck = visibleCards();
  const card = deck[state.index];
  if (!card) return;

  elements.category.textContent = card.categoryLabel;
  elements.number.textContent = `${String(state.index + 1).padStart(2, "0")} / ${String(deck.length).padStart(2, "0")}`;
  elements.title.textContent = card.title;
  elements.prompt.textContent = card.prompt;
  elements.fen.textContent = card.fen;
  elements.boardCaption.textContent = `${card.caption} · board shown from White's side`;
  elements.answerTitle.textContent = card.answerTitle;
  elements.answerCopy.textContent = card.answer;
  elements.takeaway.textContent = card.takeaway;
  elements.count.textContent = `${deck.length} ${deck.length === 1 ? "card" : "cards"}`;
  elements.answer.hidden = !state.revealed;
  elements.reveal.textContent = state.revealed ? "Hide the idea" : "Show the idea";
  elements.reveal.setAttribute("aria-expanded", String(state.revealed));
  elements.promptLabel.textContent = state.revealed ? "Think it through" : "Your move";
  elements.previous.disabled = deck.length < 2;
  elements.next.disabled = deck.length < 2;
  drawBoard(card.fen);
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    state.index = 0;
    state.revealed = false;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    render();
  });
});

elements.reveal.addEventListener("click", () => {
  state.revealed = !state.revealed;
  render();
});

elements.previous.addEventListener("click", () => {
  const deck = visibleCards();
  state.index = (state.index - 1 + deck.length) % deck.length;
  state.revealed = false;
  render();
});

elements.next.addEventListener("click", () => {
  const deck = visibleCards();
  state.index = (state.index + 1) % deck.length;
  state.revealed = false;
  render();
});

document.querySelector("#shuffle-button").addEventListener("click", () => {
  const deck = visibleCards();
  if (deck.length < 2) return;
  const offset = 1 + Math.floor(Math.random() * (deck.length - 1));
  state.index = (state.index + offset) % deck.length;
  state.revealed = false;
  render();
});

render();
