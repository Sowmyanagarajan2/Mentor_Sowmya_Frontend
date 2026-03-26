import { useState } from "react";
import API from "../api/api";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async () => {
    await API.post("/api/auth/login", form);
    alert("Login success");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <input placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })} />

        <input type="password" placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })} />

        <button className="btn" onClick={handleSubmit}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;