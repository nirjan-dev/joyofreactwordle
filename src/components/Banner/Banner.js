import React from "react";

function Banner({ state, guessCount, answer }) {
  if (state === "happy") {
    return (
      <div className="happy banner">
        <p>
          <strong>Congratulations!</strong> Got it in{" "}
          <strong>{guessCount} guesses</strong>.
        </p>
      </div>
    );
  }

  if (state === "sad") {
    return (
      <div className="sad banner">
        <p>
          Sorry, the correct answer is <strong>{answer}</strong>.
        </p>
      </div>
    );
  }

  return <p>unknkown state, please use happy or sad.</p>;
}

export default Banner;
