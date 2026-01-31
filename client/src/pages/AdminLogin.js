import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const login = async () => {
    const res = await API.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    nav("/dashboard");
  };

  return (
    <div style={page}>
      <h2>Admin Login</h2>
      <input onChange={e => setEmail(e.target.value)} placeholder="Email" /><br/>
      <input type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" /><br/>
      <button onClick={login}>Login</button>
    </div>
  );
}

const page = { padding: "40px" };
export default AdminLogin;
