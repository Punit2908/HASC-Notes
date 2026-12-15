import { createContext, useState } from "react";
export const Data = createContext();
const UserProvider = ({children}) => {
  const [user,setUser] = useState({email:"Batman@email.com",password:1234})
  return (
   <Data.Provider value={{user, setUser}}>
    {children}
   </Data.Provider>
  )
}
export default UserProvider