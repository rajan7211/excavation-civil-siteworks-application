import { useState } from 'react';
import type { FC } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  HardHat,
  FolderGit2,
  Truck,
  Settings,
  Users,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AdminLayout: FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Tender Enquiries', path: '/admin/enquiries', icon: Inbox },
    { name: 'Services Scope', path: '/admin/services', icon: HardHat },
    { name: 'Project Portfolio', path: '/admin/projects', icon: FolderGit2 },
    { name: 'Equipment Fleet', path: '/admin/equipment', icon: Truck },
    { name: 'Website Settings', path: '/admin/settings', icon: Settings },
  ];

  if (user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN') {
    navItems.push({ name: 'Staff Users', path: '/admin/users', icon: Users });
  }

  const isActive = (itemPath: string, exact = false) => {
    if (exact) return location.pathname === itemPath;
    return location.pathname.startsWith(itemPath);
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <header className="md:hidden bg-[#0c121e] border-b border-neutral-800 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-amber-500 text-black px-2 py-0.5 font-black text-sm">
            MITG
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">Admin Portal</span>
        </div>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-1.5 text-neutral-400 hover:text-white"
        >
          {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside
        className={`${
          mobileSidebarOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-[#0c121e] border-r border-neutral-800 flex flex-col shrink-0 min-h-screen fixed md:sticky top-0 z-40`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-neutral-800">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="bg-amber-500 text-black px-2.5 py-1 font-black text-lg">
              MITG
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-200 block">
                Machinery Inter Trade
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-amber-500 block">
                Control Console
              </span>
            </div>
          </Link>
        </div>

        {/* User Card */}
        <div className="px-6 py-4 bg-[#090e17] border-b border-neutral-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-amber-500 text-black flex items-center justify-center font-black text-xs shrink-0">
            {user?.name?.slice(0, 2).toUpperCase() || 'AD'}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-white truncate">{user?.name || 'Administrator'}</p>
            <span className="inline-block text-[9px] font-mono uppercase tracking-widest bg-amber-950 text-amber-400 px-1.5 py-0.5 border border-amber-800/80">
              {user?.role || 'SUPER_ADMIN'}
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 flex-1 space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.path, item.exact);
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-none transition-colors ${
                  active
                    ? 'bg-amber-500 text-black shadow-sm font-black'
                    : 'text-neutral-400 hover:text-white hover:bg-[#162030]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-amber-500'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-[#2e2621] space-y-2">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400 hover:text-white bg-[#221b18] hover:bg-[#2a221f] transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-amber-500" />
              View Public Site
            </span>
            <span className="text-[9px] text-neutral-500">Live</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-red-400 hover:text-red-300 hover:bg-red-950/40 transition-colors cursor-pointer text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#120f0e]">
        {/* Desktop Top Bar */}
        <header className="hidden md:flex h-16 bg-[#1a1614] border-b border-[#2e2621] px-8 items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            <span>Protected Enterprise Management Session</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-neutral-400 font-mono">Status: Connected (Local DB 5433)</span>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
