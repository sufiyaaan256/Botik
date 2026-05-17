import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Bot from './pages/Bot';
import SettingsPage from './pages/Settings';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SupportModal from './components/SupportModal';

// Nested layout wrapper to keep the Sidebar and custom mobile headers isolated to dashboard sub-routes!
const DashboardLayout = ({ sidebarOpen, toggleSidebar, shopInfo, setSupportOpen }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dcf6fa] via-[#f2fdfd] to-[#dcf6fa] flex overflow-x-hidden relative w-full">
      {/* Decorative background glass glow bubbles */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0cb4ce]/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#00e5ff]/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <Sidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar} 
        shopInfo={shopInfo}
        onSupportClick={() => setSupportOpen(true)}
      />
      
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'md:ml-72' : 'md:ml-24'}`}>
        <div className="max-w-7xl mx-auto pt-20 pb-24 p-4 md:p-8 lg:p-12 mb-20 md:mb-0 md:pt-8 md:pb-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [supportOpen, setSupportOpen] = useState(false);
  
  const shopInfo = {
    name: 'Zara Abaya House',
    whatsapp: '+91 98765 43210'
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <Router>
      <Routes>
        {/* Public Marketing Landing & Auth */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Dashboard Admin Workspace */}
        <Route 
          path="/dashboard" 
          element={
            <DashboardLayout 
              sidebarOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
              shopInfo={shopInfo}
              setSupportOpen={setSupportOpen}
            />
          }
        >
          <Route index element={<Dashboard shopInfo={shopInfo} />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="bot" element={<Bot shopInfo={shopInfo} />} />
          <Route path="settings" element={<SettingsPage shopInfo={shopInfo} />} />
          <Route 
            path="orders" 
            element={
              <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest italic font-serif text-2xl">
                Orders Coming Soon
              </div>
            } 
          />
        </Route>
      </Routes>

      {/* Global Support Modal (accessible from any support trigger in the app) */}
      <SupportModal 
        isOpen={supportOpen} 
        onClose={() => setSupportOpen(false)} 
      />
    </Router>
  );
}

export default App;
