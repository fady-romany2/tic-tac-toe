import { useEffect, useState } from "react";

export default function GameGrid({
  dispatch,
  reset,
  playerWon,
  cancelReset,
  comp,
  whoToPlay,
}) {
  const [occupiedIndexes, setOccupiedIndexes] = useState([]);
  const [xIndexes, setXIndexes] = useState([]);
  const [oIndexes, setOIndexes] = useState([]);
  const [playerTurn, setplayerTurn] = useState("x");

  useEffect(() => {
    if (comp === playerTurn && playerTurn !== "gameOver") {
      const available = Array.from({ length: 9 }, (_, i) =>
        occupiedIndexes.some((el) => el.index === i) ? null : i
      ).filter((i) => i !== null);

      if (available.length > 0) {
        const rand = available[Math.floor(Math.random() * available.length)];
        handleIndexes(rand);
      }
    }
  }, [comp, occupiedIndexes]);

  useEffect(() => {
    if (reset) {
      setXIndexes([]);
      setOIndexes([]);
      setOccupiedIndexes([]);
      if (playerWon === "X") {
        setplayerTurn("o");
      } else setplayerTurn("x");
      cancelReset();
      dispatch({ type: "restart" });
    }
  }, [reset]);

  const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  function checkWinner(playerIndexes) {
    return winningLines.some((line) =>
      line.every((num) => playerIndexes.includes(num))
    );
  }

  useEffect(() => {
    if (playerTurn === "o" && checkWinner(xIndexes)) {
      setplayerTurn("gameOver");
      dispatch({ type: "gameOver", payload: "xWon" });
    } else if (playerTurn === "x" && checkWinner(oIndexes)) {
      setplayerTurn("gameOver");
      dispatch({ type: "gameOver", payload: "oWon" });
    } else if (
      occupiedIndexes.length === 9 &&
      !checkWinner(xIndexes) &&
      !checkWinner(oIndexes)
    ) {
      setplayerTurn("gameOver");
      dispatch({ type: "gameOver", payload: "draw" });
    }
    whoToPlay(playerTurn);
  }, [oIndexes, xIndexes, occupiedIndexes.length, dispatch, playerTurn]);

  function handleIndexes(index) {
    let exist = false;
    occupiedIndexes.map((element) => {
      if (element.index === index) {
        exist = true;
      }
    });
    if (exist) {
      return;
    }

    setOccupiedIndexes([...occupiedIndexes, { index, playerTurn }]);
    if (playerTurn === "x") {
      setXIndexes([...xIndexes, index]);
      setplayerTurn("o");
    } else {
      setOIndexes([...oIndexes, index]);
      setplayerTurn("x");
    }
  }

  return (
    <div className="sm:w-[100%] sm:min-w-[35vw] min-h-60 min-w-[30vw]   mb-4 flex flex-wrap justify-between gap-y-2 w-[90vw]">
      {Array.from({ length: 9 }).map((_, index) => (
        <div
          onClick={() => {
            if (playerTurn === "gameOver") return;
            handleIndexes(index);
          }}
          key={index}
          className="aspect-square bg-[var(--boxBG)] rounded-2xl shadow-lg hover:bg-[#273547] transition-colors w-[30%] cursor-pointer"
        >
          {occupiedIndexes.map((occIndex) => {
            return occIndex.index === index ? (
              <p
                className={`font-bold text-8xl  flex justify-center items-center w-full h-full pb-6 ${
                  occIndex.playerTurn === "x"
                    ? "text-[var(--cyan)]"
                    : "text-[var(--orange)]"
                }`}
                key={occIndex.index}
              >
                {occIndex.playerTurn}
              </p>
            ) : null;
          })}
        </div>
      ))}
    </div>
  );
}
