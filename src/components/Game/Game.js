import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../../components/GuessInput/GuessInput";
import GuessList from "../GuessList/GuessList";
import Guess from "../Guess";
import ResultBanner from "../ResultBanner/ResultBanner";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [userGuess, setUserGuess] = React.useState("");
  const [guessList, setGuessList] = React.useState([]);
  const [gameStatus, setGameStatus] = React.useState("Running");

  function addGuess(userGuess) {
    const newGuess = userGuess;
    const newList = [...guessList, newGuess];
    setGuessList(newList);

    if (userGuess === answer && newList.length <= NUM_OF_GUESSES_ALLOWED) {
      setGameStatus("Won");
    } else if (
      userGuess != answer &&
      newList.length === NUM_OF_GUESSES_ALLOWED
    ) {
      setGameStatus("Lost");
    } else setGameStatus("Running");
  }

  console.log(gameStatus);
  return (
    <>
      <GuessList
        guessList={guessList}
        setGuessList={setGuessList}
        answer={answer}
      />
      <GuessInput
        userGuess={userGuess}
        setUserGuess={setUserGuess}
        guessList={guessList}
        setGuessList={setGuessList}
        addGuess={addGuess}
      />
      <ResultBanner
        gameStatus={gameStatus}
        guessList={guessList}
        answer={answer}
      />
    </>
  );
}

export default Game;
