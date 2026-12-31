import React from "react";

function HappyBanner({ guessList }) {
  const numOfGuesses = guessList.length;
  return (
    <div className="happy banner">
      <p>
        <strong>Congratulations!</strong> Got it in
        <strong>{`${numOfGuesses}`}</strong>.
      </p>
    </div>
  );
}

function SadBanner() {
  return (
    <div className="sad banner">
      <p>
        Sorry, the correct answer is <strong>LEARN</strong>.
      </p>
    </div>
  );
}

function ResultBanner({ gameStatus, guessList }) {
  if (gameStatus === "Won") return <HappyBanner guessList={guessList} />;
  else if (gameStatus === "Lost") return <SadBanner />;
  else return null;
}

export default ResultBanner;
