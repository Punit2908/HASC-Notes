// import { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  // useEffect(()=>{
  //   async function getData() {
      
  //     const res = await fetch("http://localhost:3000/users");
  //     const data = await res.json();
  //     setUsers(data);
  //   }
  //   getData();
  // },[])

  async function postData(){
    const res =await fetch("http://localhost:3000/users",{
        method: "POST",
        headers:{
          "content-type": "application/json"
        },
        body: JSON.stringify({
          name: "John Doe",
          email: "john.doe@example.com"
        })

    })
    const data = await res.json();
    // console.log(data.data);
    return setUsers(data.data);
  }

  return (
    <div>
      <button onClick={postData}>Post Data</button>
      <div>
        {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
      </div>
    </div>
  )
}

export default App