import { useState } from "react"

const Home = () => {
  const [count,setCount] = useState(0)
  return (
    <div>
      <h1>Home</h1>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}
export default Home