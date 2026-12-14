import { useCallback, useState } from "react";
import Button from "./Button";


const Callback = () => {
  const [count, setCount] =useState(0)
  // function increment() {
  //   console.log("Increment Function")
  //   setCount((prev) => prev + 1);
  // }
  const increment = useCallback(()=>{
    console.log("Increment Function")
    setCount((prev) => prev + 1);
  },[])
  // function decrement() {
  //   console.log("Decrement Function")
  //   setCount((prev) => prev - 1);
  // }
  const decrement = useCallback(()=>{
    console.log("Decrement Function")
    setCount((prev) => prev - 1);
  },[])
  return <div>
    <h2>{count}</h2>
    <Button onClick={increment} value={"Increment"}/>
    <Button onClick={decrement} value={"Decrement"}/>
  </div>;
};
export default Callback;
