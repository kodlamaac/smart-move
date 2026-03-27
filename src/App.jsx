import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import useAppStore from './store/useAppStore';

// Layouts
import Sidebar from './components/layout/Sidebar';
import { Menu, Bell, Search, User } from 'lucide-react';

// Pages - User
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import UserDashboard from './pages/user/Dashboard';
import LiveRoutes from './pages/user/Routes';
import MyTickets from './pages/user/MyTickets';
import LiveTracking from './pages/user/Tracking';
import HomeScanner from './pages/user/Scan';

// Pages - Admin
import AdminDashboard from './pages/admin/Dashboard';
import AdminTracking from './pages/admin/Tracking';
import ManageBuses from './pages/admin/ManageBuses';
import ManageRoutes from './pages/admin/ManageRoutes';
import ScanLogs from './pages/admin/ScanLogs';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useAppStore();
  
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  
  return children;
};

const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { notifications, markAsRead } = useAppStore();
  const [notifOpen, setNotifOpen] = useState(false);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Welcome Home';
    if (path === '/routes') return 'Live Bus Routes';
    if (path === '/tickets') return 'My Booked Tickets';
    if (path === '/tracking') return 'Real-time Tracker';
    if (path === '/scan') return 'Boarding Scanner';
    if (path.startsWith('/admin/')) return 'Command Center';
    return 'Smart Move';
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar isOpen={sidebarOpen} setOpen={setSidebarOpen} />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Navbar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-white/5 rounded-lg lg:hidden"
            >
              <Menu size={20} />
            </button>
            <h2 className="text-lg font-bold truncate pr-4">{getPageTitle()}</h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 group focus-within:border-primary/50 transition-colors">
              <Search size={16} className="text-muted-foreground group-focus-within:text-primary" />
              <input 
                type="text" 
                placeholder="Search buses..." 
                className="bg-transparent border-none outline-none text-sm w-40 placeholder:text-muted-foreground"
              />
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2.5 hover:bg-white/5 rounded-full transition-colors relative"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
                )}
              </button>

              {/* Notification Dropdown */}
              {notifOpen && (
                <div className="absolute right-0 mt-3 w-80 glass-card rounded-2xl p-4 overflow-hidden z-50">
                  <div className="flex items-center justify-between mb-4 px-2">
                    <h3 className="font-bold">Notifications</h3>
                    <span className="text-[10px] uppercase font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {unreadCount} New
                    </span>
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {notifications.map(n => (
                      <div 
                        key={n.id} 
                        className={`p-3 rounded-xl border border-white/5 cursor-pointer transition-all hover:bg-white/5 ${!n.read ? 'bg-white/5' : ''}`}
                        onClick={() => markAsRead(n.id)}
                      >
                        <div className="flex gap-3">
                          <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.type === 'warning' ? 'bg-orange-400' : 'bg-primary'}`} />
                          <div className="flex-1 overflow-hidden">
                            <h4 className="text-xs font-bold truncate">{n.title}</h4>
                            <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5 leading-relaxed">{n.message}</p>
                            <span className="text-[10px] text-muted-foreground mt-2 inline-block opacity-60">{n.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground text-sm italic">
                        No notifications yet.
                      </div>
                    )}
                  </div>
                  <button className="w-full mt-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground hover:text-white transition-colors bg-white/5 rounded-xl">
                    View All
                  </button>
                </div>
              )}
            </div>
            
            <div className="w-10 h-10 rounded-full border border-white/10 p-0.5 hidden sm:block">
               <div className="w-full h-full rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white">
                  <User size={18} />
               </div>
            </div>
          </div>
        </header>

        {/* Viewport content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10 custom-scrollbar">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* User Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><MainLayout><UserDashboard /></MainLayout></ProtectedRoute>} />
        <Route path="/routes" element={<ProtectedRoute><MainLayout><LiveRoutes /></MainLayout></ProtectedRoute>} />
        <Route path="/tickets" element={<ProtectedRoute><MainLayout><MyTickets /></MainLayout></ProtectedRoute>} />
        <Route path="/tracking" element={<ProtectedRoute><MainLayout><LiveTracking /></MainLayout></ProtectedRoute>} />
        <Route path="/scan" element={<ProtectedRoute><MainLayout><HomeScanner /></MainLayout></ProtectedRoute>} />
        
        {/* Admin Protected Routes */}
        <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly={true}><MainLayout><AdminDashboard /></MainLayout></ProtectedRoute>} />
        <Route path="/admin/tracking" element={<ProtectedRoute adminOnly={true}><MainLayout><AdminTracking /></MainLayout></ProtectedRoute>} />
        <Route path="/admin/buses" element={<ProtectedRoute adminOnly={true}><MainLayout><ManageBuses /></MainLayout></ProtectedRoute>} />
        <Route path="/admin/routes" element={<ProtectedRoute adminOnly={true}><MainLayout><ManageRoutes /></MainLayout></ProtectedRoute>} />
        <Route path="/admin/logs" element={<ProtectedRoute adminOnly={true}><MainLayout><ScanLogs /></MainLayout></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
