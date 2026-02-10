import { useResume } from '@/context/ResumeContext';
import { Plus, Trash2, GraduationCap } from 'lucide-react';

export default function EducationForm() {
  const { resumeData, dispatch } = useResume();
  const { education } = resumeData;

  const handleChange = (index, field, value) => {
    const updated = education.map((edu, i) =>
      i === index ? { ...edu, [field]: value } : edu
    );
    dispatch({ type: 'UPDATE_EDUCATION', payload: updated });
  };

  const addEntry = () => {
    dispatch({ type: 'ADD_EDUCATION' });
  };

  const removeEntry = (index) => {
    if (education.length <= 1) return;
    dispatch({ type: 'REMOVE_EDUCATION', payload: index });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-200">
          <GraduationCap className="text-white" size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gradient">Education</h2>
          <p className="text-gray-500 text-sm">Add your educational background. Most recent first.</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
      {education.map((edu, index) => (
        <div
          key={edu.id}
          className="relative border-2 border-gray-100 rounded-2xl p-6 bg-linear-to-br from-white to-gray-50/50 hover:border-amber-200 hover:shadow-lg transition-all duration-300 group"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-linear-to-r from-amber-50 to-orange-50 rounded-full border border-amber-100">
              <GraduationCap size={16} className="text-amber-600" />
              <span className="font-semibold text-amber-700 text-sm">Education #{index + 1}</span>
            </div>
            {education.length > 1 && (
              <button
                onClick={() => removeEntry(index)}
                className="p-2 text-red-400 hover:text-white hover:bg-linear-to-r hover:from-red-500 hover:to-pink-500 rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="form-label">Institution / University</label>
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => handleChange(index, 'institution', e.target.value)}
                placeholder="e.g. Anna University"
                className="input-field"
              />
            </div>

            <div>
              <label className="form-label">Degree</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => handleChange(index, 'degree', e.target.value)}
                placeholder="e.g. B.Tech"
                className="input-field"
              />
            </div>

            <div>
              <label className="form-label">Field of Study</label>
              <input
                type="text"
                value={edu.fieldOfStudy}
                onChange={(e) => handleChange(index, 'fieldOfStudy', e.target.value)}
                placeholder="e.g. Computer Science"
                className="input-field"
              />
            </div>

            <div>
              <label className="form-label">Start Date</label>
              <input
                type="month"
                value={edu.startDate}
                onChange={(e) => handleChange(index, 'startDate', e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="form-label">End Date</label>
              <input
                type="month"
                value={edu.endDate}
                onChange={(e) => handleChange(index, 'endDate', e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="form-label">GPA / Percentage</label>
              <input
                type="text"
                value={edu.gpa}
                onChange={(e) => handleChange(index, 'gpa', e.target.value)}
                placeholder="e.g. 8.5 / 10 or 85%"
                className="input-field"
              />
            </div>
          </div>
        </div>
      ))}
      </div>

      <button
        onClick={addEntry}
        className="mt-4 flex items-center gap-2 px-4 py-2.5 text-amber-600 hover:text-white bg-amber-50 hover:bg-linear-to-r hover:from-amber-500 hover:to-orange-500 rounded-xl font-semibold transition-all duration-300 border border-amber-200 hover:border-transparent hover:shadow-lg"
      >
        <Plus size={20} />
        Add Another Education
      </button>
    </div>
  );
}
