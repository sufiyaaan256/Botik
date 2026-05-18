import React, { useState, useEffect } from 'react';
import { ShoppingBag, CheckCircle2, AlertTriangle, XCircle, MessageSquare, AlertCircle, Activity, ChevronRight, Loader2 } from 'lucide-react';
import { get, patch } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { shop } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [botActive, setBotActive] = useState(shop?.bot_active ?? true);
  const [togglingBot, setTogglingBot] = useState(false);

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await get('/api/inventory/items');
        setItems(data);
      } catch { /* silent */ }
      finally { setLoading(false); }
    };
    fetchItems();
  }, []);

  // Derive stats from real data
  const totalItems = items.length;
  const getItemTotalStock = (item) => (item.sizes || []).reduce((sum, s) => sum + Number(s.stock || 0), 0);

  const inStock = items.filter(i => getItemTotalStock(i) > 5).length;
  const lowStock = items.filter(i => {
    const tot = getItemTotalStock(i);
    return tot > 0 && tot <= 5;
  }).length;
  const soldOut = items.filter(i => getItemTotalStock(i) === 0).length;

  const alertItems = items.filter(i =>
    (i.sizes || []).some(s => Number(s.stock || 0) <= 2)
  ).slice(0, 5);

  const handleBotToggle = async () => {
    const newVal = !botActive;
    setBotActive(newVal);
    setTogglingBot(true);
    try {
      await patch('/api/shop/bot-settings', { bot_active: newVal });
    } catch {
      setBotActive(!newVal); // revert
    } finally {
      setTogglingBot(false);
    }
  };

  const recentActivity = [
    { id: 1, item: 'Blue Anarkali in size S', status: 'available, replied', time: '2 min ago', dot: 'bg-emerald-500' },
    { id: 2, item: 'Blue Anarkali in size XL', status: 'out of stock, notified', time: '14 min ago', dot: 'bg-rose-500' },
    { id: 3, item: 'Ivory Kaftan Set', status: 'available, order collected', time: '31 min ago', dot: 'bg-emerald-500' },
  ];

  const StatCard = ({ icon: Icon, label, value, sub, subColor }) => (
    <div className="bg-white/80 backdrop-blur-2xl p-6 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
      <div className="flex items-center gap-3 mb-6">
        <Icon size={20} className="text-slate-400" />
        <p className="text-sm font-semibold text-slate-500">{label}</p>
      </div>
      <div>
        {loading ? <div className="h-10 w-16 bg-slate-100 animate-pulse rounded-xl mb-1" /> : <p className="text-4xl font-bold text-slate-800 mb-1">{value}</p>}
        <p className={`text-sm font-medium ${subColor}`}>{sub}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight leading-none mb-1">
            Good morning, {shop?.shop_name || 'there'} 👋
          </h2>
          <p className="text-slate-500 font-medium">{today}</p>
        </div>

        <button
          onClick={handleBotToggle}
          disabled={togglingBot}
          className={`px-4 py-2 rounded-full border flex items-center gap-3 shadow-sm transition-all ${botActive ? 'bg-white/50 backdrop-blur-md border-white/60' : 'bg-slate-100 border-slate-200'}`}>
          <div className="relative flex h-2.5 w-2.5 shrink-0">
            {botActive && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />}
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${botActive ? 'bg-emerald-500' : 'bg-slate-400'}`} />
          </div>
          <span className={`text-sm font-bold ${botActive ? 'text-[#0cb4ce]' : 'text-slate-400'}`}>
            {togglingBot ? 'Updating...' : botActive ? 'Bot active' : 'Bot paused'}
          </span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={ShoppingBag} label="Total items" value={totalItems} sub="across all sizes" subColor="text-slate-400" />
        <StatCard icon={CheckCircle2} label="In stock" value={inStock} sub="ready to ship" subColor="text-[#10b981]" />
        <StatCard icon={AlertTriangle} label="Low stock" value={lowStock} sub="5 or fewer left" subColor="text-amber-500" />
        <StatCard icon={XCircle} label="Sold out" value={soldOut} sub="update or remove" subColor="text-rose-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Bot Status Card */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] flex flex-col justify-between">
          <div className="flex items-start justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4 text-[#0cb4ce]">
                <MessageSquare size={20} />
                <h3 className="text-base font-bold text-slate-800">Bot status</h3>
              </div>
              <p className="text-2xl font-bold text-slate-800 mb-1">WhatsApp bot</p>
              <p className="text-base font-medium text-slate-400">{botActive ? 'Active & responding' : 'Paused'}</p>
            </div>
            <button onClick={handleBotToggle} disabled={togglingBot}
              className={`w-14 h-8 rounded-full relative p-1 transition-colors mt-10 ${botActive ? 'bg-[#0cb4ce]' : 'bg-slate-300'}`}>
              <div className={`w-6 h-6 bg-white rounded-full shadow-sm absolute top-1 transition-all ${botActive ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-slate-100/50">
            <div><p className="text-3xl font-bold text-slate-800 mb-2">—</p><p className="text-[13px] font-medium text-slate-400">Queries today</p></div>
            <div><p className="text-3xl font-bold text-slate-800 mb-2">—</p><p className="text-[13px] font-medium text-slate-400">Resolved by bot</p></div>
            <div><p className="text-3xl font-bold text-slate-800 mb-2">~2s</p><p className="text-[13px] font-medium text-slate-400">Avg reply time</p></div>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="lg:col-span-3 bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
          <div className="flex items-center gap-2 mb-6 text-[#0cb4ce]">
            <AlertCircle size={20} />
            <h3 className="text-base font-bold text-slate-800">Low stock alerts</h3>
          </div>

          {loading ? (
            <div className="space-y-3">{[1,2,3].map(i=><div key={i} className="h-12 bg-slate-100 animate-pulse rounded-xl"/>)}</div>
          ) : alertItems.length === 0 ? (
            <p className="text-slate-400 text-sm font-semibold py-8 text-center">All items are well stocked 🎉</p>
          ) : (
            <div className="space-y-1">
              {alertItems.map(item => {
                const minStock = Math.min(...(item.sizes||[]).map(s=>s.stock));
                const soldOutSizes = (item.sizes||[]).filter(s=>s.stock===0).map(s=>s.size);
                const lowSizes = (item.sizes||[]).filter(s=>s.stock>0&&s.stock<=2).map(s=>s.size);
                const isSoldOut = (item.sizes||[]).every(s=>s.stock===0);
                return (
                  <Link to="/dashboard/inventory" key={item.id}
                    className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors rounded-xl px-2 -mx-2">
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`px-3 py-1.5 rounded-full text-xs font-bold w-24 text-center ${isSoldOut ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>
                        {isSoldOut ? 'Sold out' : `${minStock} left`}
                      </div>
                      <p className="text-[15px] font-bold text-slate-700">{item.name}</p>
                    </div>
                    <div className="flex items-center gap-4 text-slate-400 font-medium">
                      <span className="text-[15px]">{[...soldOutSizes,...lowSizes].join(', ')}</span>
                      <ChevronRight size={18} />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
        <div className="flex items-center gap-2 mb-8 text-[#0cb4ce]">
          <Activity size={20} />
          <h3 className="text-base font-bold text-slate-800">Recent activity <span className="text-xs text-slate-400 font-normal ml-1">(sample — live data with WhatsApp integration)</span></h3>
        </div>
        <div className="space-y-8">
          {recentActivity.map(a => (
            <div key={a.id} className="flex items-start gap-4">
              <div className="mt-1.5 shrink-0"><div className={`w-2.5 h-2.5 rounded-full ${a.dot}`} /></div>
              <div className="flex-1 flex justify-between items-start">
                <p className="text-[15px] font-bold text-slate-700">Asked about {a.item} <span className="text-slate-400 font-medium">— {a.status}</span></p>
                <p className="text-sm font-semibold text-slate-300 whitespace-nowrap shrink-0">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
