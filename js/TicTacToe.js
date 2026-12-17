import { Board } from "./Board.js";

const game = new Board(9, "x", 5);
const board = document.querySelector("#board");
const menu = document.querySelector("main");
const players = document.querySelectorAll(".player");
const reset = document.querySelector("#restart");
const sides = ["x", "o"];

function updateScores() {
  players.forEach((button, i) => {
    const symbol = sides[i];
    button.className = "player " + symbol;
    button.textContent = symbol.toUpperCase() + " " + game.score[symbol];
    button.classList.toggle("active", symbol === game.player);
    button.disabled = menu.hidden;
  });
}

function move(x, y, button) {
  const symbol = game.player;
  if (!menu.hidden || !game.putCurrentPlayer(x, y)) return;
  button.textContent = symbol.toUpperCase();
  button.className = symbol;
  button.disabled = true;
  if (game.isGameOver()) {
    if (game.winnerPlayer) {
      const [a, b] = game.getWinnerCoords();
      const dx = Math.sign(b.x - a.x);
      const dy = Math.sign(b.y - a.y);
      for (let i = 0; i <= Math.max(b.x - a.x, Math.abs(b.y - a.y)); i++) {
        board.children[(a.y + i * dy) * game.size + a.x + i * dx].classList.add("win");
      }
      game.togglePlayer();
    }
    menu.querySelector("p").textContent = game.winnerPlayer
      ? "Vyhrává " + symbol.toUpperCase() : "Remíza";
    menu.hidden = reset.hidden = false;
    board.inert = true;
  }
  updateScores();
}

function start() {
  game.clear();
  menu.hidden = true;
  board.inert = false;
  board.replaceChildren();
  for (let i = 0; i < game.freeCellCount; i++) {
    const button = document.createElement("button");
    const x = i % game.size;
    const y = Math.floor(i / game.size);
    button.title = (x + 1) + ", " + (y + 1);
    button.onclick = () => move(x, y, button);
    board.append(button);
  }
  updateScores();
}

for (const button of players) {
  button.onclick = () => {
    sides.reverse();
    updateScores();
  };
}
document.querySelector("#play").onclick = start;
reset.onclick = () => {
  game.clearScore();
  game.setPlayer("x");
  start();
};
updateScores();
