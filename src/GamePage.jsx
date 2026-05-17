import { useGame } from "./GameContext";
import { useState } from "react";

export default function GamePage() {
  const { setPage } = useGame();
  const [score, setScore] = useState(0);
  return (
    <>
      <h1>Smack those Moles!</h1>
      <section>
        <h2>Scoreboard</h2>
        <p>
          <strong>Score: </strong> {score}
        </p>
        <button onClick={() => setPage("WELCOME")}>Go Back</button>
      </section>
      <ul>
        <li>hole</li>
        <li>hole</li>
        <li>hole</li>
        <li>hole</li>
        <li onClick={() => setScore(score + 1)}>mole</li>
        <li>hole</li>
        <li>hole</li>
        <li>hole</li>
        <li>hole</li>
      </ul>
    </>
  );
}
