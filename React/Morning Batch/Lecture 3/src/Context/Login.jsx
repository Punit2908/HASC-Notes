import { useContext, useState } from 'react';
import { Data } from './UserProvider';
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [login, setLogin] = useState(false)
  const [warning, setWarning] = useState("")
  const {user} = useContext(Data)
  const handleLogin = () => {
    if(!email || !password){
      alert("Enter the given fields")
    }
    if(email == user.email && password == user.password){
      setWarning("")
      return setLogin(true)
    }else{
      setWarning("Wrong email or password!")
    }
  }
  return (
    <div className="flex flex-col w-full justify-center items-center">
      <h1 className="text-4xl mb-10 ">Login Page</h1>
      <div className="flex flex-col gap-2">
        Email:{' '}
        <input
          type="text"
          className="border border-gray-300 rounded p-2 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
      </div>
      <div className="flex flex-col gap-2">
        Password:{' '}
        <input
          type="password"
          className="border border-gray-300 rounded p-2 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />
      </div>
      <button className="bg-blue-500 text-white px-4 py-2 rounded mt-4" onClick={handleLogin}>Login</button>

      <h2>{login?<h2> Welcome Batman! </h2>: <h2> {warning} </h2>}</h2>
    </div>
  );
};
export default Login;
