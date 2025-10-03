import { useEffect, useState } from "react";

export default function Home({ children, dispatch, selected }) {
  const [selectedType, handleSelectedType] = useState("o");

  const btnStyle =
    "mt-5  w-[100%] rounded-md p-2 font-bold text-[#192a33] cursor-pointer  hover:translate-y-1 transition";

  useEffect(() => {
    console.log(selected);
    handleSelectedType(selected);
  }, [selected, selectedType]);

  return (
    <div className="w-20rem">
      <div className="flex justify-center gap-4 mb-5 ">
        <strong className="text-6xl text-[var(--cyan)]">
          <span>X</span>
          <span className="text-[var(--orange)]">O</span>
        </strong>
      </div>
      <div className="w-full justify-center bg-[var(--boxBG)] p-[20px] rounded-2xl">
        {children}
      </div>
      <div>
        <button
          className={`${btnStyle} bg-[var(--orange)] shadow-[0_6px_0_0_rgba(180,120,0,1)] `}
          onClick={() =>
            dispatch({
              type: "ready",
              payload: selectedType,
            })
          }
        >
          NEW GAME (VS COMPUTER)
        </button>
        <button
          onClick={() => dispatch({ type: "ready", payload: false })}
          className={`${btnStyle} bg-[var(--cyan)] shadow-xl/100 shadow-[0_6px_0_0_rgba(0,120,120,1)]`}
        >
          NEW GAME (VS PLAYER)
        </button>
      </div>
    </div>
  );
}
