import { useEffect, useState } from "react";
import { Route, Routes, Link, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/AdminLogin";
import EmployeeLogin from "./pages/EmployeeLogin";
import CustomerLogin from "./pages/CustomerLogin";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ComplaintForm from "./pages/ComplaintForm";
import ComplaintList from "./pages/ComplaintList";
import ComplaintDetail from "./pages/ComplaintDetail";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import Chatbot from "./components/Chatbot";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import UserManagement from "./pages/UserManagement";
import { useTheme } from "./contexts/ThemeContext";

const Nav = ({ role, onLogout }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className={`sticky top-0 z-40 transition-all duration-300 ${isDark ? 'bg-gray-900 shadow-gray-800' : 'bg-white shadow-md'}`}>
      <div className="px-4 py-3 flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className={`text-2xl font-bold flex items-center gap-2 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>
          <span className="text-3xl">⚖️</span>
          Jago Grahak
        </Link>
        <div className="flex gap-3 items-center">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all hover:scale-110 ${isDark ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            aria-label="Toggle Theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {role && (
            <>
              {role === "CUSTOMER" && (
                <Link to="/customer-dashboard" className={`text-sm px-3 py-2 rounded-lg transition-all ${isDark ? 'text-indigo-300 hover:bg-gray-800' : 'text-indigo-600 hover:bg-indigo-50'}`}>
                  📊 My Dashboard
                </Link>
              )}
              {role === "EMPLOYEE" && (
                <Link to="/employee-dashboard" className={`text-sm px-3 py-2 rounded-lg transition-all ${isDark ? 'text-indigo-300 hover:bg-gray-800' : 'text-indigo-600 hover:bg-indigo-50'}`}>
                  📊 My Dashboard
                </Link>
              )}
              {role === "ADMIN" && (
                <>
                  <Link to="/admin-dashboard" className={`text-sm px-3 py-2 rounded-lg transition-all ${isDark ? 'text-indigo-300 hover:bg-gray-800' : 'text-indigo-600 hover:bg-indigo-50'}`}>
                    📊 Admin Dashboard
                  </Link>
                  <Link to="/admin/users" className={`text-sm px-3 py-2 rounded-lg transition-all ${isDark ? 'text-indigo-300 hover:bg-gray-800' : 'text-indigo-600 hover:bg-indigo-50'}`}>
                    👥 Users
                  </Link>
                </>
              )}
              <Link to="/complaints/new" className={`text-sm px-3 py-2 rounded-lg transition-all ${isDark ? 'text-indigo-300 hover:bg-gray-800' : 'text-indigo-600 hover:bg-indigo-50'}`}>
                ✍️ New Complaint
              </Link>
              {(role === "ADMIN" || role === "EMPLOYEE") && (
                <>
                  <Link to="/complaints" className={`text-sm px-3 py-2 rounded-lg transition-all ${isDark ? 'text-indigo-300 hover:bg-gray-800' : 'text-indigo-600 hover:bg-indigo-50'}`}>
                    📋 All Complaints
                  </Link>
                  <Link to="/search" className={`text-sm px-3 py-2 rounded-lg transition-all ${isDark ? 'text-indigo-300 hover:bg-gray-800' : 'text-indigo-600 hover:bg-indigo-50'}`}>
                    🔍 Search
                  </Link>
                </>
              )}
              <button onClick={onLogout} className={`text-sm px-4 py-2 rounded-lg transition-all ${isDark ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}>
                🚪 Logout
              </button>
            </>
          )}
          {!role && (
            <div className="flex gap-2">
              <Link to="/login/admin" className={`text-sm px-4 py-2 rounded-lg transition-all ${isDark ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700'}`}>
                👨‍💼 Admin
              </Link>
              <Link to="/login/employee" className={`text-sm px-4 py-2 rounded-lg transition-all ${isDark ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-green-100 hover:bg-green-200 text-green-700'}`}>
                👷 Employee
              </Link>
              <Link to="/login/customer" className={`text-sm px-4 py-2 rounded-lg transition-all ${isDark ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-orange-100 hover:bg-orange-200 text-orange-700'}`}>
                🧑 Customer
              </Link>
              <Link to="/register" className={`text-sm px-4 py-2 rounded-lg transition-all ${isDark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}>
                📝 Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default function App() {
  const [role, setRole] = useState(localStorage.getItem("role"));
  const navigate = useNavigate();
  const { isDark } = useTheme();

  useEffect(() => {
    const stored = localStorage.getItem("role");
    if (stored) setRole(stored);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setRole(null);
    navigate("/");
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-950' : 'bg-gradient-to-br from-gray-50 to-indigo-50'}`}>
      <Nav role={role} onLogout={logout} />
      <main className="p-6 max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login onSuccess={setRole} />} />
          <Route path="/login/admin" element={<AdminLogin onSuccess={setRole} />} />
          <Route path="/login/employee" element={<EmployeeLogin onSuccess={setRole} />} />
          <Route path="/login/customer" element={<CustomerLogin onSuccess={setRole} />} />
          <Route path="/register" element={<Register onSuccess={setRole} />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/complaints/new" element={<ComplaintForm />} />
          <Route path="/complaints" element={<ComplaintList />} />
          <Route path="/complaints/:id" element={<ComplaintDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
          <Route path="/customer-dashboard" element={<CustomerDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </main>
      <Chatbot />
    </div>
  );
}


