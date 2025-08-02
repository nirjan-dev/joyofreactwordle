import React from "react";
import { range } from "../../utils";

function Guess({ attemptedGuess, guessResult }) {
  const cellsCount = range(0, 5);
  function getClassNameForGuess(wordIndex) {
    if (!attemptedGuess || !guessResult) {
      return "cell";
    }

    return `cell ${guessResult[wordIndex].status}`;
  }
  return (
    <p className="guess">
      {cellsCount.map((i) => (
        <span key={i} className={getClassNameForGuess(i)}>
          {!!attemptedGuess && attemptedGuess[i]}
        </span>
      ))}
    </p>
  );
}

export default Guess;
