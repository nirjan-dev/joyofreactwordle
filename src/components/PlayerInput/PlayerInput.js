import React from "react";

function PlayerInput({ onGuessSubmit }) {
  const [guess, setGuess] = React.useState("");

  function handleGuessChange(newValue) {
    const formattedValue = newValue.toUpperCase();
    setGuess(formattedValue);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (guess.length !== 5) {
      alert("Please enter a 5 letter guess");
      return;
    }

    onGuessSubmit(guess);
    setGuess("");
  }
  return (
    <form className="guess-input-wrapper" onSubmit={(e) => handleSubmit(e)}>
      <label htmlFor="guess-input">Enter guess: (5 letter word)</label>
      <input
        id="guess-input"
        type="text"
        value={guess}
        onChange={(e) => handleGuessChange(e.target.value)}
        pattern="\w{5}"
        required
        title="5 letter word guess"
      />
    </form>
  );
}

export default PlayerInput;
