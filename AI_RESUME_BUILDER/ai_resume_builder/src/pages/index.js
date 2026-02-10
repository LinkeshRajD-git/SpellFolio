import Head from 'next/head';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { FileText, Wand2, CheckCircle, BarChart, ArrowRight, Sparkles, Zap, Shield, Star } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="blob w-96 h-96 bg-green-400/30 top-20 -left-48 animate-float" style={{ animationDelay: '0s' }}></div>
      <div className="blob w-80 h-80 bg-teal-400/30 top-40 right-0 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="blob w-72 h-72 bg-teal-300/20 bottom-20 left-1/3 animate-float" style={{ animationDelay: '4s' }}></div>

      <Head>
        <title>SpellFolio AI – ATS Resume Builder</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="max-w-6xl mx-auto px-4 py-16 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-emerald-700 px-5 py-2 rounded-full text-sm font-semibold mb-8 shadow-lg border border-white/50 animate-float">
            <Sparkles size={16} className="text-yellow-500" />
            AI-Powered Resume Building
            <Zap size={14} className="text-orange-500" />
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-2xl">
            Build Your Perfect
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-200 via-emerald-200 to-teal-200">
              ATS-Friendly Resume
            </span>
          </h1>

          <p className="mt-8 text-xl text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            Enter your details. Our AI engine rewrites your content with powerful action verbs,
            relevant keywords, and professional formatting — then export as PDF instantly.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href={user ? '/builder' : '/signup'}
              className="group relative overflow-hidden bg-white text-emerald-700 text-lg font-bold px-10 py-4 rounded-2xl shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-white/25 flex items-center gap-3"
            >
              <span className="absolute inset-0 bg-linear-to-r from-emerald-600 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative z-10 group-hover:text-white transition-colors duration-500 flex items-center gap-2">
                {user ? 'Go to Builder' : 'Get Started Free'}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
            {!user && (
              <Link
                href="/login"
                className="text-lg font-semibold px-10 py-4 rounded-2xl text-white border-2 border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
              >
                Log In
              </Link>
            )}
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <Shield size={18} className="text-green-300" />
              <span>100% Free</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <Star size={18} className="text-yellow-300" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <Zap size={18} className="text-orange-300" />
              <span>Instant PDF</span>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="glass-card-dark p-7 rounded-3xl card-hover group cursor-default">
            <div className="icon-container bg-linear-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-200 group-hover:scale-110 group-hover:rotate-3 mb-5">
              <FileText className="text-white" size={26} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Smart Intake</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Fill in your details through an intuitive step-by-step wizard. Upload a photo too.
            </p>
          </div>

          <div className="glass-card-dark p-7 rounded-3xl card-hover group cursor-default">
            <div className="icon-container bg-linear-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-200 group-hover:scale-110 group-hover:rotate-3 mb-5">
              <Wand2 className="text-white" size={26} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">AI Rewriting</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              One click transforms your bullet points into action-oriented, ATS-optimized content.
            </p>
          </div>

          <div className="glass-card-dark p-7 rounded-3xl card-hover group cursor-default">
            <div className="icon-container bg-linear-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-200 group-hover:scale-110 group-hover:rotate-3 mb-5">
              <CheckCircle className="text-white" size={26} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">ATS Scoring</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Built-in scanner checks keyword density and formatting for maximum ATS compatibility.
            </p>
          </div>

          <div className="glass-card-dark p-7 rounded-3xl card-hover group cursor-default">
            <div className="icon-container bg-linear-to-br from-cyan-500 to-sky-600 shadow-lg shadow-cyan-200 group-hover:scale-110 group-hover:rotate-3 mb-5">
              <BarChart className="text-white" size={26} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">PDF Export</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Download a clean, professional PDF ready to submit to any job application portal.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="glass-card-dark rounded-3xl p-10 md:p-14">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gradient mb-14">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-linear-to-br from-blue-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-2xl shadow-blue-200 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  1
                </div>
                <div className="absolute -inset-2 bg-linear-to-br from-blue-400 to-indigo-400 rounded-2xl opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-500"></div>
              </div>
              <h3 className="font-bold text-gray-800 text-xl mb-3">Enter Your Details</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Fill in personal info, education, experience, projects, and skills.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-linear-to-br from-violet-500 to-purple-600 text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-2xl shadow-violet-200 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  2
                </div>
                <div className="absolute -inset-2 bg-linear-to-br from-violet-400 to-purple-400 rounded-2xl opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-500"></div>
              </div>
              <h3 className="font-bold text-gray-800 text-xl mb-3">AI Enhances Content</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Our AI rewrites your descriptions with impactful language and ATS keywords.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-linear-to-br from-amber-500 to-orange-600 text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-2xl shadow-amber-200 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  3
                </div>
                <div className="absolute -inset-2 bg-linear-to-br from-amber-400 to-orange-400 rounded-2xl opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-500"></div>
              </div>
              <h3 className="font-bold text-gray-800 text-xl mb-3">Download & Apply</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Preview your polished resume and download it as a professional PDF.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-20 py-8 text-center text-sm text-white/60 border-t border-white/10">
        <p>© 2026 SpellFolio AI. Built to help students land their dream jobs.</p>
      </footer>
    </div>
  );
}
