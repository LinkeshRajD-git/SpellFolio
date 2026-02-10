/**
 * Company Matching Service
 * Matches resume against popular company requirements
 */

// Company profiles with required skills
const companyProfiles = [
  {
    company: 'Google',
    logo: '🔍',
    roles: ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer'],
    requiredSkills: [
      'javascript', 'python', 'data structures', 'algorithms', 'system design',
      'api', 'distributed systems', 'problem solving', 'testing'
    ],
    culture: ['innovation', 'scalability', 'user impact']
  },
  {
    company: 'Microsoft',
    logo: '🪟',
    roles: ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer'],
    requiredSkills: [
      'javascript', 'typescript', 'c#', 'azure', 'api', 'cloud',
      'agile', 'git', 'testing', 'collaboration'
    ],
    culture: ['growth mindset', 'inclusivity', 'innovation']
  },
  {
    company: 'Amazon',
    logo: '📦',
    roles: ['Software Engineer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer'],
    requiredSkills: [
      'java', 'python', 'aws', 'distributed systems', 'api',
      'database', 'microservices', 'scalability', 'leadership principles'
    ],
    culture: ['customer obsession', 'ownership', 'bias for action']
  },
  {
    company: 'Meta',
    logo: '👤',
    roles: ['Software Engineer', 'Frontend Developer', 'Full Stack Developer'],
    requiredSkills: [
      'react', 'javascript', 'python', 'mobile development', 'api',
      'performance', 'scalability', 'data structures', 'algorithms'
    ],
    culture: ['move fast', 'bold', 'open']
  },
  {
    company: 'Netflix',
    logo: '🎬',
    roles: ['Software Engineer', 'Backend Developer', 'Full Stack Developer'],
    requiredSkills: [
      'java', 'python', 'microservices', 'aws', 'streaming',
      'scalability', 'distributed systems', 'api', 'performance'
    ],
    culture: ['freedom and responsibility', 'innovation', 'excellence']
  },
  {
    company: 'Zoho',
    logo: '🏢',
    roles: ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer'],
    requiredSkills: [
      'javascript', 'java', 'node', 'sql', 'api', 'backend',
      'problem solving', 'collaboration', 'product development'
    ],
    culture: ['long-term thinking', 'bootstrapped', 'employee-first']
  },
  {
    company: 'Freshworks',
    logo: '🌱',
    roles: ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer'],
    requiredSkills: [
      'react', 'ruby', 'node', 'database', 'rest api', 'git',
      'agile', 'customer focus', 'saas'
    ],
    culture: ['customer-first', 'simplicity', 'startup mindset']
  },
  {
    company: 'Flipkart',
    logo: '🛒',
    roles: ['Software Engineer', 'Backend Developer', 'Full Stack Developer', 'Data Scientist'],
    requiredSkills: [
      'java', 'python', 'distributed systems', 'database', 'api',
      'scalability', 'e-commerce', 'microservices', 'data'
    ],
    culture: ['audacity', 'customer obsession', 'integrity']
  },
  {
    company: 'Infosys',
    logo: '💼',
    roles: ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Analyst'],
    requiredSkills: [
      'java', 'python', 'sql', 'api', 'agile', 'consulting',
      'problem solving', 'communication', 'teamwork'
    ],
    culture: ['learning', 'client value', 'integrity']
  },
  {
    company: 'TCS',
    logo: '🏛️',
    roles: ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Analyst'],
    requiredSkills: [
      'java', 'python', 'sql', 'cloud', 'agile', 'consulting',
      'problem solving', 'adaptability', 'teamwork'
    ],
    culture: ['customer-centric', 'respect', 'excellence']
  }
];

/**
 * Calculate match score for each relevant company
 */
export function calculateCompanyMatches(jobRole, aiContent) {
  const resumeText = JSON.stringify(aiContent).toLowerCase();
  const matches = [];

  companyProfiles.forEach(company => {
    // Only match companies that hire for this role
    if (!company.roles.includes(jobRole)) return;

    let matchedSkills = 0;
    const matchedSkillsList = [];

    company.requiredSkills.forEach(skill => {
      if (resumeText.includes(skill.toLowerCase())) {
        matchedSkills++;
        matchedSkillsList.push(skill);
      }
    });

    const score = Math.round((matchedSkills / company.requiredSkills.length) * 100);

    matches.push({
      company: company.company,
      logo: company.logo,
      matchScore: score,
      matchedSkills: matchedSkillsList,
      missingSkills: company.requiredSkills.filter(s => !matchedSkillsList.includes(s)),
      culture: company.culture
    });
  });

  // Sort by match score (highest first)
  return matches.sort((a, b) => b.matchScore - a.matchScore);
}

/**
 * Calculate hiring probability based on ATS score and company match
 */
export function calculateHiringProbability(atsScore, companyMatches) {
  return companyMatches.map(company => {
    // Weighted probability calculation
    const probability = Math.round(
      (atsScore * 0.4) + (company.matchScore * 0.6)
    );

    // Determine status
    let status;
    if (probability >= 80) status = 'Excellent Match';
    else if (probability >= 65) status = 'Good Match';
    else if (probability >= 50) status = 'Potential Match';
    else status = 'Needs Improvement';

    return {
      company: company.company,
      logo: company.logo,
      matchScore: company.matchScore,
      hiringProbability: Math.min(probability, 99),
      status,
      matchedSkills: company.matchedSkills,
      missingSkills: company.missingSkills.slice(0, 3),
      culture: company.culture
    };
  });
}

/**
 * Get top company recommendations
 */
export function getTopRecommendations(jobRole, aiContent, atsScore, limit = 5) {
  const matches = calculateCompanyMatches(jobRole, aiContent);
  const predictions = calculateHiringProbability(atsScore, matches);
  return predictions.slice(0, limit);
}
