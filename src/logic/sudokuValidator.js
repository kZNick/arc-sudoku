// sudokuValidator.js

// Conjunto válido de números (1 a 25)
const validSet = new Set(Array.from({ length: 25 }, (_, i) => i + 1));


// ------------------------------------------------------
// 1. Verifica se todos valores estão no range 1..25
// ------------------------------------------------------
export function validateRange(board) {
  for (let row of board) {
    for (let cell of row) {
      if (!validSet.has(cell)) {
        return { valid: false, error: `Valor inválido encontrado: ${cell}` };
      }
    }
  }
  return { valid: true };
}


// ------------------------------------------------------
// 2. Validação de linhas
// ------------------------------------------------------
export function validateRows(board) {
  for (let i = 0; i < 25; i++) {
    const row = board[i];
    const set = new Set(row);

    if (set.size !== 25) {
      return { valid: false, error: `Linha ${i + 1} possui repetição` };
    }
  }
  return { valid: true };
}


// ------------------------------------------------------
// 3. Validação de colunas
// ------------------------------------------------------
export function validateColumns(board) {
  for (let col = 0; col < 25; col++) {
    const set = new Set();

    for (let row = 0; row < 25; row++) {
      set.add(board[row][col]);
    }

    if (set.size !== 25) {
      return { valid: false, error: `Coluna ${col + 1} possui repetição` };
    }
  }
  return { valid: true };
}


// ------------------------------------------------------
// 4. Validação dos subgrids 5x5
// ------------------------------------------------------
export function validateSubgrids(board) {
  for (let gridRow = 0; gridRow < 5; gridRow++) {
    for (let gridCol = 0; gridCol < 5; gridCol++) {

      const set = new Set();

      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          const value = board[gridRow * 5 + i][gridCol * 5 + j];
          set.add(value);
        }
      }

      if (set.size !== 25) {
        return { 
          valid: false, 
          error: `Subgrade (${gridRow + 1}, ${gridCol + 1}) possui repetição` 
        };
      }
    }
  }

  return { valid: true };
}


// ------------------------------------------------------
// Função geral para validar tudo
// ------------------------------------------------------
export function validateSudoku25(board) {
  let r = validateRange(board);
  if (!r.valid) return r;

  r = validateRows(board);
  if (!r.valid) return r;

  r = validateColumns(board);
  if (!r.valid) return r;

  r = validateSubgrids(board);
  if (!r.valid) return r;

  return { valid: true };
}
