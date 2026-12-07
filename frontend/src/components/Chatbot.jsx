import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { ChatApi } from "../api";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm your Jago Grahak assistant. Ask me anything about complaints or login!" }
  ]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { isDark } = useTheme();

  const sendMessage = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;

    setMessages(prev => [...prev, { from: "user", text }]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await ChatApi.chat(text);
      setMessages(prev => [...prev, { from: "bot", text: res.data.reply }]);
    } catch {
      setMessages(prev => [...prev, { from: "bot", text: "Sorry, something went wrong. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className={`p-5 rounded-full shadow-2xl hover:scale-110 transition-all ${isDark ? 'bg-gradient-to-br from-purple-600 to-indigo-600' : 'bg-gradient-to-br from-purple-600 to-indigo-600'}`}
        >
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-4l-4 4z" />
          </svg>
        </button>
      ) : (
        <div className={`w-80 rounded-2xl shadow-2xl flex flex-col border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
          <div className={`p-4 rounded-t-2xl flex justify-between items-center ${isDark ? 'bg-gradient-to-r from-purple-600 to-indigo-600' : 'bg-gradient-to-r from-purple-600 to-indigo-600'}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-4l-4 4z" />
                </svg>
              </div>
              <h3 className="font-bold text-white text-lg">Jago Grahak Assistant</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white hover:text-white/80 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div 
                key={idx}
                className={`p-3 rounded-2xl max-w-[80%] text-sm ${
                  msg.from === "bot" 
                    ? `${isDark ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-800'} self-start rounded-tl-none` 
                    : `${isDark ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'} self-end ml-auto rounded-tr-none`
                }`}
              >
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className={`p-3 rounded-2xl max-w-[80%] text-sm self-start rounded-tl-none ${isDark ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-800'}`}>
                Typing…
              </div>
            )}
          </div>
          <form onSubmit={sendMessage} className={`p-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'} flex gap-2`}>
            <input
              className={`flex-1 px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 transition-all ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-purple-500 focus:ring-purple-100'
              }`}
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button 
              type="submit" 
              disabled={isLoading}
              className={`px-5 py-3 rounded-xl font-semibold transition-all hover:scale-105 disabled:opacity-60 disabled:hover:scale-100 ${isDark ? 'bg-gradient-to-r from-purple-600 to-indigo-600' : 'bg-gradient-to-r from-purple-600 to-indigo-600'} text-white`}
            >
              {isLoading ? "…" : "Send"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
