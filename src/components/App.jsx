import { useReducer, useState } from "react";

import Home from "./home";
import Choose from "./Choose";
import GamePage from "./GamePage";
import GameGrid from "./gameGrid";
import GameOver from "./GameOver";

const initialState = {
  rounds: 0,
  playerXCount: 0,
  playerOCount: 0,
  status: "notReady",
  lastPlayerWon: null,
  comp: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "notReady":
      return { ...state, status: "notReady" };

    case "restart":
      return {
        ...initialState,
        playerOCount: state.playerOCount,
        playerXCount: state.playerXCount,
        rounds: state.rounds,
        lastPlayerWon: state.lastPlayerWon,
        comp: state.comp,
        status: "gameReady",
      };

    case "ready":
      console.log(action.payload);
      return {
        ...initialState,
        status: "gameReady",
        comp: action.payload,
      };

    case "gameOver":
      return {
        ...state,
        rounds: state.rounds + 1,
        playerXCount:
          action.payload === "xWon"
            ? state.playerXCount + 1
            : state.playerXCount,
        playerOCount:
          action.payload === "oWon"
            ? state.playerOCount + 1
            : state.playerOCount,
        lastPlayerWon:
          action.payload === "xWon"
            ? "X"
            : action.payload === "oWon"
            ? "O"
            : "DRAW",
        status: "gameFinished",
      };

    default:
      throw new Error("Unknown action type");
  }
}

export default function App() {
  const [
    { status, playerOCount, playerXCount, rounds, lastPlayerWon, comp },
    dispatch,
  ] = useReducer(reducer, initialState);

  const [reset, setReset] = useState(false);
  const [selectedType, setselectedType] = useState("o");
  const [whoTurn, setWhoTurn] = useState("x");

  function cancelReset() {
    setReset(!reset);
  }

  function resetGame() {
    setReset(true);
  }

  function selected(selectedType) {
    if (selectedType === "x") {
      setselectedType("o");
    } else {
      setselectedType("x");
    }
  }

  function whoToPlay(type) {
    setWhoTurn(type);
  }

  return (
    <div className="bg-[#192a33] w-full min-h-screen flex-col justify-items-center content-center">
      {status !== "notReady" ? (
        <>
          <GamePage
            playerOCount={playerOCount}
            playerXCount={playerXCount}
            rounds={rounds}
            resetGame={resetGame}
            whoTurn={whoTurn}
          >
            <GameGrid
              dispatch={dispatch}
              playerOCount={playerOCount}
              playerXCount={playerXCount}
              reset={reset}
              cancelReset={cancelReset}
              playerWon={lastPlayerWon}
              comp={comp}
              whoToPlay={whoToPlay}
            />
          </GamePage>
          {status === "gameFinished" && (
            <GameOver
              playerWon={lastPlayerWon}
              resetGame={resetGame}
              dispatch={dispatch}
            />
          )}
        </>
      ) : (
        <Home dispatch={dispatch} selected={selectedType}>
          {" "}
          <Choose selected={selected} />
        </Home>
      )}
    </div>
  );
}
