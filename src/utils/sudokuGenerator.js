// src/utils/sudokuGenerator.js
// Gera uma solução 25x25 válida e então remove células aleatoriamente
// para criar pistas. Retorna { board, fixedCells }
// difficulty: número de pistas desejadas (entre 0 e 625). Default 200.

const N = 25; // 25x25
const n = 5;  // subgrid 5x5

function pattern(r, c) {
  // padrão clássico generalizado para n^2 sudoku:
  // (r*n + Math.floor(r/n) + c) % N
  return (r * n + Math.floor(r / n) + c) % N;
}

function shuffle(array, rnd) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function defaultRng() {
  // simple xorshift32
  let seed = Math.floor(Math.random() * 2 ** 31);
  return function() {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    seed = seed >>> 0;
    return (seed / 0xffffffff);
  };
}

export default function generateSudoku({ difficulty = 200, seed } = {}) {
  // difficulty = número de pistas (células preenchidas)
  // seed = opcional para RNG reprodutível

  const rnd = seed ? (() => {
    // small seeded RNG using mulberry32
    let t = seed >>> 0;
    return function() {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  })() : defaultRng();

  // 1) build base solution using pattern + a symbol permutation
  const nums = Array.from({ length: N }, (_, i) => i + 1);

  // shuffle symbols so different games use different numbering
  shuffle(nums, rnd);

  // build solved board
  const solution = Array.from({ length: N }, () => Array(N).fill(0));
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      solution[r][c] = nums[pattern(r, c)];
    }
  }

  // 2) perform random shuffles of rows within band, cols within stack, and bands/stacks
  // helper to swap rows
  function swapRows(board, a, b) {
    const tmp = board[a];
    board[a] = board[b];
    board[b] = tmp;
  }
  function swapCols(board, a, b) {
    for (let r = 0; r < N; r++) {
      const tmp = board[r][a];
      board[r][a] = board[r][b];
      board[r][b] = tmp;
    }
  }
  // shuffle rows within each band
  for (let band = 0; band < n; band++) {
    const rows = Array.from({ length: n }, (_, i) => band * n + i);
    shuffle(rows, rnd);
    // apply permutation by copying
    const tmpBand = rows.map(i => solution[i].slice());
    for (let i = 0; i < n; i++) solution[band * n + i] = tmpBand[i];
  }
  // shuffle bands (groups of 5 rows)
  const bandIndices = Array.from({ length: n }, (_, i) => i);
  shuffle(bandIndices, rnd);
  const solutionAfterBandShuffle = Array.from({ length: N }, () => Array(N));
  for (let bi = 0; bi < n; bi++) {
    const srcBand = bandIndices[bi];
    for (let r = 0; r < n; r++) {
      solutionAfterBandShuffle[bi * n + r] = solution[srcBand * n + r].slice();
    }
  }
  // copy back
  for (let r = 0; r < N; r++) solution[r] = solutionAfterBandShuffle[r];

  // columns: do same operations but on transposed logic
  // shuffle cols within each stack
  for (let stack = 0; stack < n; stack++) {
    const cols = Array.from({ length: n }, (_, i) => stack * n + i);
    shuffle(cols, rnd);
    // build copy of columns
    const tmpCols = cols.map(ci => solution.map(row => row[ci]));
    for (let i = 0; i < n; i++) {
      const colIndex = stack * n + i;
      for (let r = 0; r < N; r++) solution[r][colIndex] = tmpCols[i][r];
    }
  }
  // shuffle stacks
  const stackIndices = Array.from({ length: n }, (_, i) => i);
  shuffle(stackIndices, rnd);
  const solutionAfterStackShuffle = Array.from({ length: N }, () => Array(N));
  for (let si = 0; si < n; si++) {
    const srcStack = stackIndices[si];
    for (let c = 0; c < n; c++) {
      const colSrcIndex = srcStack * n + c;
      const colDestIndex = si * n + c;
      for (let r = 0; r < N; r++) {
        solutionAfterStackShuffle[r][colDestIndex] = solution[r][colSrcIndex];
      }
    }
  }
  for (let r = 0; r < N; r++) solution[r] = solutionAfterStackShuffle[r];

  // 3) now remove cells randomly to make clues
  // ensure difficulty is between 0 and N*N
  const maxCells = N * N;
  let clues = Math.max(0, Math.min(maxCells, Math.floor(difficulty)));

  // build initial board all zeros
  const board = Array.from({ length: N }, () => Array(N).fill(0));
  // create index list and shuffle it
  const indices = Array.from({ length: maxCells }, (_, i) => i);
  shuffle(indices, rnd);

  // fill the first `clues` indices with the corresponding solution values
  for (let k = 0; k < clues; k++) {
    const idx = indices[k];
    const r = Math.floor(idx / N);
    const c = idx % N;
    board[r][c] = solution[r][c];
  }

  // build fixedCells map
  const fixedCells = Array.from({ length: N }, () => Array(N).fill(false));
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      fixedCells[r][c] = board[r][c] !== 0;
    }
  }

  return { board, fixedCells, solution };
}
