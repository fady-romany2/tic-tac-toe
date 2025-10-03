function GamePage({
  children,
  playerOCount,
  playerXCount,
  rounds,
  whoTurn,
  resetGame,
}) {
  return (
    <div className="min-h-screen  flex-col items-center justify-center p-4">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-3">
          <h2 className="font-bold  text-5xl text-[var(--cyan)]">X</h2>

          <h2 className="font-bold  text-5xl text-[var(--orange)]">O</h2>
        </div>

        <div className="flex items-center gap-3 bg-[var(--boxBG)] px-6 py-3 rounded-lg h-12 text-gray-300 font-bold text-lg">
          {whoTurn} TURN
        </div>

        <button
          onClick={() => resetGame()}
          className="bg-[#a3b9c9] hover:bg-[#8fa8bc] transition-colors px-5 py-3 rounded-lg h-12 cursor-pointer"
        >
          <svg
            className="w-6 h-6 text-[#1a2332]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
            <path d="M21 3v5h-5"></path>
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
            <path d="M3 21v-5h5"></path>
          </svg>
        </button>
      </div>

      {children}

      <div className="min-w-[35vw] w-full max-w-xl">
        <div className="flex justify-between">
          <div className="bg-teal-400 rounded-2xl p-6 flex flex-col items-center justify-center w-[32%]">
            <h2 className="font-bold  text-4xl text-[#192a33]">X</h2>

            <span className="text-[#1a2332] text-4xl font-bold">
              {playerXCount}
            </span>
          </div>

          <div className="bg-[#a3b9c9] rounded-2xl p-6 flex flex-col items-center justify-center w-[32%]">
            <p className="text-[#1a2332] text-lg font-semibold mb-2">ROUNDS</p>{" "}
            <br />
            <span className="text-[#1a2332] text-4xl font-bold">{rounds}</span>
          </div>

          <div className="bg-amber-400 rounded-2xl p-6 flex flex-col items-center justify-center w-[32%]">
            <h2 className="font-bold  text-4xl text-[#192a33]">O</h2>
            <span className="text-[#1a2332] text-4xl font-bold">
              {playerOCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GamePage;
