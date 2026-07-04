import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Calendar, Bell, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const dashboardPath = user
    ? user.role?.name === 'admin'
      ? '/admin-dashboard'
      : user.role?.name === 'faculty'
      ? '/faculty-dashboard'
      : '/student-dashboard'
    : '/login';

  const roleColors = {
    admin: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    faculty: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    student: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
  };

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <Link to={dashboardPath} className="flex items-center gap-2 text-2xl font-bold tracking-wider text-white">
          <span className="gradient-bg flex h-8 w-8 items-center justify-center rounded-lg text-sm font-black text-white">CP</span>
          <span className="gradient-text font-black">COLLEGEPORTAL</span>
        </Link>

        {/* Desktop Links */}
        {user ? (
          <div className="hidden items-center gap-6 md:flex">
            <Link
              to={dashboardPath}
              className={`text-sm font-semibold transition-all hover:text-white ${
                isActive(dashboardPath) ? 'text-indigo-400' : 'text-slate-300'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/notes"
              className={`flex items-center gap-1.5 text-sm font-semibold transition-all hover:text-white ${
                isActive('/notes') ? 'text-indigo-400' : 'text-slate-300'
              }`}
            >
              <BookOpen size={16} /> Notes
            </Link>
            <Link
              to="/assignments"
              className={`flex items-center gap-1.5 text-sm font-semibold transition-all hover:text-white ${
                isActive('/assignments') ? 'text-indigo-400' : 'text-slate-300'
              }`}
            >
              <Calendar size={16} /> Assignments
            </Link>
            <Link
              to="/announcements"
              className={`flex items-center gap-1.5 text-sm font-semibold transition-all hover:text-white ${
                isActive('/announcements') ? 'text-indigo-400' : 'text-slate-300'
              }`}
            >
              <Bell size={16} /> Announcements
            </Link>
            
            {/* User Profile Info & Logout */}
            <div className="flex items-center gap-4 border-l border-slate-750 pl-6">
              <Link to="/profile" className="flex items-center gap-2 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition-colors group-hover:bg-slate-700">
                  {user.avatar ? (
                    <img src={user.avatar} alt="avatar" className="h-full w-full rounded-full object-cover" />
                  ) : (
                    <User size={16} />
                  )}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-none group-hover:text-indigo-300">{user.name}</p>
                  <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-extrabold capitalize leading-none ${roleColors[user.role?.name] || 'bg-slate-800 text-slate-400'}`}>
                    {user.role?.name}
                  </span>
                </div>
              </Link>
              
              <button
                onClick={handleLogout}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/20 transition-all cursor-pointer"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="hidden gap-4 md:flex">
            <Link to="/login" className="px-4 py-2 text-sm font-bold text-slate-300 hover:text-white transition-all">
              Sign In
            </Link>
            <Link to="/register" className="gradient-bg gradient-bg-hover px-4 py-2 text-sm font-bold text-white rounded-xl transition-all shadow-md">
              Sign Up
            </Link>
          </div>
        )}

        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-850 text-slate-300 md:hidden border border-slate-800 cursor-pointer"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-slate-900/95 p-4 md:hidden border border-slate-800 animate-fade-in">
          {user ? (
            <>
              <Link
                to={dashboardPath}
                onClick={() => setIsOpen(false)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg ${isActive(dashboardPath) ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                Dashboard
              </Link>
              <Link
                to="/notes"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg ${isActive('/notes') ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                <BookOpen size={16} /> Notes
              </Link>
              <Link
                to="/assignments"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg ${isActive('/assignments') ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                <Calendar size={16} /> Assignments
              </Link>
              <Link
                to="/announcements"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg ${isActive('/announcements') ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                <Bell size={16} /> Announcements
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg ${isActive('/profile') ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                <User size={16} /> Profile ({user.name})
              </Link>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/10 rounded-lg w-full text-left"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-2">
              <Link to="/login" onClick={() => setIsOpen(false)} className="px-3 py-2 text-center text-sm font-bold text-slate-300 rounded-lg hover:bg-slate-800">
                Sign In
              </Link>
              <Link to="/register" onClick={() => setIsOpen(false)} className="gradient-bg px-3 py-2 text-center text-sm font-bold text-white rounded-lg">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
