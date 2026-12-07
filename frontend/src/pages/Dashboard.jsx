import { useState, useEffect } from "react";
import { ComplaintApi, AnalyticsApi } from "../api";
import { Link } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import HeroSlider from "../components/HeroSlider";
import { useTheme } from "../contexts/ThemeContext";

ChartJS.register(ArcElement, Tooltip, Legend);

// Stats Cards Data
const quickStats = [
  { icon: "📝", label: "Total Complaints", value: "128", color: "from-blue-500 to-cyan-500" },
  { icon: "✅", label: "Resolved", value: "89", color: "from-green-500 to-emerald-500" },
  { icon: "🔄", label: "In Progress", value: "32", color: "from-yellow-500 to-orange-500" },
  { icon: "🚨", label: "Urgent", value: "7", color: "from-red-500 to-pink-500" }
];

export default function Dashboard() {
  const [idLookup, setIdLookup] = useState("");
  const [complaint, setComplaint] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const { isDark } = useTheme();
  const role = localStorage.getItem("role");
  const roleDashboard =
    role === "ADMIN" ? "/admin-dashboard"
    : role === "EMPLOYEE" ? "/employee-dashboard"
    : role === "CUSTOMER" ? "/customer-dashboard"
    : "/dashboard";

  const fetchComplaint = async () => {
    if (!idLookup) return;
    try {
      const { data } = await ComplaintApi.get(idLookup);
      setComplaint(data);
    } catch (err) {
      setComplaint(null);
      alert("Not found");
    }
  };

  const loadAnalytics = async () => {
    try {
      const { data } = await AnalyticsApi.counts();
      setAnalytics(data);
    } catch (err) {
      setAnalytics(null);
    }
  };

  useEffect(() => {
    loadAnalytics();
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
      {/* Hero Section with Cool Images */}
      <div className="relative overflow-hidden rounded-3xl shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-90"></div>
        <div className="relative p-12 text-center text-white">
          <h1 className="text-5xl font-black mb-4 animate-fadeInUp">
            {role ? `Welcome back, ${role.charAt(0) + role.slice(1).toLowerCase()}!` : "Welcome to Jago Grahak!"}
          </h1>
          <p className="text-xl opacity-90 mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            Your Trusted Consumer Complaint Resolution Platform
          </p>
          <div className="flex justify-center gap-4 flex-wrap animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            <Link 
              to="/complaints/new"
              className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:scale-105 transition-all shadow-lg"
            >
              📝 File a Complaint
            </Link>
            {role ? (
              <Link 
                to={roleDashboard}
                className="px-8 py-4 bg-indigo-800 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg border border-white/30"
              >
                📊 My Dashboard
              </Link>
            ) : (
              <>
                <Link 
                  to="/dashboard"
                  className="px-8 py-4 bg-indigo-800 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg border border-white/30"
                >
                  📊 View Dashboard
                </Link>
                <Link 
                  to="/register"
                  className="px-8 py-4 bg-emerald-500 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg"
                >
                  🧑 New Customer? Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div
            key={index}
            className={`rounded-2xl p-6 shadow-xl hover:scale-105 transition-all duration-300 animate-float ${isDark ? 'bg-gradient-to-br ' + stat.color : 'bg-gradient-to-br ' + stat.color}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-5xl mb-3">{stat.icon}</div>
            <div className="text-white/90 text-sm font-medium">{stat.label}</div>
            <div className="text-4xl font-black text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Image Gallery Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-300 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <img
            src="/images/consumer-rights.jpg"
            alt="Consumer Rights"
            className="w-full h-48 object-cover"
          />
          <div className={`p-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            <h3 className="font-bold text-lg">Consumer Rights</h3>
            <p className="text-sm opacity-75">Know your rights as a consumer</p>
          </div>
        </div>
        <div className={`rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-300 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <img
            src="/images/support-team.jpg"
            alt="Support Team"
            className="w-full h-48 object-cover"
          />
          <div className={`p-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            <h3 className="font-bold text-lg">24/7 Support</h3>
            <p className="text-sm opacity-75">We're here to help you always</p>
          </div>
        </div>
        <div className={`rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-300 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <img
            src="/images/quick-resolution.jpg"
            alt="Resolution Process"
            className="w-full h-48 object-cover"
          />
          <div className={`p-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            <h3 className="font-bold text-lg">Quick Resolution</h3>
            <p className="text-sm opacity-75">Fast and efficient complaint handling</p>
          </div>
        </div>
      </div>

      {/* Track Complaint Section */}
      <div className={`rounded-2xl p-8 shadow-2xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
        <h2 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          🔍 Track Your Complaint
        </h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            className={`flex-1 px-6 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white focus:ring-indigo-500/30 focus:border-indigo-500' 
                : 'bg-gray-50 border-gray-200 text-gray-800 focus:ring-indigo-100 focus:border-indigo-500'
            }`}
            placeholder="Enter Complaint ID..."
            value={idLookup}
            onChange={(e) => setIdLookup(e.target.value)}
          />
          <button 
            onClick={fetchComplaint} 
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg"
          >
            Track Complaint
          </button>
        </div>
        {complaint && (
          <div className={`mt-6 border-2 rounded-xl p-6 ${isDark ? 'border-gray-600 bg-gray-700' : 'border-indigo-100 bg-indigo-50'}`}>
            <div className="flex items-center justify-between mb-4">
              <p className={`text-xl font-bold ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>
                📋 Complaint #{complaint.id}
              </p>
              <span className={`px-4 py-1 rounded-full text-sm font-bold ${
                complaint.status === 'Resolved' 
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                  : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
              }`}>
                {complaint.status}
              </span>
            </div>
            <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {complaint.description}
            </p>
            <Link 
              className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline" 
              to={`/complaints/${complaint.id}`}
            >
              View Full Details →
            </Link>
          </div>
        )}
      </div>

      {/* Analytics Section with Pie Charts */}
      <div className={`rounded-2xl p-8 shadow-2xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h2 className={`text-2xl font-bold flex items-center gap-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            📊 Admin Analytics
          </h2>
          <button 
            onClick={loadAnalytics} 
            className={`px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 ${
              isDark 
                ? 'bg-gray-700 text-indigo-300 hover:bg-gray-600' 
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            🔄 Refresh Data
          </button>
        </div>
        {analytics ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {renderPieChart("By Status", analytics.status)}
            {renderPieChart("By Priority", analytics.priority)}
            {renderPieChart("By Category", analytics.category)}
          </div>
        ) : (
          <div className={`text-center py-12 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            <p className="text-lg">Click refresh to load analytics data.</p>
          </div>
        )}
      </div>
    </div>
  );
}

