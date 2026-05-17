import React from 'react';
import { 
  User, 
  Phone, 
  Camera, 
  Save, 
  Trash2,
  ShieldAlert,
  Store,
  Sparkles
} from 'lucide-react';

const SettingsPage = ({ shopInfo }) => {
  if (!shopInfo) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500 mt-1">Manage your shop details and account preferences.</p>
      </header>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Shop Name</label>
            <div className="relative">
              <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="text" 
                defaultValue={shopInfo.name}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-lg outline-none focus:ring-2 focus:ring-[#00B4D8] text-sm font-semibold text-slate-800"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">WhatsApp Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="text" 
                defaultValue={shopInfo.whatsapp}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-lg outline-none focus:ring-2 focus:ring-[#00B4D8] text-sm font-semibold text-slate-800"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Instagram Username</label>
            <div className="relative">
              <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="text" 
                defaultValue="@botik_boutique"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-lg outline-none focus:ring-2 focus:ring-[#00B4D8] text-sm font-semibold text-slate-800"
              />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button className="bg-slate-900 text-white px-8 py-3 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-slate-800 transition-all shadow-sm">
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-rose-50 p-8 rounded-2xl border border-rose-100 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white text-rose-500 rounded-xl flex items-center justify-center border border-rose-100 shadow-sm">
            <ShieldAlert size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-rose-900">Danger Zone</h3>
            <p className="text-xs text-rose-500 font-medium uppercase tracking-widest mt-1">Irreversible Actions</p>
          </div>
        </div>
        
        <p className="text-sm text-rose-700/70 leading-relaxed">
          Deleting your account will remove all inventory, bot settings, and history. This cannot be undone.
        </p>

        <button className="bg-white text-rose-500 border border-rose-200 px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-rose-500 hover:text-white transition-all">
          <Trash2 size={16} />
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
