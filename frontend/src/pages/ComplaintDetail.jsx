import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ComplaintApi } from "../api";

export default function ComplaintDetail() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [subtitle, setSubtitle] = useState("");

  useEffect(() => {
    ComplaintApi.get(id).then(({ data }) => {
      setComplaint(data);
      setSubtitle(data.description || "");
    });
  }, [id]);

  const narrate = () => {
    if (!complaint) return;
    const utterance = new SpeechSynthesisUtterance(complaint.description);
    utterance.onboundary = (event) => {
      setSubtitle(complaint.description.slice(0, event.charIndex + event.charLength || event.charIndex));
    };
    speechSynthesis.speak(utterance);
  };

  if (!complaint) return <p>Loading...</p>;

  return (
    <div className="bg-white shadow rounded p-6 space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Complaint #{complaint.id}</h2>
          <p className="text-gray-500">{complaint.customerName}</p>
        </div>
        <div className="text-right">
          <p className="text-sm">Priority: {complaint.priority}</p>
          <p className="text-sm">Status: {complaint.status}</p>
        </div>
      </div>
      <p>{complaint.category}</p>
      <p className="text-gray-700">{complaint.description}</p>

      <div className="border rounded p-3 bg-gray-50">
        <div className="flex justify-between items-center mb-2">
          <p className="font-semibold">Subtitles</p>
          <button onClick={narrate} className="text-indigo-600 text-sm">
            Play narration
          </button>
        </div>
        <p className="text-sm text-gray-700 min-h-[60px]">{subtitle}</p>
      </div>
    </div>
  );
}


