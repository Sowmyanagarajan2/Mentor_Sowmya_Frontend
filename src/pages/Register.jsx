import { useState } from "react";
import API from "../api/api";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async () => {
    await API.post("/api/auth/register", form);
    alert("Registered successfully");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <input placeholder="Name" className="border p-2 w-full mb-2"
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email" className="border p-2 w-full mb-2"
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input placeholder="Password" type="password"
        className="border p-2 w-full mb-2"
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <button onClick={handleSubmit}
        className="bg-green-500 text-white p-2 w-full">
        Register
      </button>
    </div>
  );
}

export default Register;