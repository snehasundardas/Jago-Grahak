import { useCallback, useState } from "react";
import { ComplaintApi } from "../api";
import VoiceSearchBar from "../components/VoiceSearchBar";

export default function Search() {
  const [criteria, setCriteria] = useState({
    complaintId: "",
    customerName: "",
    issueType: "",
    priority: "",
    status: "",
  });
  const [results, setResults] = useState([]);

  const parseVoice = useCallback(
    (text) => {
      if (text.includes("search by name")) {
        const name = text.replace("search by name", "").trim();
        setCriteria((c) => ({ ...c, customerName: name }));
      }
      if (text.includes("filter by status")) {
        const status = text.replace("filter by status", "").trim().toUpperCase();
        setCriteria((c) => ({ ...c, status }));
      }
      if (text.includes("filter by priority")) {
        const priority = text.replace("filter by priority", "").trim().toUpperCase();
        setCriteria((c) => ({ ...c, priority }));
      }
      handleSearch();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const handleSearch = async () => {
    const payload = { ...criteria };
    if (!payload.complaintId) delete payload.complaintId;
    const { data } = await ComplaintApi.search(payload, { page: 0, size: 20 });
    setResults(data.content);
  };

  return (
    <div className="space-y-3 bg-white shadow rounded p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Advanced Search</h2>
        <VoiceSearchBar onCommand={parseVoice} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input
          className="border rounded p-2"
          placeholder="Complaint ID"
          value={criteria.complaintId}
          onChange={(e) => setCriteria({ ...criteria, complaintId: e.target.value })}
        />
        <input
          className="border rounded p-2"
          placeholder="Customer name"
          value={criteria.customerName}
          onChange={(e) => setCriteria({ ...criteria, customerName: e.target.value })}
        />
        <input
          className="border rounded p-2"
          placeholder="Issue type"
          value={criteria.issueType}
          onChange={(e) => setCriteria({ ...criteria, issueType: e.target.value })}
        />
        <input
          className="border rounded p-2"
          placeholder="Priority"
          value={criteria.priority}
          onChange={(e) => setCriteria({ ...criteria, priority: e.target.value })}
        />
        <input
          className="border rounded p-2"
          placeholder="Status"
          value={criteria.status}
          onChange={(e) => setCriteria({ ...criteria, status: e.target.value })}
        />
      </div>
      <button onClick={handleSearch} className="bg-indigo-600 text-white px-4 py-2 rounded">
        Search
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
        {results.map((c) => (
          <div key={c.id} className="border rounded p-3">
            <p className="font-semibold">
              #{c.id} - {c.customerName}
            </p>
            <p className="text-sm text-gray-500">{c.issueType}</p>
            <p className="text-sm">Priority: {c.priority}</p>
            <p className="text-sm">Status: {c.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

