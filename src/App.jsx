import { useGame } from "./GameContext";
import GamePage from "./GamePage";

export default function App() {
  const { page, setPage } = useGame();
  if (page === "WELCOME")
    return (
      <>
        <h1>Welcome to Whack-A-Mole!</h1>
        <button onClick={() => setPage("GAME")}>Start Game</button>
      </>
    );

  if (page === "GAME") return <GamePage />;
}
