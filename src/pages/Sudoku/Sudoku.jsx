import SudokuGrid from "../../components/SudokuGrid/SudokuGrid";
import { useContext } from "react";
import { SudokuContext } from "../../context/SudokuContext";
import { Link, useNavigate } from "react-router-dom";
import { Container } from "../../styles/Sudoku.styled";
import { IoArrowBackCircleOutline } from "react-icons/io5";

export default function Sudoku() {
  const { isValid } = useContext(SudokuContext);
   const navigate = useNavigate();
  return (
    <Container>
      <h1>Sudoku 25×25</h1>
        <IoArrowBackCircleOutline className="icon" onClick={()=>navigate("/")}/>
      <SudokuGrid />

      <p>
        Status: {isValid() ? "✔ Válido" : "❌ Inválido"}
      </p>

      {/* <Link to="/proof">Gerar Prova</Link> */}
    </Container>
  );
}
