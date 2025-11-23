import { useContext, useState } from "react";
import { SudokuContext } from "../../context/SudokuContext";
import { Container } from "../../styles/Proof.styled";


export default function Proof() {
  const { generateProof } = useContext(SudokuContext);
  const [proof, setProof] = useState(null);

  const handleProof = async () => {
    const p = await generateProof();
    setProof(JSON.stringify(p, null, 2));
  };

  return (
    <Container>
      <h1>Gerar Prova (Mock)</h1>
      
      <button onClick={handleProof}>Gerar</button>

      {proof && (
        <pre>{proof}</pre>
      )}
    </Container>
  );
}
