import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  Copy, 
  Bell, 
  Smartphone,
  Save,
  Loader2,
  Check,
  ToggleLeft,
  Sparkles,
  Bot
} from 'lucide-react';
import { get, patch } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const BotPage = () => {
  const { shop, updateShop } = useAuth();
  const { addToast } = useToast();

  // Core states
  const [greeting, setGreeting] = useState("Hello! Welcome to our boutique. How can I help you today?");
  const [botActive, setBotActive] = useState(true);
  const [collectDetails, setCollectDetails] = useState(true);
  const [notifyStock, setNotifyStock] = useState(true);
  const [suggestAlternatives, setSuggestAlternatives] = useState(false);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('');

  // Fetch bot configurations from database
  useEffect(() => {
    const fetchBotSettings = async () => {
      try {
        setLoading(true);
        const data = await get('/api/shop/profile');
        setGreeting(data.greeting_message || "Hello! Welcome to our boutique. How can I help you today?");
        setBotActive(data.bot_active ?? true);
        setCollectDetails(data.collect_order_details ?? true);
        setNotifyStock(data.notify_on_zero_stock ?? true);
        setSuggestAlternatives(data.suggest_alternatives ?? false);
        setWhatsappNumber(data.whatsapp_number || '');
      } catch {
        addToast('Failed to load bot settings', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchBotSettings();
  }, []);

  // Save changes to database
  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await patch('/api/shop/bot-settings', {
        bot_active: botActive,
        greeting_message: greeting,
        collect_order_details: collectDetails,
        notify_on_zero_stock: notifyStock,
        suggest_alternatives: suggestAlternatives
      });
      // Sync auth context if needed
      updateShop({ bot_active: botActive });
      addToast('Bot settings successfully updated');
    } catch (err) {
      addToast(err.message || 'Failed to save bot settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Copy customized click-to-chat bot link
  const handleCopyLink = () => {
    if (!whatsappNumber) {
      addToast('WhatsApp number is required to copy link', 'error');
      return;
    }
    const cleanNumber = whatsappNumber.replace(/\D/g, '');
    const shopSlug = (shop?.shop_name || '').toLowerCase().replace(/\s/g, '');
    const link = `https://wa.me/${cleanNumber}?text=BOTIK%23${shopSlug}`;
    
    navigator.clipboard.writeText(link);
    setCopied(true);
    addToast('WhatsApp Bot Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  const Toggle = ({ value, onChange }) => (
    <button 
      type="button" 
      onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full transition-colors duration-200 relative shrink-0 focus:outline-none ${value ? 'bg-[#00b4d8]' : 'bg-slate-200'}`}
    >
      <span className={`inline-block w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 absolute top-1 left-1 ${value ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );

  // Dynamic preview chat simulation dialog
  const mockChat = [
    { id: 1, sender: 'customer', text: `Hi, is the beautiful catalog items available?` },
    { id: 2, sender: 'bot', text: greeting || 'Hello!' },
    { id: 3, sender: 'customer', text: 'Do you collect sizes and custom address?' },
    { id: 4, sender: 'bot', text: collectDetails 
        ? 'Yes! Once you confirm the order, I will collect your delivery address and postal pincode.' 
        : 'Yes, just message me your choices and I will coordinate details!'
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight font-outfit">WhatsApp Bot</h2>
          <p className="text-slate-500 text-sm">Configure AI autopilot, custom automation, and chat responses</p>
        </div>

        {/* Global Bot Status Switch */}
        <button
          onClick={() => setBotActive(!botActive)}
          className={`px-5 py-2.5 rounded-2xl border flex items-center gap-3 shadow-sm transition-all ${
            botActive 
              ? 'bg-white/75 backdrop-blur-md border-emerald-100 hover:border-emerald-200' 
              : 'bg-slate-100 border-slate-200'
          }`}
        >
          <div className="relative flex h-2.5 w-2.5 shrink-0">
            {botActive && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />}
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${botActive ? 'bg-emerald-500' : 'bg-slate-400'}`} />
          </div>
          <span className={`text-xs font-black uppercase tracking-wider ${botActive ? 'text-emerald-600' : 'text-slate-400'}`}>
            {botActive ? 'Autopilot Active' : 'Autopilot Paused'}
          </span>
        </button>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 space-y-4 bg-white/40 border border-white/50 backdrop-blur-2xl rounded-3xl">
          <Loader2 size={40} className="animate-spin text-[#00b4d8]" />
          <p className="text-slate-400 font-bold tracking-wide text-xs uppercase animate-pulse">Loading bot system...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Settings Console (Left) */}
          <div className="lg:col-span-7 bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.06)] space-y-8">
            
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center"><Bot size={20} /></div>
              <h3 className="text-lg font-bold text-slate-900">Bot control center</h3>
            </div>

            {/* Custom Greeting Message */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700 block">Custom Greeting Message</label>
                <span className="text-xs bg-[#00b4d8]/10 text-[#00b4d8] font-bold px-2.5 py-0.5 rounded-md">Real-time sync</span>
              </div>
              <textarea 
                rows="3"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#00B4D8] text-sm font-semibold leading-relaxed resize-none shadow-sm text-slate-800"
                placeholder="Type the message your bot sends first..."
              />
            </div>

            {/* Automation Switches */}
            <div className="space-y-5">
              <label className="text-sm font-bold text-slate-700 block">Feature Automations</label>
              
              <div className="space-y-4">
                {[
                  { 
                    label: 'Collect order details automatically', 
                    desc: 'Bot asks customer for name, shipping address, and pincode right after confirming availability', 
                    key: 'collect_details',
                    value: collectDetails,
                    onChange: setCollectDetails
                  },
                  { 
                    label: 'Notify me when items sell out', 
                    desc: 'Instantly alerts your WhatsApp number if any inventory item runs out of stock', 
                    key: 'notify_stock',
                    value: notifyStock,
                    onChange: setNotifyStock
                  },
                  { 
                    label: 'Recommend smart alternatives', 
                    desc: 'Suggests similar in-stock products when a requested item is out-of-stock', 
                    key: 'suggest_alternatives',
                    value: suggestAlternatives,
                    onChange: setSuggestAlternatives
                  }
                ].map((t) => (
                  <div key={t.key} className="flex items-center justify-between p-4 bg-slate-50/50 border border-slate-100/50 rounded-2xl gap-4">
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-800">{t.label}</h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">{t.desc}</p>
                    </div>
                    <Toggle value={t.value} onChange={t.onChange} />
                  </div>
                ))}
              </div>
            </div>

            {/* Actions Panel */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-slate-100">
              <button 
                onClick={handleSaveSettings}
                disabled={saving}
                className="w-full sm:w-auto bg-[#00b4d8] hover:bg-[#0096b4] text-white px-8 py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 disabled:opacity-70"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                <span>{saving ? 'Updating...' : 'Save Bot Settings'}</span>
              </button>

              <button 
                onClick={handleCopyLink}
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white px-8 py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                <span>{copied ? 'Copied!' : 'Copy WhatsApp Bot Link'}</span>
              </button>
            </div>

          </div>

          {/* WhatsApp Emulator (Right) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            {/* Mobile Device */}
            <div className="w-[300px] h-[580px] bg-slate-950 rounded-[3rem] p-2 shadow-2xl border-2 border-slate-800/80 relative ring-1 ring-white/10">
              <div className="bg-slate-50 w-full h-full rounded-[2.5rem] flex flex-col overflow-hidden">
                
                {/* Mobile Header Bar */}
                <div className="bg-slate-100/90 px-4 pt-8 pb-3 shadow-sm flex items-center gap-2.5 border-b border-slate-200/50 shrink-0">
                  <div className="w-8 h-8 bg-[#00B4D8] rounded-full flex items-center justify-center text-white font-extrabold text-xs">
                    {(shop?.shop_name || 'B').charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-black text-slate-800 truncate leading-none">{shop?.shop_name || 'Boutique'}</p>
                    <p className="text-[9px] text-emerald-500 font-extrabold mt-0.5 uppercase tracking-wider flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Active Botik Bot
                    </p>
                  </div>
                </div>

                {/* WhatsApp Chat Body */}
                <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-[#efe7dd] flex flex-col">
                  
                  {/* System Date Badge */}
                  <div className="mx-auto bg-white/70 text-slate-400 text-[8px] font-black uppercase px-2 py-0.5 rounded-md shadow-sm select-none">
                    Today
                  </div>

                  {mockChat.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}>
                      <div 
                        className={`
                          max-w-[85%] p-3 rounded-2xl text-[11px] font-semibold leading-relaxed shadow-sm
                          ${msg.sender === 'bot' 
                            ? 'bg-white text-slate-800 rounded-tl-none border-l-2 border-[#00B4D8]' 
                            : 'bg-[#dcf8c6] text-slate-800 rounded-tr-none'
                          }
                        `}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Simulation Panel */}
                <div className="bg-white p-3 shrink-0 border-t border-slate-100">
                  <div className="flex gap-2 bg-slate-50 p-1 rounded-xl items-center border border-slate-100">
                    <div className="flex-1 px-2.5 py-1 text-slate-400 text-[9px] font-semibold select-none">Type order details...</div>
                    <div className="w-7 h-7 bg-[#00B4D8] text-white rounded-lg flex items-center justify-center shrink-0">
                      <Send size={12} />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Mobile Tag */}
            <p className="mt-6 text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Smartphone size={14} className="text-[#00B4D8]" />
              Real-Time Preview Simulator
            </p>
          </div>

        </div>
      )}

    </div>
  );
};

export default BotPage;
