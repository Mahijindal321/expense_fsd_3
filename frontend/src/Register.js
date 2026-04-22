import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post("https://expense-backend.onrender.com/api/auth/register", data);
      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      alert("Error");
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <input placeholder="Name"
        onChange={e => setData({...data, name: e.target.value})} />

      <input placeholder="Email"
        onChange={e => setData({...data, email: e.target.value})} />

      <input type="password" placeholder="Password"
        onChange={e => setData({...data, password: e.target.value})} />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}