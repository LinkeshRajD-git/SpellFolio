import { useResume } from '@/context/ResumeContext';
import { Wrench, Heart, Award, Trophy, Zap } from 'lucide-react';

export default function SkillsExtras() {
  const { resumeData, dispatch } = useResume();
  const { skills, extras } = resumeData;

  const handleSkillChange = (e) => {
    const { name, value } = e.target;
    dispatch({ type: 'UPDATE_SKILLS', payload: { [name]: value } });
  };

  const handleExtrasChange = (e) => {
    const { name, value } = e.target;
    dispatch({ type: 'UPDATE_EXTRAS', payload: { [name]: value } });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-linear-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-200">
          <Zap className="text-white" size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gradient">Skills & Extras</h2>
          <p className="text-gray-500 text-sm">Add your skills, certifications, and other activities.</p>
        </div>
      </div>

      {/* Skills Section */}
      <div className="mt-6 border-2 border-gray-100 rounded-2xl p-6 bg-linear-to-br from-white to-pink-50/30 hover:border-pink-200 transition-all duration-300">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-linear-to-r from-pink-50 to-rose-50 rounded-full border border-pink-100 mb-4">
          <Wrench size={16} className="text-pink-600" />
          <span className="font-semibold text-pink-700 text-sm">Skills</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Technical Skills</label>
            <textarea
              name="technical"
              value={skills.technical}
              onChange={handleSkillChange}
              rows={3}
              placeholder="e.g. JavaScript, Python, React, Node.js, SQL, Git"
              className="input-field resize-none"
            />
            <p className="text-xs text-gray-400 mt-1">Separate with commas</p>
          </div>

          <div>
            <label className="form-label">Soft Skills</label>
            <textarea
              name="soft"
              value={skills.soft}
              onChange={handleSkillChange}
              rows={3}
              placeholder="e.g. Leadership, Communication, Problem Solving, Team Work"
              className="input-field resize-none"
            />
            <p className="text-xs text-gray-400 mt-1">Separate with commas</p>
          </div>

          <div>
            <label className="form-label">Languages</label>
            <input
              type="text"
              name="languages"
              value={skills.languages}
              onChange={handleSkillChange}
              placeholder="e.g. English (Fluent), Tamil (Native), Hindi (Basic)"
              className="input-field"
            />
          </div>

          <div>
            <label className="form-label">Tools & Platforms</label>
            <input
              type="text"
              name="tools"
              value={skills.tools}
              onChange={handleSkillChange}
              placeholder="e.g. VS Code, Docker, AWS, Figma, Postman"
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="mt-6 border-2 border-gray-100 rounded-2xl p-6 bg-linear-to-br from-white to-amber-50/30 hover:border-amber-200 transition-all duration-300">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-linear-to-r from-amber-50 to-orange-50 rounded-full border border-amber-100 mb-4">
          <Award size={16} className="text-amber-600" />
          <span className="font-semibold text-amber-700 text-sm">Certifications & Achievements</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Certifications</label>
            <textarea
              name="certifications"
              value={extras.certifications}
              onChange={handleExtrasChange}
              rows={3}
              placeholder="e.g. AWS Certified Developer, Google Analytics Certification"
              className="input-field resize-none"
            />
            <p className="text-xs text-gray-400 mt-1">One per line</p>
          </div>

          <div>
            <label className="form-label">Achievements</label>
            <textarea
              name="achievements"
              value={extras.achievements}
              onChange={handleExtrasChange}
              rows={3}
              placeholder="e.g. Won 1st place in XYZ Hackathon, Published a research paper"
              className="input-field resize-none"
            />
            <p className="text-xs text-gray-400 mt-1">One per line</p>
          </div>
        </div>
      </div>

      {/* Hobbies & Extracurricular */}
      <div className="mt-6 border-2 border-gray-100 rounded-2xl p-6 bg-linear-to-br from-white to-rose-50/30 hover:border-rose-200 transition-all duration-300">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-linear-to-r from-rose-50 to-pink-50 rounded-full border border-rose-100 mb-4">
          <Heart size={16} className="text-rose-600" />
          <span className="font-semibold text-rose-700 text-sm">Hobbies & Extracurricular</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Hobbies & Interests</label>
            <textarea
              name="hobbies"
              value={extras.hobbies}
              onChange={handleExtrasChange}
              rows={3}
              placeholder="e.g. Open Source Contributing, Blogging, Chess, Photography"
              className="input-field resize-none"
            />
          </div>

          <div>
            <label className="form-label">Extracurricular Activities</label>
            <textarea
              name="extracurricular"
              value={extras.extracurricular}
              onChange={handleExtrasChange}
              rows={3}
              placeholder="e.g. Technical Club Lead, NSS Volunteer, Event Coordinator"
              className="input-field resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
