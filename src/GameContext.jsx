// I need to import useState, createContext, and useContext
import { useState, createContext, useContext } from "react";

const NUM_HOLES = 9;
// 1. Create the value
const GameContext = createContext();
// 2. Create the provider (will contain game logic, such as starting the game, or increasing the score)
export function GameProvider({ children }) {
  /** In the main playing area, I need a scoreboard that keeps track of score... */
  const [score, setScore] = useState(0);
  /**  ... and a field of holes with one mole*/
  const [field, setField] = useState(makeField());
  const [playing, setPlaying] = useState(false);

  const whack = () => {
    setScore(score + 1);
    setField(makeField(field));
  };
  const start = () => {
    setScore(0);
    setField(makeField());
    setPlaying(true);
  };

  const stop = () => {
    setPlaying(false);
  };
  const value = {
    playing,
    setPlaying,
    score,
    setScore,
    field,
    whack,
    start,
    stop,
  };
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
