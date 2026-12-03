import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  CalendarPlus,
  Clock,
  Compass,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserPlus,
  X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { currentUser, isAuthenticated, logoutUser } = useAuth();
  const { summary } = useBookings();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    setMobileOpen(false);
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    [
      'inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200',
      isActive
        ? 'bg-[#C9F31D] text-[#0B0B0B] shadow-sm ring-1 ring-[#1C2A06]/20'
        : 'text-[#1C2A06] hover:bg-[#1C2A06]/8 dark:text-[#F6FFD9]/85 dark:hover:bg-[#F6FFD9]/10 dark:hover:text-[#F6FFD9]',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-[#1C2A06]/15 bg-[#F6FFD9]/85 backdrop-blur-xl transition-colors dark:border-[#C9F31D]/15 dark:bg-[#0B0B0B]/85">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand Identity */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 rounded-xl py-1 pr-2"
        >
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#1C2A06]/20 bg-[#0B0B0B] shadow-sm transition-transform duration-200 group-hover:scale-105 dark:border-[#C9F31D]/40">
            <span className="absolute inset-x-0 bottom-0 h-1.5 bg-[#C9F31D]" />
            <span className="font-mono-tech text-base font-bold tracking-tighter text-[#C9F31D]">
              FL
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-[#0B0B0B] dark:text-[#F6FFD9]">
              FIELDIFY
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#1C2A06]/70 dark:text-[#C9F31D]/80">
              COURT RESERVATION
            </span>
          </div>
        </Link>

        {/* Desktop Primary Links */}
        <div className="hidden items-center gap-1.5 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </NavLink>
          <NavLink to="/booking" className={navLinkClass}>
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            <span>Book Court</span>
          </NavLink>
          <NavLink to="/history" className={navLinkClass}>
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>History</span>
            {summary.active > 0 && (
              <span className="font-mono-tech ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0B0B0B] px-1.5 text-[11px] font-bold text-[#C9F31D] dark:bg-[#1C2A06] dark:ring-1 dark:ring-[#C9F31D]/40">
                {summary.active}
              </span>
            )}
          </NavLink>
        </div>

        {/* Desktop Right Controls: Theme + Auth */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#1C2A06]/20 bg-white/80 px-3.5 text-xs font-semibold text-[#0B0B0B] transition hover:border-[#1C2A06]/40 hover:bg-white dark:border-[#C9F31D]/25 dark:bg-[#1C2A06]/60 dark:text-[#F6FFD9] dark:hover:border-[#C9F31D]/60 dark:hover:bg-[#1C2A06]"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-[#C9F31D]" aria-hidden="true" />
                <span className="font-mono-tech">LIGHT</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#1C2A06]" aria-hidden="true" />
                <span className="font-mono-tech">DARK</span>
              </>
            )}
          </button>

          <div className="h-5 w-px bg-[#1C2A06]/15 dark:bg-[#F6FFD9]/15" aria-hidden="true" />

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 rounded-xl border border-[#1C2A06]/15 bg-white/70 px-3 py-1.5 dark:border-[#C9F31D]/20 dark:bg-[#13190C]">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#C9F31D] font-mono-tech text-xs font-bold text-[#0B0B0B]">
                  {currentUser.username.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-28 truncate text-xs font-bold text-[#0B0B0B] dark:text-[#F6FFD9]">
                  {currentUser.username}
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#1C2A06]/20 px-3 text-xs font-semibold text-[#1C2A06] transition hover:bg-[#1C2A06] hover:text-[#F6FFD9] dark:border-[#F6FFD9]/20 dark:text-[#F6FFD9]/80 dark:hover:border-[#C9F31D]/50 dark:hover:text-[#C9F31D]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  [
                    'inline-flex h-10 items-center gap-1.5 rounded-xl px-3.5 text-sm font-semibold transition',
                    isActive
                      ? 'bg-[#1C2A06] text-[#C9F31D] dark:bg-[#1C2A06] dark:ring-1 dark:ring-[#C9F31D]'
                      : 'text-[#0B0B0B] hover:bg-[#1C2A06]/10 dark:text-[#F6FFD9] dark:hover:bg-[#F6FFD9]/10',
                  ].join(' ')
                }
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Sign In</span>
              </NavLink>
              <NavLink
                to="/register"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0B0B0B] px-4 text-sm font-bold text-[#C9F31D] shadow-sm transition hover:bg-[#1C2A06] dark:bg-[#C9F31D] dark:text-[#0B0B0B] dark:hover:bg-[#d8fa4b]"
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Register</span>
              </NavLink>
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C2A06]/20 bg-white/80 text-[#0B0B0B] dark:border-[#C9F31D]/25 dark:bg-[#1C2A06]/60 dark:text-[#C9F31D]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C2A06]/20 bg-[#0B0B0B] text-[#C9F31D] dark:border-[#C9F31D]/30"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#1C2A06]/15 bg-[#F6FFD9] px-4 py-4 dark:border-[#C9F31D]/15 dark:bg-[#0B0B0B] md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>
              <Compass className="h-4 w-4" />
              <span>Home Catalog</span>
            </NavLink>
            <NavLink to="/booking" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              <CalendarPlus className="h-4 w-4" />
              <span>Book a Court</span>
            </NavLink>
            <NavLink to="/history" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              <Clock className="h-4 w-4" />
              <span>Booking History ({summary.total})</span>
            </NavLink>
            <div className="my-2 h-px bg-[#1C2A06]/15 dark:bg-[#C9F31D]/15" />
            {isAuthenticated ? (
              <div className="flex items-center justify-between rounded-xl border border-[#1C2A06]/15 bg-white/80 p-3 dark:border-[#C9F31D]/20 dark:bg-[#13190C]">
                <div>
                  <p className="text-xs font-medium text-[#526633] dark:text-[#93A870]">
                    Signed in as
                  </p>
                  <p className="text-sm font-bold text-[#0B0B0B] dark:text-[#F6FFD9]">
                    {currentUser.username}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0B0B] px-3 py-2 text-xs font-bold text-[#C9F31D] dark:bg-[#C9F31D] dark:text-[#0B0B0B]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#1C2A06]/25 bg-white font-semibold text-[#0B0B0B] dark:border-[#C9F31D]/30 dark:bg-[#13190C] dark:text-[#F6FFD9]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#0B0B0B] font-bold text-[#C9F31D] dark:bg-[#C9F31D] dark:text-[#0B0B0B]"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Register</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
