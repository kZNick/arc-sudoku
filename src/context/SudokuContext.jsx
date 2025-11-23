import { createContext, useState } from "react";
import generateSudoku from "../utils/sudokuGenerator";
import validateSudoku from "../utils/sudokuValidator";
import zkMock from "../utils/zkMock";

export const SudokuContext = createContext();

export function SudokuProvider({ children }) {
//   const [board, setBoard] = useState(generateSudoku());

    const { board: initialBoard, fixedCells: initialFixed } = generateSudoku({ difficulty: 200 });

    const [board, setBoard] = useState(initialBoard);
    const [fixedCells, setFixedCells] = useState(initialFixed);

  // Atualiza célula
  const updateCell = (r, c, value) => {
    if (fixedCells[r][c]) return;
    const copy = board.map(row => [...row]);
    copy[r][c] = value;
    setBoard(copy);
  };

  // Retorna boolean
  const isValid = () => validateSudoku(board);

  // Mock futuro zk
  const generateProof = async () => {
    return await zkMock(board);
  };


  const fixed = Array.from({ length: 25 }, () => Array(25).fill(false));

// marcar as células fixas (mesmo mapa do generator)
for (let r = 0; r < 5; r++) {
  for (let c = 0; c < 5; c++) {
    fixed[r][c] = true;
  }
}

// const [fixedCells] = useState(fixed);

  return (
    <SudokuContext.Provider 
      value={{ board, fixedCells,updateCell, isValid, generateProof }}
    >
      {children}
    </SudokuContext.Provider>
  );
}

