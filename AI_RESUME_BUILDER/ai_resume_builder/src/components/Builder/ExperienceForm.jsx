import { useResume } from '@/context/ResumeContext';
import { Plus, Trash2, Briefcase } from 'lucide-react';

export default function ExperienceForm() {
  const { resumeData, dispatch } = useResume();
  const { experience } = resumeData;

  const handleChange = (index, field, value) => {
    const updated = experience.map((exp, i) =>
      i === index ? { ...exp, [field]: value } : exp
    );
    dispatch({ type: 'UPDATE_EXPERIENCE', payload: updated });
  };

  const addEntry = () => {
    dispatch({ type: 'ADD_EXPERIENCE' });
  };

  const removeEntry = (index) => {
    if (experience.length <= 1) return;
    dispatch({ type: 'REMOVE_EXPERIENCE', payload: index });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-linear-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-200">
          <Briefcase className="text-white" size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gradient">Experience / Internships</h2>
          <p className="text-gray-500 text-sm">Add your work experience or internships. Most recent first.</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
      {experience.map((exp, index) => (
        <div
          key={exp.id}
          className="relative border-2 border-gray-100 rounded-2xl p-6 bg-linear-to-br from-white to-gray-50/50 hover:border-violet-200 hover:shadow-lg transition-all duration-300 group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-linear-to-r from-violet-50 to-purple-50 rounded-full border border-violet-100">
              <Briefcase size={16} className="text-violet-600" />
              <span className="font-semibold text-violet-700 text-sm">Experience #{index + 1}</span>
            </div>
            {experience.length > 1 && (
              <button
                onClick={() => removeEntry(index)}
                className="p-2 text-red-400 hover:text-white hover:bg-linear-to-r hover:from-red-500 hover:to-pink-500 rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Company / Organization</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => handleChange(index, 'company', e.target.value)}
                placeholder="e.g. Google"
                className="input-field"
              />
            </div>

            <div>
              <label className="form-label">Position / Role</label>
              <input
                type="text"
                value={exp.position}
                onChange={(e) => handleChange(index, 'position', e.target.value)}
                placeholder="e.g. Software Engineer Intern"
                className="input-field"
              />
            </div>

            <div>
              <label className="form-label">Location</label>
              <input
                type="text"
                value={exp.location}
                onChange={(e) => handleChange(index, 'location', e.target.value)}
                placeholder="e.g. Bangalore, India"
                className="input-field"
              />
            </div>

            <div className="flex items-end gap-4">
              <div className="flex-1">
                <label className="form-label">Start Date</label>
                <input
                  type="month"
                  value={exp.startDate}
                  onChange={(e) => handleChange(index, 'startDate', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="form-label">End Date</label>
              <input
                type="month"
                value={exp.endDate}
                onChange={(e) => handleChange(index, 'endDate', e.target.value)}
                disabled={exp.current}
                className="input-field disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>

            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => handleChange(index, 'current', e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-violet-500"
                />
                <span className="text-sm text-gray-600">Currently working here</span>
              </label>
            </div>

            <div className="md:col-span-2">
              <label className="form-label">Description / Responsibilities</label>
              <textarea
                value={exp.description}
                onChange={(e) => handleChange(index, 'description', e.target.value)}
                rows={4}
                placeholder="Describe your key responsibilities and achievements. Write each point on a new line.&#10;e.g.&#10;Built a REST API using Node.js&#10;Improved database query performance by 30%"
                className="input-field resize-none"
              />
              <p className="text-xs text-gray-400 mt-1">
                Write each bullet point on a new line. AI will enhance these in the Preview step.
              </p>
            </div>
          </div>
        </div>
      ))}
      </div>

      <button
        onClick={addEntry}
        className="mt-4 flex items-center gap-2 px-4 py-2.5 text-violet-600 hover:text-white bg-violet-50 hover:bg-linear-to-r hover:from-violet-500 hover:to-purple-500 rounded-xl font-semibold transition-all duration-300 border border-violet-200 hover:border-transparent hover:shadow-lg"
      >
        <Plus size={20} />
        Add Another Experience
      </button>
    </div>
  );
}
