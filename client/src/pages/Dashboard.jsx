import React from 'react';
import {
  Shirt,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  MessageSquare,
  AlertCircle,
  Activity,
  ChevronRight
} from 'lucide-react';

const Dashboard = ({ shopInfo }) => {
  const lowStockAlerts = [
    { id: 1, item: 'Green Silk Salwar', stock: '2 left', sizes: 'S, M', badgeColor: 'bg-amber-50 text-amber-600' },
    { id: 2, item: 'Ivory Kaftan Set', stock: '1 left', sizes: 'M', badgeColor: 'bg-amber-50 text-amber-600' },
    { id: 3, item: 'Blue Anarkali', stock: 'Sold out', sizes: 'L, XL', badgeColor: 'bg-rose-50 text-rose-600' },
    { id: 4, item: 'Rose Churidar', stock: '2 left', sizes: 'One size', badgeColor: 'bg-amber-50 text-amber-600' },
  ];

  const recentActivity = [
    { id: 1, item: 'Blue Anarkali in size S', status: 'available, replied', time: '2 min ago', dot: 'bg-emerald-500' },
    { id: 2, item: 'Blue Anarkali in size XL', status: 'out of stock, notified', time: '14 min ago', dot: 'bg-rose-500' },
    { id: 3, item: 'Ivory Kaftan Set', status: 'available, order details collected', time: '31 min ago', dot: 'bg-emerald-500' },
    { id: 4, item: 'Rose Churidar in size M', status: 'available, replied', time: '1 hr ago', dot: 'bg-emerald-500' },
    { id: 5, item: 'Green Silk Salwar in size XL', status: 'out of stock, notified', time: '2 hr ago', dot: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <header className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight flex items-center gap-2 leading-none mb-1">
            Good morning, {shopInfo.name} <span className="text-3xl"></span>
          </h2>
          <p className="text-slate-500 font-medium">Sunday, 17 May 2026</p>
        </div>

        <div className="bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/60 flex items-center gap-3 shadow-sm">
          <div className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </div>
          <span className="text-sm font-bold text-[#0cb4ce] leading-tight">Bot active</span>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white/80 backdrop-blur-2xl p-6 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
          <div className="flex items-center gap-3 mb-6">
            <Shirt size={20} className="text-slate-400" />
            <p className="text-sm font-semibold text-slate-500 leading-tight">Total items</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-800 mb-1">24</p>
            <p className="text-sm font-medium text-slate-400">across all sizes</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white/80 backdrop-blur-2xl p-6 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
          <div className="flex items-center gap-3 mb-6">
            <CheckCircle2 size={20} className="text-slate-400" />
            <p className="text-sm font-semibold text-slate-500 leading-tight">In stock</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-800 mb-1">18</p>
            <p className="text-sm font-medium text-[#10b981]">ready to ship</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white/80 backdrop-blur-2xl p-6 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle size={20} className="text-slate-400" />
            <p className="text-sm font-semibold text-slate-500 leading-tight">Low stock</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-800 mb-1">4</p>
            <p className="text-sm font-medium text-amber-500">1-2 pieces left</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white/80 backdrop-blur-2xl p-6 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
          <div className="flex items-center gap-3 mb-6">
            <XCircle size={20} className="text-slate-400" />
            <p className="text-sm font-semibold text-slate-500 leading-tight">Sold out</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-800 mb-1">2</p>
            <p className="text-sm font-medium text-rose-500">update or remove</p>
          </div>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Bot Status */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] flex flex-col justify-between">
          <div className="flex items-start justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4 text-[#0cb4ce]">
                <MessageSquare size={20} />
                <h3 className="text-base font-bold text-slate-800">Bot status</h3>
              </div>
              <p className="text-2xl font-bold text-slate-800 mb-1">WhatsApp bot</p>
              <p className="text-base font-medium text-slate-400">Last query: 12 mins ago</p>
            </div>
            {/* Toggle */}
            <div className="w-14 h-8 bg-[#0cb4ce] rounded-full relative p-1 mt-10">
              <div className="w-6 h-6 bg-white rounded-full shadow-sm absolute right-1"></div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-slate-100/50">
            <div>
              <p className="text-3xl font-bold text-slate-800 mb-2">34</p>
              <p className="text-[13px] font-medium text-slate-400 leading-tight">Queries today</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-800 mb-2">91%</p>
              <p className="text-[13px] font-medium text-slate-400 leading-tight">Resolved by bot</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-800 mb-2">~2s</p>
              <p className="text-[13px] font-medium text-slate-400 leading-tight">Avg reply time</p>
            </div>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="lg:col-span-3 bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
          <div className="flex items-center gap-2 mb-6 text-[#0cb4ce]">
            <AlertCircle size={20} />
            <h3 className="text-base font-bold text-slate-800">Low stock alerts</h3>
          </div>

          <div className="space-y-1">
            {lowStockAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors rounded-xl px-2 -mx-2">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`px-3 py-1.5 rounded-full text-xs font-bold w-20 text-center ${alert.badgeColor}`}>
                    {alert.stock}
                  </div>
                  <p className="text-[15px] font-bold text-slate-700">{alert.item}</p>
                </div>
                <div className="flex items-center gap-4 text-slate-400 font-medium">
                  <span className="text-[15px]">{alert.sizes}</span>
                  <ChevronRight size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
        <div className="flex items-center gap-2 mb-8 text-[#0cb4ce]">
          <Activity size={20} />
          <h3 className="text-base font-bold text-slate-800">Recent activity</h3>
        </div>

        <div className="space-y-8 relative">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4">
              <div className="mt-1.5 shrink-0">
                <div className={`w-2.5 h-2.5 rounded-full ${activity.dot}`}></div>
              </div>
              <div className="flex-1 flex justify-between items-start">
                <p className="text-[15px] font-bold text-slate-700 leading-snug max-w-xl">
                  Asked about {activity.item} <span className="text-slate-400 font-medium">— {activity.status}</span>
                </p>
                <p className="text-sm font-semibold text-slate-300 whitespace-nowrap shrink-0">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
