import { memo, useRef } from 'react';

const RefMemo = () => {
  const count = useRef(0);
  return (
    <div>
      <h2>My component has re-rendered {count.current++} times</h2>
    </div>
  );
};
export default memo(RefMemo);
