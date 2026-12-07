import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ComplaintApi } from "../api";
import { useTheme } from "../contexts/ThemeContext";

export default function ComplaintForm() {
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    category: "BANKING",
    description: "",
    priority: "MEDIUM",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await ComplaintApi.create(form);
      setMessage("Complaint submitted!");
      setTimeout(() => navigate("/customer-dashboard"), 1000);
    } catch (err) {
      setMessage("Failed to submit complaint. Please try again.");
    }
  };

  return (
    <div className={`max-w-2xl mx-auto rounded-2xl p-8 shadow-2xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
      <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
        Register New Complaint
      </h2>
      {message && (
        <p className={`mb-6 p-3 rounded-lg ${message.includes('submitted') ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
          {message}
        </p>
      )}
      <form className="space-y-4" onSubmit={submit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Full Name
            </label>
            <input
              className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-orange-500 focus:ring-orange-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-orange-500 focus:ring-orange-100'
              }`}
              placeholder="Enter your full name"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Email
            </label>
            <input
              type="email"
              className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-orange-500 focus:ring-orange-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-orange-500 focus:ring-orange-100'
              }`}
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Phone Number
            </label>
            <input
              className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-orange-500 focus:ring-orange-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-orange-500 focus:ring-orange-100'
              }`}
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Complaint Category
            </label>
            <select
              className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-orange-500 focus:ring-orange-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-orange-500 focus:ring-orange-100'
              }`}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            >
              <option value="BANKING">Banking</option>
              <option value="E_COMMERCE">E-Commerce</option>
              <option value="TELECOM">Telecom</option>
              <option value="INSURANCE">Insurance</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Priority
            </label>
            <select
              className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-orange-500 focus:ring-orange-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-orange-500 focus:ring-orange-100'
              }`}
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
          </div>
        </div>
        <div>
          <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Complaint Description
          </label>
          <textarea
            className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white focus:border-orange-500 focus:ring-orange-500/30' 
                : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-orange-500 focus:ring-orange-100'
            }`}
            placeholder="Describe your complaint in detail..."
            rows={6}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </div>
        <button
          className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-4 rounded-xl hover:scale-[1.02] transition-all shadow-lg"
          type="submit"
        >
          Submit Complaint
        </button>
      </form>
    </div>
  );
}
