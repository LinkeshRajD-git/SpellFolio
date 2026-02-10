import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useAuth } from '@/context/AuthContext';
import { useResume } from '@/context/ResumeContext';
import { LayoutTemplate, Check, ArrowRight, Sparkles, Star, Crown, Palette, Briefcase, Lightbulb, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const templates = [
  {
    id: 'classic',
    name: 'Classic Professional',
    description: 'Traditional layout with clean lines. Perfect for corporate & finance roles.',
    icon: Briefcase,
    color: 'from-gray-700 to-gray-900',
    shadow: 'shadow-gray-300',
    accent: '#1f2937',
    preview: {
      headerBg: 'bg-gray-800',
      headerText: 'text-white',
      sectionBorder: 'border-gray-800',
      bodyFont: "'Georgia', serif",
    },
    popular: false,
  },
  {
    id: 'modern',
    name: 'Modern Minimal',
    description: 'Clean, spacious design with subtle accent colors. Great for tech & startups.',
    icon: Zap,
    color: 'from-blue-500 to-indigo-600',
    shadow: 'shadow-blue-200',
    accent: '#4f46e5',
    preview: {
      headerBg: 'bg-white',
      headerText: 'text-indigo-600',
      sectionBorder: 'border-indigo-400',
      bodyFont: "'Inter', sans-serif",
    },
    popular: true,
  },
  {
    id: 'creative',
    name: 'Creative Bold',
    description: 'Vibrant layout with a bold sidebar. Ideal for design & marketing roles.',
    icon: Palette,
    color: 'from-violet-500 to-purple-600',
    shadow: 'shadow-violet-200',
    accent: '#7c3aed',
    preview: {
      headerBg: 'bg-violet-600',
      headerText: 'text-white',
      sectionBorder: 'border-violet-400',
      bodyFont: "'Poppins', sans-serif",
    },
    popular: false,
  },
  {
    id: 'executive',
    name: 'Executive Premium',
    description: 'Sophisticated design with gold accents. For senior & leadership positions.',
    icon: Crown,
    color: 'from-amber-600 to-yellow-600',
    shadow: 'shadow-amber-200',
    accent: '#d97706',
    preview: {
      headerBg: 'bg-amber-700',
      headerText: 'text-white',
      sectionBorder: 'border-amber-600',
      bodyFont: "'Playfair Display', serif",
    },
    popular: false,
  },
  {
    id: 'tech',
    name: 'Tech Developer',
    description: 'Code-inspired layout with monospace touches. Built for software engineers.',
    icon: Lightbulb,
    color: 'from-emerald-500 to-teal-600',
    shadow: 'shadow-emerald-200',
    accent: '#059669',
    preview: {
      headerBg: 'bg-gray-900',
      headerText: 'text-emerald-400',
      sectionBorder: 'border-emerald-500',
      bodyFont: "'JetBrains Mono', monospace",
    },
    popular: true,
  },
  {
    id: 'elegant',
    name: 'Elegant Serif',
    description: 'Timeless serif typography with refined spacing. Great for academia & law.',
    icon: Star,
    color: 'from-rose-500 to-pink-600',
    shadow: 'shadow-rose-200',
    accent: '#e11d48',
    preview: {
      headerBg: 'bg-white',
      headerText: 'text-rose-700',
      sectionBorder: 'border-rose-400',
      bodyFont: "'Merriweather', serif",
    },
    popular: false,
  },
];

function TemplatePreview({ template }) {
  const p = template.preview;
  return (
    <div className="w-full aspect-[8.5/11] bg-white rounded-lg overflow-hidden shadow-inner border border-gray-200 text-left">
      {/* Mini Header */}
      <div className={`${p.headerBg} px-4 py-3`}>
        <div className={`h-3 w-24 ${p.headerText === 'text-white' ? 'bg-white/80' : 'bg-current opacity-70'} rounded-full mb-1.5`}></div>
        <div className={`h-1.5 w-16 ${p.headerText === 'text-white' ? 'bg-white/50' : 'bg-current opacity-40'} rounded-full`}></div>
        <div className="flex gap-2 mt-2">
          <div className={`h-1 w-12 ${p.headerText === 'text-white' ? 'bg-white/40' : 'bg-current opacity-30'} rounded-full`}></div>
          <div className={`h-1 w-10 ${p.headerText === 'text-white' ? 'bg-white/40' : 'bg-current opacity-30'} rounded-full`}></div>
          <div className={`h-1 w-14 ${p.headerText === 'text-white' ? 'bg-white/40' : 'bg-current opacity-30'} rounded-full`}></div>
        </div>
      </div>
      {/* Mini Body */}
      <div className="px-4 py-3 space-y-3">
        {/* Summary */}
        <div>
          <div className={`h-1.5 w-20 bg-gray-700 rounded-full mb-1.5`} style={{ backgroundColor: template.accent }}></div>
          <div className="space-y-1">
            <div className="h-1 w-full bg-gray-200 rounded-full"></div>
            <div className="h-1 w-11/12 bg-gray-200 rounded-full"></div>
            <div className="h-1 w-9/12 bg-gray-200 rounded-full"></div>
          </div>
        </div>
        {/* Experience */}
        <div>
          <div className={`h-1.5 w-16 bg-gray-700 rounded-full mb-1.5`} style={{ backgroundColor: template.accent }}></div>
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <div className="h-1 w-20 bg-gray-300 rounded-full"></div>
              <div className="h-1 w-10 bg-gray-200 rounded-full"></div>
            </div>
            <div className="h-1 w-full bg-gray-100 rounded-full"></div>
            <div className="h-1 w-10/12 bg-gray-100 rounded-full"></div>
          </div>
        </div>
        {/* Skills */}
        <div>
          <div className={`h-1.5 w-12 bg-gray-700 rounded-full mb-1.5`} style={{ backgroundColor: template.accent }}></div>
          <div className="flex flex-wrap gap-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-2 rounded-full bg-gray-100" style={{ width: `${20 + Math.random() * 20}px` }}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Templates() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const { user, loading: authLoading } = useAuth();
  const { dispatch } = useResume();
  const router = useRouter();

  const handleUseTemplate = (template) => {
    if (!user) {
      toast.error('Please login to use templates');
      router.push('/login');
      return;
    }

    setSelectedTemplate(template.id);

    // Store template choice in localStorage for the builder to use
    localStorage.setItem('selectedTemplate', JSON.stringify({
      id: template.id,
      name: template.name,
      accent: template.accent,
      bodyFont: template.preview.bodyFont,
    }));

    toast.success(`${template.name} template selected!`);
    setTimeout(() => router.push('/builder'), 800);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="blob w-96 h-96 bg-blue-300/20 -top-20 -left-48 animate-float"></div>
      <div className="blob w-80 h-80 bg-violet-300/20 bottom-0 right-0 animate-float" style={{ animationDelay: '3s' }}></div>

      <Head>
        <title>Resume Templates – SpellFolio AI</title>
      </Head>

      <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-blue-700 px-5 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg border border-white/50 animate-float">
            <LayoutTemplate size={16} className="text-blue-500" />
            New Resume Templates
            <Sparkles size={14} className="text-yellow-500" />
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-2xl">
            Choose Your
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-200 via-blue-200 to-violet-200">
              Perfect Template
            </span>
          </h1>

          <p className="mt-6 text-lg text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            Pick a professionally designed template, then use our AI to fill and enhance your resume content.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => {
            const Icon = template.icon;
            const isSelected = selectedTemplate === template.id;
            return (
              <div
                key={template.id}
                className={`glass-card-dark rounded-3xl overflow-hidden transition-all duration-500 group cursor-pointer hover:shadow-2xl ${
                  isSelected ? 'ring-4 ring-emerald-500 ring-offset-4 ring-offset-transparent scale-[1.02]' : 'hover:scale-[1.02]'
                }`}
                onClick={() => handleUseTemplate(template)}
              >
                {/* Popular Badge */}
                {template.popular && (
                  <div className="absolute top-4 right-4 z-10 bg-linear-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <Star size={10} fill="currentColor" />
                    Popular
                  </div>
                )}

                {/* Preview */}
                <div className="p-6 pb-4 relative">
                  <TemplatePreview template={template} />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl flex items-end justify-center pb-8">
                    <div className="flex items-center gap-2 bg-white text-gray-800 px-5 py-2.5 rounded-xl font-semibold shadow-xl text-sm">
                      <ArrowRight size={16} />
                      Use Template
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="px-6 pb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 bg-linear-to-br ${template.color} rounded-xl flex items-center justify-center shadow-lg ${template.shadow}`}>
                      <Icon className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{template.name}</h3>
                    </div>
                    {isSelected && (
                      <div className="ml-auto w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                        <Check className="text-white" size={16} />
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{template.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-white/70 text-sm">
            All templates are ATS-friendly and optimized for job applications.
          </p>
        </div>
      </div>
    </div>
  );
}
