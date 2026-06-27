const DIFFICULTIES = {
  beginner: { rows: 9, cols: 9, mines: 10 },
  intermediate: { rows: 16, cols: 16, mines: 40 },
  expert: { rows: 16, cols: 30, mines: 99 },
};

const boardEl = document.getElementById("board");
const faceEl = document.getElementById("face");
const mineCountEl = document.getElementById("mineCount");
const timerEl = document.getElementById("timer");
const difficultyEl = document.getElementById("difficulty");
const newGameBtn = document.getElementById("newGame");

let config = DIFFICULTIES.beginner;
let grid = [];
let revealedCount = 0;
let flagCount = 0;
let firstClick = true;
let gameOver = false;
let timer = 0;
let timerInterval = null;

function pad(n) {
  return String(Math.max(0, Math.min(999, n))).padStart(3, "0");
}

function updateMineCounter() {
  mineCountEl.textContent = "💣 " + pad(config.mines - flagCount);
}

function startTimer() {
  stopTimer();
  timer = 0;
  timerEl.textContent = "⏱ " + pad(timer);
  timerInterval = setInterval(() => {
    timer++;
    timerEl.textContent = "⏱ " + pad(timer);
  }, 1000);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
}

function createGrid() {
  grid = [];
  for (let r = 0; r < config.rows; r++) {
    const row = [];
    for (let c = 0; c < config.cols; c++) {
      row.push({
        mine: false,
        revealed: false,
        flagged: false,
        adjacent: 0,
        el: null,
      });
    }
    grid.push(row);
  }
}

function forEachNeighbor(r, c, fn) {
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < config.rows && nc >= 0 && nc < config.cols) {
        fn(grid[nr][nc], nr, nc);
      }
    }
  }
}

function placeMines(safeR, safeC) {
  let placed = 0;
  while (placed < config.mines) {
    const r = Math.floor(Math.random() * config.rows);
    const c = Math.floor(Math.random() * config.cols);
    if (grid[r][c].mine) continue;
    if (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1) continue;
    grid[r][c].mine = true;
    placed++;
  }
  for (let r = 0; r < config.rows; r++) {
    for (let c = 0; c < config.cols; c++) {
      if (grid[r][c].mine) continue;
      let count = 0;
      forEachNeighbor(r, c, (n) => {
        if (n.mine) count++;
      });
      grid[r][c].adjacent = count;
    }
  }
}

function renderBoard() {
  boardEl.innerHTML = "";
  boardEl.style.gridTemplateColumns = `repeat(${config.cols}, 30px)`;
  for (let r = 0; r < config.rows; r++) {
    for (let c = 0; c < config.cols; c++) {
      const cell = grid[r][c];
      const el = document.createElement("div");
      el.className = "cell";
      el.addEventListener("click", () => onReveal(r, c));
      el.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        onFlag(r, c);
      });
      cell.el = el;
      boardEl.appendChild(el);
    }
  }
}

function revealCell(r, c) {
  const cell = grid[r][c];
  if (cell.revealed || cell.flagged) return;
  cell.revealed = true;
  revealedCount++;
  cell.el.classList.add("is-revealed");
  if (cell.adjacent > 0) {
    cell.el.textContent = cell.adjacent;
    cell.el.dataset.n = cell.adjacent;
  } else {
    forEachNeighbor(r, c, (_, nr, nc) => revealCell(nr, nc));
  }
}

function onReveal(r, c) {
  if (gameOver) return;
  const cell = grid[r][c];
  if (cell.flagged || cell.revealed) return;

  if (firstClick) {
    placeMines(r, c);
    startTimer();
    firstClick = false;
  }

  if (cell.mine) {
    explode(r, c);
    return;
  }

  revealCell(r, c);
  checkWin();
}

function onFlag(r, c) {
  if (gameOver || firstClick) return;
  const cell = grid[r][c];
  if (cell.revealed) return;
  cell.flagged = !cell.flagged;
  cell.el.textContent = cell.flagged ? "🚩" : "";
  flagCount += cell.flagged ? 1 : -1;
  updateMineCounter();
}

function explode(r, c) {
  gameOver = true;
  stopTimer();
  faceEl.textContent = "😵";
  grid[r][c].el.classList.add("is-mine");
  for (let i = 0; i < config.rows; i++) {
    for (let j = 0; j < config.cols; j++) {
      const cell = grid[i][j];
      if (cell.mine && !cell.flagged) {
        cell.el.classList.add("is-revealed", "is-mine");
        cell.el.textContent = "💣";
      } else if (!cell.mine && cell.flagged) {
        cell.el.classList.add("is-wrong");
        cell.el.textContent = "❌";
      }
    }
  }
}

function checkWin() {
  const total = config.rows * config.cols;
  if (revealedCount === total - config.mines) {
    gameOver = true;
    stopTimer();
    faceEl.textContent = "😎";
    for (let r = 0; r < config.rows; r++) {
      for (let c = 0; c < config.cols; c++) {
        const cell = grid[r][c];
        if (cell.mine && !cell.flagged) {
          cell.flagged = true;
          cell.el.textContent = "🚩";
          flagCount++;
        }
      }
    }
    updateMineCounter();
  }
}

function newGame() {
  config = DIFFICULTIES[difficultyEl.value];
  stopTimer();
  revealedCount = 0;
  flagCount = 0;
  firstClick = true;
  gameOver = false;
  timer = 0;
  faceEl.textContent = "🙂";
  timerEl.textContent = "⏱ 000";
  createGrid();
  renderBoard();
  updateMineCounter();
}

faceEl.addEventListener("click", newGame);
newGameBtn.addEventListener("click", newGame);
difficultyEl.addEventListener("change", newGame);

newGame();
