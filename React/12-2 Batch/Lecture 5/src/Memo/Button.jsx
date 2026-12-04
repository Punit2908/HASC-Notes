import { memo } from "react";

const Button = ({ onClick, children }) => {
  // console.log(onClick)
  console.log("Component rendered",children)
  return (
    <>
      <button
        className="px-4 py-2 block border-0 bg-amber-300 text-amber-50 m-10"
        onClick={onClick}
      >
        {children}
      </button>
    </>
  );
};

export default memo(Button)