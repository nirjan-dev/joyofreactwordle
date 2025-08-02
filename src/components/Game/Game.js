import React from "react";
import PlayerInput from "../PlayerInput";
import PlayerGuessList from "../PlayerGuessList";
import { sample } from "../../utils";
import { WORDS } from "../../data";
import { checkGuess } from "../../game-helpers";
import Banner from "../Banner/Banner";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [playerGuesses, setPlayerGuesses] = React.useState([]);
  const [isWon, setIsWon] = React.useState(false);
  const [isLost, setIsLost] = React.useState(false);

  function checkWonOrLost(newGuess, newPlayerGuesses) {
    const correctLetters = newGuess.result.filter(
      (g) => g.status === "correct"
    );
    if (correctLetters.length === 5) {
      setIsWon(true);
      return;
    }

    if (newPlayerGuesses.length === NUM_OF_GUESSES_ALLOWED) {
      setIsLost(true);
      return;
    }
  }

  function addPlayerGuess(guess) {
    const newGuess = {
      id: crypto.randomUUID(),
      value: guess,
      result: checkGuess(guess, answer),
    };

    const newPlayerGuesses = [...playerGuesses];
    newPlayerGuesses.push(newGuess);

    setPlayerGuesses(newPlayerGuesses);

    checkWonOrLost(newGuess, newPlayerGuesses);
  }

  return (
    <>
      {isLost && (
        <Banner state="sad" guessCount={playerGuesses.length} answer={answer} />
      )}
      {isWon && (
        <Banner
          state="happy"
          guessCount={playerGuesses.length}
          answer={answer}
        />
      )}
      {(isWon || isLost) && (
        <button
          style={{
            background: "rebeccapurple",
            color: "#fcfcfc",
            padding: "0.5rem 1rem",
            textAlign: "center",
            borderRadius: "0.5rem",
          }}
          onClick={() => window.location.reload()}
        >
          Play again
        </button>
      )}
      <PlayerGuessList guesses={playerGuesses} />
      <PlayerInput onGuessSubmit={addPlayerGuess} />
    </>
  );
}

export default Game;
