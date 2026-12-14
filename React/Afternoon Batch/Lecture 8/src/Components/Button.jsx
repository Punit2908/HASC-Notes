import { memo } from "react";

const Button = ({ onClick, value }) => {
  console.log('The component rendered is ', value);
  return <button onClick={onClick}>{value}</button>;
};
export default memo(Button);
