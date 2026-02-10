import { createContext, useContext, useReducer } from 'react';

const ResumeContext = createContext();

const initialState = {
  personalDetails: {
    fullName: '',
    email: '',
    phone: '',
    linkedinUrl: '',
    githubUrl: '',
    portfolio: '',
    address: '',
    jobRole: '',
    photo: null,
    summary: '',
  },
  education: [
    {
      id: 1,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      gpa: '',
    },
  ],
  experience: [
    {
      id: 1,
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    },
  ],
  projects: [
    {
      id: 1,
      title: '',
      description: '',
      technologies: '',
      link: '',
    },
  ],
  skills: {
    technical: '',
    soft: '',
    languages: '',
    tools: '',
  },
  extras: {
    certifications: '',
    hobbies: '',
    extracurricular: '',
    achievements: '',
  },
};

function resumeReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_PERSONAL':
      return {
        ...state,
        personalDetails: { ...state.personalDetails, ...action.payload },
      };
    case 'UPDATE_EDUCATION':
      return { ...state, education: action.payload };
    case 'ADD_EDUCATION':
      return {
        ...state,
        education: [
          ...state.education,
          {
            id: Date.now(),
            institution: '',
            degree: '',
            fieldOfStudy: '',
            startDate: '',
            endDate: '',
            gpa: '',
          },
        ],
      };
    case 'REMOVE_EDUCATION':
      return {
        ...state,
        education: state.education.filter((_, i) => i !== action.payload),
      };
    case 'UPDATE_EXPERIENCE':
      return { ...state, experience: action.payload };
    case 'ADD_EXPERIENCE':
      return {
        ...state,
        experience: [
          ...state.experience,
          {
            id: Date.now(),
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
          },
        ],
      };
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.filter((_, i) => i !== action.payload),
      };
    case 'UPDATE_PROJECTS':
      return { ...state, projects: action.payload };
    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [
          ...state.projects,
          {
            id: Date.now(),
            title: '',
            description: '',
            technologies: '',
            link: '',
          },
        ],
      };
    case 'REMOVE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter((_, i) => i !== action.payload),
      };
    case 'UPDATE_SKILLS':
      return {
        ...state,
        skills: { ...state.skills, ...action.payload },
      };
    case 'UPDATE_EXTRAS':
      return {
        ...state,
        extras: { ...state.extras, ...action.payload },
      };
    case 'SET_FULL_RESUME':
      return { ...state, ...action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function ResumeProvider({ children }) {
  const [resumeData, dispatch] = useReducer(resumeReducer, initialState);

  return (
    <ResumeContext.Provider value={{ resumeData, dispatch }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
