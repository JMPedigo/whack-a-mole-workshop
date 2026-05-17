// I need to import useState, createContext, and useContext
import { useState, createContext, useContext } from "react";
// 1. Create the value
const GameContext = createContext();
// 2. Create the provider (will contain game logic, such as starting the game, or increasing the score)
export function GameProvider({ children }) {
  /** I need a welcome screen with a button to start the game and a main playing area, that can be remade over and over again */
  const [page, setPage] = useState("WELCOME");
  const [score, setScore] = useState(0);
  /** In the main playing area, I need a scoreboard that keeps track of score... */
  /**  ... and a field of holes with one mole*/
  const value = { page, setPage, score, setScore };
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
