import { useResume } from '@/context/ResumeContext';
import { Camera, X, User, Sparkles, ChevronDown } from 'lucide-react';

// Available job roles for ATS scoring (Computer Science domains)
const JOB_ROLES = [
  // Software Development
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  // Data & AI/ML
  'Data Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
  'AI Engineer',
  'Data Engineer',
  // Cloud & Infrastructure
  'DevOps Engineer',
  'Cloud Engineer',
  'Site Reliability Engineer',
  'Platform Engineer',
  // Security
  'Security Engineer',
  'Cybersecurity Analyst',
  // Mobile Development
  'Mobile Developer',
  'iOS Developer',
  'Android Developer',
  // Specialized
  'Embedded Systems Engineer',
  'Game Developer',
  'Blockchain Developer',
  // QA & Testing
  'QA Engineer',
  'SDET',
  // Management
  'Product Manager',
  'Technical Lead',
  'Engineering Manager',
  // Database & Systems
  'Database Administrator',
  'Systems Administrator',
  'Network Engineer',
];

export default function PersonalDetails() {
  const { resumeData, dispatch } = useResume();
  const { personalDetails } = resumeData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch({ type: 'UPDATE_PERSONAL', payload: { [name]: value } });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Photo must be under 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        dispatch({ type: 'UPDATE_PERSONAL', payload: { photo: reader.result } });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    dispatch({ type: 'UPDATE_PERSONAL', payload: { photo: null } });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
          <User className="text-white" size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gradient">Personal Details</h2>
          <p className="text-gray-500 text-sm">Tell us about yourself. This info will appear at the top of your resume.</p>
        </div>
      </div>

      {/* Photo Upload */}
      <div className="mt-6 mb-8 p-6 rounded-2xl bg-linear-to-br from-blue-50/50 to-indigo-50/50 border border-blue-100/50 flex items-center gap-6">
        <div className="relative">
          {personalDetails.photo ? (
            <div className="relative group">
              <img
                src={personalDetails.photo}
                alt="Profile"
                className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
              />
              <button
                onClick={removePhoto}
                className="absolute -top-2 -right-2 bg-linear-to-br from-red-500 to-pink-500 text-white rounded-xl p-1.5 hover:scale-110 transition-transform duration-300 shadow-lg"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <label className="w-24 h-24 rounded-2xl border-2 border-dashed border-blue-300 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 group">
              <Camera size={24} className="text-blue-400 group-hover:scale-110 transition-transform duration-300" />
              <span className="text-xs text-blue-400 mt-1 font-medium">Upload</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          )}
        </div>
        <div className="text-sm text-gray-600">
          <p className="font-semibold text-gray-800 flex items-center gap-2">
            Profile Photo 
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-medium">Optional</span>
          </p>
          <p className="mt-1 text-gray-500">Upload a professional photo. Max 2MB.</p>
        </div>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="form-label">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            value={personalDetails.fullName}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            className="input-field"
          />
        </div>

        <div>
          <label className="form-label">
            Target Job Role <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              name="jobRole"
              value={personalDetails.jobRole}
              onChange={handleChange}
              className="input-field appearance-none pr-10 cursor-pointer"
            >
              <option value="">Select a job role...</option>
              <optgroup label="Software Development">
                <option value="Software Engineer">Software Engineer</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
              </optgroup>
              <optgroup label="Data & AI/ML">
                <option value="Data Analyst">Data Analyst</option>
                <option value="Data Scientist">Data Scientist</option>
                <option value="Machine Learning Engineer">Machine Learning Engineer</option>
                <option value="AI Engineer">AI Engineer</option>
                <option value="Data Engineer">Data Engineer</option>
              </optgroup>
              <optgroup label="Cloud & Infrastructure">
                <option value="DevOps Engineer">DevOps Engineer</option>
                <option value="Cloud Engineer">Cloud Engineer</option>
                <option value="Site Reliability Engineer">Site Reliability Engineer</option>
                <option value="Platform Engineer">Platform Engineer</option>
              </optgroup>
              <optgroup label="Security">
                <option value="Security Engineer">Security Engineer</option>
                <option value="Cybersecurity Analyst">Cybersecurity Analyst</option>
              </optgroup>
              <optgroup label="Mobile Development">
                <option value="Mobile Developer">Mobile Developer</option>
                <option value="iOS Developer">iOS Developer</option>
                <option value="Android Developer">Android Developer</option>
              </optgroup>
              <optgroup label="Specialized Roles">
                <option value="Embedded Systems Engineer">Embedded Systems Engineer</option>
                <option value="Game Developer">Game Developer</option>
                <option value="Blockchain Developer">Blockchain Developer</option>
              </optgroup>
              <optgroup label="QA & Testing">
                <option value="QA Engineer">QA Engineer</option>
                <option value="SDET">SDET (Software Development Engineer in Test)</option>
              </optgroup>
              <optgroup label="Leadership & Management">
                <option value="Product Manager">Product Manager</option>
                <option value="Technical Lead">Technical Lead</option>
                <option value="Engineering Manager">Engineering Manager</option>
              </optgroup>
              <optgroup label="Database & Systems">
                <option value="Database Administrator">Database Administrator</option>
                <option value="Systems Administrator">Systems Administrator</option>
                <option value="Network Engineer">Network Engineer</option>
              </optgroup>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
          </div>
          <p className="text-xs text-gray-500 mt-1">Select your target role for optimized ATS scoring</p>
        </div>

        <div>
          <label className="form-label">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={personalDetails.email}
            onChange={handleChange}
            placeholder="e.g. john@example.com"
            className="input-field"
          />
        </div>

        <div>
          <label className="form-label">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={personalDetails.phone}
            onChange={handleChange}
            placeholder="e.g. +91 9876543210"
            className="input-field"
          />
        </div>

        <div>
          <label className="form-label">LinkedIn URL</label>
          <input
            type="url"
            name="linkedinUrl"
            value={personalDetails.linkedinUrl}
            onChange={handleChange}
            placeholder="e.g. linkedin.com/in/johndoe"
            className="input-field"
          />
        </div>

        <div>
          <label className="form-label">GitHub URL</label>
          <input
            type="url"
            name="githubUrl"
            value={personalDetails.githubUrl}
            onChange={handleChange}
            placeholder="e.g. github.com/johndoe"
            className="input-field"
          />
        </div>

        <div>
          <label className="form-label">Portfolio Website</label>
          <input
            type="url"
            name="portfolio"
            value={personalDetails.portfolio}
            onChange={handleChange}
            placeholder="e.g. johndoe.dev"
            className="input-field"
          />
        </div>

        <div>
          <label className="form-label">Address / Location</label>
          <input
            type="text"
            name="address"
            value={personalDetails.address}
            onChange={handleChange}
            placeholder="e.g. Chennai, Tamil Nadu"
            className="input-field"
          />
        </div>
      </div>

      {/* Summary */}
      <div className="mt-5">
        <label className="form-label">Professional Summary</label>
        <textarea
          name="summary"
          value={personalDetails.summary}
          onChange={handleChange}
          rows={4}
          placeholder="Write a brief 2-3 sentence overview of your career goals and key strengths. The AI can enhance this later."
          className="input-field resize-none"
        />
        <p className="text-xs text-gray-400 mt-1">
          Tip: Mention your target role and years of experience. AI will polish this in the Preview step.
        </p>
      </div>
    </div>
  );
}
