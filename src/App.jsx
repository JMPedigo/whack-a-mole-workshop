import { useGame } from "./GameContext";

export default function App() {
  const { page, setPage } = useGame();
  if (page === "WELCOME")
    return (
      <>
        <h1>Welcome to Whack-A-Mole!</h1>
        <button onClick={() => setPage("GAME")}>Start Game</button>
      </>
    );

  if (page === "GAME")
    return (
      <>
        <h1>Smack those Moles!</h1>
        <button onClick={() => setPage("WELCOME")}>Go Back</button>
      </>
    );
}
