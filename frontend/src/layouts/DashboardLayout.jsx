import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Menu, X, LayoutDashboard, FileText, MessageSquareText, History, Settings } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar.jsx';

const MOBILE_NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/dashboard/resume', label: 'Resume', icon: FileText },
  { to: '/dashboard/interview/new', label: 'New Interview', icon: MessageSquareText },
  { to: '/dashboard/history', label: 'History', icon: History },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
];

const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-base-900">
      <Sidebar />

      <div className="flex-1 min-w-0">
        <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 border-b border-white/[0.06] bg-base-900/90 backdrop-blur-xl">
          <span className="font-display font-semibold text-ink-50">AI Interview Coach</span>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-ink-200">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-b border-white/[0.06] px-4 py-3 space-y-1 bg-base-900">
            {MOBILE_NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                    isActive ? 'bg-violet-500/15 text-violet-300' : 'text-ink-300'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            ))}
          </div>
        )}

        <main className="p-4 md:p-8 max-w-6xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
