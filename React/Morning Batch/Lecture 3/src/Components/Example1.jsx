import { useState } from "react"

const Example1 = () => {
  const [num,setNum] = useState(0)
  console.log("Second")
  return (
    <div>
      <h2>Num: {num}</h2>
      <button onClick={()=>setNum(num+1)}>Increment</button>
    </div>
  )
}
export default Example1