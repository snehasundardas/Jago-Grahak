import { useEffect, useState } from "react";
import { Route, Routes, Link, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ComplaintForm from "./pages/ComplaintForm";
import ComplaintList from "./pages/ComplaintList";
import ComplaintDetail from "./pages/ComplaintDetail";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";

const Nav = ({ role, onLogout }) => (
  <nav className="bg-white shadow px-4 py-2 flex justify-between items-center">
    <Link to="/" className="text-xl font-bold text-indigo-600">
      Jago Grahak
    </Link>
    <div className="flex gap-3 items-center">
      {role && (
        <>
          <Link to="/complaints/new" className="text-sm text-indigo-600">
            New Complaint
          </Link>
          <Link to="/dashboard" className="text-sm text-indigo-600">
            Dashboard
          </Link>
          {role === "ADMIN" && (
            <>
              <Link to="/complaints" className="text-sm text-indigo-600">
                List
              </Link>
              <Link to="/search" className="text-sm text-indigo-600">
                Advanced Search
              </Link>
            </>
          )}
          <button onClick={onLogout} className="text-sm text-red-500">
            Logout
          </button>
        </>
      )}
      {!role && (
        <>
          <Link to="/login" className="text-sm text-indigo-600">
            Login
          </Link>
          <Link to="/register" className="text-sm text-indigo-600">
            Register
          </Link>
        </>
      )}
    </div>
  </nav>
);

export default function App() {
  const [role, setRole] = useState(localStorage.getItem("role"));
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("role");
    if (stored) setRole(stored);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setRole(null);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav role={role} onLogout={logout} />
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login onSuccess={setRole} />} />
          <Route path="/register" element={<Register onSuccess={setRole} />} />
          <Route path="/complaints/new" element={<ComplaintForm />} />
          <Route path="/complaints" element={<ComplaintList />} />
          <Route path="/complaints/:id" element={<ComplaintDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </main>
    </div>
  );
}

