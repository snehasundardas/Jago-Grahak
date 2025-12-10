import { useState } from "react";
import { ComplaintApi } from "../api";

export default function ComplaintForm() {
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    issueType: "",
    description: "",
    priority: "MEDIUM",
  });
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await ComplaintApi.create(form);
      setMessage("Complaint submitted!");
      setForm({ customerName: "", email: "", phone: "", issueType: "", description: "", priority: "MEDIUM" });
    } catch (err) {
      setMessage("Failed to submit");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded p-6">
      <h2 className="text-xl font-semibold mb-4">Register Complaint</h2>
      {message && <p className="text-sm text-indigo-600">{message}</p>}
      <form className="grid grid-cols-2 gap-4" onSubmit={submit}>
        <input
          className="border rounded p-2 col-span-2 md:col-span-1"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          required
        />
        <input
          className="border rounded p-2 col-span-2 md:col-span-1"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="border rounded p-2 col-span-2 md:col-span-1"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <input
          className="border rounded p-2 col-span-2 md:col-span-1"
          placeholder="Issue Type"
          value={form.issueType}
          onChange={(e) => setForm({ ...form, issueType: e.target.value })}
          required
        />
        <select
          className="border rounded p-2 col-span-2 md:col-span-1"
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <textarea
          className="border rounded p-2 col-span-2"
          placeholder="Description"
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <button className="bg-indigo-600 text-white p-2 rounded col-span-2" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

