import { useState, useEffect } from "react";
import { UserApi } from "../api";
import { useTheme } from "../contexts/ThemeContext";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ username: "", email: "", password: "", roles: ["EMPLOYEE"], active: true });
  const { isDark } = useTheme();

  const loadUsers = async () => {
    try {
      const { data } = await UserApi.getUsers({ size: 100 });
      setUsers(data.content || []);
    } catch (err) {
      console.error("Error loading users:", err);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await UserApi.createUser(newUser);
      setNewUser({ username: "", email: "", password: "", roles: ["EMPLOYEE"], active: true });
      loadUsers();
    } catch (err) {
      alert("Failed to create user");
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await UserApi.deleteUser(id);
        loadUsers();
      } catch (err) {
        alert("Failed to delete user");
      }
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-gray-800'}`}>
            User Management
          </h1>
          <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Manage all users on the platform
          </p>
        </div>
        <button onClick={loadUsers} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg">
          🔄 Refresh
        </button>
      </div>

      {/* Create New User */}
      <div className={`rounded-2xl p-8 shadow-2xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
        <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          Create New User
        </h2>
        <form onSubmit={handleCreateUser} className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Username
            </label>
            <input
              className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-indigo-500 focus:ring-indigo-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              value={newUser.username}
              onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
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
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-indigo-500 focus:ring-indigo-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Password
            </label>
            <input
              type="password"
              className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-indigo-500 focus:ring-indigo-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Role
            </label>
            <select
              className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-indigo-500 focus:ring-indigo-500/30' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              value={newUser.roles[0]}
              onChange={(e) => setNewUser({ ...newUser, roles: [e.target.value] })}
            >
              <option value="ADMIN">Admin</option>
              <option value="EMPLOYEE">Employee</option>
              <option value="CUSTOMER">Customer</option>
            </select>
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg"
            >
              Create User
            </button>
          </div>
        </form>
      </div>

      {/* Users List */}
      <div className={`rounded-2xl p-8 shadow-2xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
        <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          All Users
        </h2>
        <div className="overflow-x-auto">
          <table className={`w-full ${isDark ? 'text-white' : 'text-gray-800'}`}>
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4">Username</th>
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Role</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-gray-700">
                  <td className="py-4 px-4">{user.username}</td>
                  <td className="py-4 px-4">{user.email}</td>
                  <td className="py-4 px-4">{user.roles?.join(", ")}</td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
