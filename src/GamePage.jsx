import { useGame } from "./GameContext";

export default function GamePage() {
  const { setPage, score, setScore } = useGame();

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
      <ul className="field">
        <li className="hole"></li>
        <li className="hole"></li>
        <li className="hole"></li>
        <li className="hole"></li>
        <li className="mole" onClick={() => setScore(score + 1)}></li>
        <li className="hole"></li>
        <li className="hole"></li>
        <li className="hole"></li>
        <li className="hole"></li>
      </ul>
    </>
  );
}
