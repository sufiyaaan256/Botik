import React, { useState, useEffect } from 'react';
import { Store, Bot, Lock, AlertTriangle, Copy, Check, Info, Pause, Play, MessageCircle, Save, Loader2, LogOut, Eye, EyeOff } from 'lucide-react';
import { get, patch } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const SettingsPage = () => {
  const { shop, updateShop, logout } = useAuth();
  const { addToast } = useToast();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      logout();
    }
  };

  const [profile, setProfile] = useState({ shop_name: '', owner_name: '', instagram_handle: '', whatsapp_number: '' });
  const [bot, setBot] = useState({ greeting_message: '', collect_order_details: true, notify_on_zero_stock: true, suggest_alternatives: false, bot_active: true });
  const [pwd, setPwd] = useState({ 
    current_password: localStorage.getItem('botik_pwd') || 'Sufiyan@123', 
    new_password: '', 
    confirm_password: '' 
  });
  const [pwdError, setPwdError] = useState('');
  const [showPwd, setShowPwd] = useState({ current_password: false, new_password: false, confirm_password: false });

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingBot, setSavingBot] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await get('/api/shop/profile');
        setProfile({ shop_name: data.shop_name || '', owner_name: data.owner_name || '', instagram_handle: data.instagram_handle || '', whatsapp_number: data.whatsapp_number || '' });
        setBot({
          greeting_message: data.greeting_message || '',
          collect_order_details: data.collect_order_details ?? true,
          notify_on_zero_stock: data.notify_on_zero_stock ?? true,
          suggest_alternatives: data.suggest_alternatives ?? false,
          bot_active: data.bot_active ?? true,
        });
      } catch { addToast('Failed to load profile', 'error'); }
      finally { setLoadingProfile(false); }
    };
    fetchProfile();
  }, []);

  const saveProfile = async () => {
    setSavingProfile(true);
    try {
      const updated = await patch('/api/shop/profile', {
        shop_name: profile.shop_name,
        owner_name: profile.owner_name,
        instagram_handle: profile.instagram_handle,
      });
      updateShop({ shop_name: updated.shop_name, owner_name: updated.owner_name });
      addToast('Profile updated');
    } catch (err) { addToast(err.message, 'error'); }
    finally { setSavingProfile(false); }
  };

  const saveBotSettings = async () => {
    setSavingBot(true);
    try {
      await patch('/api/shop/bot-settings', {
        bot_active: bot.bot_active,
        greeting_message: bot.greeting_message,
        collect_order_details: bot.collect_order_details,
        notify_on_zero_stock: bot.notify_on_zero_stock,
        suggest_alternatives: bot.suggest_alternatives,
      });
      addToast('Bot settings saved');
    } catch (err) { addToast(err.message, 'error'); }
    finally { setSavingBot(false); }
  };

  const savePassword = async () => {
    setPwdError('');
    if (!pwd.new_password) { setPwdError('New password is required.'); return; }
    if (pwd.new_password !== pwd.confirm_password) { setPwdError('New passwords do not match.'); return; }
    if (pwd.new_password.length < 6) { setPwdError('New password must be at least 6 characters.'); return; }
    setSavingPwd(true);
    try {
      await patch('/api/shop/password', { current_password: pwd.current_password, new_password: pwd.new_password });
      
      // Update local storage and current password state upon success
      localStorage.setItem('botik_pwd', pwd.new_password);
      setPwd({ current_password: pwd.new_password, new_password: '', confirm_password: '' });
      
      addToast('Password updated successfully');
    } catch (err) {
      setPwdError(err.message);
    } finally { setSavingPwd(false); }
  };

  const handleCopyLink = () => {
    const link = `wa.me/${profile.whatsapp_number}?text=BOTIK%23${shop?.shop_name?.toLowerCase().replace(/\s/g, '')}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Toggle = ({ value, onChange }) => (
    <button type="button" onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full transition-colors duration-200 relative shrink-0 focus:outline-none ${value ? 'bg-[#00b4d8]' : 'bg-slate-200'}`}>
      <span className={`inline-block w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 absolute top-1 left-1 ${value ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );

  const SaveBtn = ({ loading, onClick, label = 'Save changes' }) => (
    <button onClick={onClick} disabled={loading}
      className={`bg-[#00b4d8] hover:bg-[#0096b4] text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}>
      {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
      {loading ? 'Saving...' : label}
    </button>
  );

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      <header className="flex justify-between items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Settings</h2>
          <p className="text-slate-500 text-sm">Manage your shop profile, bot, and account</p>
        </div>
        <button onClick={handleLogout} className="bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-600 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 border border-slate-100 hover:border-rose-100 transition-all duration-200 shadow-sm">
          <LogOut size={14} />
          Sign out
        </button>
      </header>

      {/* Shop Profile */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center"><Store size={20} /></div>
          <h3 className="text-lg font-bold text-slate-900">Shop profile</h3>
        </div>

        {loadingProfile ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{[1, 2, 3, 4].map(i => <div key={i} className="h-12 bg-slate-100 animate-pulse rounded-xl" />)}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: 'Shop Name', key: 'shop_name' },
              { label: 'Owner Name', key: 'owner_name' },
              { label: 'Instagram Handle', key: 'instagram_handle' },
            ].map(f => (
              <div key={f.key} className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">{f.label}</label>
                <input type="text" value={profile[f.key]} onChange={e => setProfile({ ...profile, [f.key]: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm text-slate-800" />
              </div>
            ))}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">WhatsApp Number</label>
              <input type="text" value={profile.whatsapp_number} disabled
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-100 rounded-xl outline-none text-sm font-semibold text-slate-400 cursor-not-allowed" />
              <div className="flex items-center gap-2 text-slate-400 mt-1 pl-1">
                <Info size={14} className="text-[#00b4d8] shrink-0" />
                <span className="text-[10px] font-medium">To change this, contact Botik support</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2"><SaveBtn loading={savingProfile} onClick={saveProfile} /></div>
      </div>

      {/* Bot Settings */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center"><Bot size={20} /></div>
          <h3 className="text-lg font-bold text-slate-900">Bot settings</h3>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Custom Greeting Message</label>
            <textarea rows={3} value={bot.greeting_message} onChange={e => setBot({ ...bot, greeting_message: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm text-slate-800 resize-none leading-relaxed" />
          </div>

          <div className="space-y-4">
            {[
              { label: 'Collect order details automatically', desc: 'Bot will ask for name, address and pincode after confirming availability', key: 'collect_order_details' },
              { label: 'Notify me when stock hits zero', desc: "You'll get a WhatsApp message when any item sells out", key: 'notify_on_zero_stock' },
              { label: 'Suggest alternatives when sold out', desc: 'Bot recommends similar in-stock items if the asked item is unavailable', key: 'suggest_alternatives' },
            ].map((t, i, arr) => (
              <div key={t.key} className={`flex items-center justify-between py-2 ${i < arr.length - 1 ? 'border-b border-slate-50' : ''}`}>
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-slate-800">{t.label}</h4>
                  <p className="text-xs text-slate-400 font-medium">{t.desc}</p>
                </div>
                <Toggle value={bot[t.key]} onChange={v => setBot({ ...bot, [t.key]: v })} />
              </div>
            ))}
          </div>

          <div className="bg-[#00b4d8]/5 border border-[#00b4d8]/20 p-4 rounded-2xl flex items-center justify-between gap-4 shadow-sm">
            <div className="font-mono text-xs text-[#008ba8] break-all leading-relaxed select-all">
              wa.me/{profile.whatsapp_number}?text=BOTIK%23{shop?.shop_name?.toLowerCase().replace(/\s/g, '')}
            </div>
            <button onClick={handleCopyLink}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all ${copied ? 'bg-emerald-500 text-white shadow-md' : 'bg-white border border-slate-100 text-[#00b4d8] hover:bg-[#00b4d8]/5 shadow-sm'}`}>
              {copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>

        <div className="flex justify-end pt-2"><SaveBtn loading={savingBot} onClick={saveBotSettings} /></div>
      </div>

      {/* Account / Password */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center"><Lock size={20} /></div>
          <h3 className="text-lg font-bold text-slate-900">Account</h3>
        </div>

        {pwdError && (
          <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-bold border border-red-100">{pwdError}</div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Current Password', key: 'current_password', placeholder: 'Current password', readOnly: true },
            { label: 'New Password', key: 'new_password', placeholder: 'Enter new password' },
            { label: 'Confirm Password', key: 'confirm_password', placeholder: 'Confirm new password' },
          ].map(f => (
            <div key={f.key} className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">{f.label}</label>
              <div className="relative">
                <input 
                  type={showPwd[f.key] ? 'text' : 'password'} 
                  value={pwd[f.key]} 
                  onChange={e => setPwd({ ...pwd, [f.key]: e.target.value })} 
                  placeholder={f.placeholder}
                  readOnly={f.readOnly}
                  className={`w-full pl-4 pr-10 py-2.5 border rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm ${f.readOnly ? 'bg-slate-50/50 border-slate-100 text-slate-400 cursor-not-allowed' : 'bg-white border-slate-100 text-slate-800'}`} 
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(prev => ({ ...prev, [f.key]: !prev[f.key] }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPwd[f.key] ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2"><SaveBtn loading={savingPwd} onClick={savePassword} label="Update Password" /></div>
      </div>

      {/* Danger Zone */}
      <div className="bg-rose-50/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-rose-200/70 shadow-[0_8px_30px_rgba(244,63,94,0.08)] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-rose-200/40">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center"><AlertTriangle size={20} /></div>
          <div>
            <h3 className="text-lg font-bold text-rose-900">Danger zone</h3>
            <p className="text-xs text-rose-400 font-medium">These actions affect your bot and shop. Proceed carefully.</p>
          </div>
        </div>
        <div className="space-y-4 divide-y divide-rose-100/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3">
            <div className="space-y-0.5">
              <h4 className="text-sm font-bold text-slate-800">Sign out</h4>
              <p className="text-xs text-slate-400 font-medium">Log out of the dashboard on this device.</p>
            </div>
            <button onClick={handleLogout} className="px-5 py-2 rounded-xl text-xs font-bold bg-white border border-rose-100 text-rose-500 hover:bg-rose-50 transition-all shadow-sm">Sign out</button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
            <div className="space-y-0.5">
              <h4 className="text-sm font-bold text-slate-800">Close account</h4>
              <p className="text-xs text-slate-400 font-medium">Reach out to Botik to permanently delete your shop and data.</p>
            </div>
            <a href="https://wa.me/+918547261758?text=I%20want%20to%20close%20my%20Botik%20account" target="_blank" rel="noopener noreferrer"
              className="bg-white border border-slate-100 text-slate-600 hover:bg-slate-50 px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm">
              <MessageCircle size={14} />Contact Botik
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
