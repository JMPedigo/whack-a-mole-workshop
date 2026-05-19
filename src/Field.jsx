import { useGame } from "./GameContext";

export default function Field() {
  const { field } = useGame();
  return (
    <ul className="field">
      {field.map((hasMole, i) => (
        <Hole key={i} hasMole={hasMole} />
      ))}
    </ul>
  );
}

function Hole({ hasMole }) {
  const { moveMole } = useGame();
  if (hasMole) return <li onClick={moveMole} className="hole mole"></li>;
}
