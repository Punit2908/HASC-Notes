import { useState, useMemo } from 'react';
import RefMemo from './RefMemo';

const expensiveCalc = () => {
  let count = 0;
  for (let i = 0; i < 1000000000; i++) {
    count++;
  }
  return count;
};

const ReactMemo = () => {
  const [count, setCount] = useState(0);
  const result = useMemo(() => expensiveCalc(), []);
  const obj = useMemo(() => ({ name: 'Batman' }), []);
  return (
    <div>
      <RefMemo obj={obj} />
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <p>{count}</p>
      <h1>My expensiveCalc result is: {result}</h1>
      {/* <h1>My expensiveCalc result is: {expensiveCalc()}</h1> */}
    </div>
  );
};
export default ReactMemo;
