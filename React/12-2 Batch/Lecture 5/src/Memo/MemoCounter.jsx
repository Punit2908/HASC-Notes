import { memo, useRef } from "react"

const MemoCounter = () => {
  const ref = useRef(0);
  return (
    <div>
      <h2>This Component is rendered {ref.current++} times</h2>
    </div>
  )
}
export default memo(MemoCounter)