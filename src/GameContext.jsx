// I need to import useState, createContext, and useContext
import { useState, createContext, useContext } from "react";
// 1. Create the context
const GameContext = createContext();
// 2. Create the provider (will contain game logic, such as starting the game, or increasing the score)
export function GameProvider({ children }) {
  /** I need a welcome screen with a button to start the game */
  /** I need a main playing area, that can be remade over and over again */
  /** In the main playing area, I need a scoreboard that keeps track of score... */
  /**  ... and a field of holes with one mole*/
}
// 3. Create the hook
