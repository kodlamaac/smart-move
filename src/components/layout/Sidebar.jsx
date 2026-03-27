import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Bus, 
  MapPin, 
  Ticket, 
  LayoutDashboard, 
  ScanQrCode, 
  Bell, 
  LogOut, 
  ShieldAlert,
  ChevronRight,
  Menu,
  X,
  CreditCard,
  Settings
} from 'lucide-react';
import useAppStore from '../../store/useAppStore';

const SidebarLink = ({ to, icon: Icon, children, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => 
      `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group
      ${isActive 
        ? 'bg-primary text-white shadow-lg shadow-primary/20' 
        : 'text-muted-foreground hover:bg-white/5 hover:text-white'}`
    }
  >
    <Icon size={20} className="shrink-0 transition-transform group-hover:scale-110" />
    <span className="font-medium">{children}</span>
    <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-40 transition-opacity" />
  </NavLink>
);

const UserSidebar = ({ isOpen, setOpen }) => {
  const { user, logout } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'admin';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-white/5 
        lg:translate-x-0 lg:static transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-2 mb-10 px-2">
            <div className="bg-primary p-2 rounded-lg text-white">
              <Bus size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Smart Move</h1>
          </div>

          <nav className="flex-1 space-y-2">
            {!isAdmin ? (
              <>
                <SidebarLink to="/dashboard" icon={LayoutDashboard} onClick={() => setOpen(false)}>Dashboard</SidebarLink>
                <SidebarLink to="/routes" icon={MapPin} onClick={() => setOpen(false)}>Live Routes</SidebarLink>
                <SidebarLink to="/tickets" icon={Ticket} onClick={() => setOpen(false)}>My Tickets</SidebarLink>
                <SidebarLink to="/tracking" icon={Bus} onClick={() => setOpen(false)}>Live Tracking</SidebarLink>
                <SidebarLink to="/scan" icon={ScanQrCode} onClick={() => setOpen(false)}>QR Scanner</SidebarLink>
              </>
            ) : (
              <>
                <SidebarLink to="/admin/dashboard" icon={LayoutDashboard} onClick={() => setOpen(false)}>Overview</SidebarLink>
                <SidebarLink to="/admin/tracking" icon={Bus} onClick={() => setOpen(false)}>Live Fleet</SidebarLink>
                <SidebarLink to="/admin/buses" icon={CreditCard} onClick={() => setOpen(false)}>Manage Fleet</SidebarLink>
                <SidebarLink to="/admin/routes" icon={MapPin} onClick={() => setOpen(false)}>Route Planning</SidebarLink>
                <SidebarLink to="/admin/logs" icon={ShieldAlert} onClick={() => setOpen(false)}>Scan Logs</SidebarLink>
              </>
            )}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/5">
            <div className="px-4 py-3 mb-4 rounded-xl bg-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email || 'user@email.com'}</p>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="flex w-full items-center gap-3 px-4 py-3 text-muted-foreground hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors group"
            >
              <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default UserSidebar;
