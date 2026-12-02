import { useMemo, useState } from "react";

const calculation = () => {
  let i = 0;
  while (i < 1000000000) {
    i++;
  }
  return i;
};

const ExpensiveCalc = () => {
  // const result = calculation();
  const result = useMemo(() => calculation(), []);
  // console.log(result);
  const [num, setNum] = useState(0);
  return (
    <div>
      <h2>Num: {num}</h2>
      <button
        onClick={() => setNum(num + 1)}
        className="border-0 px-3 py-2 bg-amber-300 text-amber-50 "
      >
        Increment
      </button>

      <h2>Result: {result}</h2>
    </div>
  );
};
export default ExpensiveCalc;
