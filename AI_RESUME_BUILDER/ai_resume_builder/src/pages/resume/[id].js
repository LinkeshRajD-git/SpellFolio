import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { FileText, Download, ArrowLeft, Target, TrendingUp, Building2, Calendar, Loader2, Sparkles, AlertTriangle, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ViewResume() {
  const router = useRouter();
  const { id } = router.query;
  const { user, loading: authLoading } = useAuth();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const resumeRef = useRef(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user && id) {
      fetchResume();
    }
  }, [user, id]);

  const fetchResume = async () => {
    try {
      const response = await fetch(`/api/resume/${id}?firebaseUid=${user.uid}`);
      const data = await response.json();

      if (response.ok) {
        setResume(data.resume);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.error('Failed to fetch resume:', error);
      toast.error('Resume not found');
      router.push('/my-resumes');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;

      const element = resumeRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;

      pdf.addImage(imgData, 'PNG', imgX, 0, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${resume.rawInput?.personalDetails?.fullName || 'resume'}_resume.pdf`);

      toast.success('PDF downloaded!');
    } catch (error) {
      toast.error('Failed to download PDF');
    }
    setIsDownloading(false);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const [year, month] = dateStr.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(month) - 1]} ${year}`;
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-50 via-white to-green-50">
        <Loader2 className="animate-spin text-emerald-600" size={40} />
      </div>
    );
  }

  if (!resume) return null;

  const { rawInput, atsScore, atsBreakdown, skillGaps, suggestions, companyMatches } = resume;
  const { personalDetails, education, experience, projects, skills, extras } = rawInput || {};

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-white to-green-50">
      <main className="container mx-auto px-4 py-8 pt-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => router.push('/my-resumes')}
              className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors"
            >
              <ArrowLeft size={20} />
              Back to My Resumes
            </button>
            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="bg-linear-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              {isDownloading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Download size={18} />
              )}
              Download PDF
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Resume Preview */}
            <div className="lg:col-span-2">
              <div className="relative">
                <div className="absolute -inset-1 bg-linear-to-r from-emerald-500 via-green-500 to-pink-500 rounded-2xl opacity-20 blur-lg"></div>
                <div className="relative border-2 border-white/50 shadow-2xl rounded-2xl overflow-hidden bg-white">
                  <div
                    ref={resumeRef}
                    className="bg-white p-10"
                    style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                  >
                    {/* Header */}
                    <div className="border-b-2 border-gray-800 pb-4 mb-5">
                      <h1 className="text-3xl font-bold text-gray-900">{personalDetails?.fullName}</h1>
                      {personalDetails?.jobRole && (
                        <p className="text-base text-blue-800 font-medium mt-0.5">{personalDetails.jobRole}</p>
                      )}
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600 mt-2">
                        {personalDetails?.email && <span>{personalDetails.email}</span>}
                        {personalDetails?.phone && <span>• {personalDetails.phone}</span>}
                        {personalDetails?.address && <span>• {personalDetails.address}</span>}
                      </div>
                    </div>

                    {/* Summary */}
                    {personalDetails?.summary && (
                      <div className="mb-5">
                        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
                          Professional Summary
                        </h2>
                        <p className="text-xs text-gray-700 leading-relaxed">{personalDetails.summary}</p>
                      </div>
                    )}

                    {/* Experience */}
                    {experience?.length > 0 && experience[0]?.company && (
                      <div className="mb-5">
                        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
                          Experience
                        </h2>
                        {experience.filter(e => e.company).map((exp, i) => (
                          <div key={i} className="mb-3">
                            <div className="flex justify-between items-baseline">
                              <span className="text-xs font-bold text-gray-800">{exp.position}</span>
                              <span className="text-xs text-gray-500">
                                {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600">{exp.company}</p>
                            {exp.description && (
                              <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5">
                                {exp.description.split('\n').filter(Boolean).map((line, j) => (
                                  <li key={j} className="text-xs text-gray-700">{line.replace(/^[-•]\s*/, '')}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Projects */}
                    {projects?.length > 0 && projects[0]?.title && (
                      <div className="mb-5">
                        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
                          Projects
                        </h2>
                        {projects.filter(p => p.title).map((proj, i) => (
                          <div key={i} className="mb-3">
                            <span className="text-xs font-bold text-gray-800">{proj.title}</span>
                            {proj.technologies && (
                              <p className="text-xs text-gray-500 italic">Tech: {proj.technologies}</p>
                            )}
                            {proj.description && (
                              <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5">
                                {proj.description.split('\n').filter(Boolean).map((line, j) => (
                                  <li key={j} className="text-xs text-gray-700">{line.replace(/^[-•]\s*/, '')}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Skills */}
                    {(skills?.technical || skills?.soft) && (
                      <div className="mb-5">
                        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
                          Skills
                        </h2>
                        <div className="space-y-1 text-xs text-gray-700">
                          {skills.technical && <p><strong>Technical:</strong> {skills.technical}</p>}
                          {skills.soft && <p><strong>Soft Skills:</strong> {skills.soft}</p>}
                        </div>
                      </div>
                    )}

                    {/* Education */}
                    {education?.length > 0 && education[0]?.institution && (
                      <div className="mb-5">
                        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
                          Education
                        </h2>
                        {education.filter(e => e.institution).map((edu, i) => (
                          <div key={i} className="mb-2">
                            <span className="text-xs font-bold text-gray-800">
                              {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                            </span>
                            <p className="text-xs text-gray-600">{edu.institution}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Analytics */}
            <div className="space-y-4">
              {/* ATS Score */}
              <div className="glass-card p-6 rounded-2xl border border-white/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    atsScore >= 80 ? 'bg-linear-to-br from-green-500 to-emerald-600' :
                    atsScore >= 60 ? 'bg-linear-to-br from-yellow-500 to-orange-500' :
                    'bg-linear-to-br from-red-500 to-pink-500'
                  }`}>
                    <Target className="text-white" size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">ATS Score</p>
                    <p className="text-3xl font-bold text-gray-800">{atsScore || 0}/100</p>
                  </div>
                </div>
                
                {atsBreakdown && (
                  <div className="space-y-2">
                    {Object.entries(atsBreakdown).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center">
                        <span className="text-xs text-gray-500 capitalize">{key}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-linear-to-r from-emerald-500 to-green-500 rounded-full"
                              style={{ width: `${value}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-gray-700">{value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Skill Gaps */}
              {skillGaps?.length > 0 && (
                <div className="glass-card p-6 rounded-2xl border border-white/50">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <AlertTriangle className="text-amber-500" size={18} />
                    Skills to Add
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGaps.slice(0, 6).map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-amber-50 text-amber-700 text-xs rounded-full border border-amber-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggestions */}
              {suggestions?.length > 0 && (
                <div className="glass-card p-6 rounded-2xl border border-white/50">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Sparkles className="text-emerald-500" size={18} />
                    Suggestions
                  </h3>
                  <ul className="space-y-2">
                    {suggestions.slice(0, 4).map((s, i) => (
                      <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                        <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={12} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Company Matches */}
              {companyMatches?.length > 0 && (
                <div className="glass-card p-6 rounded-2xl border border-white/50">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Building2 className="text-emerald-500" size={18} />
                    Company Matches
                  </h3>
                  <div className="space-y-3">
                    {companyMatches.slice(0, 4).map((match, i) => (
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

              {/* Created Date */}
              <div className="glass-card p-4 rounded-2xl border border-white/50">
                <div className="flex items-center gap-3 text-gray-500">
                  <Calendar size={18} />
                  <span className="text-sm">
                    Created {new Date(resume.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
