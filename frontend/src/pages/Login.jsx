import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthApi } from "../api";

export default function Login({ onSuccess }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await AuthApi.login(form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      onSuccess?.(data.role);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow rounded p-6">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <form className="space-y-3" onSubmit={submit}>
        <input
          className="w-full border rounded p-2"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
        />
        <input
          className="w-full border rounded p-2"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="w-full bg-indigo-600 text-white p-2 rounded" type="submit">
          Sign in
        </button>
      </form>
    </div>
  );
}


