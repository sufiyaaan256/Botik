import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Package, 
  Minus, 
  Trash2,
  Filter,
  ImagePlus,
  Image as ImageIcon
} from 'lucide-react';

const Inventory = () => {
  const [items, setItems] = useState([
    { id: 1, name: 'Silk Saree - Crimson', price: 3499, stock: { 'Free Size': 12 }, image: 'https://images.unsplash.com/photo-1583391733958-650fac5e150c?w=200&q=80' },
    { id: 2, name: 'Cotton Kurti', price: 1250, stock: { 'S': 2, 'M': 5, 'L': 0, 'XL': 1 }, image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=200&q=80' },
    { id: 3, name: 'Handloom Mundu', price: 950, stock: { 'Standard': 0 }, image: null },
    { id: 4, name: 'Linen Shirt', price: 1800, stock: { 'M': 10, 'L': 14, 'XL': 0 }, image: null },
  ]);

  const [form, setForm] = useState({ name: '', size: '', price: '', stock: {}, image: null });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: URL.createObjectURL(file) });
    }
  };

  const addItem = (e) => {
    e.preventDefault();
    if (!form.name || !form.size) return;
    
    const stockObj = {};
    const sizesArr = form.size.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
    sizesArr.forEach(s => {
      stockObj[s] = Number(form.stock[s]) || 0;
    });

    setItems([{ id: Date.now(), name: form.name, price: Number(form.price), stock: stockObj, image: form.image }, ...items]);
    setForm({ name: '', size: '', price: '', stock: {}, image: null });
  };

  const updateStock = (itemId, sizeName, delta) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        const currentStock = item.stock[sizeName] || 0;
        return {
          ...item,
          stock: {
            ...item.stock,
            [sizeName]: Math.max(0, currentStock + delta)
          }
        };
      }
      return item;
    }));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Inventory</h2>
          <p className="text-slate-500 mt-0.5 text-sm">Manage your shop items and stock levels.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search items..." 
              className="pl-10 pr-4 py-2 bg-white/80 backdrop-blur-xl border-2 border-white rounded-xl focus:ring-2 focus:ring-[#00B4D8] focus:border-transparent transition-all shadow-[0_4px_20px_rgba(0,180,216,0.05)] text-sm outline-none w-64"
            />
          </div>
          <button className="p-2.5 bg-white/80 backdrop-blur-xl border-2 border-white rounded-xl text-slate-400 hover:text-slate-600 shadow-[0_4px_20px_rgba(0,180,216,0.05)]">
            <Filter size={18} />
          </button>
        </div>
      </header>

      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Add New Item</h3>
        <form onSubmit={addItem} className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Image Upload */}
          <div className="w-full lg:w-32 shrink-0">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Image</label>
            <label className="flex flex-col items-center justify-center w-full h-32 bg-white border-2 border-dashed border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-[#00B4D8] transition-all cursor-pointer overflow-hidden relative group shadow-sm">
              {form.image ? (
                <>
                  <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <ImagePlus size={20} className="text-white" />
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center text-slate-400">
                  <ImagePlus size={24} className="mb-2" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Upload</span>
                </div>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          </div>

          <div className="flex-1 flex flex-col md:flex-row gap-6 w-full items-start">
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Item Name</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Silk Saree" 
                className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
              />
            </div>
            
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sizes</label>
              <input 
                type="text" 
                required
                placeholder="e.g. S, M, L" 
                className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm"
                value={form.size}
                onChange={(e) => setForm({...form, size: e.target.value})}
              />
            </div>
            
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Price (₹)</label>
              <input 
                type="number" 
                required
                min="0"
                placeholder="0.00" 
                className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm"
                value={form.price}
                onChange={(e) => setForm({...form, price: e.target.value})}
              />
            </div>
            
            <div className="flex-[1.5] space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock</label>
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  {form.size.trim() === '' ? (
                     <input type="text" placeholder="Add sizes" disabled className="w-full px-3 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium opacity-50 cursor-not-allowed shadow-sm" />
                  ) : (
                    <div className="max-h-48 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                      {form.size.split(',').map(s => s.trim().toUpperCase()).filter(Boolean).map((sz, index) => {
                        // Use a composite key in case there are duplicates while typing
                        const key = `${sz}-${index}`;
                        return (
                        <div key={key} className="flex gap-3 items-center">
                          <span className="text-xs font-bold w-8 text-slate-400 shrink-0 text-right">{sz}</span>
                          <input 
                            type="number" 
                            required
                            min="0"
                            placeholder="Qty" 
                            className="w-full px-3 py-2 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm"
                            value={form.stock[sz] || ''}
                            onChange={(e) => setForm({...form, stock: { ...form.stock, [sz]: e.target.value }})}
                          />
                        </div>
                      )})}
                    </div>
                  )}
                </div>
                
                <button 
                  type="submit"
                  className="w-12 h-[42px] bg-[#00b4d8] text-white rounded-xl font-bold flex items-center justify-center shrink-0 hover:bg-[#0096b4] transition-all shadow-md"
                  title="Add Item"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>
          </div>
        </form>
        <div className="mt-6 pt-5 border-t border-slate-100/60 flex items-center gap-2.5 text-slate-400">
          <div className="w-5 h-5 rounded-full bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center shrink-0">
            <span className="text-[10px] font-black italic">i</span>
          </div>
          <p className="text-[11px] font-medium tracking-wide">
            Separate multiple sizes with commas (e.g. S, M, L) to automatically generate individual stock fields.
          </p>
        </div>
      </div>

      {/* List */}
      <div className="flex flex-col gap-4">
        {items.map((item) => {
          const totalStock = Object.values(item.stock).reduce((a, b) => a + b, 0);
          return (
          <div 
            key={item.id} 
            className="bg-white/80 backdrop-blur-2xl p-6 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] flex justify-between items-start gap-6 hover:shadow-[0_12px_40px_rgba(0,180,216,0.12)] transition-all group"
          >
            {/* Left side: Info */}
            <div className="flex flex-col sm:flex-row gap-6 w-full">
              {/* Thumbnail */}
              <div className="w-24 h-24 shrink-0 bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex items-center justify-center relative">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center bg-gradient-to-br from-[#00b4d8]/5 to-[#cbf1f8]/20 w-full h-full">
                    <span className="font-extrabold text-[#00b4d8] text-2xl tracking-wider select-none bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-[0_4px_12px_rgba(0,180,216,0.08)] border border-slate-100">
                      {item.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col gap-3 flex-1">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <h4 className="font-bold text-slate-900 text-xl leading-tight">{item.name}</h4>
                    <div className={`whitespace-nowrap px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                      totalStock === 0 ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                      totalStock <= 5 ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                      'bg-emerald-50 text-emerald-600 border-emerald-100'
                    }`}>
                      {totalStock === 0 ? 'Out of Stock' : totalStock <= 5 ? 'Low Stock' : 'In Stock'}
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-[#00b4d8]">₹{item.price.toLocaleString('en-IN')}</p>
                </div>

                {/* Sizes Grid/List */}
                <div className="flex flex-wrap gap-3">
                   {Object.entries(item.stock).map(([sz, count]) => (
                     <div key={sz} className="flex items-center gap-2 bg-slate-50/50 p-1.5 rounded-xl border border-slate-100">
                       <span className="text-xs font-bold text-slate-500 bg-white border border-slate-100 px-2 py-1 rounded-md shadow-sm min-w-[2.5rem] text-center">{sz}</span>
                       <div className="flex items-center bg-white border border-slate-100 rounded-lg p-0.5 shadow-sm">
                         <button 
                           onClick={() => updateStock(item.id, sz, -1)}
                           className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-slate-50 text-slate-600 disabled:opacity-20 transition-all"
                           disabled={count === 0}
                         >
                           <Minus size={12} />
                         </button>
                         <span className="w-8 text-center text-xs font-bold text-slate-800">{count}</span>
                         <button 
                           onClick={() => updateStock(item.id, sz, 1)}
                           className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-slate-50 text-slate-600 transition-all"
                         >
                           <Plus size={12} />
                         </button>
                       </div>
                     </div>
                   ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <button 
              onClick={() => deleteItem(item.id)}
              className="text-slate-300 hover:text-rose-500 p-2 hover:bg-rose-50 rounded-xl transition-all shrink-0 mt-1"
            >
              <Trash2 size={20} />
            </button>
          </div>
        )})}
      </div>
    </div>
  );
};

export default Inventory;
