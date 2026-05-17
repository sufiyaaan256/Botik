import React, { useState, useEffect } from 'react';
import SummaryBar from './SummaryBar';
import InventoryForm from './InventoryForm';
import InventoryCard from './InventoryCard';
import { LayoutGrid, ShoppingBag, Wind } from 'lucide-react';

const MOCK_STORAGE_KEY = 'botik_inventory_mock';

const Dashboard = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedData = localStorage.getItem(MOCK_STORAGE_KEY);
    if (savedData) {
      setInventory(JSON.parse(savedData));
    } else {
      const defaults = [
        { id: 1, name: 'Kasavu Silk Saree', sizes: 'Free Size', price: 4200, stock: 8 },
        { id: 2, name: 'Hand-block Cotton Kurti', sizes: 'S, M, L', price: 1450, stock: 2 },
        { id: 3, name: 'Malabar Gold-thread Mundu', sizes: 'Standard', price: 2100, stock: 0 },
      ];
      setInventory(defaults);
      localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(defaults));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(inventory));
    }
  }, [inventory, loading]);

  const addItem = (item) => {
    const newItem = { ...item, id: Date.now() };
    setInventory([newItem, ...inventory]);
  };

  const updateStock = (id, newStock) => {
    if (newStock < 0) return;
    setInventory(inventory.map(item => item.id === id ? { ...item, stock: newStock } : item));
  };

  const deleteItem = (id) => {
    if (!window.confirm('Remove this piece from collection?')) return;
    setInventory(inventory.filter(item => item.id !== id));
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-[#FDFCF7]">
        <div className="w-10 h-10 border-2 border-[#1B3022] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="font-black uppercase tracking-[0.4em] text-[9px] text-[#C19A6B]">Curating Boutique...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCF7] pb-24">
      {/* Elegant Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-[#F0EFE6] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1B3022] rounded-2xl flex items-center justify-center shadow-lg shadow-[#1B3022]/20">
              <span className="text-[#FDFCF7] font-serif font-black text-xl italic">B</span>
            </div>
            <div>
              <h1 className="text-3xl font-serif font-black tracking-tighter text-[#1B3022]">Botik</h1>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[#C19A6B]">Boutique Concierge</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-[#F0F4F1] text-[#1B3022] rounded-2xl border border-[#D1D8D2]">
              <Wind size={14} className="animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest">Live Gallery</span>
            </div>
            <div className="w-12 h-12 bg-[#FDFCF7] rounded-2xl border border-[#E5E1D3] flex items-center justify-center font-serif font-black text-[#1B3022] hover:border-[#C19A6B] transition-colors cursor-pointer">
              S
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 mt-16">
        <div className="mb-16">
          <h2 className="text-5xl font-serif font-black text-[#1B3022] tracking-tighter mb-4 italic">The Collection</h2>
          <div className="h-1 w-24 bg-[#C19A6B] rounded-full"></div>
        </div>

        <SummaryBar inventory={inventory} />
        
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-16 items-start">
          {/* Form Side */}
          <div className="xl:col-span-4">
            <div className="sticky top-32">
              <InventoryForm onAdd={addItem} />
              <div className="mt-8 p-6 bg-white rounded-3xl border border-[#E5E1D3] border-dashed text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-loose">
                  Tip: Use clear product names <br/> for accurate WhatsApp replies.
                </p>
              </div>
            </div>
          </div>

          {/* Gallery Side */}
          <div className="xl:col-span-8">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <LayoutGrid size={20} className="text-[#1B3022]" />
                <h3 className="text-2xl font-serif font-black text-[#1B3022]">Active Gallery</h3>
              </div>
              <div className="px-4 py-2 bg-white rounded-xl border border-[#E5E1D3] text-[10px] font-black text-[#C19A6B] uppercase tracking-widest">
                {inventory.length} Designs
              </div>
            </div>

            {inventory.length === 0 ? (
              <div className="bg-white p-24 rounded-[3rem] text-center border-2 border-dashed border-[#F0EFE6]">
                <div className="w-24 h-24 bg-[#FDFCF7] rounded-full flex items-center justify-center mx-auto mb-8 text-[#E5E1D3]">
                  <ShoppingBagIcon size={40} />
                </div>
                <h4 className="text-2xl font-serif font-black text-[#1B3022] mb-3">Your Gallery is Empty</h4>
                <p className="text-gray-400 font-medium italic max-w-xs mx-auto">Start by adding your latest boutique arrivals to the collection.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {inventory.map(item => (
                  <InventoryCard 
                    key={item.id} 
                    item={item} 
                    onUpdateStock={updateStock} 
                    onDelete={deleteItem} 
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const ShoppingBagIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
);

export default Dashboard;
