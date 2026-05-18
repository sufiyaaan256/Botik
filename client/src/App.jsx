import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Bot from './pages/Bot';
import SettingsPage from './pages/Settings';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SupportModal from './components/SupportModal';
import { useAuth } from './context/AuthContext';

const DashboardLayout = ({ sidebarOpen, toggleSidebar, setSupportOpen }) => {
  const { shop } = useAuth();
  const shopInfo = {
    name: shop?.shop_name || '',
    whatsapp: shop?.whatsapp_number || '',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dcf6fa] via-[#f2fdfd] to-[#dcf6fa] flex overflow-x-hidden relative w-full">
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0cb4ce]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#00e5ff]/10 blur-[120px] rounded-full pointer-events-none" />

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
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout
                    sidebarOpen={sidebarOpen}
                    toggleSidebar={toggleSidebar}
                    setSupportOpen={setSupportOpen}
                  />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="bot" element={<Bot />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route
                path="orders"
                element={
                  <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest italic font-serif text-2xl">
                    Orders Coming Soon
                  </div>
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <SupportModal isOpen={supportOpen} onClose={() => setSupportOpen(false)} />
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
