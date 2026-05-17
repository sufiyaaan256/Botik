import React from 'react';
import { Plus, Minus, Trash2, Tag, Layers } from 'lucide-react';

const InventoryCard = ({ item, onUpdateStock, onDelete }) => {
  const isLowStock = item.stock > 0 && item.stock <= 2;
  const isOutStock = item.stock === 0;

  return (
    <div className="bg-white rounded-[2rem] border border-[#E5E1D3] shadow-sm overflow-hidden transition-all hover:border-[#C19A6B] group">
      <div className="p-8">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1 pr-4">
            <h3 className="font-serif text-2xl font-black text-[#1B3022] leading-tight mb-2">{item.name}</h3>
            <div className="flex items-center gap-2">
              <Tag size={12} className="text-[#C19A6B]" />
              <span className="text-sm font-bold text-[#C19A6B] tracking-tight">₹{item.price.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <div className={`shrink-0 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em] border ${
            isOutStock ? 'bg-rose-50 text-rose-700 border-rose-100' : 
            isLowStock ? 'bg-amber-50 text-amber-700 border-amber-100' : 
            'bg-[#F0F4F1] text-[#1B3022] border-[#D1D8D2]'
          }`}>
            {isOutStock ? 'Sold Out' : isLowStock ? 'Low Stock' : 'In Stock'}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-8 px-4 py-2 bg-[#FDFCF7] rounded-xl border border-[#F0EFE6] inline-flex">
          <Layers size={14} className="text-gray-400" />
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">{item.sizes}</p>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-[#F0EFE6]">
          <div className="flex items-center bg-[#FDFCF7] rounded-2xl p-1.5 border border-[#F0EFE6]">
            <button
              onClick={() => onUpdateStock(item.id, item.stock - 1)}
              disabled={item.stock === 0}
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white hover:shadow-sm disabled:opacity-20 transition-all text-[#1B3022]"
            >
              <Minus size={18} />
            </button>
            <span className="w-14 text-center font-serif font-black text-2xl text-[#1B3022]">{item.stock}</span>
            <button
              onClick={() => onUpdateStock(item.id, item.stock + 1)}
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white hover:shadow-sm transition-all text-[#1B3022]"
            >
              <Plus size={18} />
            </button>
          </div>
          
          <button
            onClick={() => onDelete(item.id)}
            className="w-11 h-11 flex items-center justify-center rounded-2xl text-gray-300 hover:text-rose-600 hover:bg-rose-50 transition-all border border-transparent hover:border-rose-100"
          >
            <Trash2 size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default InventoryCard;
