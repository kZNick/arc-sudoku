
const validSet = new Set(Array.from({ length: 25 }, (_, i) => i + 1));

function validateRange(board) {
  for (let row of board) {
    for (let cell of row) {
      if (cell < 1 || cell > 25) {
        return false;
      }
    }
  }
  return true;
}

function validateRows(board) {
  for (let i = 0; i < 25; i++) {
    const row = board[i];
    const set = new Set(row);
    if (set.size !== 25) return false;
  }
  return true;
}

function validateColumns(board) {
  for (let col = 0; col < 25; col++) {
    const set = new Set();
    for (let row = 0; row < 25; row++) {
      set.add(board[row][col]);
    }
    if (set.size !== 25) return false;
  }
  return true;
}

function validateSubgrids(board) {
  for (let gr = 0; gr < 5; gr++) {
    for (let gc = 0; gc < 5; gc++) {
      const set = new Set();

      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          const value = board[gr * 5 + i][gc * 5 + j];
          set.add(value);
        }
      }

      if (set.size !== 25) return false;
    }
  }
  return true;
}

export default function validateSudoku(board) {
  return (
    validateRange(board) &&
    validateRows(board) &&
    validateColumns(board) &&
    validateSubgrids(board)
  );
}
