import { Link } from "react-router-dom";
import { Container } from "../../styles/Home.styled";
import { useContext } from "react";
import { Web3Context } from "../../context/Web3Context";
import iconMeta from "../../assets/iconMetamesck.png"


export default function Home() {
    const { account, connect } = useContext(Web3Context);
  return (
    <Container>
      <h1>Arc Sudoku</h1>

    <button onClick={connect} className="metamasck">
        <img src={iconMeta} alt="" />
      {account ? `Conectado: ${account.slice(0,6)}...${account.slice(-4)}` : "Conectar MetaMask"}
    </button>
      
      <p>Prove que resolveu sem revelar o tabuleiro.</p>

      <Link to="/sudoku">Ir para Sudoku</Link>
    </Container>
  );
}
