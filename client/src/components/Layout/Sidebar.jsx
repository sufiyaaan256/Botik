import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutGrid, 
  ShoppingBag, 
  Package, 
  Settings,
  HelpCircle,
  MessageSquare
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar, shopInfo, onSupportClick }) => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
    { name: 'Inventory', icon: ShoppingBag, path: '/dashboard/inventory' },
    { name: 'Orders', icon: Package, path: '/dashboard/orders' },
    { name: 'Bot Settings', icon: MessageSquare, path: '/dashboard/bot' },
    { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  if (!shopInfo) return null;

  return (
    <>
      <aside className={`
        fixed top-0 left-0 h-full bg-white/80 backdrop-blur-3xl z-50 transition-all
        ${isOpen ? 'w-64' : 'w-20'} 
        hidden md:flex flex-col border-r border-white shadow-[8px_0_30px_rgba(0,180,216,0.06)]
      `}>
        {/* Logo */}
        <Link 
          to="/dashboard" 
          className="h-24 flex items-center px-4 mt-2 hover:opacity-90 active:scale-95 transition-all"
        >
          <img src="/ChatGPT Image May 17, 2026, 12_49_54 PM.png" alt="Botik Logo" className="w-20 h-20 object-contain shrink-0 drop-shadow-sm" />
          {isOpen && (
            <h1 
              className="-ml-1 text-4xl font-bold text-[#00b4d8] tracking-wide relative z-10 pt-[2px]" 
            >
              Botik
            </h1>
          )}
        </Link>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.disabled ? '#' : item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) => `
                flex items-center justify-between px-3 py-3 rounded-xl text-[15px] font-semibold transition-all
                ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                ${isActive && !item.disabled ? 'bg-[#cbf1f8] text-[#0aa1b8] shadow-sm' : 'text-slate-500 hover:bg-white hover:text-slate-900'}
              `}
            >
              <div className="flex items-center">
                <item.icon size={22} className={`${isOpen ? 'mr-4' : 'mx-auto'} ${item.disabled ? '' : ''}`} />
                {isOpen && <span>{item.name}</span>}
              </div>
              {isOpen && item.tag && (
                <span className="text-[10px] uppercase tracking-wider font-bold bg-slate-100 text-slate-400 px-2 py-0.5 rounded-md">
                  {item.tag}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-100/50 mt-auto">
          <button
            onClick={onSupportClick}
            className="flex items-center justify-between w-full px-3 py-3 rounded-xl text-[15px] font-semibold text-slate-500 hover:bg-white hover:text-slate-900 transition-all text-left"
          >
            <div className="flex items-center">
              <HelpCircle size={22} className={`${isOpen ? 'mr-4' : 'mx-auto'}`} />
              {isOpen && <span>Support</span>}
            </div>
          </button>
        </div>
      </aside>

      <nav className="fixed top-0 left-0 right-0 h-16 bg-white/15 backdrop-blur-md border-b border-slate-200/20 flex items-center justify-between px-4 z-50 md:hidden shadow-[0_4px_20px_rgba(0,180,216,0.05)]">
        <Link to="/dashboard" className="flex items-center gap-0.5 hover:opacity-90 active:scale-95 transition-all">
          <img 
            src="/ChatGPT Image May 17, 2026, 12_49_54 PM.png" 
            alt="Botik Logo" 
            className="w-12 h-12 object-contain shrink-0 drop-shadow-sm" 
          />
          <h1 className="text-2xl font-bold text-[#00b4d8] tracking-wide pt-[1.5px]">
            Botik
          </h1>
        </Link>

        <button 
          onClick={onSupportClick}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-white/35 active:bg-white/60 backdrop-blur-sm border border-white/30 transition-all active:scale-95 shadow-sm outline-none"
        >
          <HelpCircle size={16} className="text-[#00B4D8] shrink-0" />
          <span>Support</span>
        </button>
      </nav>

      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/15 backdrop-blur-md border-t border-slate-200/20 flex items-center justify-around z-50 md:hidden shadow-[0_-4px_20px_rgba(0,180,216,0.05)]">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.disabled ? '#' : item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) => `
              flex flex-col items-center justify-center p-1
              ${item.disabled ? 'opacity-30' : ''}
              ${isActive && !item.disabled ? 'text-[#0aa1b8]' : 'text-slate-400'}
            `}
          >
            <item.icon size={20} />
            <span className="text-[10px] mt-1 font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
