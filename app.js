// Tic Tac Toe - Simple implementation using arrays, loops and conditionals
const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');

let board = Array(9).fill(null); // array represents 3x3 board
let current = 'X';
let running = true;

const WIN_COMBOS = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6] // diags
];

function render() {
  boardEl.innerHTML = '';
  // create cells using loop to display current board state
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    cell.textContent = board[i] || '';
    cell.addEventListener('click', onCellClick);
    boardEl.appendChild(cell);
  }
}

function onCellClick(e) {
  const idx = Number(e.currentTarget.dataset.index);
  if (!running || board[idx]) return; // ignore invalid moves

  // update board array and re-render
  board[idx] = current;
  console.log(`Player ${current} moved to ${idx}`);
  if (checkWin(current)) {
    statusEl.textContent = `Player ${current} wins!`;
    running = false;
  } else if (board.every(cell => cell !== null)) {
    statusEl.textContent = 'Draw!';
    running = false;
  } else {
    // toggle player using conditional
    current = current === 'X' ? 'O' : 'X';
    statusEl.textContent = `Player ${current}'s turn`;
  }
  render();
}

function checkWin(player) {
  // use loops and arrays to check all winning combinations
  for (let combo of WIN_COMBOS) {
    let won = true;
    for (let idx of combo) {
      if (board[idx] !== player) { won = false; break; }
    }
    if (won) return true;
  }
  return false;
}

function reset() {
  board = Array(9).fill(null);
  current = 'X';
  running = true;
  statusEl.textContent = `Player ${current}'s turn`;
  render();
}

restartBtn.addEventListener('click', reset);

// initialize
render();
