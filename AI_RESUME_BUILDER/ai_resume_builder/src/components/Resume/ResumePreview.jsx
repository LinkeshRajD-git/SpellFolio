import { useState, useRef } from 'react';
import { useResume } from '@/context/ResumeContext';
import { useAuth } from '@/context/AuthContext';
import { Wand2, Download, Loader2, Sparkles, FileText, Zap, Target, TrendingUp, Building2, AlertTriangle, CheckCircle, Save, Brain, BarChart3, Lightbulb, Rocket } from 'lucide-react';
import toast from 'react-hot-toast';

const AI_STEPS = [
  { label: 'Analyzing content...', icon: '🔍' },
  { label: 'Enhancing with AI...', icon: '🧠' },
  { label: 'Calculating ATS score...', icon: '📊' },
  { label: 'Finding skill gaps...', icon: '🎯' },
  { label: 'Matching companies...', icon: '🏢' },
  { label: 'Finalizing...', icon: '✨' },
];

export default function ResumePreview() {
  const { resumeData, dispatch } = useResume();
  const { user } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [atsResult, setAtsResult] = useState(null);
  const [skillGaps, setSkillGaps] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [companyMatches, setCompanyMatches] = useState([]);
  const resumeRef = useRef(null);

  const { personalDetails, education, experience, projects, skills, extras } = resumeData;

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const [year, month] = dateStr.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(month) - 1]} ${year}`;
  };

  const handleAIEnhance = async () => {
    setIsGenerating(true);
    setAiStep(0);
    try {
      // Animate through steps while API processes
      const stepInterval = setInterval(() => {
        setAiStep(prev => prev < AI_STEPS.length - 1 ? prev + 1 : prev);
      }, 2500);

      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resumeData),
      });

      clearInterval(stepInterval);
      setAiStep(AI_STEPS.length - 1);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to enhance resume');
      }

      if (data.enhanced) {
        dispatch({ type: 'SET_FULL_RESUME', payload: data.enhanced });
        if (data.ats) setAtsResult(data.ats);
        if (data.skillGaps) setSkillGaps(data.skillGaps);
        if (data.suggestions) setSuggestions(data.suggestions);
        if (data.companyMatches) setCompanyMatches(data.companyMatches);
        toast.success(data.message || 'Resume enhanced with AI!');
      }
    } catch (error) {
      console.error('AI Enhancement failed:', error);
      toast.error(error.message || 'AI enhancement failed. Check your API key.');
    }
    setIsGenerating(false);
    setAiStep(0);
  };

  const handleSaveResume = async () => {
    if (!user) {
      toast.error('Please login to save your resume');
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch('/api/resume/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firebaseUid: user.uid,
          jobRole: personalDetails?.jobRole || 'Software Engineer',
          rawInput: resumeData,
          aiGenerated: resumeData,
          atsScore: atsResult?.score || 0,
          atsBreakdown: atsResult?.breakdown || {},
          skillGaps: skillGaps?.missing || [],
          suggestions: suggestions,
          companyMatches: companyMatches
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to save resume');
      toast.success('Resume saved successfully!');
    } catch (error) {
      console.error('Save failed:', error);
      toast.error(error.message || 'Failed to save resume');
    }
    setIsSaving(false);
  };

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const element = resumeRef.current;
      if (!element) {
        toast.error('Resume preview not ready. Please add some details first.');
        setIsDownloading(false);
        return;
      }

      toast.loading('Preparing PDF...', { id: 'pdf-download' });

      // Wait for React re-render to complete (important after AI enhancement)
      await new Promise(resolve => setTimeout(resolve, 500));

      // Temporarily remove overflow-hidden from parent for proper capture
      const parentWithOverflow = element.closest('.overflow-hidden');
      if (parentWithOverflow) {
        parentWithOverflow.style.overflow = 'visible';
      }

      // Also handle the scrollable preview container
      const scrollContainer = element.closest('.overflow-y-auto');
      let savedScrollTop = 0;
      if (scrollContainer) {
        savedScrollTop = scrollContainer.scrollTop;
        scrollContainer.scrollTop = 0;
        scrollContainer.style.overflow = 'visible';
        scrollContainer.style.maxHeight = 'none';
      }

      // Brief pause for layout to settle
      await new Promise(resolve => setTimeout(resolve, 100));

      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
          // Ensure the cloned element is fully visible
          const clonedEl = clonedDoc.querySelector('[data-resume-pdf]');
          if (clonedEl) {
            clonedEl.style.overflow = 'visible';
            clonedEl.style.height = 'auto';
          }
        }
      });

      // Restore overflow
      if (parentWithOverflow) {
        parentWithOverflow.style.overflow = 'hidden';
      }
      if (scrollContainer) {
        scrollContainer.style.overflow = '';
        scrollContainer.style.maxHeight = '';
        scrollContainer.scrollTop = savedScrollTop;
      }

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // Scale to fit page width, handle multi-page
      const ratio = pdfWidth / imgWidth;
      const scaledHeight = imgHeight * ratio;

      let heightLeft = scaledHeight;
      let position = 0;

      // First page
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, scaledHeight);
      heightLeft -= pdfHeight;

      // Additional pages if content overflows
      while (heightLeft > 0) {
        position -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, scaledHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(`${personalDetails.fullName || 'resume'}_resume.pdf`);
      toast.dismiss('pdf-download');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF Download failed:', error);
      toast.dismiss('pdf-download');
      toast.error('Failed to download PDF. Please try again.');
    }
    setIsDownloading(false);
  };

  const hasContent = personalDetails.fullName || personalDetails.email;

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
          <FileText className="text-white" size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gradient">Live Preview</h2>
          <p className="text-gray-500 text-sm">Your resume updates in real-time as you type.</p>
        </div>
      </div>

      {/* AI Enhancement Progress */}
      {isGenerating && (
        <div className="my-4 glass-card p-5 rounded-2xl border border-violet-200 bg-linear-to-r from-violet-50/80 to-purple-50/80">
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

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 my-5">
        <button
          onClick={handleAIEnhance}
          disabled={isGenerating || !hasContent}
          className="group relative overflow-hidden bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white px-5 py-3 rounded-2xl font-semibold shadow-xl shadow-violet-200 transition-all duration-500 hover:scale-105 hover:shadow-violet-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
        >
          <span className="absolute inset-0 bg-linear-to-r from-fuchsia-600 via-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
          <span className="relative z-10 flex items-center gap-2">
            {isGenerating ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Wand2 size={18} className="group-hover:rotate-12 transition-transform duration-300" />
            )}
            {isGenerating ? AI_STEPS[aiStep]?.label || 'Enhancing...' : (
              <>
                <Sparkles size={14} className="text-yellow-300" />
                AI Enhance
              </>
            )}
          </span>
        </button>

        <button
          onClick={handleDownloadPDF}
          disabled={isDownloading || !hasContent}
          className="group relative overflow-hidden bg-linear-to-r from-blue-500 via-indigo-500 to-cyan-500 text-white px-5 py-3 rounded-2xl font-semibold shadow-xl shadow-blue-200 transition-all duration-500 hover:scale-105 hover:shadow-blue-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
        >
          <span className="absolute inset-0 bg-linear-to-r from-cyan-500 via-indigo-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
          <span className="relative z-10 flex items-center gap-2">
            {isDownloading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Download size={18} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
            )}
            {isDownloading ? 'Generating...' : 'Download PDF'}
          </span>
        </button>

        {user && (
          <button
            onClick={handleSaveResume}
            disabled={isSaving || !hasContent}
            className="group relative overflow-hidden bg-linear-to-r from-amber-500 via-orange-500 to-yellow-500 text-white px-5 py-3 rounded-2xl font-semibold shadow-xl shadow-amber-200 transition-all duration-500 hover:scale-105 hover:shadow-amber-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
          >
            <span className="absolute inset-0 bg-linear-to-r from-yellow-500 via-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
            <span className="relative z-10 flex items-center gap-2">
              {isSaving ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Save size={18} className="group-hover:scale-110 transition-transform duration-300" />
              )}
              {isSaving ? 'Saving...' : 'Save'}
            </span>
          </button>
        )}
      </div>

      {/* ATS Score Cards */}
      {atsResult && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          <div className="glass-card p-4 rounded-2xl border border-white/50">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                atsResult.score >= 80 ? 'bg-linear-to-br from-green-500 to-emerald-600' :
                atsResult.score >= 60 ? 'bg-linear-to-br from-yellow-500 to-orange-500' :
                'bg-linear-to-br from-red-500 to-rose-500'
              }`}>
                <Target className="text-white" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">ATS Score</p>
                <p className="text-xl font-bold text-gray-800">{atsResult.score}/100</p>
              </div>
            </div>
            <div className={`text-xs font-semibold px-2 py-0.5 rounded-full inline-block ${
              atsResult.grade === 'A+' || atsResult.grade === 'A' ? 'bg-green-100 text-green-700' :
              atsResult.grade === 'B+' || atsResult.grade === 'B' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              Grade: {atsResult.grade}
            </div>
          </div>

          {skillGaps && (
            <div className="glass-card p-4 rounded-2xl border border-white/50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Coverage</p>
                  <p className="text-xl font-bold text-gray-800">{skillGaps.coverage}%</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">{skillGaps.present?.length || 0} matched, {skillGaps.missing?.length || 0} missing</p>
            </div>
          )}

          {companyMatches.length > 0 && (
            <div className="glass-card p-4 rounded-2xl border border-white/50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-linear-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Building2 className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Best Match</p>
                  <p className="text-sm font-bold text-gray-800">{companyMatches[0].company}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">{companyMatches[0].probability}% probability</p>
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="glass-card p-4 rounded-2xl border border-white/50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Suggestions</p>
                  <p className="text-xl font-bold text-gray-800">{suggestions.length}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">improvements available</p>
            </div>
          )}
        </div>
      )}

      {/* Analysis Panels */}
      {(skillGaps?.missing?.length > 0 || suggestions.length > 0 || companyMatches.length > 0) && (
        <div className="grid grid-cols-1 gap-3 mb-5">
          {skillGaps?.missing?.length > 0 && (
            <div className="glass-card p-4 rounded-2xl border border-white/50">
              <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2 text-sm">
                <AlertTriangle className="text-amber-500" size={16} />
                Missing Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skillGaps.missing.slice(0, 8).map((skill, i) => (
                  <span key={i} className="px-2 py-0.5 bg-red-50 text-red-600 text-xs rounded-full border border-red-200">{skill}</span>
                ))}
              </div>
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="glass-card p-4 rounded-2xl border border-white/50">
              <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2 text-sm">
                <CheckCircle className="text-green-500" size={16} />
                Top Suggestions
              </h3>
              <ul className="space-y-1">
                {suggestions.slice(0, 3).map((suggestion, i) => (
                  <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">•</span>
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {companyMatches.length > 0 && (
            <div className="glass-card p-4 rounded-2xl border border-white/50">
              <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2 text-sm">
                <Building2 className="text-purple-500" size={16} />
                Company Matches
              </h3>
              <div className="space-y-1.5">
                {companyMatches.slice(0, 4).map((match, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-700">{match.company}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-linear-to-r from-violet-500 to-purple-500 rounded-full"
                          style={{ width: `${match.probability}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{match.probability}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!hasContent && (
        <div className="text-center py-12 glass-card rounded-2xl border-2 border-dashed border-gray-200">
          <div className="w-14 h-14 bg-linear-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <FileText className="text-gray-400" size={28} />
          </div>
          <p className="text-lg text-gray-500 font-medium">No data yet</p>
          <p className="text-gray-400 text-sm mt-1">Fill in your details on the left to see the preview.</p>
        </div>
      )}

      {/* Resume Document */}
      {hasContent && (
        <div className="relative">
          <div className="absolute -inset-1 bg-linear-to-r from-blue-500 via-violet-500 to-amber-500 rounded-2xl opacity-20 blur-lg"></div>
          <div className="relative border-2 border-white/50 shadow-2xl rounded-2xl overflow-hidden bg-white">
            <div
              ref={resumeRef}
              data-resume-pdf="true"
              className="bg-white p-8 max-w-[210mm] mx-auto"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif", minHeight: '297mm' }}
            >
              {/* Header */}
              <div className="border-b-2 border-gray-800 pb-4 mb-5">
                <div className="flex items-start gap-5">
                  {personalDetails.photo && (
                    <img
                      src={personalDetails.photo}
                      alt="Profile"
                      className="w-20 h-20 rounded-full object-cover border-2 border-gray-300"
                    />
                  )}
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{personalDetails.fullName}</h1>
                    {personalDetails.jobRole && (
                      <p className="text-base text-blue-800 font-medium mt-0.5">{personalDetails.jobRole}</p>
                    )}
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600 mt-2">
                      {personalDetails.email && <span>{personalDetails.email}</span>}
                      {personalDetails.phone && <span>• {personalDetails.phone}</span>}
                      {personalDetails.address && <span>• {personalDetails.address}</span>}
                      {personalDetails.linkedinUrl && <span>• {personalDetails.linkedinUrl}</span>}
                      {personalDetails.githubUrl && <span>• {personalDetails.githubUrl}</span>}
                      {personalDetails.portfolio && <span>• {personalDetails.portfolio}</span>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              {personalDetails.summary && (
                <div className="mb-5">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Professional Summary</h2>
                  <p className="text-xs text-gray-700 leading-relaxed">{personalDetails.summary}</p>
                </div>
              )}

              {/* Education */}
              {education.length > 0 && education[0].institution && (
                <div className="mb-5">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Education</h2>
                  {education.filter((edu) => edu.institution).map((edu, i) => (
                    <div key={i} className="mb-2">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-gray-800">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</span>
                        <span className="text-xs text-gray-500">{formatDate(edu.startDate)} – {formatDate(edu.endDate)}</span>
                      </div>
                      <p className="text-xs text-gray-600">{edu.institution}</p>
                      {edu.gpa && <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>}
                    </div>
                  ))}
                </div>
              )}

              {/* Experience */}
              {experience.length > 0 && experience[0].company && (
                <div className="mb-5">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Experience</h2>
                  {experience.filter((exp) => exp.company).map((exp, i) => (
                    <div key={i} className="mb-3">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-gray-800">{exp.position}</span>
                        <span className="text-xs text-gray-500">{formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                      </div>
                      <p className="text-xs text-gray-600">{exp.company}{exp.location ? ` | ${exp.location}` : ''}</p>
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
              {projects.length > 0 && projects[0].title && (
                <div className="mb-5">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Projects</h2>
                  {projects.filter((proj) => proj.title).map((proj, i) => (
                    <div key={i} className="mb-3">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-gray-800">{proj.title}</span>
                        {proj.link && <span className="text-xs text-blue-600">{proj.link}</span>}
                      </div>
                      {proj.technologies && <p className="text-xs text-gray-500 italic">Tech: {proj.technologies}</p>}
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
              {(skills.technical || skills.soft || skills.languages || skills.tools) && (
                <div className="mb-5">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Skills</h2>
                  <div className="space-y-1 text-xs text-gray-700">
                    {skills.technical && <p><strong>Technical:</strong> {skills.technical}</p>}
                    {skills.tools && <p><strong>Tools & Platforms:</strong> {skills.tools}</p>}
                    {skills.soft && <p><strong>Soft Skills:</strong> {skills.soft}</p>}
                    {skills.languages && <p><strong>Languages:</strong> {skills.languages}</p>}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {extras.certifications && (
                <div className="mb-5">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Certifications</h2>
                  <ul className="list-disc list-outside ml-4 space-y-0.5">
                    {extras.certifications.split('\n').filter(Boolean).map((cert, i) => (
                      <li key={i} className="text-xs text-gray-700">{cert}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Achievements */}
              {extras.achievements && (
                <div className="mb-5">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Achievements</h2>
                  <ul className="list-disc list-outside ml-4 space-y-0.5">
                    {extras.achievements.split('\n').filter(Boolean).map((ach, i) => (
                      <li key={i} className="text-xs text-gray-700">{ach}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Extracurricular */}
              {extras.extracurricular && (
                <div className="mb-5">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Extracurricular Activities</h2>
                  <p className="text-xs text-gray-700">{extras.extracurricular}</p>
                </div>
              )}

              {/* Hobbies */}
              {extras.hobbies && (
                <div className="mb-3">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">Hobbies & Interests</h2>
                  <p className="text-xs text-gray-700">{extras.hobbies}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
