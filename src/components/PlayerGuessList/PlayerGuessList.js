import React from "react";
import Guess from "../Guess";
import { range } from "../../utils";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
function PlayerGuessList({ guesses }) {
  const guessSlots = range(0, NUM_OF_GUESSES_ALLOWED);
  return (
    <div className="guess-results">
      {guessSlots.map((i) => (
        <Guess
          key={i}
          attemptedGuess={guesses[i]?.value}
          guessResult={guesses[i]?.result}
        />
      ))}
    </div>
  );
}

export default PlayerGuessList;
