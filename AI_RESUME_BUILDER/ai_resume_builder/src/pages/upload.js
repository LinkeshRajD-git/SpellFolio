import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useAuth } from '@/context/AuthContext';
import { useResume } from '@/context/ResumeContext';
import {
  Upload as UploadIcon, FileText, Wand2, Sparkles, Loader2,
  Target, TrendingUp, Building2, AlertTriangle, CheckCircle,
  ArrowRight, Clipboard, Trash2, Brain, X
} from 'lucide-react';
import toast from 'react-hot-toast';

const AI_STEPS = [
  { label: 'Reading your resume...', icon: '📄' },
  { label: 'Analyzing content...', icon: '🔍' },
  { label: 'Enhancing with AI...', icon: '🧠' },
  { label: 'Calculating ATS score...', icon: '📊' },
  { label: 'Finding skill gaps...', icon: '🎯' },
  { label: 'Finalizing...', icon: '✨' },
];

export default function UploadResume() {
  const { user, loading: authLoading } = useAuth();
  const { dispatch } = useResume();
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [resumeText, setResumeText] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [fileName, setFileName] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const extractTextFromFile = async (file) => {
    const fileType = file.type;
    const name = file.name;

    if (fileType === 'text/plain' || name.endsWith('.txt')) {
      return await file.text();
    }

    if (fileType === 'application/pdf' || name.endsWith('.pdf')) {
      // Read as text - basic extraction
      try {
        const arrayBuffer = await file.arrayBuffer();
        const uint8 = new Uint8Array(arrayBuffer);
        let text = '';
        for (let i = 0; i < uint8.length; i++) {
          const char = uint8[i];
          if (char >= 32 && char <= 126) {
            text += String.fromCharCode(char);
          } else if (char === 10 || char === 13) {
            text += '\n';
          }
        }
        // Clean up PDF artifacts
        text = text
          .replace(/[\x00-\x1f]/g, ' ')
          .replace(/\s{3,}/g, '\n')
          .replace(/[^\x20-\x7E\n]/g, '')
          .trim();
        
        if (text.length < 50) {
          throw new Error('Could not extract text from PDF. Please paste your resume text instead.');
        }
        return text;
      } catch (e) {
        throw new Error('Could not read PDF. Please paste your resume text manually.');
      }
    }

    throw new Error('Unsupported file type. Please upload a .txt or .pdf file, or paste your resume text.');
  };

  const handleFileUpload = async (file) => {
    if (!file) return;

    try {
      setFileName(file.name);
      toast.loading('Reading file...', { id: 'file-read' });
      const text = await extractTextFromFile(file);
      setResumeText(text);
      toast.dismiss('file-read');
      toast.success(`Loaded ${file.name}`);
    } catch (error) {
      toast.dismiss('file-read');
      toast.error(error.message);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setResumeText(text);
        setFileName('Pasted from clipboard');
        toast.success('Resume text pasted!');
      }
    } catch {
      toast.error('Could not read clipboard. Please paste manually.');
    }
  };

  const handleEnhance = async () => {
    if (!resumeText.trim()) {
      toast.error('Please upload or paste your resume first');
      return;
    }

    if (!jobRole.trim()) {
      toast.error('Please enter your target job role');
      return;
    }

    setIsEnhancing(true);
    setAiStep(0);
    setResult(null);

    try {
      const stepInterval = setInterval(() => {
        setAiStep((prev) => (prev < AI_STEPS.length - 1 ? prev + 1 : prev));
      }, 2500);

      const response = await fetch('/api/enhance-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobRole }),
      });

      clearInterval(stepInterval);
      setAiStep(AI_STEPS.length - 1);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Enhancement failed');
      }

      setResult(data);
      toast.success(data.message || 'Resume enhanced!');
    } catch (error) {
      console.error('Enhancement failed:', error);
      toast.error(error.message || 'Failed to enhance resume');
    }
    setIsEnhancing(false);
    setAiStep(0);
  };

  const handleUseInBuilder = () => {
    if (!result?.enhanced) return;

    dispatch({ type: 'SET_FULL_RESUME', payload: result.enhanced });
    toast.success('Resume loaded into builder!');
    router.push('/builder');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-emerald-600" size={48} />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="blob w-96 h-96 bg-cyan-300/20 -top-20 -left-48 animate-float"></div>
      <div className="blob w-80 h-80 bg-teal-300/20 bottom-0 right-0 animate-float" style={{ animationDelay: '3s' }}></div>

      <Head>
        <title>Upload Resume – SpellFolio AI</title>
      </Head>

      <div className="max-w-5xl mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-cyan-700 px-5 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg border border-white/50 animate-float">
            <UploadIcon size={16} className="text-cyan-500" />
            Upload & Enhance
            <Sparkles size={14} className="text-yellow-500" />
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-2xl">
            Upload Your
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-200 via-teal-200 to-emerald-200">
              Existing Resume
            </span>
          </h1>

          <p className="mt-6 text-lg text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            Upload a PDF or paste your resume text, and our AI will enhance it with ATS-optimized content, 
            scoring, and professional improvements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Upload Section */}
          <div className="space-y-6">
            {/* Job Role */}
            <div className="glass-card-dark rounded-2xl p-6">
              <label className="form-label flex items-center gap-2">
                <div className="w-6 h-6 bg-linear-to-br from-cyan-500 to-teal-600 rounded-md flex items-center justify-center">
                  <Target size={12} className="text-white" />
                </div>
                Target Job Role
              </label>
              <input
                type="text"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                placeholder="e.g., Software Engineer, Data Scientist, Product Manager"
                className="input-field"
              />
            </div>

            {/* Upload Area */}
            <div className="glass-card-dark rounded-2xl p-6">
              <label className="form-label flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-linear-to-br from-violet-500 to-purple-600 rounded-md flex items-center justify-center">
                  <FileText size={12} className="text-white" />
                </div>
                Resume Content
              </label>

              {!resumeText ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                  onDragLeave={() => setDragActive(false)}
                  className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 cursor-pointer ${
                    dragActive
                      ? 'border-cyan-500 bg-cyan-50/50'
                      : 'border-gray-300 hover:border-cyan-400 hover:bg-cyan-50/30'
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="w-16 h-16 bg-linear-to-br from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-200">
                    <UploadIcon className="text-white" size={28} />
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">
                    Drop your resume here or click to browse
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Supports .pdf and .txt files
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); handlePaste(); }}
                      className="flex items-center gap-2 text-sm font-medium text-cyan-600 bg-cyan-50 px-4 py-2 rounded-xl hover:bg-cyan-100 transition-colors"
                    >
                      <Clipboard size={14} />
                      Paste from Clipboard
                    </button>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.txt,.doc,.docx"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files[0])}
                  />
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-600 flex items-center gap-2">
                      <CheckCircle size={14} className="text-green-500" />
                      {fileName || 'Resume loaded'}
                    </span>
                    <button
                      onClick={() => { setResumeText(''); setFileName(''); setResult(null); }}
                      className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1"
                    >
                      <Trash2 size={14} />
                      Clear
                    </button>
                  </div>
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    rows={12}
                    className="input-field font-mono text-xs resize-none"
                    placeholder="Your resume text appears here..."
                  />
                </div>
              )}
            </div>

            {/* Enhance Button */}
            <button
              onClick={handleEnhance}
              disabled={isEnhancing || !resumeText.trim() || !jobRole.trim()}
              className="w-full group relative overflow-hidden bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white px-6 py-4 rounded-2xl font-bold shadow-xl shadow-violet-200 transition-all duration-500 hover:scale-[1.02] hover:shadow-violet-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3 text-lg"
            >
              <span className="absolute inset-0 bg-linear-to-r from-fuchsia-600 via-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative z-10 flex items-center gap-3">
                {isEnhancing ? (
                  <Loader2 className="animate-spin" size={22} />
                ) : (
                  <Wand2 size={22} className="group-hover:rotate-12 transition-transform duration-300" />
                )}
                {isEnhancing ? AI_STEPS[aiStep]?.label : 'Enhance with AI'}
                {!isEnhancing && <Sparkles size={16} className="text-yellow-300" />}
              </span>
            </button>

            {/* AI Progress */}
            {isEnhancing && (
              <div className="glass-card p-5 rounded-2xl border border-violet-200 bg-linear-to-r from-violet-50/80 to-purple-50/80">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-linear-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center animate-pulse">
                    <Brain className="text-white" size={16} />
                  </div>
                  <span className="font-bold text-violet-800 text-sm">AI Enhancement in Progress</span>
                </div>
                <div className="space-y-2">
                  {AI_STEPS.map((step, i) => (
                    <div key={i} className={`flex items-center gap-3 transition-all duration-500 ${i <= aiStep ? 'opacity-100' : 'opacity-30'}`}>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-all duration-500 ${
                        i < aiStep ? 'bg-green-500 text-white' : i === aiStep ? 'bg-violet-500 text-white animate-pulse' : 'bg-gray-200 text-gray-400'
                      }`}>
                        {i < aiStep ? '✓' : step.icon}
                      </div>
                      <span className={`text-xs font-medium ${i <= aiStep ? 'text-gray-700' : 'text-gray-400'}`}>{step.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div className="h-full bg-linear-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-700" style={{ width: `${((aiStep + 1) / AI_STEPS.length) * 100}%` }}></div>
                </div>
              </div>
            )}
          </div>

          {/* Right - Results */}
          <div className="space-y-6">
            {!result && !isEnhancing && (
              <div className="glass-card-dark rounded-2xl p-12 text-center">
                <div className="w-20 h-20 bg-linear-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Wand2 className="text-gray-400" size={36} />
                </div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">Enhancement Results</h3>
                <p className="text-gray-500 text-sm">Upload your resume and click enhance to see AI-powered improvements here.</p>
              </div>
            )}

            {result && (
              <>
                {/* ATS Score Card */}
                <div className="glass-card-dark rounded-2xl p-6">
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      result.ats.score >= 80 ? 'bg-linear-to-br from-green-500 to-emerald-600' :
                      result.ats.score >= 60 ? 'bg-linear-to-br from-yellow-500 to-orange-500' :
                      'bg-linear-to-br from-red-500 to-rose-500'
                    }`}>
                      <Target className="text-white" size={20} />
                    </div>
                    ATS Score: {result.ats.score}/100
                    <span className={`ml-auto text-sm font-bold px-3 py-1 rounded-full ${
                      result.ats.grade === 'A+' || result.ats.grade === 'A' ? 'bg-green-100 text-green-700' :
                      result.ats.grade === 'B+' || result.ats.grade === 'B' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {result.ats.grade}
                    </span>
                  </h3>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        result.ats.score >= 80 ? 'bg-linear-to-r from-green-500 to-emerald-500' :
                        result.ats.score >= 60 ? 'bg-linear-to-r from-yellow-500 to-orange-500' :
                        'bg-linear-to-r from-red-500 to-rose-500'
                      }`}
                      style={{ width: `${result.ats.score}%` }}
                    ></div>
                  </div>
                </div>

                {/* Skill Coverage */}
                {result.skillGaps && (
                  <div className="glass-card-dark rounded-2xl p-6">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                        <TrendingUp className="text-white" size={16} />
                      </div>
                      Skill Coverage: {result.skillGaps.coverage}%
                    </h3>
                    {result.skillGaps.missing?.length > 0 && (
                      <div>
                        <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                          <AlertTriangle size={12} className="text-amber-500" />
                          Missing Skills:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {result.skillGaps.missing.slice(0, 8).map((skill, i) => (
                            <span key={i} className="px-2 py-0.5 bg-red-50 text-red-600 text-xs rounded-full border border-red-200">{skill}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Suggestions */}
                {result.suggestions?.length > 0 && (
                  <div className="glass-card-dark rounded-2xl p-6">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <div className="w-8 h-8 bg-linear-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                        <Sparkles className="text-white" size={16} />
                      </div>
                      Suggestions
                    </h3>
                    <ul className="space-y-2">
                      {result.suggestions.slice(0, 5).map((s, i) => (
                        <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                          <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={12} />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Company Matches */}
                {result.companyMatches?.length > 0 && (
                  <div className="glass-card-dark rounded-2xl p-6">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <div className="w-8 h-8 bg-linear-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Building2 className="text-white" size={16} />
                      </div>
                      Company Matches
                    </h3>
                    <div className="space-y-2">
                      {result.companyMatches.slice(0, 4).map((match, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700">{match.company}</span>
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            match.probability >= 70 ? 'bg-green-100 text-green-700' :
                            match.probability >= 50 ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {match.probability}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Use in Builder Button */}
                <button
                  onClick={handleUseInBuilder}
                  className="w-full bg-linear-to-r from-emerald-600 via-green-600 to-teal-500 text-white px-6 py-4 rounded-2xl font-bold shadow-xl shadow-emerald-200 transition-all duration-500 hover:scale-[1.02] hover:shadow-emerald-300 flex items-center justify-center gap-3 text-lg"
                >
                  <ArrowRight size={22} />
                  Open in Resume Builder
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
