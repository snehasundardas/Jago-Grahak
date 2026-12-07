import { useEffect, useRef, useState } from "react";

export default function VoiceSearchBar({ onCommand }) {
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = "en-US";
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        onCommand(transcript);
        setListening(false);
      };
      recognitionRef.current.onend = () => setListening(false);
    }
  }, [onCommand]);

  const start = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition not supported");
      return;
    }
    setListening(true);
    recognitionRef.current.start();
  };

  return (
    <div className="flex items-center gap-2">
      <button onClick={start} className="bg-indigo-600 text-white px-3 py-1 rounded text-sm">
        {listening ? "Listening..." : "Voice search"}
      </button>
      <p className="text-xs text-gray-500">Try: "search by name John", "filter by status open"</p>
    </div>
  );
}


