import { useState } from "react";
import { Send, Bot, User, Sparkles, Activity } from "lucide-react";

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! I am the RiskSetu AI Assistant. How can I help you interpret a patient's risk score or understand screening guidelines today?" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userText = input;
    setMessages(prev => [...prev, { role: "user", text: userText }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      let reply = "According to our clinical guidelines, this presentation requires an immediate referral to the nearest PHC.";
      
      if (userText.toLowerCase().includes("diabetes") || userText.toLowerCase().includes("sugar")) {
        reply = "For a patient with suspected diabetes based on risk factors, suggest fasting blood sugar tests. Emphasize diet changes like reducing polished rice intake and increasing physical activity.";
      } else if (userText.toLowerCase().includes("high risk")) {
        reply = "A 'High Risk' (Red) badge means the patient has multiple compounding factors like high systolic BP (>160) and family history. Generate a referral immediately using the 'Referral' module.";
      } else if (userText.toLowerCase().includes("blood pressure") || userText.toLowerCase().includes("bp")) {
        reply = "Normal BP is considered <120/80. If systolic is between 140-159, it indicates Stage 1 Hypertension. Monitor and recommend lifestyle modifications.";
      }
      
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
      setTyping(false);
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 h-[90vh] flex flex-col">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-blue-50/50 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
            <Bot size={20} />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 flex items-center gap-2">
              RiskSetu Clinical AI <Sparkles size={16} className="text-blue-500" />
            </h1>
            <p className="text-xs text-gray-500">Evidence-based clinical support</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/30">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'user' ? 'bg-gray-200 text-gray-600' : 'bg-blue-100 text-blue-600'}`}>
                {m.role === 'user' ? <User size={16} /> : <Activity size={16} />}
              </div>
              <div className={`p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-white border border-gray-100 text-gray-700 rounded-tl-sm shadow-sm'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Bot size={16} />
              </div>
              <div className="p-3 rounded-2xl bg-white border border-gray-100 shadow-sm rounded-tl-sm flex gap-1 items-center">
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-gray-100">
          <form onSubmit={handleSend} className="relative">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about risk factors, guidelines, or patient symptoms..."
              className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="absolute right-2 top-1.5 bottom-1.5 px-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
