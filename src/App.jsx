import { useGame } from "./GameContext";

import Field from "./Field";

export default function App() {
  const { playing } = useGame();
  return (
    <>
      <h1>Welcome to Whack-A-Mole!</h1>
      {playing ? (
        <>
          <Field />
        </>
      ) : (
        <Welcome />
      )}
    </>
  );
}
