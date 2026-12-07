import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";

const responses = {
  "admin login": "Use username 'admin' and password 'admin123' to login as admin!",
  "employee login": "Use username 'employee' and password 'employee123' to login as employee!",
  "customer login": "Use username 'customer' and password 'customer123' to login as customer!",
  "help": "I can help you with login credentials! Ask for admin, employee, or customer login details!",
  "hi": "Hello! How can I help you today with Jago Grahak?",
  "hello": "Hi there! Need help with login? Just ask!",
};

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm your Jago Grahak assistant. Ask for login help!" }
  ]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { isDark } = useTheme();

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMsg = { from: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    
    const lowerInput = input.toLowerCase();
    let botReply = "Sorry, I didn't understand that. Try asking for 'admin login', 'employee login', or 'customer login'!";
    
    for (const key in responses) {
      if (lowerInput.includes(key)) {
        botReply = responses[key];
        break;
      }
    }
    
    setTimeout(() => {
      setMessages(prev => [...prev, { from: "bot", text: botReply }]);
    }, 500);
    
    setInput("");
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
            />
            <button 
              type="submit" 
              className={`px-5 py-3 rounded-xl font-semibold transition-all hover:scale-105 ${isDark ? 'bg-gradient-to-r from-purple-600 to-indigo-600' : 'bg-gradient-to-r from-purple-600 to-indigo-600'} text-white`}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
