import React, { useState } from 'react';
import { PlusCircle, ShoppingBag, Hash, IndianRupee, Ruler } from 'lucide-react';

const InventoryForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    sizes: '',
    price: '',
    stock: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.sizes || !formData.price || !formData.stock) return;
    
    onAdd({
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    });
    
    setFormData({ name: '', sizes: '', price: '', stock: '' });
  };

  const inputClasses = "w-full pl-12 pr-4 py-4 bg-[#FDFCF7] border border-[#F0EFE6] rounded-2xl focus:ring-2 focus:ring-[#C19A6B] focus:border-transparent transition-all font-medium text-[#1B3022] placeholder:text-gray-300 placeholder:font-black placeholder:uppercase placeholder:text-[9px] placeholder:tracking-widest";
  const labelClasses = "block text-[10px] font-black text-[#C19A6B] uppercase tracking-[0.25em] mb-3 ml-2";

  return (
    <div className="bg-white p-10 rounded-[2.5rem] border border-[#E5E1D3] shadow-sm mb-12">
      <div className="flex items-center gap-4 mb-10 border-b border-[#FDFCF7] pb-6">
        <div className="w-14 h-14 bg-[#1B3022] rounded-[1.2rem] flex items-center justify-center text-[#FDFCF7]">
          <ShoppingBag size={24} strokeWidth={1.5} />
        </div>
        <div>
          <h2 className="text-2xl font-serif font-black text-[#1B3022]">Add Piece</h2>
          <p className="text-[10px] font-black text-[#C19A6B] uppercase tracking-widest">New Collection Entry</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="relative">
          <label className={labelClasses}>Article Name</label>
          <div className="relative">
            <ShoppingBag className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E5E1D3]" size={18} />
            <input
              type="text"
              placeholder="e.g. Kerala Kasavu Saree"
              className={inputClasses}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative">
            <label className={labelClasses}>Sizes Available</label>
            <div className="relative">
              <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E5E1D3]" size={18} />
              <input
                type="text"
                placeholder="e.g. S, M, L"
                className={inputClasses}
                value={formData.sizes}
                onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <label className={labelClasses}>Price</label>
              <div className="relative">
                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E5E1D3]" size={18} />
                <input
                  type="number"
                  placeholder="0"
                  className={inputClasses}
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
            </div>

            <div className="relative">
              <label className={labelClasses}>Stock</label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E5E1D3]" size={18} />
                <input
                  type="number"
                  placeholder="Qty"
                  className={inputClasses}
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-[#1B3022] text-[#FDFCF7] px-10 py-5 rounded-[1.2rem] font-black uppercase tracking-[0.2em] text-[10px] hover:bg-[#2D4A36] transition-all active:scale-[0.98] flex items-center justify-center gap-3 shadow-xl shadow-[#1B3022]/10"
          >
            Add to Collection
          </button>
        </div>
      </form>
    </div>
  );
};

export default InventoryForm;
