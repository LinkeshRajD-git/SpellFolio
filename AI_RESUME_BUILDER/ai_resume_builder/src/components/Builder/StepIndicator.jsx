import { Check } from 'lucide-react';

const stepLabels = ['Personal', 'Education', 'Experience', 'Projects', 'Skills'];
const stepIcons = ['👤', '🎓', '💼', '🚀', '⚡'];

const stepColors = [
  { active: 'from-blue-500 to-indigo-600', border: 'border-blue-400', shadow: 'shadow-blue-300', completed: 'from-blue-500 to-indigo-500', completedBorder: 'border-blue-400', completedShadow: 'shadow-blue-200', text: 'text-blue-600' },
  { active: 'from-amber-500 to-orange-600', border: 'border-amber-400', shadow: 'shadow-amber-300', completed: 'from-amber-500 to-orange-500', completedBorder: 'border-amber-400', completedShadow: 'shadow-amber-200', text: 'text-amber-600' },
  { active: 'from-violet-500 to-purple-600', border: 'border-violet-400', shadow: 'shadow-violet-300', completed: 'from-violet-500 to-purple-500', completedBorder: 'border-violet-400', completedShadow: 'shadow-violet-200', text: 'text-violet-600' },
  { active: 'from-cyan-500 to-sky-600', border: 'border-cyan-400', shadow: 'shadow-cyan-300', completed: 'from-cyan-500 to-sky-500', completedBorder: 'border-cyan-400', completedShadow: 'shadow-cyan-200', text: 'text-cyan-600' },
  { active: 'from-pink-500 to-rose-600', border: 'border-pink-400', shadow: 'shadow-pink-300', completed: 'from-pink-500 to-rose-500', completedBorder: 'border-pink-400', completedShadow: 'shadow-pink-200', text: 'text-pink-600' },
];

export default function StepIndicator({ currentStep }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {stepLabels.map((label, index) => {
          const color = stepColors[index];
          return (
            <div key={label} className="flex items-center flex-1">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold border-2 transition-all duration-500 shadow-lg ${
                    index < currentStep
                      ? `bg-linear-to-br ${color.completed} ${color.completedBorder} text-white ${color.completedShadow}`
                      : index === currentStep
                      ? `bg-linear-to-br ${color.active} ${color.border} text-white scale-110 ${color.shadow} animate-pulse-glow`
                      : 'bg-white/80 border-gray-200 text-gray-400'
                  }`}
                >
                  {index < currentStep ? <Check size={20} /> : stepIcons[index]}
                </div>
                <span
                  className={`mt-2 text-xs font-semibold transition-all duration-300 ${
                    index < currentStep
                      ? color.text
                      : index === currentStep
                      ? color.text
                      : 'text-gray-400'
                  }`}
                >
                  {label}
                </span>
              </div>

              {/* Connector Line */}
              {index < stepLabels.length - 1 && (
                <div className="flex-1 h-1 mx-3 mb-6 rounded-full overflow-hidden bg-gray-200">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      index < currentStep
                        ? `w-full bg-linear-to-r ${color.completed}`
                        : 'w-0'
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
