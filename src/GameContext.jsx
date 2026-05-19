// I need to import useState, createContext, and useContext
import { useState, createContext, useContext } from "react";

const NUM_HOLES = 9;
// 1. Create the value
const GameContext = createContext();
// 2. Create the provider (will contain game logic, such as starting the game, or increasing the score)
export function GameProvider({ children }) {
  /** I need a welcome screen with a button to start the game and a main playing area, that can be remade over and over again */
  const [page, setPage] = useState("GAME");
  /** In the main playing area, I need a scoreboard that keeps track of score... */
  const [score, setScore] = useState(0);
  /**  ... and a field of holes with one mole*/
  const [field, setField] = useState(makeField());

  const moveMole = () => {
    setScore(score + 1);
    setField(makeField());
  };
  const value = { page, setPage, score, setScore, field, moveMole };
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
// 3. Create the hook
export function useGame() {
  const value = useContext(GameContext);
  if (!value) {
    throw Error("useGame must be used inside GameProvider");
  }
  return value;
}

function makeField() {
  const field = Array(NUM_HOLES).fill(false);
  const holes = field.reduce((holes, isMole, i) => {
    if (!isMole) holes.push(i);
    return holes;
  }, []);
  const mole = holes[Math.floor(Math.random() * holes.length)];

  const newField = Array(NUM_HOLES).fill(false);
  newField[mole] = true;
  return newField;
}
