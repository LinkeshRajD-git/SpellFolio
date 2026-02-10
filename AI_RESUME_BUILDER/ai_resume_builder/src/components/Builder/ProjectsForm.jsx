import { useResume } from '@/context/ResumeContext';
import { Plus, Trash2, FolderGit2, Rocket } from 'lucide-react';

export default function ProjectsForm() {
  const { resumeData, dispatch } = useResume();
  const { projects } = resumeData;

  const handleChange = (index, field, value) => {
    const updated = projects.map((proj, i) =>
      i === index ? { ...proj, [field]: value } : proj
    );
    dispatch({ type: 'UPDATE_PROJECTS', payload: updated });
  };

  const addEntry = () => {
    dispatch({ type: 'ADD_PROJECT' });
  };

  const removeEntry = (index) => {
    if (projects.length <= 1) return;
    dispatch({ type: 'REMOVE_PROJECT', payload: index });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-linear-to-br from-cyan-500 to-sky-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-200">
          <Rocket className="text-white" size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gradient">Projects</h2>
          <p className="text-gray-500 text-sm">Showcase your best projects. Include technologies used and outcomes.</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
      {projects.map((proj, index) => (
        <div
          key={proj.id}
          className="relative border-2 border-gray-100 rounded-2xl p-6 bg-linear-to-br from-white to-gray-50/50 hover:border-cyan-200 hover:shadow-lg transition-all duration-300 group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-linear-to-r from-cyan-50 to-sky-50 rounded-full border border-cyan-100">
              <FolderGit2 size={16} className="text-cyan-600" />
              <span className="font-semibold text-cyan-700 text-sm">Project #{index + 1}</span>
            </div>
            {projects.length > 1 && (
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
              <label className="form-label">Project Title</label>
              <input
                type="text"
                value={proj.title}
                onChange={(e) => handleChange(index, 'title', e.target.value)}
                placeholder="e.g. AI Resume Builder"
                className="input-field"
              />
            </div>

            <div>
              <label className="form-label">Project Link</label>
              <input
                type="url"
                value={proj.link}
                onChange={(e) => handleChange(index, 'link', e.target.value)}
                placeholder="e.g. https://github.com/user/project"
                className="input-field"
              />
            </div>

            <div className="md:col-span-2">
              <label className="form-label">Technologies Used</label>
              <input
                type="text"
                value={proj.technologies}
                onChange={(e) => handleChange(index, 'technologies', e.target.value)}
                placeholder="e.g. React, Node.js, MongoDB, OpenAI API"
                className="input-field"
              />
            </div>

            <div className="md:col-span-2">
              <label className="form-label">Description</label>
              <textarea
                value={proj.description}
                onChange={(e) => handleChange(index, 'description', e.target.value)}
                rows={4}
                placeholder="Describe the project, your role, and the impact. Write each point on a new line.&#10;e.g.&#10;Built a full-stack web application for managing tasks&#10;Implemented real-time notifications using WebSocket"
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
        className="mt-4 flex items-center gap-2 px-4 py-2.5 text-cyan-600 hover:text-white bg-cyan-50 hover:bg-linear-to-r hover:from-cyan-500 hover:to-sky-500 rounded-xl font-semibold transition-all duration-300 border border-cyan-200 hover:border-transparent hover:shadow-lg"
      >
        <Plus size={20} />
        Add Another Project
      </button>
    </div>
  );
}
