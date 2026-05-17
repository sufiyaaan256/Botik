import React, { useState } from 'react';
import { 
  Store, 
  Bot, 
  Lock, 
  AlertTriangle, 
  Copy, 
  Check, 
  Info,
  Pause,
  Play,
  MessageCircle,
  Save
} from 'lucide-react';

const SettingsPage = () => {
  // Shop Profile State
  const [shopProfile, setShopProfile] = useState({
    shopName: 'Zara Abaya House',
    ownerName: 'Zara Fathima',
    instagram: '@zaraabayahouse',
    whatsapp: '+91 98765 43210'
  });

  // Bot Settings State
  const [botSettings, setBotSettings] = useState({
    greeting: "Assalamu Alaikum! 🌙 Welcome to Zara Abaya House. Please tell me the item name and your size and I'll check availability right away!",
    collectDetails: true,
    notifyZeroStock: true,
    suggestAlternatives: false
  });

  // Account State
  const [account, setAccount] = useState({
    currentPassword: '••••••••',
    newPassword: '',
    confirmPassword: ''
  });

  const [isBotPaused, setIsBotPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // 'profile' | 'bot' | 'account'

  const handleCopyLink = () => {
    navigator.clipboard.writeText("wa.me/+919876543210?text=BOTIK%23zaraabayahouse");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = (section) => {
    setSaveStatus(section);
    setTimeout(() => setSaveStatus(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      <header className="space-y-1">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Settings</h2>
        <p className="text-slate-500 text-sm">Manage your shop profile, bot, and account</p>
      </header>

      {/* Shop Profile Card */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center">
            <Store size={20} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Shop profile</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Shop Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm transition-all text-slate-800"
              value={shopProfile.shopName}
              onChange={(e) => setShopProfile({...shopProfile, shopName: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Owner Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm transition-all text-slate-800"
              value={shopProfile.ownerName}
              onChange={(e) => setShopProfile({...shopProfile, ownerName: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Instagram Handle</label>
            <input 
              type="text" 
              className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm transition-all text-slate-800"
              value={shopProfile.instagram}
              onChange={(e) => setShopProfile({...shopProfile, instagram: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">WhatsApp Number</label>
            <input 
              type="text" 
              className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-100 rounded-xl outline-none text-sm font-semibold text-slate-400 cursor-not-allowed"
              value={shopProfile.whatsapp}
              disabled
            />
            <div className="flex items-center gap-2 text-slate-400 mt-1 pl-1">
              <Info size={14} className="text-[#00b4d8] shrink-0" />
              <span className="text-[10px] font-medium tracking-wide">To change this, contact Botik support</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button 
            onClick={() => handleSave('profile')}
            className="bg-[#00b4d8] hover:bg-[#0096b4] text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md"
          >
            {saveStatus === 'profile' ? <Check size={16} /> : <Save size={16} />}
            {saveStatus === 'profile' ? 'Saved!' : 'Save changes'}
          </button>
        </div>
      </div>

      {/* Bot Settings Card */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center">
            <Bot size={20} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Bot settings</h3>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Custom Greeting Message</label>
            <textarea 
              rows={3}
              className="w-full px-4 py-3 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm transition-all text-slate-800 resize-none leading-relaxed"
              value={botSettings.greeting}
              onChange={(e) => setBotSettings({...botSettings, greeting: e.target.value})}
            />
          </div>

          <div className="space-y-4">
            {/* Toggle 1 */}
            <div className="flex items-center justify-between py-2 border-b border-slate-50">
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold text-slate-800">Collect order details automatically</h4>
                <p className="text-xs text-slate-400 font-medium">Bot will ask for name, address and pincode after confirming availability</p>
              </div>
              <button 
                type="button"
                onClick={() => setBotSettings({...botSettings, collectDetails: !botSettings.collectDetails})}
                className={`w-11 h-6 rounded-full transition-colors duration-200 ease-in-out relative shrink-0 focus:outline-none ${botSettings.collectDetails ? 'bg-[#00b4d8]' : 'bg-slate-200'}`}
              >
                <span className={`inline-block w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ease-in-out absolute top-1 left-1 ${botSettings.collectDetails ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Toggle 2 */}
            <div className="flex items-center justify-between py-2 border-b border-slate-50">
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold text-slate-800">Notify me when stock hits zero</h4>
                <p className="text-xs text-slate-400 font-medium">You'll get a WhatsApp message when any item sells out</p>
              </div>
              <button 
                type="button"
                onClick={() => setBotSettings({...botSettings, notifyZeroStock: !botSettings.notifyZeroStock})}
                className={`w-11 h-6 rounded-full transition-colors duration-200 ease-in-out relative shrink-0 focus:outline-none ${botSettings.notifyZeroStock ? 'bg-[#00b4d8]' : 'bg-slate-200'}`}
              >
                <span className={`inline-block w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ease-in-out absolute top-1 left-1 ${botSettings.notifyZeroStock ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Toggle 3 */}
            <div className="flex items-center justify-between py-2">
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold text-slate-800">Suggest alternatives when sold out</h4>
                <p className="text-xs text-slate-400 font-medium">Bot recommends similar in-stock items if the asked item isn't available</p>
              </div>
              <button 
                type="button"
                onClick={() => setBotSettings({...botSettings, suggestAlternatives: !botSettings.suggestAlternatives})}
                className={`w-11 h-6 rounded-full transition-colors duration-200 ease-in-out relative shrink-0 focus:outline-none ${botSettings.suggestAlternatives ? 'bg-[#00b4d8]' : 'bg-slate-200'}`}
              >
                <span className={`inline-block w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ease-in-out absolute top-1 left-1 ${botSettings.suggestAlternatives ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* Share box */}
          <div className="bg-[#00b4d8]/5 border border-[#00b4d8]/20 p-4 rounded-2xl flex items-center justify-between gap-4 shadow-sm">
            <div className="font-mono text-xs text-[#008ba8] break-all leading-relaxed select-all">
              wa.me/+919876543210?text=BOTIK%23zaraabayahouse
            </div>
            <button 
              onClick={handleCopyLink}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all ${
                copied 
                  ? 'bg-emerald-500 text-white shadow-md' 
                  : 'bg-white border border-slate-100 text-[#00b4d8] hover:bg-[#00b4d8]/5 shadow-sm'
              }`}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button 
            onClick={() => handleSave('bot')}
            className="bg-[#00b4d8] hover:bg-[#0096b4] text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md"
          >
            {saveStatus === 'bot' ? <Check size={16} /> : <Save size={16} />}
            {saveStatus === 'bot' ? 'Saved!' : 'Save changes'}
          </button>
        </div>
      </div>

      {/* Account Card */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center">
            <Lock size={20} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Account</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Current Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm transition-all text-slate-800"
              value={account.currentPassword}
              onChange={(e) => setAccount({...account, currentPassword: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">New Password</label>
            <input 
              type="password" 
              placeholder="New password"
              className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm transition-all text-slate-800 placeholder-slate-300"
              value={account.newPassword}
              onChange={(e) => setAccount({...account, newPassword: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Confirm Password</label>
            <input 
              type="password" 
              placeholder="Confirm password"
              className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm transition-all text-slate-800 placeholder-slate-300"
              value={account.confirmPassword}
              onChange={(e) => setAccount({...account, confirmPassword: e.target.value})}
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button 
            onClick={() => handleSave('account')}
            className="bg-[#00b4d8] hover:bg-[#0096b4] text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md"
          >
            {saveStatus === 'account' ? <Check size={16} /> : <Save size={16} />}
            {saveStatus === 'account' ? 'Saved!' : 'Save changes'}
          </button>
        </div>
      </div>

      {/* Danger Zone Card */}
      <div className="bg-rose-50/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-rose-200/70 shadow-[0_8px_30px_rgba(244,63,94,0.08)] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-rose-200/40">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-rose-900">Danger zone</h3>
            <p className="text-xs text-rose-400 font-medium">These actions affect your bot and shop. Proceed carefully.</p>
          </div>
        </div>

        <div className="space-y-4 divide-y divide-rose-100/20">
          {/* Action 1 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3">
            <div className="space-y-0.5">
              <h4 className="text-sm font-bold text-slate-800">Pause bot</h4>
              <p className="text-xs text-slate-400 font-medium">Stops the bot from replying. Your inventory stays intact.</p>
            </div>
            <button 
              onClick={() => setIsBotPaused(!isBotPaused)}
              className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                isBotPaused 
                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-100/50' 
                  : 'bg-white border border-rose-100 text-rose-500 hover:bg-rose-50'
              }`}
            >
              {isBotPaused ? <Play size={14} /> : <Pause size={14} />}
              {isBotPaused ? 'Resume bot' : 'Pause bot'}
            </button>
          </div>

          {/* Action 2 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
            <div className="space-y-0.5">
              <h4 className="text-sm font-bold text-slate-800">Close account</h4>
              <p className="text-xs text-slate-400 font-medium">Reach out to Botik to permanently delete your shop and data.</p>
            </div>
            <a 
              href="https://wa.me/+919876543210?text=I%20want%20to%20close%20my%20Botik%20account"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-slate-100 text-slate-600 hover:bg-slate-50 px-5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm shrink-0"
            >
              <MessageCircle size={14} />
              Contact Botik
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
