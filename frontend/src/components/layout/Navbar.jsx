import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';
import Button from '../ui/Button.jsx';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-base-900/80 backdrop-blur-xl">
      <nav className="section flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg text-ink-50">
          <span className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-violet-400" />
          </span>
          AI Interview Coach
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {!isAuthenticated && (
            <>
              <a href="/#features" className="text-sm text-ink-300 hover:text-ink-50 transition-colors">
                Features
              </a>
              <a href="/#how-it-works" className="text-sm text-ink-300 hover:text-ink-50 transition-colors">
                How it works
              </a>
              <a href="/#testimonials" className="text-sm text-ink-300 hover:text-ink-50 transition-colors">
                Testimonials
              </a>
            </>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="text-sm text-ink-300 hover:text-ink-50 transition-colors mr-2">
                Dashboard
              </Link>
              <span className="w-8 h-8 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-xs font-semibold text-violet-300 font-mono">
                {user?.avatarInitials}
              </span>
              <Button variant="ghost" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link to="/register">
                <Button variant="primary">Get started</Button>
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden text-ink-200" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden border-t border-white/[0.06] px-6 py-4 space-y-3 bg-base-900">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="block text-sm text-ink-200" onClick={() => setIsOpen(false)}>
                Dashboard
              </Link>
              <button onClick={handleLogout} className="block text-sm text-rose-400">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block text-sm text-ink-200" onClick={() => setIsOpen(false)}>
                Log in
              </Link>
              <Link to="/register" className="block text-sm text-violet-400 font-medium" onClick={() => setIsOpen(false)}>
                Get started
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
