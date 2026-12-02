import { useState } from "react";
import MemoCounter from "./MemoCounter";

const ReactMemo = () => {
  const [count, setCount] = useState(0);
  const obj = {
    name:"Batman"
  }
  return (
    <div>
      <h2>Counter: {count}</h2>
      <button
        onClick={() => setCount(count + 1)}
        className="border-0 px-3 py-2 bg-amber-300 text-amber-50 "
      >
        Increment
      </button>
      <MemoCounter name={obj}/>
    </div>
  );
};
export default ReactMemo;
