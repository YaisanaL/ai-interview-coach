import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, MessageSquareText, History, Settings, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/dashboard/resume', label: 'Resume', icon: FileText },
  { to: '/dashboard/interview/new', label: 'New Interview', icon: MessageSquareText },
  { to: '/dashboard/history', label: 'History', icon: History },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-white/[0.06] h-screen sticky top-0 py-6 px-4">
      <div className="flex items-center gap-2 font-display font-semibold text-lg text-ink-50 px-2 mb-8">
        <span className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-violet-400" />
        </span>
        AI Interview Coach
      </div>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-violet-500/15 text-violet-300 border border-violet-500/20' : 'text-ink-300 hover:bg-white/5 hover:text-ink-50'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] pt-4 mt-4">
        <div className="flex items-center gap-3 px-2 mb-3">
          <span className="w-9 h-9 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-xs font-semibold text-violet-300 font-mono shrink-0">
            {user?.avatarInitials}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink-50 truncate">{user?.name}</p>
            <p className="text-xs text-ink-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-ink-300 hover:bg-white/5 hover:text-rose-400 transition-colors w-full"
        >
          <LogOut className="w-4 h-4" />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
