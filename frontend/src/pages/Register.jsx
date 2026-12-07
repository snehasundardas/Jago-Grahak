import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthApi } from "../api";
import { useTheme } from "../contexts/ThemeContext";

export default function Register({ onSuccess }) {
  const [form, setForm] = useState({ username: "", password: "", email: "", role: "CUSTOMER" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await AuthApi.register(form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      onSuccess?.(data.role);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || "Registration failed");
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12">
      <div className={`w-full max-w-md rounded-3xl shadow-2xl p-8 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-float">
            <span className="text-4xl">📝</span>
          </div>
          <h2 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-gray-800'}`}>Create Account</h2>
          <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Sign up and get started</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={submit}>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Username
            </label>
            <input
              className={`w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              placeholder="Enter your username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Email
            </label>
            <input
              className={`w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              placeholder="Enter your email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Role
            </label>
            <select
              className={`w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-indigo-500 focus:ring-indigo-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              required
            >
              <option value="CUSTOMER">Customer</option>
              <option value="EMPLOYEE">Employee</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Password
            </label>
            <input
              className={`w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              placeholder="Enter your password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <button 
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 rounded-xl hover:scale-[1.02] transition-all shadow-lg hover:shadow-xl" 
            type="submit"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}


