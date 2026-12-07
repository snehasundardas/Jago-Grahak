import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ComplaintApi } from "../api";
import { useTheme } from "../contexts/ThemeContext";

export default function CustomerDashboard() {
  const [myComplaints, setMyComplaints] = useState([]);
  const { isDark } = useTheme();

  const loadData = async () => {
    try {
      const { data } = await ComplaintApi.getMyComplaints({ size: 50 });
      setMyComplaints(data.content || []);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  const handleReview = async (complaintId, review) => {
    try {
      await ComplaintApi.update(complaintId, { customerReview: review });
      loadData();
    } catch (err) {
      alert("Failed to submit review");
    }
  };

  const handleReopen = async (complaintId) => {
    try {
      await ComplaintApi.update(complaintId, { status: "REOPENED" });
      loadData();
    } catch (err) {
      alert("Failed to reopen complaint");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-gray-800'}`}>
            My Dashboard
          </h1>
          <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Track and manage your complaints
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/complaints/new" className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg">
            📝 New Complaint
          </Link>
          <button onClick={loadData} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg">
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`rounded-2xl p-6 shadow-xl bg-gradient-to-br from-blue-500 to-cyan-500`}>
          <div className="text-5xl mb-3">📋</div>
          <div className="text-white/90 text-sm font-medium">Total Complaints</div>
          <div className="text-4xl font-black text-white">{myComplaints.length}</div>
        </div>
        <div className={`rounded-2xl p-6 shadow-xl bg-gradient-to-br from-yellow-500 to-orange-500`}>
          <div className="text-5xl mb-3">🔄</div>
          <div className="text-white/90 text-sm font-medium">In Progress</div>
          <div className="text-4xl font-black text-white">{myComplaints.filter(c => ['OPEN', 'IN_PROGRESS', 'PENDING_CUSTOMER_RESPONSE'].includes(c.status)).length}</div>
        </div>
        <div className={`rounded-2xl p-6 shadow-xl bg-gradient-to-br from-green-500 to-emerald-500`}>
          <div className="text-5xl mb-3">✅</div>
          <div className="text-white/90 text-sm font-medium">Resolved</div>
          <div className="text-4xl font-black text-white">{myComplaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length}</div>
        </div>
        <div className={`rounded-2xl p-6 shadow-xl bg-gradient-to-br from-red-500 to-pink-500`}>
          <div className="text-5xl mb-3">🚨</div>
          <div className="text-white/90 text-sm font-medium">Urgent</div>
          <div className="text-4xl font-black text-white">{myComplaints.filter(c => c.priority === 'URGENT').length}</div>
        </div>
      </div>

      {/* My Complaints */}
      <div className={`rounded-2xl p-8 shadow-2xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
        <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          My Complaints
        </h2>
        <div className="space-y-4">
          {myComplaints.map((complaint) => (
            <div key={complaint.id} className={`p-6 rounded-xl border ${isDark ? 'border-gray-700 bg-gray-700' : 'border-gray-200 bg-gray-50'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    Complaint #{complaint.id}
                  </div>
                  <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {complaint.category} • Priority: {complaint.priority} • Assigned to: {complaint.assignedEmployeeName || 'Unassigned'}
                  </div>
                </div>
                <span className={`px-4 py-1 rounded-full text-sm font-bold ${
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
              <div className="mb-4">
                <p className={`mb-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {complaint.description}
                </p>
                {complaint.resolutionNotes && (
                  <p className={`mt-2 p-3 rounded-lg ${isDark ? 'bg-gray-600 text-gray-200' : 'bg-white text-gray-700'}`}>
                    <strong>Resolution Notes:</strong> {complaint.resolutionNotes}
                  </p>
                )}
                {complaint.customerReview && (
                  <p className={`mt-2 p-3 rounded-lg ${isDark ? 'bg-purple-900/30 text-purple-300' : 'bg-purple-50 text-purple-700'}`}>
                    <strong>My Review:</strong> {complaint.customerReview}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-3 items-center">
                {complaint.status === 'RESOLVED' && !complaint.customerReview && (
                  <button
                    onClick={() => {
                      const review = prompt("Please write a review for this resolution:");
                      if (review) handleReview(complaint.id, review);
                    }}
                    className="px-4 py-2 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700"
                  >
                    ✍️ Review Resolution
                  </button>
                )}
                {complaint.status === 'RESOLVED' && (
                  <button
                    onClick={() => handleReopen(complaint.id)}
                    className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700"
                  >
                    🔄 Reopen Complaint
                  </button>
                )}
                <Link
                  to={`/complaints/${complaint.id}`}
                  className={`px-4 py-2 rounded-lg font-bold ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'}`}
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
