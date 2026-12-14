// // import { useEffect } from "react";
// import { useState } from 'react';

// const App = () => {
//   const [users, setUsers] = useState([]);
//   // useEffect(()=>{
//   //   async function getData() {

//   //     const res = await fetch("http://localhost:3000/users");
//   //     const data = await res.json();
//   //     setUsers(data);
//   //   }
//   //   getData();
//   // },[])

//   async function postData() {
//     const res = await fetch('http://localhost:3000/users', {
//       method: 'POST',
//       headers: {
//         'content-type': 'application/json',
//       },
//       body: JSON.stringify({
//         name: 'John Doe',
//         email: 'john.doe@example.com',
//       }),
//     });
//     const data = await res.json();
//     // console.log(data.data);
//     return setUsers(data.data);
//   }

//   return (
//     <div>
//       <button onClick={postData}>Post Data</button>
//       <div>
//         {users.map((user) => (
//           <div key={user.id}>
//             <h2>{user.name}</h2>
//             <p>{user.email}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;

// import axios from 'axios';
import api from './Api/axios';
import { useEffect } from 'react';
import { useState } from 'react';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  useEffect(() => {
    try {
      (async () => {
        setLoading(true);
        const res = await api.get('/users');
        setLoading(false);
        return setData(res.data);
      })();
    } catch (error) {
      console.log(error.message);
    }
  }, []);
  // if(loading){
  //   return <h2>Please Wait Fetching Data...</h2>
  // }
  const handleData = async () => {
    if(name.trim() == ""&& email.trim()==""){
      alert("Please fill all the fields");
      return;
    }
    await axios.post('http://localhost:3000/users', {
      name,
      email,
    });
    setName("");
    setEmail("");
  };
  return (
    <div>
      {/* {data.map((user)=>(<div key={user.id}>{user.name}</div>))} */}
      {loading ? (
        <>
          <h2>Please Wait Fetching Data...</h2>
        </>
      ) : (
        <>
          <h2>My Data is here:</h2>
          <h3>Data Lengh is: {data.length}</h3>
        </>
      )}
      <h2>Add new data to backend</h2>
      <div>
        Name:{' '}
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
      </div>
      <div>
        Email:{' '}
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
      </div>
      <button onClick={handleData}>Send Data</button>
    </div>
  );
};
export default App;
