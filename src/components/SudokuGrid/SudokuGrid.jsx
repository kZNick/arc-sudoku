import { useContext } from "react";
import { SudokuContext } from "../../context/SudokuContext";
import { Cell, Grid } from "../../styles/SudokuGrid.styled";

export default function SudokuGrid() {
  const { board, fixedCells, updateCell } = useContext(SudokuContext);

  return (
    <Grid>
      {board.map((row, r) =>
        row.map((value, c) => (
          <Cell
            key={`${r}-${c}`}
            $r={r}
            $c={c}
            value={value || ""}

            // Campo bloqueado
            disabled={fixedCells[r][c]}

            style={{
              background: fixedCells[r][c] ? "#ddd" : "white",
              fontWeight: fixedCells[r][c] ? "bold" : "normal",
            }}

            onChange={(e) => {
              if (fixedCells[r][c]) return;

              let val = e.target.value.replace(/\D/g, "").slice(0, 2);
              if (val === "") val = 0;

              updateCell(r, c, Number(val));
            }}
          />
        ))
      )}
    </Grid>
  );
}