export default function GameOver({ playerWon, resetGame, dispatch }) {
  return (
    <div className="w-[100vw] fixed h-[100vh] z-100 bg-[rgba(0,0,0,0.5)] top-0 left-0 flex justify-center items-center">
      <div className="w-full p-10 flex flex-col gap-5 items-center bg-[var(--boxBG)]">
        <h3 className="text-2xl text-gray-300 uppercase">
          {playerWon === "DRAW" ? "it's a draw!" : `${playerWon} won!`}
        </h3>
        <h2 className="uppercase text-[var(--orange)] text-4xl font-bold">
          {playerWon === "DRAW" ? "DRAW" : `${playerWon} takes the round`}
        </h2>
        <div className="flex gap-3 ">
          <button
            onClick={() => {
              dispatch({ type: "notReady" });
            }}
            className="uppercase cursor-pointer bg-[var(--cyan)] p-3 rounded-xl font-bold"
          >
            quit
          </button>
          <button
            onClick={() => {
              resetGame();
            }}
            className="uppercase cursor-pointer bg-[var(--orange)] p-3 rounded-xl font-bold"
          >
            next round
          </button>
        </div>
      </div>
    </div>
  );
}
