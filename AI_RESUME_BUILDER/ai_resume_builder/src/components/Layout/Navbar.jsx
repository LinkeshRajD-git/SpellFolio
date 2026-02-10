import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { FileText, LogOut, User, Sparkles, FolderOpen } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      router.push('/');
    } catch (error) {
      toast.error('Failed to log out');
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 bg-linear-to-br from-emerald-600 via-green-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-emerald-300 transition-all duration-300">
                <FileText className="text-white" size={22} />
              </div>
              <Sparkles className="absolute -top-1 -right-1 text-yellow-400 animate-pulse" size={14} />
            </div>
            <span className="text-xl font-bold text-gradient">SpellFolio AI</span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link
                  href="/builder"
                  className="hidden sm:flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-medium transition-all duration-300 px-4 py-2 rounded-xl hover:bg-white/50"
                >
                  <Sparkles size={16} />
                  Resume Builder
                </Link>
                <Link
                  href="/my-resumes"
                  className="hidden sm:flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-medium transition-all duration-300 px-4 py-2 rounded-xl hover:bg-white/50"
                >
                  <FolderOpen size={16} />
                  My Resumes
                </Link>
                <div className="flex items-center gap-3 ml-2 pl-4 border-l border-gray-200/50">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-linear-to-r from-emerald-50 to-green-50 rounded-full border border-emerald-100">
                    <div className="w-7 h-7 bg-linear-to-br from-emerald-500 to-green-500 rounded-full flex items-center justify-center">
                      <User size={14} className="text-white" />
                    </div>
                    <span className="hidden sm:inline text-sm font-medium text-gray-700">{user.displayName || user.email?.split('@')[0]}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 text-sm text-red-500 hover:text-white hover:bg-red-500 font-medium transition-all duration-300 px-3 py-2 rounded-xl"
                  >
                    <LogOut size={16} />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-emerald-600 font-medium transition-all duration-300 px-4 py-2 rounded-xl hover:bg-white/50"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="btn-primary text-sm py-2.5! px-6! flex items-center gap-2"
                >
                  <Sparkles size={14} />
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
