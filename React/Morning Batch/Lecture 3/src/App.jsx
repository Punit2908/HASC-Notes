// import Example1 from "./Components/Example1";
// import Hooks from "./Components/Hooks";
// import ComponentA from "./Prop Drilling/ComponentA";
// import { createContext } from "react";
// export const Data = createContext();
// export const Data2 = createContext();
// const App = () => {
//   const name = "Batman";
//   const age = 20;
//   return (
//     <div>
//       {/* <Hooks /> */}
//       {/* <Example1 /> */}
//       {/* <ComponentA name={name}/> */}
//       {/* <Data.Provider value={name}>
//         <Data2.Provider value={age}>
//         <ComponentA />
//         </Data2.Provider>
//       </Data.Provider> */}
//       <Data.Provider value={{ name, age }}>
//         <ComponentA />
//       </Data.Provider>
//     </div>
//   );
// };
// export default App;

import Login from "./Context/Login"

// import Todo from "./Todo"



const App = () => {
  return (
    <div>
      {/* <Todo /> */}
      <Login />
    </div>
  )
}
export default App