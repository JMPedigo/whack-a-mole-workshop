import { useGame } from "./GameContext";

import Field from "./Field";
import Welcome from "./Welcome";
import Scoreboard from "./ScoreBoard";

export default function App() {
  const { playing } = useGame();
  return (
    <>
      <h1>Welcome to Whack-A-Mole!</h1>
      {playing ? (
        <>
          <Scoreboard />
          <Field />
        </>
      ) : (
        <Welcome />
      )}
    </>
  );
}
