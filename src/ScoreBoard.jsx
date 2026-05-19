import { useGame } from "./GameContext";

export default function Scoreboard() {
  const { score } = useGame();
  return (
    <div className="scoreboard">
      <p>Score: {score}</p>
      <button onClick={stop}>Go Back</button>
    </div>
  );
}
