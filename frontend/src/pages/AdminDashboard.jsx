import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ComplaintApi, UserApi, AnalyticsApi } from "../api";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { useTheme } from "../contexts/ThemeContext";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const { isDark } = useTheme();

  const loadData = async () => {
    try {
      const [usersRes, complaintsRes, employeesRes, analyticsRes] = await Promise.all([
        UserApi.getUsers({ size: 10 }),
        ComplaintApi.list({ size: 10 }),
        UserApi.getUsersByRole("EMPLOYEE"),
        AnalyticsApi.counts()
      ]);
      setUsers(usersRes.data.content || []);
      setComplaints(complaintsRes.data.content || []);
      setEmployees(employeesRes.data || []);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  const handleAssign = async (complaintId) => {
    if (!selectedEmployee) return;
    try {
      await ComplaintApi.assign(complaintId, selectedEmployee);
      loadData();
    } catch (err) {
      alert("Failed to assign complaint");
    }
  };

  const handleStatusUpdate = async (complaintId, status) => {
    try {
      await ComplaintApi.update(complaintId, { status });
      loadData();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const renderPieChart = (title, data) => {
    if (!data) return null;
    const labels = Object.keys(data);
    const values = Object.values(data);
    const colors = ["#6366F1", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];
    
    return (
      <div className={`border rounded-2xl p-6 shadow-lg ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        <h3 className={`font-bold text-lg mb-4 text-center ${isDark ? 'text-white' : 'text-gray-800'}`}>{title}</h3>
        <div className="h-64">
          <Pie 
            data={{
              labels: labels,
              datasets: [{
                data: values,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 0,
                hoverOffset: 10
              }]
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'bottom',
                  labels: {
                    color: isDark ? '#e5e7eb' : '#374151',
                    padding: 15,
                    font: { size: 12 }
                  }
                }
              }
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Admin Dashboard
          </h1>
          <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Manage users, complaints, and analytics
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/users" className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg">
            👥 Manage Users
          </Link>
          <Link to="/admin/complaints" className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg">
            📋 All Complaints
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link to="/admin/users" className={`rounded-2xl p-6 shadow-xl bg-gradient-to-br from-blue-500 to-cyan-500 cursor-pointer hover:scale-105 transition-all duration-300`}>
          <div className="text-5xl mb-3">👥</div>
          <div className="text-white/90 text-sm font-medium">Total Users</div>
          <div className="text-4xl font-black text-white">{users.length + employees.length}</div>
        </Link>
        <Link to="/complaints" className={`rounded-2xl p-6 shadow-xl bg-gradient-to-br from-green-500 to-emerald-500 cursor-pointer hover:scale-105 transition-all duration-300`}>
          <div className="text-5xl mb-3">📋</div>
          <div className="text-white/90 text-sm font-medium">Total Complaints</div>
          <div className="text-4xl font-black text-white">{complaints.length}</div>
        </Link>
        <div className={`rounded-2xl p-6 shadow-xl bg-gradient-to-br from-yellow-500 to-orange-500`}>
          <div className="text-5xl mb-3">👷</div>
          <div className="text-white/90 text-sm font-medium">Employees</div>
          <div className="text-4xl font-black text-white">{employees.length}</div>
        </div>
        <div className={`rounded-2xl p-6 shadow-xl bg-gradient-to-br from-red-500 to-pink-500`}>
          <div className="text-5xl mb-3">🚨</div>
          <div className="text-white/90 text-sm font-medium">Urgent Cases</div>
          <div className="text-4xl font-black text-white">{complaints.filter(c => c.priority === 'URGENT').length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Complaints List */}
        <div className={`rounded-2xl p-8 shadow-2xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Recent Complaints
          </h2>
          <div className="space-y-4">
            {complaints.map((complaint) => (
              <div key={complaint.id} className={`p-4 rounded-xl border ${isDark ? 'border-gray-700 bg-gray-700' : 'border-gray-200 bg-gray-50'}`}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      Complaint #{complaint.id} - {complaint.customerName}
                    </div>
                    <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {complaint.category} • {complaint.priority}
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    complaint.status === 'RESOLVED' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                      : complaint.status === 'CLOSED'
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      : complaint.status === 'IN_PROGRESS'
                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                  }`}>
                    {complaint.status}
                  </span>
                </div>
                <p className={`text-sm mb-3 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {complaint.description?.substring(0, 100)}...
                </p>
                <div className="flex flex-wrap gap-2 items-center">
                  <select
                    className={`px-3 py-2 rounded-lg text-sm ${isDark ? 'bg-gray-600 text-white border border-gray-500' : 'bg-white border border-gray-300'}`}
                    value={selectedEmployee || ''}
                    onChange={(e) => setSelectedEmployee(e.target.value)}
                  >
                    <option value="">Assign to...</option>
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>{emp.username}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => handleAssign(complaint.id)}
                    className="px-3 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700"
                  >
                    Assign
                  </button>
                  <select
                    className={`px-3 py-2 rounded-lg text-sm ${isDark ? 'bg-gray-600 text-white border border-gray-500' : 'bg-white border border-gray-300'}`}
                    onChange={(e) => handleStatusUpdate(complaint.id, e.target.value)}
                  >
                    <option value="">Change Status...</option>
                    <option value="OPEN">Open</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="RESOLVED">Resolved</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                  <Link
                    to={`/complaints/${complaint.id}`}
                    className={`px-3 py-2 rounded-lg text-sm font-bold ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'}`}
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analytics */}
        <div className={`rounded-2xl p-8 shadow-2xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Analytics
          </h2>
          {analytics ? (
            <div className="space-y-6">
              {renderPieChart("By Status", analytics.status)}
            </div>
          ) : (
            <div className={`text-center py-12 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Loading analytics...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
