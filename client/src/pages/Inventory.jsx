import React, { useState, useEffect } from 'react';
import { Plus, Search, Package, Minus, Trash2, Filter, ImagePlus, Loader2, AlertCircle } from 'lucide-react';
import { get, post, patch, del } from '../lib/api';

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [form, setForm] = useState({ name: '', product_id: '', size: '', price: '', stock: {}, image: null, imageFile: null });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null); // id confirming delete
  const [search, setSearch] = useState('');

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    setLoading(true);
    setFetchError('');
    try {
      const data = await get('/api/inventory/items');
      setItems(data);
    } catch (err) {
      setFetchError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setForm({ ...form, image: URL.createObjectURL(file), imageFile: file });
  };

  const addItem = async (e) => {
    e.preventDefault();
    setFormError('');
    const sizesArr = form.size.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
    if (!form.name.trim()) { setFormError('Item name is required.'); return; }
    if (sizesArr.length === 0) { setFormError('At least one size is required.'); return; }

    const sizes = sizesArr.map(sz => ({ size: sz, stock: Number(form.stock[sz]) || 0 }));
    setSubmitting(true);
    try {
      const created = await post('/api/inventory/items', {
        name: form.name.trim(),
        product_id: form.product_id.trim() || null,
        price: Number(form.price) || 0,
        image_url: form.imageFile ? form.imageFile.name : null,
        sizes,
      });
      setItems(prev => [created, ...prev]);
      setForm({ name: '', product_id: '', size: '', price: '', stock: {}, image: null, imageFile: null });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const updateStock = async (itemId, sizeId, currentStock, delta) => {
    const newStock = Math.max(0, currentStock + delta);
    // Optimistic update
    setItems(prev => prev.map(item => item.id === itemId
      ? { ...item, sizes: item.sizes.map(s => s.id === sizeId ? { ...s, stock: newStock } : s) }
      : item
    ));
    try {
      await patch(`/api/inventory/items/${itemId}/sizes/${sizeId}`, { stock: newStock });
    } catch {
      // Revert on failure
      setItems(prev => prev.map(item => item.id === itemId
        ? { ...item, sizes: item.sizes.map(s => s.id === sizeId ? { ...s, stock: currentStock } : s) }
        : item
      ));
    }
  };

  const deleteItem = async (id) => {
    try {
      await del(`/api/inventory/items/${id}`);
      setItems(prev => prev.filter(item => item.id !== id));
      setDeletingId(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const filtered = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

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
            <input type="text" placeholder="Search items..." value={search} onChange={e => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white/80 backdrop-blur-xl border-2 border-white rounded-xl focus:ring-2 focus:ring-[#00B4D8] focus:border-transparent transition-all shadow-[0_4px_20px_rgba(0,180,216,0.05)] text-sm outline-none w-64" />
          </div>
        </div>
      </header>

      {/* Add Item Form */}
      <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)]">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Add New Item</h3>
        {formError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-xs font-bold flex items-center gap-2 border border-red-100">
            <AlertCircle size={14} />{formError}
          </div>
        )}
        <form onSubmit={addItem} className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:w-32 shrink-0">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Image</label>
            <label className="flex flex-col items-center justify-center w-full h-32 bg-white border-2 border-dashed border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-[#00B4D8] transition-all cursor-pointer overflow-hidden relative group shadow-sm">
              {form.image ? (
                <><img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><ImagePlus size={20} className="text-white" /></div></>
              ) : (
                <div className="flex flex-col items-center text-slate-400"><ImagePlus size={24} className="mb-2" /><span className="text-[10px] font-bold uppercase tracking-wider">Upload</span></div>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          </div>

          <div className="flex-1 flex flex-col md:flex-row gap-6 w-full items-start">
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Item Name</label>
              <input type="text" placeholder="e.g. Silk Saree" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm" />
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Product ID <span className="text-slate-400 font-normal">(Optional)</span></label>
              <input type="text" placeholder="e.g. P-101" value={form.product_id} onChange={e => setForm({...form, product_id: e.target.value})}
                className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm" />
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sizes</label>
              <input type="text" placeholder="e.g. S, M, L" value={form.size} onChange={e => setForm({...form, size: e.target.value})}
                className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm" />
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Price (₹)</label>
              <input type="number" min="0" placeholder="0.00" value={form.price} onChange={e => setForm({...form, price: e.target.value})}
                className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm" />
            </div>
            <div className="flex-[1.5] space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock</label>
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  {form.size.trim() === '' ? (
                    <input type="text" placeholder="Add sizes first" disabled className="w-full px-3 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm opacity-50 cursor-not-allowed shadow-sm" />
                  ) : (
                    <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                      {form.size.split(',').map(s => s.trim().toUpperCase()).filter(Boolean).map((sz, i) => (
                        <div key={`${sz}-${i}`} className="flex gap-3 items-center">
                          <span className="text-xs font-bold w-8 text-slate-400 shrink-0 text-right">{sz}</span>
                          <input type="number" min="0" placeholder="Qty" value={form.stock[sz] || ''}
                            onChange={e => setForm({...form, stock: {...form.stock, [sz]: e.target.value}})}
                            className="w-full px-3 py-2 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <button type="submit" disabled={submitting}
                  className={`w-12 h-[42px] bg-[#00b4d8] text-white rounded-xl font-bold flex items-center justify-center shrink-0 hover:bg-[#0096b4] transition-all shadow-md ${submitting ? 'opacity-70 cursor-not-allowed' : ''}`}>
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <Plus size={20} />}
                </button>
              </div>
            </div>
          </div>
        </form>
        <div className="mt-6 pt-5 border-t border-slate-100/60 flex items-center gap-2.5 text-slate-400">
          <div className="w-5 h-5 rounded-full bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center shrink-0"><span className="text-[10px] font-black italic">i</span></div>
          <p className="text-[11px] font-medium tracking-wide">Separate multiple sizes with commas (e.g. S, M, L).</p>
        </div>
      </div>

      {/* List */}
      {loading ? (
        <div className="flex flex-col gap-4">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white/60 rounded-3xl h-32 animate-pulse border-2 border-white" />
          ))}
        </div>
      ) : fetchError ? (
        <div className="p-6 rounded-3xl bg-rose-50 border border-rose-100 text-rose-600 text-sm font-semibold flex items-center gap-3">
          <AlertCircle size={18} />{fetchError}
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center text-slate-400">
          <Package size={40} className="mx-auto mb-3 opacity-30" />
          <p className="font-semibold">{search ? 'No items match your search.' : 'No items yet. Add your first item above!'}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((item) => {
            const totalStock = (item.sizes || []).reduce((a, s) => a + s.stock, 0);
            return (
              <div key={item.id} className="bg-white/80 backdrop-blur-2xl p-6 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] flex justify-between items-start gap-6 hover:shadow-[0_12px_40px_rgba(0,180,216,0.12)] transition-all">
                <div className="flex flex-col sm:flex-row gap-6 w-full">
                  <div className="w-24 h-24 shrink-0 bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex items-center justify-center">
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-extrabold text-[#00b4d8] text-2xl bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                        {item.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h4 className="font-bold text-slate-900 text-xl leading-tight">{item.name}</h4>
                      {item.product_id && (
                        <span className="px-2.5 py-1 rounded-lg bg-[#00b4d8]/8 text-[#0096b4] text-[11px] font-bold tracking-widest border border-[#00b4d8]/15 font-mono">
                          {item.product_id}
                        </span>
                      )}
                      <div className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                        totalStock === 0 ? 'bg-rose-50 text-rose-600 border-rose-100' :
                        totalStock <= 5 ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                        {totalStock === 0 ? 'Out of Stock' : totalStock <= 5 ? 'Low Stock' : 'In Stock'}
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-[#00b4d8]">₹{Number(item.price).toLocaleString('en-IN')}</p>

                    <div className="flex flex-wrap gap-3">
                      {(item.sizes || []).map(s => (
                        <div key={s.id} className="flex items-center gap-2 bg-slate-50/50 p-1.5 rounded-xl border border-slate-100">
                          <span className="text-xs font-bold text-slate-500 bg-white border border-slate-100 px-2 py-1 rounded-md shadow-sm min-w-[2.5rem] text-center">{s.size}</span>
                          <div className="flex items-center bg-white border border-slate-100 rounded-lg p-0.5 shadow-sm">
                            <button onClick={() => updateStock(item.id, s.id, s.stock, -1)} disabled={s.stock === 0}
                              className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-slate-50 text-slate-600 disabled:opacity-20 transition-all">
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-slate-800">{s.stock}</span>
                            <button onClick={() => updateStock(item.id, s.id, s.stock, 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-slate-50 text-slate-600 transition-all">
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Delete */}
                <div className="shrink-0 mt-1">
                  {deletingId === item.id ? (
                    <div className="flex items-center gap-2">
                      <button onClick={() => deleteItem(item.id)} className="text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 px-3 py-1.5 rounded-lg transition-all">Confirm</button>
                      <button onClick={() => setDeletingId(null)} className="text-xs font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-all">Cancel</button>
                    </div>
                  ) : (
                    <button onClick={() => setDeletingId(item.id)} className="text-slate-300 hover:text-rose-500 p-2 hover:bg-rose-50 rounded-xl transition-all">
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Inventory;
