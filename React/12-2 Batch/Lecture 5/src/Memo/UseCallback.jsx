import { useCallback, useState } from "react";
import Button from "./Button";

const UseCallback = () => {
  const [num, setNum] = useState(0);
  // function increment() {
  //   console.log("Increment Inside");
  //   setNum(num + 1);
  // }

  const increment = useCallback(()=>{
    console.log("Increment Inside");
    setNum(num + 1);
  }, [])
  // function decrement() {
  //   console.log("Decrement Inside");
  //   setNum(num - 1);
  // }

  const decrement = useCallback(()=>{
    console.log("Decrement Inside");
    setNum(num - 1);
  }, [])
  return (
    <div>
      <h2>Num: {num}</h2>
      <Button onClick={increment}>Increment</Button>
      <Button onClick={decrement}>Decrement</Button>
    </div>
  );
};
export default UseCallback;
