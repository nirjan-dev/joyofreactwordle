import React from "react";

function PlayerGuessList({ guesses }) {
  return (
    <div class="guess-results">
      {guesses.map((guess) => (
        <p key={guess.id} className="guess">
          {guess.value}
        </p>
      ))}
    </div>
  );
}

export default PlayerGuessList;
