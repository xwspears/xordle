import React from "react";

function GuessInput({
  userGuess,
  setUserGuess,
  guessList,
  setGuessList,
  addGuess,
}) {
  return (
    <div>
      <form
        className="guess-input-wrapper"
        onSubmit={(e) => {
          e.preventDefault();
          console.log({ userGuess });
          addGuess(userGuess);
          setUserGuess("");
        }}
      >
        <label htmlFor="guess-input">Enter Guess:</label>
        <input
          required
          minLength={5}
          maxLength={5}
          pattern="[A-Za-z]{5}"
          title="5 letter words"
          id="guess-input"
          type="text"
          value={userGuess}
          onChange={(e) => {
            setUserGuess(e.target.value.toUpperCase());
          }}
        ></input>
      </form>
    </div>
  );
}

export default GuessInput;
