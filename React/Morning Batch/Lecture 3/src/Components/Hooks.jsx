import { useEffect, useState } from "react";
import Cards from "./Cards";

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
        const res = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=40");
        const data = await res.json();
        // console.log("first");
        console.log(data)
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
      {/* {data.map((el) => (
        <div key={el.title}>{el.title}</div>
      ))} */}
      <div className="flex flex-wrap gap-10 m-10">
        {data.map(({id, url, title})=><Cards id={id} url={url} title={title} key={id}/>)}
      </div>
    </div>
  );
};
export default Hooks;
