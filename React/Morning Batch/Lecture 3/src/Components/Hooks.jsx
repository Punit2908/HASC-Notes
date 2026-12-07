import { useEffect, useState } from "react";

const Hooks = () => {
  // const[count, setCount] = useState(0);
  // const [num,setNum] = useState(0)
  // document.title = `Count: ${count}`
  // useEffect(()=>{
  //   console.log("Count Increased");
  // },[])
  const [data, setData] = useState([]);
  useEffect(() => {
    try {
      async function getData() {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        console.log("first");
        setData(data);
      }
      getData();
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <div>
      {/* <h2>{count}</h2>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <h2>{num}</h2>
      <button onClick={()=>setNum(num+1)}>Increment</button> */}
      {data.map((el) => (
        <div key={el.title}>{el.title}</div>
      ))}
    </div>
  );
};
export default Hooks;
