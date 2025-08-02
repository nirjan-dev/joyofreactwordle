import React from "react";
import { range } from "../../utils";

function Guess({ attemptedGuess }) {
  const cellsCount = range(0, 5);
  return (
    <p className="guess">
      {cellsCount.map((i) => (
        <span key={i} className="cell">
          {!!attemptedGuess && attemptedGuess[i]}
        </span>
      ))}
    </p>
  );
}

export default Guess;
