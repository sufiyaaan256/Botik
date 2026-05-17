import React from 'react';
import { 
  MessageSquare, 
  Send, 
  Copy, 
  Bell, 
  User,
  Zap,
  MoreVertical,
  Smartphone
} from 'lucide-react';

const Bot = ({ shopInfo }) => {
  const mockChat = [
    { id: 1, sender: 'customer', text: 'Hi, is the Crimson Silk Saree available?' },
    { id: 2, sender: 'bot', text: 'Hello! Yes, it is in stock. Price is ₹3,499.' },
    { id: 3, sender: 'customer', text: 'Do you have size M?' },
    { id: 4, sender: 'bot', text: 'Yes, size M is available.' },
  ];

  if (!shopInfo) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Settings */}
      <div className="space-y-10">
        <header>
          <h2 className="text-2xl font-bold text-slate-900">WhatsApp Bot</h2>
          <p className="text-slate-500 mt-1">Configure how your bot talks to customers.</p>
        </header>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Greeting Message</label>
            <textarea 
              rows="4"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-[#00B4D8] text-sm font-medium leading-relaxed resize-none"
              defaultValue="Hello! Welcome to our boutique. How can I help you today?"
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Notifications</label>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-5 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-[#00B4D8] shadow-sm">
                    <Bell size={18} />
                  </div>
                  <span className="text-sm font-bold text-slate-800">Alert me when stock is 0</span>
                </div>
                <button className="w-12 h-6 bg-[#00B4D8] rounded-full relative p-1 transition-all">
                  <div className="w-4 h-4 bg-white rounded-full shadow-sm translate-x-6" />
                </button>
              </div>
            </div>
          </div>

          <button className="w-full bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-sm">
            <Copy size={18} />
            Copy Bot Link
          </button>
        </div>
      </div>

      {/* Preview */}
      <div className="flex flex-col items-center">
        <div className="w-[320px] h-[650px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-[6px] border-slate-800 relative">
          <div className="bg-slate-50 w-full h-full rounded-[2.5rem] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="bg-white px-5 pt-10 pb-5 shadow-sm flex items-center gap-3">
              <div className="w-9 h-9 bg-[#00B4D8] rounded-full flex items-center justify-center text-white font-bold text-sm">
                {shopInfo.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-900 leading-none">{shopInfo.name}</p>
                <p className="text-[10px] text-emerald-500 font-bold mt-1 uppercase">Online</p>
              </div>
            </div>

            {/* Chat */}
            <div className="flex-1 p-5 space-y-5 overflow-y-auto bg-[#e5ddd5]">
              {mockChat.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[85%] p-3 rounded-xl text-xs font-medium shadow-sm ${
                    msg.sender === 'bot' ? 'bg-white text-slate-800 rounded-tl-none' : 'bg-[#dcf8c6] text-slate-800 rounded-tr-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="bg-white p-4">
              <div className="flex gap-2 bg-slate-50 p-1.5 rounded-xl items-center">
                <div className="flex-1 px-3 py-1 text-slate-400 text-[10px]">Type a message...</div>
                <div className="w-8 h-8 bg-[#00B4D8] text-white rounded-lg flex items-center justify-center">
                  <Send size={14} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Smartphone size={16} />
          Bot Preview
        </p>
      </div>
    </div>
  );
};

export default Bot;
