import React from 'react';
import { Package, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

const SummaryBar = ({ inventory }) => {
  const totalItems = inventory.length;
  const inStock = inventory.filter(item => item.stock > 2).length;
  const lowStock = inventory.filter(item => item.stock > 0 && item.stock <= 2).length;
  const soldOut = inventory.filter(item => item.stock === 0).length;

  const stats = [
    { label: 'Total Pieces', value: totalItems, icon: Package, color: 'text-[#1B3022]', bg: 'bg-[#F0F4F1]' },
    { label: 'Available', value: inStock, icon: CheckCircle2, color: 'text-emerald-700', bg: 'bg-emerald-50' },
    { label: 'Running Out', value: lowStock, icon: AlertCircle, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Gone', value: soldOut, icon: XCircle, color: 'text-rose-700', bg: 'bg-rose-50' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white p-6 rounded-[2rem] border border-[#E5E1D3] shadow-sm transition-all hover:-translate-y-1">
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2.5 rounded-2xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={22} strokeWidth={1.5} />
            </div>
            <span className="text-3xl font-serif font-black tracking-tight text-[#1B3022]">{stat.value}</span>
          </div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default SummaryBar;
