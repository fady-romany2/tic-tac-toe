import { useEffect, useState } from "react";

export default function Choose({ selected }) {
  // const xRef = useRef(null);
  // const oRef = useRef(null);

  const [selectedType, setselectedType] = useState("x");
  useEffect(() => {
    console.log(selectedType);
    selected(selectedType);
  }, [selectedType, selected]);

  function handleSelected(type) {
    setselectedType(type);
  }

  const xoStyle = `font-bold text-5xl  w-[50%] h-[100%] rounded-2xl flex justify-center items-center cursor-pointer`;
  const selectedXoStyle = `text-[#192a33] bg-lime-50`;

  return (
    <div className="">
      <div className="flex-col gap-y-[500px]">
        <h2 className="text-gray-400 text-2xl font-bold text-center">
          Pick player 1st mark
        </h2>
        <div className="flex justify-between items-center mt-3 mb-3 w-full bg-[#192a33] h-[7rem] rounded-3xl p-2.5 ">
          <div
            className={`${xoStyle} ${
              selectedType === "x" ? selectedXoStyle : "text-gray-400"
            }`}
            onClick={() => handleSelected("x")}
          >
            X
          </div>
          <div
            className={`${xoStyle} ${
              selectedType === "o" ? selectedXoStyle : "text-gray-400"
            }`}
            onClick={() => handleSelected("o")}
          >
            O
          </div>
        </div>
        <h3 className="text-gray-500 text-center text-xl capitalize">
          remember: x goes first
        </h3>
      </div>
    </div>
  );
}
