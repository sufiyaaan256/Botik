import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Package, 
  Minus, 
  Trash2,
  Filter
} from 'lucide-react';

const Inventory = () => {
  const [items, setItems] = useState([
    { id: 1, name: 'Silk Saree - Crimson', size: 'Free Size', price: 3499, stock: 12 },
    { id: 2, name: 'Cotton Kurti', size: 'S, M, L, XL', price: 1250, stock: 2 },
    { id: 3, name: 'Handloom Mundu', size: 'Standard', price: 950, stock: 0 },
    { id: 4, name: 'Linen Shirt', size: 'M, L, XL', price: 1800, stock: 24 },
  ]);

  const [form, setForm] = useState({ name: '', size: '', price: '', stock: '' });

  const addItem = (e) => {
    e.preventDefault();
    if (!form.name) return;
    setItems([{ ...form, id: Date.now(), price: Number(form.price), stock: Number(form.stock) }, ...items]);
    setForm({ name: '', size: '', price: '', stock: '' });
  };

  const updateStock = (id, delta) => {
    setItems(items.map(item => item.id === id ? { ...item, stock: Math.max(0, item.stock + delta) } : item));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Inventory</h2>
          <p className="text-slate-500 mt-1">Manage your shop items and stock levels.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search items..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#00B4D8] focus:border-transparent transition-all shadow-sm text-sm outline-none w-64"
            />
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-slate-600">
            <Filter size={20} />
          </button>
        </div>
      </header>

      {/* Add Form */}
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Add New Item</h3>
        <form onSubmit={addItem} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Item Name</label>
            <input 
              type="text" 
              placeholder="e.g. Silk Saree" 
              className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium"
              value={form.name}
              onChange={(e) => setForm({...form, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sizes</label>
            <input 
              type="text" 
              placeholder="e.g. S, M, L" 
              className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium"
              value={form.size}
              onChange={(e) => setForm({...form, size: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Price (₹)</label>
            <input 
              type="number" 
              placeholder="0.00" 
              className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium"
              value={form.price}
              onChange={(e) => setForm({...form, price: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock</label>
            <div className="flex gap-3">
              <input 
                type="number" 
                placeholder="0" 
                className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium"
                value={form.stock}
                onChange={(e) => setForm({...form, stock: e.target.value})}
              />
              <button 
                type="submit"
                className="bg-slate-900 text-white px-5 rounded-lg font-bold flex items-center justify-center shrink-0 hover:bg-slate-800 transition-all shadow-sm"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <div 
            key={item.id} 
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                  item.stock === 0 ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                  item.stock <= 5 ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                  'bg-emerald-50 text-emerald-600 border-emerald-100'
                }`}>
                  {item.stock === 0 ? 'Out of Stock' : item.stock <= 5 ? 'Low Stock' : 'In Stock'}
                </div>
                <button 
                  onClick={() => deleteItem(item.id)}
                  className="text-slate-200 hover:text-rose-500 p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <h4 className="font-bold text-slate-900 text-lg leading-tight mb-2">{item.name}</h4>
              <p className="text-xs text-slate-400 font-medium mb-4">{item.size}</p>
              <p className="text-2xl font-bold text-slate-900 mb-6">₹{item.price.toLocaleString('en-IN')}</p>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-auto">
              <div className="flex items-center bg-slate-50 rounded-lg p-1">
                <button 
                  onClick={() => updateStock(item.id, -1)}
                  className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white text-slate-600 disabled:opacity-20"
                  disabled={item.stock === 0}
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center font-bold text-slate-800">{item.stock}</span>
                <button 
                  onClick={() => updateStock(item.id, 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white text-slate-600"
                >
                  <Plus size={14} />
                </button>
              </div>
              <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                <Package size={16} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Inventory;
