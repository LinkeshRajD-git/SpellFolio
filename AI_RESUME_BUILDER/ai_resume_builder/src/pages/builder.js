import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useAuth } from '@/context/AuthContext';
import StepIndicator from '@/components/Builder/StepIndicator';
import PersonalDetails from '@/components/Builder/PersonalDetails';
import EducationForm from '@/components/Builder/EducationForm';
import ExperienceForm from '@/components/Builder/ExperienceForm';
import ProjectsForm from '@/components/Builder/ProjectsForm';
import SkillsExtras from '@/components/Builder/SkillsExtras';
import ResumePreview from '@/components/Resume/ResumePreview';
import { ChevronLeft, ChevronRight, Loader2, Sparkles, Eye, EyeOff } from 'lucide-react';

const TOTAL_STEPS = 5;

export default function Builder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="glass-card-dark p-8 rounded-3xl flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-emerald-600" size={48} />
          <p className="text-gray-600 font-medium">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const renderStep = () => {
    switch (currentStep) {
      case 0: return <PersonalDetails />;
      case 1: return <EducationForm />;
      case 2: return <ExperienceForm />;
      case 3: return <ProjectsForm />;
      case 4: return <SkillsExtras />;
      default: return <PersonalDetails />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Blobs */}
      <div className="blob w-96 h-96 bg-emerald-300/20 -top-20 -left-48 animate-float"></div>
      <div className="blob w-80 h-80 bg-green-300/20 bottom-0 right-0 animate-float" style={{ animationDelay: '3s' }}></div>

      <Head>
        <title>Resume Builder – SpellFolio AI</title>
      </Head>

      <div className="max-w-[1600px] mx-auto px-4 py-6 relative z-10">
        {/* Step Indicator */}
        <div className="glass-card rounded-2xl p-4 mb-6">
          <StepIndicator currentStep={currentStep} />
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Form */}
          <div>
            <div className="glass-card-dark rounded-3xl p-6 md:p-8 shadow-2xl">
              {renderStep()}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-6 flex justify-between items-center">
              <button
                onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                disabled={currentStep === 0}
                className="btn-secondary flex items-center gap-2 disabled:opacity-30"
              >
                <ChevronLeft size={18} />
                Previous
              </button>

              <div className="flex items-center gap-3">
                {/* Mobile Preview Toggle */}
                <button
                  onClick={() => setShowMobilePreview(!showMobilePreview)}
                  className="lg:hidden glass-card px-4 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium text-emerald-600"
                >
                  {showMobilePreview ? <EyeOff size={16} /> : <Eye size={16} />}
                  {showMobilePreview ? 'Hide' : 'Preview'}
                </button>

                <div className="glass-card px-5 py-2.5 rounded-full">
                  <span className="text-sm font-medium text-gray-600">
                    Step <span className="text-gradient font-bold">{currentStep + 1}</span> of {TOTAL_STEPS}
                  </span>
                </div>
              </div>

              {currentStep < TOTAL_STEPS - 1 ? (
                <button
                  onClick={() => setCurrentStep((prev) => Math.min(TOTAL_STEPS - 1, prev + 1))}
                  className="btn-primary flex items-center gap-2"
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              ) : (
                <div className="flex items-center gap-2 text-emerald-600">
                  <Sparkles size={18} className="text-emerald-500" />
                  <span className="text-sm font-bold">All Done!</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Live Resume Preview */}
          <div className={`${showMobilePreview ? 'block' : 'hidden'} lg:block`}>
            <div className="lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto rounded-3xl scrollbar-thin">
              <ResumePreview />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
