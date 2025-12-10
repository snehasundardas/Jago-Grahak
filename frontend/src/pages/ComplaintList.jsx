import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ComplaintApi } from "../api";

export default function ComplaintList() {
  const [page, setPage] = useState({ content: [], number: 0, totalPages: 0 });

  const load = async (pageNumber = 0) => {
    const { data } = await ComplaintApi.list({ page: pageNumber, size: 10, sortBy: "createdDate", direction: "DESC" });
    setPage(data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-4">All Complaints</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {page.content.map((c) => (
          <Link key={c.id} to={`/complaints/${c.id}`} className="border rounded p-3 hover:shadow">
            <p className="font-semibold">{c.customerName}</p>
            <p className="text-sm text-gray-500">{c.issueType}</p>
            <p className="text-sm">Priority: {c.priority}</p>
            <p className="text-sm">Status: {c.status}</p>
          </Link>
        ))}
      </div>
      <div className="flex justify-between mt-4">
        <button disabled={page.number === 0} onClick={() => load(page.number - 1)} className="text-indigo-600 disabled:text-gray-400">
          Prev
        </button>
        <span>
          Page {page.number + 1} / {page.totalPages || 1}
        </span>
        <button
          disabled={page.number + 1 >= page.totalPages}
          onClick={() => load(page.number + 1)}
          className="text-indigo-600 disabled:text-gray-400"
        >
          Next
        </button>
      </div>
    </div>
  );
}

