import axios from "axios";
import { useState } from "react";
const { useNavigate } = require("react-router-dom");
export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    const res = await axios.post("https://expense-backend.onrender.com/api/auth/login", data);
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  };

  const navigate = useNavigate();

  return (
    <div>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e=>setData({...data,password:e.target.value})}/>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}