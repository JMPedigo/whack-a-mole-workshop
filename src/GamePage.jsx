import { useGame } from "./GameContext";

export default function GamePage() {
  const { setPage, score, setScore } = useGame();
  const field = Array(9).fill(false);
  const randomIndex = Math.floor(Math.random() * field.length);
  field[randomIndex] = true;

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
        {field.map((isMole, i) =>
          isMole ? (
            <li
              key={i}
              className="mole"
              onClick={() => setScore(score + 1)}
            ></li>
          ) : (
            <li key={i} className="hole"></li>
          ),
        )}
      </ul>
    </>
  );
}
