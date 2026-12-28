const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

let board = Array(9).fill("");
let currentPlayer = "X";
let startingPlayer = "X";
let gameOver = false;
const scores = { X: 0, O: 0, Draw: 0 };

function handleMove(index) {
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  const cell = cells[index];
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.setAttribute("aria-label", `Cell ${index + 1}: ${currentPlayer}`);
  cell.disabled = true;

  const line = winningLines.find((l) => l.every((i) => board[i] === currentPlayer));

  if (line) {
    line.forEach((i) => cells[i].classList.add("win"));
    endRound(currentPlayer, `${currentPlayer} wins!`);
  } else if (board.every(Boolean)) {
    endRound("Draw", "It’s a draw!");
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `${currentPlayer}’s turn`;
  }
}

function endRound(result, message) {
  gameOver = true;
  scores[result]++;
  document.getElementById(`score${result}`).textContent = scores[result];
  statusText.textContent = message;
  cells.forEach((cell) => (cell.disabled = true));
}

function newRound() {
  // Players take turns going first, but only after a finished round
  if (gameOver) startingPlayer = startingPlayer === "X" ? "O" : "X";

  board = Array(9).fill("");
  currentPlayer = startingPlayer;
  gameOver = false;

  cells.forEach((cell, i) => {
    cell.textContent = "";
    cell.className = "cell";
    cell.disabled = false;
    cell.setAttribute("aria-label", `Cell ${i + 1}`);
  });

  statusText.textContent = `${currentPlayer}’s turn`;
}

function resetScores() {
  Object.keys(scores).forEach((key) => {
    scores[key] = 0;
    document.getElementById(`score${key}`).textContent = 0;
  });
  gameOver = false;
  startingPlayer = "X";
  newRound();
}

cells.forEach((cell, i) => cell.addEventListener("click", () => handleMove(i)));
document.getElementById("newRound").addEventListener("click", newRound);
document.getElementById("reset").addEventListener("click", resetScores);
