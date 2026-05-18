import React, { useState, useEffect } from 'react';
import { Plus, Search, Package, Minus, Trash2, Filter, ImagePlus, Loader2, AlertCircle, X, ChevronDown, Pencil } from 'lucide-react';
import { get, post, patch, put, del } from '../lib/api';

// ─────────────────────────────────────────
// StackedImageDeck Component
// Renders multiple images stacked in 3D deck space with tap-to-cycle
// ─────────────────────────────────────────
const StackedImageDeck = ({ images, name, isPreview = false }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Reset index if image list changes (e.g. during uploads or removals)
    setIndex(0);
  }, [images?.length]);

  if (!images || images.length === 0) {
    return (
      <span className="font-extrabold text-[#00b4d8] text-2xl bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }

  const cycleImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % images.length);
  };

  const deckSize = isPreview ? 'w-full h-full' : 'w-24 h-24';

  return (
    <div 
      onClick={cycleImage}
      className={`relative ${deckSize} cursor-pointer select-none shrink-0`}
    >
      {images.map((img, idx) => {
        const offset = (idx - index + images.length) % images.length;
        if (offset > 2) return null; // Display max of 3 stack layers

        const scale = 1 - offset * 0.08;
        const translate = offset * 6; // Stack offset down
        const zIndex = 10 - offset;
        const opacity = 1 - offset * 0.25;

        return (
          <img
            key={img}
            src={img}
            alt={`${name} ${idx + 1}`}
            style={{
              transform: `translateY(${translate}px) scale(${scale})`,
              zIndex: zIndex,
              opacity: opacity,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            className="absolute inset-0 w-full h-full object-cover rounded-2xl border border-slate-100/60 shadow-md"
          />
        );
      })}

      {/* Slide Index / Total Badge */}
      {images.length > 1 && (
        <span className="absolute top-2.5 right-2.5 bg-black/75 backdrop-blur-md text-white text-[9px] font-black px-1.5 py-0.5 rounded-full z-20 pointer-events-none tracking-wider shadow-sm">
          {index + 1}/{images.length}
        </span>
      )}
    </div>
  );
};

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [form, setForm] = useState({ name: '', product_id: '', size: '', price: '', stock: {}, images: [] });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null); // id confirming delete
  const [search, setSearch] = useState('');
  const [statusFilters, setStatusFilters] = useState([]); // Array: 'IN_STOCK', 'LOW_STOCK', 'OUT_OF_STOCK'
  const [sizeFilters, setSizeFilters] = useState([]); // Array of selected sizes
  const [showFilters, setShowFilters] = useState(false);

  // Edit item states
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', product_id: '', price: '', size: '', stock: {}, images: [] });
  const [editError, setEditError] = useState('');
  const [editSubmitting, setEditSubmitting] = useState(false);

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

  const handleStartEdit = (item) => {
    const sizesStr = (item.sizes || []).map(s => s.size).join(', ');
    const stockObj = {};
    (item.sizes || []).forEach(s => {
      stockObj[s.size] = s.stock;
    });

    setEditingItem(item);
    setEditForm({
      name: item.name,
      product_id: item.product_id || '',
      price: item.price,
      images: item.image_url ? item.image_url.split(',') : [],
      size: sizesStr,
      stock: stockObj
    });
    setEditError('');
  };

  const handleEditImageChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setEditSubmitting(true);
    setEditError('');
    try {
      const compressionPromises = files.map(file => compressImage(file));
      const compressedB64List = await Promise.all(compressionPromises);
      
      setEditForm(prev => ({
        ...prev,
        images: [...prev.images, ...compressedB64List].slice(0, 10)
      }));
    } catch (err) {
      setEditError('Failed to process one or more images. Please verify your files.');
    } finally {
      setEditSubmitting(false);
    }
  };

  const saveItemEdit = async (e) => {
    e.preventDefault();
    setEditError('');
    const sizesArr = editForm.size.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
    if (!editForm.name.trim()) { setEditError('Item name is required.'); return; }
    if (sizesArr.length === 0) { setEditError('At least one size is required.'); return; }

    const sizes = sizesArr.map(sz => ({ size: sz, stock: Number(editForm.stock[sz]) || 0 }));
    setEditSubmitting(true);
    try {
      // 1. Separate base64 uploads from existing public URLs
      const base64Images = editForm.images.filter(img => img.startsWith('data:image'));
      const existingUrls = editForm.images.filter(img => img.startsWith('http'));

      let finalUrls = [...existingUrls];

      // 2. Upload any new base64 images if present
      if (base64Images.length > 0) {
        const uploadRes = await post('/api/inventory/upload', { images: base64Images });
        if (uploadRes && uploadRes.urls && uploadRes.urls.length > 0) {
          finalUrls = [...finalUrls, ...uploadRes.urls];
        }
      }

      // 3. Save details via PUT endpoint
      const updated = await put(`/api/inventory/items/${editingItem.id}`, {
        name: editForm.name.trim(),
        product_id: editForm.product_id.trim() || null,
        price: Number(editForm.price) || 0,
        image_url: finalUrls.length > 0 ? finalUrls.join(',') : null,
        sizes
      });

      // Update in local items list state
      setItems(prev => prev.map(item => item.id === editingItem.id ? updated : item));
      setEditingItem(null);
    } catch (err) {
      setEditError(err.message || 'Failed to save item changes.');
    } finally {
      setEditSubmitting(false);
    }
  };

  // Client-side image compressor for superfast mobile uploads
  const compressImage = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Max bounding dimension
          const MAX_SIZE = 1200;
          if (width > height) {
            if (width > MAX_SIZE) {
              height *= MAX_SIZE / width;
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width *= MAX_SIZE / height;
              height = MAX_SIZE;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          // Export at 70% quality for optimal visual-size ratio
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };
        img.onerror = () => reject(new Error('Invalid image file'));
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
    });
  };

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setSubmitting(true);
    setFormError('');
    try {
      const compressionPromises = files.map(file => compressImage(file));
      const compressedB64List = await Promise.all(compressionPromises);
      
      setForm(prev => ({
        ...prev,
        images: [...prev.images, ...compressedB64List].slice(0, 10) // Allow max 10 images
      }));
    } catch (err) {
      setFormError('Failed to process one or more images. Please verify your files.');
    } finally {
      setSubmitting(false);
    }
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
      let finalImageUrl = null;

      // 1. Upload compressed images to Supabase via backend if present
      if (form.images && form.images.length > 0) {
        const uploadRes = await post('/api/inventory/upload', { images: form.images });
        if (uploadRes && uploadRes.urls && uploadRes.urls.length > 0) {
          finalImageUrl = uploadRes.urls.join(',');
        }
      }

      // 2. Create the item record
      const created = await post('/api/inventory/items', {
        name: form.name.trim(),
        product_id: form.product_id.trim() || null,
        price: Number(form.price) || 0,
        image_url: finalImageUrl,
        sizes,
      });

      setItems(prev => [created, ...prev]);
      setForm({ name: '', product_id: '', size: '', price: '', stock: {}, images: [] });
    } catch (err) {
      setFormError(err.message || 'Failed to create item');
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

  const availableSizes = Array.from(
    new Set(
      items.flatMap(item => (item.sizes || []).map(s => s.size.trim().toUpperCase()))
    )
  ).sort();

  const filtered = items.filter(i => {
    // 1. Search Query Match
    const nameStr = (i.name || '').toLowerCase();
    const idStr = (i.product_id || '').toLowerCase();
    const query = search.toLowerCase();
    const matchesSearch = nameStr.includes(query) || idStr.includes(query);

    // 2. Status Filter Match
    const totalStock = (i.sizes || []).reduce((a, s) => a + Number(s.stock || 0), 0);
    let matchesStatus = true;
    if (statusFilters.length > 0) {
      let itemStatus = 'OUT_OF_STOCK';
      if (totalStock > 5) {
        itemStatus = 'IN_STOCK';
      } else if (totalStock > 0 && totalStock <= 5) {
        itemStatus = 'LOW_STOCK';
      }
      matchesStatus = statusFilters.includes(itemStatus);
    }

    // 3. Size Filter Match
    let matchesSize = true;
    if (sizeFilters.length > 0) {
      matchesSize = (i.sizes || []).some(s => sizeFilters.includes(s.size.trim().toUpperCase()));
    }

    return matchesSearch && matchesStatus && matchesSize;
  });

  const toggleStatusFilter = (id) => {
    setStatusFilters(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleSizeFilter = (sz) => {
    setSizeFilters(prev => 
      prev.includes(sz) ? prev.filter(x => x !== sz) : [...prev, sz]
    );
  };

  const hasActiveFilters = statusFilters.length > 0 || sizeFilters.length > 0;

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Inventory</h2>
          <p className="text-slate-500 mt-0.5 text-sm">Manage your shop items and stock levels.</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Search Input with X mark */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search name or ID..." 
              value={search} 
              onChange={e => setSearch(e.target.value)}
              className="pl-10 pr-9 py-2 bg-white/80 backdrop-blur-xl border-2 border-white rounded-xl focus:ring-2 focus:ring-[#00B4D8] focus:border-transparent transition-all shadow-[0_4px_20px_rgba(0,180,216,0.05)] text-sm outline-none w-60 font-semibold text-slate-800" 
            />
            {search && (
              <button 
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-0.5 rounded-md hover:bg-slate-100/50"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filter Popover Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2 bg-white hover:bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-sm ${
                hasActiveFilters
                  ? 'border-[#00b4d8]/40 bg-[#00b4d8]/5 text-[#00b4d8] hover:bg-[#00b4d8]/10'
                  : 'text-slate-600'
              }`}
            >
              <Filter size={14} />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-5 h-5 bg-[#00b4d8] text-white rounded-full flex items-center justify-center text-[10px] font-black shrink-0 shadow-sm border border-white">
                  {statusFilters.length + sizeFilters.length}
                </span>
              )}
              <ChevronDown size={14} className={`opacity-60 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {/* Floating Filter Card */}
            {showFilters && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowFilters(false)} />
                <div className="absolute right-0 mt-2 w-72 bg-white/95 backdrop-blur-2xl border border-slate-100/80 rounded-2xl shadow-[0_12px_40px_rgba(0,180,216,0.12)] p-4 z-20 space-y-4 animate-in fade-in slide-in-from-top-2 duration-150">
                  
                  {/* Stock Status */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-sans">Stock status (Multi-Select)</span>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => setStatusFilters([])}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-left transition-all ${
                          statusFilters.length === 0
                            ? 'bg-[#00b4d8]/10 text-[#008ba8]'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        All Statuses
                      </button>
                      {[
                        { id: 'IN_STOCK', label: 'In Stock' },
                        { id: 'LOW_STOCK', label: 'Low Stock' },
                        { id: 'OUT_OF_STOCK', label: 'Out of Stock' }
                      ].map(tab => {
                        const active = statusFilters.includes(tab.id);
                        return (
                          <button
                            key={tab.id}
                            onClick={() => toggleStatusFilter(tab.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-left transition-all flex items-center justify-between ${
                              active
                                ? 'bg-[#00b4d8] text-white shadow-sm'
                                : 'text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <span>{tab.label}</span>
                            {active && <span className="text-[8px] bg-white/20 px-1 rounded">✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Size Filter */}
                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-sans">Available Sizes (Multi-Select)</span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        onClick={() => setSizeFilters([])}
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all ${
                          sizeFilters.length === 0
                            ? 'bg-[#00b4d8] text-white shadow-sm'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                        }`}
                      >
                        All Sizes
                      </button>
                      {availableSizes.map(sz => {
                        const active = sizeFilters.includes(sz);
                        return (
                          <button
                            key={sz}
                            onClick={() => toggleSizeFilter(sz)}
                            className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all flex items-center gap-1 ${
                              active
                                ? 'bg-[#00b4d8] text-white shadow-sm'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                            }`}
                          >
                            <span>{sz}</span>
                            {active && <span className="opacity-80 text-[8px]">✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Reset Actions */}
                  {hasActiveFilters && (
                    <div className="pt-2 border-t border-slate-100 flex justify-end">
                      <button
                        onClick={() => {
                          setStatusFilters([]);
                          setSizeFilters([]);
                          setShowFilters(false);
                        }}
                        className="text-[10px] font-bold text-slate-400 hover:text-rose-500 transition-colors uppercase tracking-wider"
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}

                </div>
              </>
            )}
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
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Images ({form.images.length}/10)</label>
            <div className="relative w-full h-32 flex flex-col items-center justify-center">
              {form.images.length > 0 ? (
                <div className="relative w-full h-full rounded-2xl overflow-visible flex items-center justify-center">
                  <StackedImageDeck images={form.images} name="Preview" isPreview={true} />
                  
                  {/* Add more images button */}
                  <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#00b4d8] hover:bg-[#0096b4] text-white rounded-full flex items-center justify-center shadow-md cursor-pointer transition-all hover:scale-105 z-30">
                    <Plus size={16} />
                    <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageChange} />
                  </label>

                  {/* Reset all images */}
                  <button
                    type="button"
                    onClick={() => setForm(prev => ({ ...prev, images: [] }))}
                    className="absolute -top-2 -left-2 w-7 h-7 bg-rose-500 hover:bg-rose-600 text-white rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105 z-30"
                    title="Clear all images"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-full bg-white border-2 border-dashed border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-[#00B4D8] transition-all cursor-pointer overflow-hidden relative group shadow-sm">
                  <div className="flex flex-col items-center text-slate-400">
                    <ImagePlus size={24} className="mb-2" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Upload</span>
                  </div>
                  <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageChange} />
                </label>
              )}
            </div>

            {/* Interactive Thumbnail tray */}
            {form.images.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-4 max-h-24 overflow-y-auto justify-center bg-slate-50/50 p-1.5 rounded-xl border border-slate-100/50">
                {form.images.map((img, idx) => (
                  <div key={idx} className="relative w-8 h-8 rounded-lg border border-slate-200 overflow-hidden shadow-sm shrink-0 group">
                    <img src={img} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                      className="absolute inset-0 bg-rose-600/80 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                    >
                      <X size={12} className="stroke-[3px]" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex-1 flex flex-col gap-6 w-full">
            {/* Row 1: Name and Product ID */}
            <div className="flex flex-col md:flex-row gap-6 w-full">
              <div className="flex-[2] space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Item Name</label>
                <input type="text" placeholder="e.g. Silk Saree" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm" />
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Product ID</label>
                <input type="text" placeholder="e.g. P-101" value={form.product_id} onChange={e => setForm({...form, product_id: e.target.value})}
                  className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-medium shadow-sm" />
              </div>
            </div>

            {/* Row 2: Sizes, Price, Stock */}
            <div className="flex flex-col md:flex-row gap-6 w-full items-start">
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
          <p className="font-semibold">{search || hasActiveFilters ? 'No items match your search or filter criteria.' : 'No items yet. Add your first item above!'}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((item) => {
            const totalStock = (item.sizes || []).reduce((a, s) => a + Number(s.stock || 0), 0);
            return (
              <div key={item.id} className="bg-white/80 backdrop-blur-2xl p-6 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgba(0,180,216,0.08)] flex justify-between items-start gap-6 hover:shadow-[0_12px_40px_rgba(0,180,216,0.12)] transition-all">
                <div className="flex flex-col sm:flex-row gap-6 w-full">
                  <div className="w-24 h-24 shrink-0 bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-100 rounded-2xl overflow-visible shadow-sm flex items-center justify-center">
                    <StackedImageDeck 
                      images={item.image_url ? item.image_url.split(',') : []} 
                      name={item.name} 
                    />
                  </div>

                  <div className="flex flex-col gap-3 flex-1">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h4 className="font-bold text-slate-900 text-xl leading-tight">{item.name}</h4>
                        <div className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                          totalStock === 0 ? 'bg-rose-50 text-rose-600 border-rose-100' :
                          totalStock <= 5 ? 'bg-amber-50 text-amber-600 border-amber-100' :
                          'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                          {totalStock === 0 ? 'Out of Stock' : totalStock <= 5 ? 'Low Stock' : 'In Stock'}
                        </div>
                      </div>
                      {item.product_id && (
                        <div className="flex mt-0.5">
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-bold tracking-wider font-mono">
                            ID: {item.product_id}
                          </span>
                        </div>
                      )}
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

                {/* Actions (Edit & Delete) */}
                <div className="shrink-0 mt-1 flex items-center gap-1">
                  {deletingId === item.id ? (
                    <div className="flex items-center gap-2">
                      <button onClick={() => deleteItem(item.id)} className="text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 px-3 py-1.5 rounded-lg transition-all">Confirm</button>
                      <button onClick={() => setDeletingId(null)} className="text-xs font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-all">Cancel</button>
                    </div>
                  ) : (
                    <>
                      <button onClick={() => handleStartEdit(item)} className="text-slate-300 hover:text-[#00b4d8] p-2 hover:bg-[#00b4d8]/5 rounded-xl transition-all" title="Edit Item">
                        <Pencil size={18} />
                      </button>
                      <button onClick={() => setDeletingId(item.id)} className="text-slate-300 hover:text-rose-500 p-2 hover:bg-rose-50 rounded-xl transition-all" title="Delete Item">
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {/* Edit Overlay Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div 
            className="bg-white/95 backdrop-blur-2xl w-full max-w-2xl rounded-3xl border-2 border-white shadow-[0_24px_50px_rgba(0,180,216,0.15)] p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 animate-out duration-150"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-black text-slate-900">Edit Item Details</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">Modify item metadata, pricing, and images</p>
              </div>
              <button 
                onClick={() => setEditingItem(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {editError && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold flex items-center gap-2 border border-rose-100">
                <AlertCircle size={14} />{editError}
              </div>
            )}

            <form onSubmit={saveItemEdit} className="space-y-6">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Image Edit Section */}
                <div className="w-full md:w-32 shrink-0">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Images ({editForm.images.length}/10)</label>
                  <div className="relative w-full h-32 flex flex-col items-center justify-center">
                    {editForm.images.length > 0 ? (
                      <div className="relative w-full h-full rounded-2xl overflow-visible flex items-center justify-center">
                        <StackedImageDeck images={editForm.images} name="Edit Preview" isPreview={true} />
                        
                        {/* Add more button */}
                        <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#00b4d8] hover:bg-[#0096b4] text-white rounded-full flex items-center justify-center shadow-md cursor-pointer transition-all hover:scale-105 z-30">
                          <Plus size={16} />
                          <input type="file" accept="image/*" multiple className="hidden" onChange={handleEditImageChange} />
                        </label>

                        {/* Reset button */}
                        <button
                          type="button"
                          onClick={() => setEditForm(prev => ({ ...prev, images: [] }))}
                          className="absolute -top-2 -left-2 w-7 h-7 bg-rose-500 hover:bg-rose-600 text-white rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105 z-30"
                          title="Clear all images"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center w-full h-full bg-white border-2 border-dashed border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-[#00B4D8] transition-all cursor-pointer overflow-hidden relative group shadow-sm">
                        <div className="flex flex-col items-center text-slate-400">
                          <ImagePlus size={24} className="mb-2" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Upload</span>
                        </div>
                        <input type="file" accept="image/*" multiple className="hidden" onChange={handleEditImageChange} />
                      </label>
                    )}
                  </div>

                  {/* Edit mode mini thumbnail tray */}
                  {editForm.images.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4 max-h-24 overflow-y-auto justify-center bg-slate-50/50 p-1.5 rounded-xl border border-slate-100/50">
                      {editForm.images.map((img, idx) => (
                        <div key={idx} className="relative w-8 h-8 rounded-lg border border-slate-200 overflow-hidden shadow-sm shrink-0 group">
                          <img src={img} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setEditForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                            className="absolute inset-0 bg-rose-600/80 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                          >
                            <X size={12} className="stroke-[3px]" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Form fields */}
                <div className="flex-1 space-y-4 w-full">
                  {/* Name and ID */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Item Name</label>
                      <input 
                        type="text" 
                        value={editForm.name} 
                        onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm text-slate-800" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Product ID</label>
                      <input 
                        type="text" 
                        value={editForm.product_id} 
                        onChange={e => setEditForm({ ...editForm, product_id: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm text-slate-800" 
                      />
                    </div>
                  </div>

                  {/* Price and Sizes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Price (₹)</label>
                      <input 
                        type="number" 
                        min="0" 
                        value={editForm.price} 
                        onChange={e => setEditForm({ ...editForm, price: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm text-slate-800" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sizes</label>
                      <input 
                        type="text" 
                        value={editForm.size} 
                        onChange={e => setEditForm({ ...editForm, size: e.target.value })}
                        placeholder="e.g. S, M, L"
                        className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-sm font-semibold shadow-sm text-slate-800" 
                      />
                    </div>
                  </div>

                  {/* Size Stock Management */}
                  {editForm.size.trim() !== '' && (
                    <div className="space-y-2 pt-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock Levels per Size</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-36 overflow-y-auto pr-1">
                        {editForm.size.split(',').map(s => s.trim().toUpperCase()).filter(Boolean).map((sz, i) => (
                          <div key={`${sz}-${i}`} className="flex gap-2 items-center bg-slate-50 p-2 rounded-xl border border-slate-100">
                            <span className="text-xs font-bold w-6 text-slate-400 shrink-0 text-right">{sz}</span>
                            <input 
                              type="number" 
                              min="0" 
                              placeholder="Qty" 
                              value={editForm.stock[sz] === undefined ? '' : editForm.stock[sz]}
                              onChange={e => setEditForm({ ...editForm, stock: { ...editForm.stock, [sz]: e.target.value } })}
                              className="w-full px-2.5 py-1.5 bg-white border border-slate-100 rounded-lg focus:ring-2 focus:ring-[#00B4D8] outline-none text-xs font-semibold shadow-sm text-slate-800" 
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-5 py-2.5 border border-slate-100 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-500 transition-all shadow-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editSubmitting}
                  className="px-6 py-2.5 bg-[#00b4d8] hover:bg-[#0096b4] disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-xs font-bold text-white flex items-center gap-1.5 transition-all shadow-md"
                >
                  {editSubmitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
