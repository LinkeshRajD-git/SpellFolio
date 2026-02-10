import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import {
  FileText, Sparkles, FolderOpen, Upload, LayoutTemplate,
  LogOut, User, ChevronLeft, ChevronRight, Menu, X, Home
} from 'lucide-react';
import toast from 'react-hot-toast';

const navItems = [
  { href: '/', label: 'Home', icon: Home, color: 'from-emerald-500 to-green-600' },
  { href: '/builder', label: 'Resume Builder', icon: Sparkles, color: 'from-violet-500 to-purple-600' },
  { href: '/templates', label: 'Templates', icon: LayoutTemplate, color: 'from-blue-500 to-indigo-600' },
  { href: '/upload', label: 'Upload Resume', icon: Upload, color: 'from-cyan-500 to-teal-600' },
  { href: '/my-resumes', label: 'My Resumes', icon: FolderOpen, color: 'from-amber-500 to-orange-600' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      router.push('/');
    } catch (error) {
      toast.error('Failed to log out');
    }
  };

  const isActive = (href) => {
    if (href === '/') return router.pathname === '/';
    return router.pathname.startsWith(href);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'} px-4 py-5 border-b border-white/20`}>
        <div className="relative shrink-0">
          <div className="w-10 h-10 bg-linear-to-br from-emerald-600 via-green-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
            <FileText className="text-white" size={22} />
          </div>
          <Sparkles className="absolute -top-1 -right-1 text-yellow-400 animate-pulse" size={12} />
        </div>
        {!collapsed && (
          <span className="text-lg font-bold text-gradient whitespace-nowrap">SpellFolio AI</span>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'} px-3 py-3 rounded-xl transition-all duration-300 group relative ${
                active
                  ? 'bg-white/90 shadow-lg shadow-emerald-100 text-gray-800'
                  : 'text-gray-600 hover:bg-white/60 hover:text-gray-800'
              }`}
              title={collapsed ? item.label : ''}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                active
                  ? `bg-linear-to-br ${item.color} shadow-md`
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <Icon size={18} className={active ? 'text-white' : 'text-gray-500 group-hover:text-gray-700'} />
              </div>
              {!collapsed && (
                <span className={`text-sm font-medium whitespace-nowrap ${active ? 'font-semibold' : ''}`}>
                  {item.label}
                </span>
              )}
              {active && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-linear-to-b from-emerald-500 to-green-600 rounded-r-full"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Section */}
      {user && (
        <div className={`px-3 py-4 border-t border-white/20 ${collapsed ? 'items-center' : ''}`}>
          <div className={`flex ${collapsed ? 'flex-col items-center gap-2' : 'items-center gap-3'} mb-3`}>
            <div className="w-9 h-9 bg-linear-to-br from-emerald-500 to-green-500 rounded-full flex items-center justify-center shrink-0">
              {user.photoURL ? (
                <img src={user.photoURL} alt="" className="w-9 h-9 rounded-full object-cover" />
              ) : (
                <User size={16} className="text-white" />
              )}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">{user.displayName || 'User'}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className={`flex items-center ${collapsed ? 'justify-center' : 'gap-2'} w-full text-sm text-red-500 hover:text-white hover:bg-red-500 font-medium transition-all duration-300 px-3 py-2.5 rounded-xl`}
            title={collapsed ? 'Logout' : ''}
          >
            <LogOut size={16} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      )}

      {!user && (
        <div className="px-3 py-4 border-t border-white/20 space-y-2">
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center ${collapsed ? 'justify-center' : 'gap-2'} w-full text-sm text-gray-700 hover:text-emerald-600 font-medium transition-all duration-300 px-3 py-2.5 rounded-xl hover:bg-white/50`}
          >
            <User size={16} />
            {!collapsed && <span>Log In</span>}
          </Link>
          <Link
            href="/signup"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center ${collapsed ? 'justify-center' : 'gap-2'} w-full btn-primary text-sm py-2.5! justify-center`}
          >
            <Sparkles size={14} />
            {!collapsed && <span>Sign Up</span>}
          </Link>
        </div>
      )}

      {/* Collapse Toggle (Desktop only) */}
      <div className="hidden lg:block px-3 pb-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 text-xs text-gray-400 hover:text-gray-600 transition-colors py-2 rounded-lg hover:bg-white/40"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`lg:hidden fixed top-0 left-0 h-full w-64 z-50 glass-card border-r border-white/20 transform transition-transform duration-300 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-700"
        >
          <X size={16} />
        </button>
        <SidebarContent />
      </div>

      {/* Desktop Sidebar */}
      <div className={`hidden lg:block fixed top-0 left-0 h-full z-40 glass-card border-r border-white/20 transition-all duration-300 ${
        collapsed ? 'w-[72px]' : 'w-60'
      }`}>
        <SidebarContent />
      </div>
    </>
  );
}
