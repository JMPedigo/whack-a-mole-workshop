import { useGame } from "./GameContext";

export default function App() {
  const { page } = useGame();
  if (page === "Welcome")
    return (
      <>
        <h1>Welcome to Whack-A-Mole!</h1>
      </>
    );
}
