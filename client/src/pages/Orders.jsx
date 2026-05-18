import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Search, 
  MapPin, 
  Phone, 
  Calendar, 
  CheckCircle, 
  Truck, 
  XCircle, 
  Loader2, 
  MessageSquare,
  IndianRupee,
  AlertCircle
} from 'lucide-react';
import { get, patch, del } from '../lib/api';
import { useToast } from '../context/ToastContext';

const OrdersPage = () => {
  const { addToast } = useToast();
  
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // all, new, confirmed, shipped

  // Fetch orders from backend
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await get('/api/orders');
      setOrders(data);
    } catch (err) {
      addToast(err.message || 'Failed to load orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const handleUpdateStatus = async (id, status) => {
    try {
      await patch(`/api/orders/${id}/status`, { status });
      addToast(`Order status updated to ${status}`);
      fetchOrders(); // Reload orders to update counts and state
    } catch (err) {
      addToast(err.message || 'Failed to update order status', 'error');
    }
  };

  // Delete/Cancel order
  const handleDeleteOrder = async (id) => {
    if (window.confirm('Are you sure you want to cancel and delete this order? This action is permanent.')) {
      try {
        await del(`/api/orders/${id}`);
        addToast('Order cancelled and deleted successfully');
        fetchOrders();
      } catch (err) {
        addToast(err.message || 'Failed to cancel order', 'error');
      }
    }
  };

  // --- Calculations for Analytics strip ---
  const totalCount = orders.length;
  const newCount = orders.filter(o => o.status === 'new').length;
  const confirmedCount = orders.filter(o => o.status === 'confirmed').length;
  const shippedCount = orders.filter(o => o.status === 'shipped').length;

  // Revenue calculates only confirmed or shipped orders
  const totalRevenue = orders
    .filter(o => o.status === 'confirmed' || o.status === 'shipped')
    .reduce((sum, o) => sum + Number(o.item?.price || 0), 0);

  // --- Filtering ---
  const filteredOrders = orders.filter(order => {
    // Filter by Tab
    if (activeTab !== 'all' && order.status !== activeTab) {
      return false;
    }

    // Filter by Search Term
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      const customerName = (order.customer_name || '').toLowerCase();
      const customerPhone = (order.customer_phone || '').toLowerCase();
      const pincode = (order.pincode || '').toLowerCase();
      const itemName = (order.item?.name || '').toLowerCase();
      const productId = (order.item?.product_id || '').toLowerCase();

      return (
        customerName.includes(term) ||
        customerPhone.includes(term) ||
        pincode.includes(term) ||
        itemName.includes(term) ||
        productId.includes(term)
      );
    }

    return true;
  });

  // Format local date string beautifully
  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      
      {/* Page Header */}
      <header className="flex justify-between items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight font-outfit">Orders</h2>
          <p className="text-slate-500 text-sm">Manage WhatsApp orders and update fulfillment stages</p>
        </div>
      </header>

      {/* Analytics Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Orders Card */}
        <div className="bg-white/80 backdrop-blur-xl border-2 border-white/60 p-6 rounded-3xl shadow-[0_8px_30px_rgba(0,180,216,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Received</span>
            <span className="text-3xl font-black text-slate-800">{totalCount}</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center">
            <Package size={22} />
          </div>
        </div>

        {/* Pending Approvals Card */}
        <div className="bg-white/80 backdrop-blur-xl border-2 border-white/60 p-6 rounded-3xl shadow-[0_8px_30px_rgba(0,180,216,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Pending Approvals</span>
            <span className="text-3xl font-black text-amber-500 flex items-center gap-2">
              {newCount}
              {newCount > 0 && (
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping inline-block" />
              )}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center">
            <AlertCircle size={22} />
          </div>
        </div>

        {/* Revenue Card */}
        <div className="bg-white/80 backdrop-blur-xl border-2 border-white/60 p-6 rounded-3xl shadow-[0_8px_30px_rgba(0,180,216,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Approved Revenue</span>
            <span className="text-3xl font-black text-emerald-500">₹{totalRevenue.toLocaleString()}</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
            <IndianRupee size={22} />
          </div>
        </div>
      </div>

      {/* Filters and Controls Card */}
      <div className="bg-white/80 backdrop-blur-xl p-4 rounded-3xl border border-white/50 shadow-[0_8px_30px_rgba(0,180,216,0.02)] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto p-1 bg-slate-100/50 rounded-2xl w-full max-w-full">
            {[
              { label: 'All', key: 'all', count: totalCount },
              { label: 'New', key: 'new', count: newCount },
              { label: 'Confirmed', key: 'confirmed', count: confirmedCount },
              { label: 'Shipped', key: 'shipped', count: shippedCount }
            ].map(t => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`
                  px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0
                  ${activeTab === t.key 
                    ? 'bg-white text-[#00b4d8] shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-white/45'
                  }
                `}
              >
                <span>{t.label}</span>
                <span className={`
                  px-1.5 py-0.5 rounded-md text-[9px] font-black
                  ${activeTab === t.key
                    ? 'bg-[#00b4d8]/10 text-[#00b4d8]'
                    : 'bg-slate-200/80 text-slate-500'
                  }
                `}>
                  {t.count}
                </span>
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search by customer name, phone, item name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-[#00B4D8] outline-none text-xs font-semibold shadow-sm text-slate-800"
            />
          </div>

        </div>
      </div>

      {/* Main Orders Display */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <Loader2 size={40} className="animate-spin text-[#00b4d8]" />
          <p className="text-slate-400 font-bold tracking-wide text-xs uppercase animate-pulse">Loading orders...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white/60 backdrop-blur-xl border border-dashed border-slate-200/60 rounded-3xl p-16 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <Package size={28} />
          </div>
          <div className="space-y-1">
            <h4 className="text-slate-800 font-extrabold text-lg">No orders found</h4>
            <p className="text-slate-400 text-xs max-w-sm mx-auto font-medium">
              {searchTerm 
                ? "We couldn't find any orders matching your search query. Try broadening your criteria!" 
                : `There are currently no orders in the "${activeTab}" category.`
              }
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOrders.map((order) => {
            const product = order.item || {};
            const firstImage = product.image_url ? product.image_url.split(',')[0] : '';
            
            // Format WhatsApp prefilled update link
            const encodedWaText = encodeURIComponent(
              `Hello ${order.customer_name}! 🌟\n\nThis is an update regarding your order for "${product.name}" (Size: ${order.size}) from our shop.\n\n` +
              `Status: ${order.status.toUpperCase()}\n\n` +
              `Thank you for shopping with us! 💕`
            );
            const whatsappLink = `https://wa.me/${order.customer_phone.replace(/\D/g, '')}?text=${encodedWaText}`;

            return (
              <div 
                key={order.id}
                className="bg-white/90 backdrop-blur-2xl border-2 border-white rounded-3xl shadow-[0_8px_30px_rgba(0,180,216,0.03)] hover:shadow-[0_12px_40px_rgba(0,180,216,0.06)] overflow-hidden transition-all duration-300 flex flex-col justify-between"
              >
                
                {/* Card Header (Fulfillment state and Date) */}
                <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-black uppercase tracking-wider">
                    <Calendar size={12} className="text-slate-400" />
                    <span>{formatDate(order.created_at)}</span>
                  </div>

                  {/* Status Badges */}
                  <div>
                    {order.status === 'new' && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-600 border border-amber-100/50">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        New Order
                      </span>
                    )}
                    {order.status === 'confirmed' && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-[#00b4d8]/10 text-[#00b4d8] border border-[#00b4d8]/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00b4d8]" />
                        Approved
                      </span>
                    )}
                    {order.status === 'shipped' && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Shipped
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-6 flex-1">
                  
                  {/* Customer Information Block */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-0.5">
                        <h4 className="text-base font-black text-slate-800 font-outfit leading-tight">{order.customer_name}</h4>
                        <div className="flex items-center gap-1 text-[#00b4d8] font-bold text-xs">
                          <Phone size={11} />
                          <span>{order.customer_phone}</span>
                        </div>
                      </div>

                      {/* Messaging action */}
                      <a 
                        href={whatsappLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-emerald-50 hover:bg-emerald-100/80 text-emerald-500 hover:text-emerald-600 px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm shrink-0"
                      >
                        <MessageSquare size={13} />
                        Chat
                      </a>
                    </div>

                    {/* Delivery details */}
                    {(order.address || order.pincode) && (
                      <div className="bg-slate-50 border border-slate-100/50 p-3 rounded-2xl flex items-start gap-2.5 text-slate-500 leading-relaxed text-[11px] font-semibold">
                        <MapPin size={14} className="text-[#00b4d8] shrink-0 mt-0.5" />
                        <div>
                          <span>{order.address || 'No Address'}</span>
                          {order.pincode && <span className="block text-slate-400 font-bold mt-0.5">Pincode: {order.pincode}</span>}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Product Details Section */}
                  <div className="bg-[#00b4d8]/5 border border-[#00b4d8]/10 rounded-2xl p-4 flex items-center gap-4">
                    {firstImage ? (
                      <img 
                        src={firstImage} 
                        alt={product.name} 
                        className="w-14 h-14 rounded-xl object-cover border border-[#00b4d8]/15 bg-white shrink-0 shadow-sm"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                        <Package size={20} />
                      </div>
                    )}

                    <div className="space-y-1 min-w-0 flex-1">
                      <h5 className="font-extrabold text-xs text-slate-800 truncate leading-tight">{product.name || 'Deleted Product'}</h5>
                      
                      <div className="flex flex-wrap gap-2 items-center text-[10px] font-bold text-slate-400">
                        {product.product_id && (
                          <span className="bg-white border border-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md">ID: {product.product_id}</span>
                        )}
                        <span className="bg-[#00b4d8]/10 text-[#00b4d8] px-1.5 py-0.5 rounded-md">Size: {order.size}</span>
                      </div>

                      <span className="block text-sm font-black text-slate-700">₹{Number(product.price || 0).toLocaleString()}</span>
                    </div>
                  </div>

                </div>

                {/* Card Footer Actions */}
                <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3 bg-slate-50/30">
                  
                  {/* Left Action (Delete / Cancel) */}
                  <button 
                    onClick={() => handleDeleteOrder(order.id)}
                    className="text-slate-400 hover:text-rose-500 p-2 rounded-xl hover:bg-rose-50 transition-all"
                    title="Cancel Order"
                  >
                    <XCircle size={18} />
                  </button>

                  {/* Dynamic Workflow Actions */}
                  <div className="flex items-center gap-2">
                    {order.status === 'new' && (
                      <button
                        onClick={() => handleUpdateStatus(order.id, 'confirmed')}
                        className="bg-[#00b4d8] hover:bg-[#0096b4] text-white px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
                      >
                        <CheckCircle size={13} />
                        Approve Order
                      </button>
                    )}

                    {order.status === 'confirmed' && (
                      <button
                        onClick={() => handleUpdateStatus(order.id, 'shipped')}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
                      >
                        <Truck size={13} />
                        Mark as Shipped
                      </button>
                    )}

                    {order.status === 'shipped' && (
                      <span className="text-slate-400 font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1 py-2 px-1">
                        <CheckCircle size={12} className="text-emerald-500" />
                        Fulfillment Complete
                      </span>
                    )}
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default OrdersPage;
