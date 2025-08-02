import React from "react";
import PlayerInput from "../PlayerInput";
import PlayerGuessList from "../PlayerGuessList";
import { sample } from "../../utils";
import { WORDS } from "../../data";
import { checkGuess } from "../../game-helpers";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [playerGuesses, setPlayerGuesses] = React.useState([]);

  function addPlayerGuess(guess) {
    const newGuess = {
      id: crypto.randomUUID(),
      value: guess,
      result: checkGuess(guess, answer),
    };

    const newPlayerGuesses = [...playerGuesses];
    newPlayerGuesses.push(newGuess);

    setPlayerGuesses(newPlayerGuesses);
  }

  return (
    <>
      <PlayerGuessList guesses={playerGuesses} />
      <PlayerInput onGuessSubmit={addPlayerGuess} />
    </>
  );
}

export default Game;
