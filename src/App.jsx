import AppRouter from "./router/AppRouter";
import { GlobalStyle } from "./styles/GlobalStyle";
import { SudokuProvider } from "./context/SudokuContext";
import { Web3Provider } from "./context/Web3Context";

export default function App() {
  return (
    <Web3Provider>
    <SudokuProvider>
      <GlobalStyle />
      <AppRouter />
    </SudokuProvider>
    </Web3Provider>
  );
}
