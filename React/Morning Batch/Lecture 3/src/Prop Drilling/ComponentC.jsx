import { Data, Data2 } from "../App";
import { useContext } from "react";
const ComponentC = () => {
  //   const name = useContext(Data);
  //   const age = useContext(Data2)
  const { name, age } = useContext(Data);
  return (
    <div>
      {/* <h2>Name: 
            <Data.Consumer>
                {
                    (name)=><Data2.Consumer>
                        {
                            (age)=><h2>{name} and Age: {age}</h2>
                        }
                    </Data2.Consumer>
                }
            </Data.Consumer>
        </h2> */}
      <h2>
        Name: {name} and Age: {age}
      </h2>
    </div>
  );
};
export default ComponentC;
