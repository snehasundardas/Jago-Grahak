import { useState } from "react";
import { ComplaintApi, AnalyticsApi } from "../api";
import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";

export default function Dashboard() {
  const [idLookup, setIdLookup] = useState("");
  const [complaint, setComplaint] = useState(null);
  const [analytics, setAnalytics] = useState(null);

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

  return (
    <div className="space-y-4">
      <HeroSlider />
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-semibold mb-2">Track your complaint</h2>
        <div className="flex gap-2">
          <input
            className="border rounded p-2 flex-1"
            placeholder="Complaint ID"
            value={idLookup}
            onChange={(e) => setIdLookup(e.target.value)}
          />
          <button onClick={fetchComplaint} className="bg-indigo-600 text-white px-4 rounded">
            View
          </button>
        </div>
        {complaint && (
          <div className="mt-3 border rounded p-3">
            <p className="font-semibold">#{complaint.id}</p>
            <p className="text-sm">Status: {complaint.status}</p>
            <Link className="text-indigo-600 text-sm" to={`/complaints/${complaint.id}`}>
              View details
            </Link>
          </div>
        )}
      </div>

      <div className="bg-white shadow rounded p-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Admin analytics</h2>
          <button onClick={loadAnalytics} className="text-sm text-indigo-600">
            Refresh
          </button>
        </div>
        {analytics ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
            <Card title="By Status" data={analytics.status} />
            <Card title="By Priority" data={analytics.priority} />
            <Card title="By Issue Type" data={analytics.issueType} />
          </div>
        ) : (
          <p className="text-sm text-gray-500 mt-2">Click refresh to load analytics.</p>
        )}
      </div>
    </div>
  );
}

function Card({ title, data }) {
  return (
    <div className="border rounded p-3">
      <p className="font-semibold mb-2">{title}</p>
      {data &&
        Object.entries(data).map(([k, v]) => (
          <p key={k} className="text-sm">
            {k}: {v}
          </p>
        ))}
    </div>
  );
}

