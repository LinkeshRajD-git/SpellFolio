/**
 * Improvement Service
 * Detects skill gaps and generates suggestions
 */

import { roleKeywords } from './atsService';

// Extended role skills for gap detection (matching atsService domains)
const roleSkills = {
  // === SOFTWARE DEVELOPMENT ===
  'Software Engineer': [
    'javascript', 'python', 'java', 'react', 'node', 'api', 'database',
    'docker', 'git', 'system design', 'testing', 'agile', 'aws', 'linux'
  ],
  'Frontend Developer': [
    'react', 'vue', 'angular', 'javascript', 'typescript', 'css', 'html',
    'responsive design', 'accessibility', 'performance optimization', 'git',
    'testing', 'webpack', 'tailwind', 'state management'
  ],
  'Backend Developer': [
    'node', 'python', 'java', 'api design', 'rest', 'graphql', 'database',
    'sql', 'nosql', 'redis', 'docker', 'security', 'authentication', 'aws'
  ],
  'Full Stack Developer': [
    'react', 'node', 'javascript', 'typescript', 'database', 'api',
    'docker', 'git', 'testing', 'deployment', 'responsive design', 'agile'
  ],
  
  // === DATA & AI/ML ===
  'Data Analyst': [
    'python', 'sql', 'excel', 'power bi', 'tableau', 'statistics',
    'data visualization', 'etl', 'reporting', 'data cleaning', 'analysis'
  ],
  'Data Scientist': [
    'python', 'machine learning', 'deep learning', 'tensorflow', 'pytorch',
    'pandas', 'sql', 'statistics', 'model evaluation', 'feature engineering'
  ],
  'Machine Learning Engineer': [
    'python', 'tensorflow', 'pytorch', 'mlops', 'model deployment', 'kubernetes',
    'docker', 'aws sagemaker', 'feature engineering', 'data pipelines', 'deep learning'
  ],
  'AI Engineer': [
    'python', 'llm', 'langchain', 'transformers', 'nlp', 'prompt engineering',
    'rag', 'embeddings', 'fine-tuning', 'tensorflow', 'pytorch', 'huggingface'
  ],
  'Data Engineer': [
    'python', 'sql', 'spark', 'airflow', 'kafka', 'etl', 'data pipelines',
    'aws', 'snowflake', 'data warehouse', 'big data', 'streaming'
  ],
  
  // === CLOUD & INFRASTRUCTURE ===
  'DevOps Engineer': [
    'docker', 'kubernetes', 'aws', 'terraform', 'ansible', 'jenkins',
    'ci/cd', 'linux', 'monitoring', 'infrastructure as code', 'security'
  ],
  'Cloud Engineer': [
    'aws', 'azure', 'gcp', 'terraform', 'kubernetes', 'serverless',
    'networking', 'security', 'cost optimization', 'cloud architecture'
  ],
  'Site Reliability Engineer': [
    'kubernetes', 'monitoring', 'prometheus', 'grafana', 'incident management',
    'automation', 'python', 'reliability', 'scalability', 'on-call'
  ],
  'Platform Engineer': [
    'kubernetes', 'terraform', 'ci/cd', 'gitops', 'internal developer platform',
    'automation', 'infrastructure as code', 'observability', 'helm'
  ],
  
  // === SECURITY ===
  'Security Engineer': [
    'cybersecurity', 'penetration testing', 'vulnerability assessment', 'siem',
    'encryption', 'authentication', 'compliance', 'cloud security', 'devsecops'
  ],
  'Cybersecurity Analyst': [
    'threat detection', 'incident response', 'siem', 'security monitoring',
    'vulnerability management', 'firewall', 'forensics', 'risk assessment'
  ],
  
  // === MOBILE DEVELOPMENT ===
  'Mobile Developer': [
    'ios', 'android', 'react native', 'flutter', 'swift', 'kotlin',
    'mobile ui/ux', 'push notifications', 'offline storage', 'testing'
  ],
  'iOS Developer': [
    'swift', 'xcode', 'uikit', 'swiftui', 'core data', 'cocoapods',
    'app store', 'autolayout', 'testflight', 'ios sdk'
  ],
  'Android Developer': [
    'kotlin', 'android studio', 'jetpack compose', 'material design',
    'gradle', 'room database', 'retrofit', 'mvvm', 'google play'
  ],
  
  // === SPECIALIZED ===
  'Embedded Systems Engineer': [
    'c', 'c++', 'embedded c', 'rtos', 'microcontrollers', 'firmware',
    'hardware interfaces', 'iot', 'debugging', 'real-time systems'
  ],
  'Game Developer': [
    'unity', 'unreal engine', 'c#', 'c++', 'game physics', '3d modeling',
    'animation', 'shader programming', 'multiplayer', 'optimization'
  ],
  'Blockchain Developer': [
    'solidity', 'ethereum', 'smart contracts', 'web3', 'defi', 'nft',
    'blockchain', 'cryptography', 'truffle', 'hardhat'
  ],
  
  // === QA & TESTING ===
  'QA Engineer': [
    'testing', 'automation', 'selenium', 'cypress', 'test cases',
    'bug tracking', 'jira', 'regression testing', 'api testing', 'ci/cd'
  ],
  'SDET': [
    'test automation', 'selenium', 'cypress', 'playwright', 'api testing',
    'python', 'javascript', 'ci/cd', 'performance testing', 'tdd'
  ],
  
  // === MANAGEMENT ===
  'Product Manager': [
    'roadmap', 'stakeholder management', 'agile', 'user research',
    'prioritization', 'metrics', 'strategy', 'cross-functional', 'mvp'
  ],
  'Technical Lead': [
    'architecture', 'code review', 'mentoring', 'system design', 'agile',
    'technical decisions', 'team leadership', 'best practices', 'delivery'
  ],
  'Engineering Manager': [
    'team leadership', 'hiring', 'performance management', 'agile',
    'project management', 'mentoring', 'roadmap', 'culture building'
  ],
  
  // === DATABASE & SYSTEMS ===
  'Database Administrator': [
    'sql', 'postgresql', 'mysql', 'database design', 'performance tuning',
    'backup', 'recovery', 'replication', 'query optimization', 'security'
  ],
  'Systems Administrator': [
    'linux', 'windows server', 'networking', 'active directory', 'scripting',
    'virtualization', 'monitoring', 'security', 'disaster recovery'
  ],
  'Network Engineer': [
    'cisco', 'networking', 'tcp/ip', 'routing', 'switching', 'firewall',
    'vpn', 'dns', 'load balancing', 'network security', 'troubleshooting'
  ]
};

/**
 * Detect missing skills compared to role requirements
 */
export function detectSkillGaps(jobRole, aiContent) {
  const expectedSkills = roleSkills[jobRole] || roleSkills['Software Engineer'];
  const resumeText = JSON.stringify(aiContent).toLowerCase();

  const missingSkills = [];
  const presentSkills = [];

  expectedSkills.forEach(skill => {
    if (resumeText.includes(skill.toLowerCase())) {
      presentSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  return {
    missingSkills,
    presentSkills,
    coveragePercent: Math.round((presentSkills.length / expectedSkills.length) * 100)
  };
}

/**
 * Generate actionable improvement suggestions
 */
export function generateSuggestions(atsResult, skillGaps) {
  const suggestions = [];

  // Keyword suggestions
  if (atsResult.breakdown.keyword < 70) {
    suggestions.push({
      category: 'Keywords',
      priority: 'high',
      suggestion: 'Add more role-specific keywords to your experience and project descriptions.',
      action: `Consider including: ${skillGaps.missingSkills.slice(0, 5).join(', ')}`
    });
  }

  // Formatting suggestions
  if (atsResult.breakdown.formatting < 80) {
    suggestions.push({
      category: 'Formatting',
      priority: 'medium',
      suggestion: 'Improve bullet point structure with strong action verbs.',
      action: 'Start each bullet with verbs like: Developed, Implemented, Optimized, Engineered'
    });
  }

  // Readability suggestions
  if (atsResult.breakdown.readability < 70) {
    suggestions.push({
      category: 'Readability',
      priority: 'medium',
      suggestion: 'Reduce sentence length and improve clarity.',
      action: 'Keep bullets under 20 words and use simple, direct language.'
    });
  }

  // Completeness suggestions
  if (atsResult.breakdown.completeness < 80) {
    if (atsResult.details.missingSections.length > 0) {
      suggestions.push({
        category: 'Content',
        priority: 'high',
        suggestion: `Add missing sections: ${atsResult.details.missingSections.join(', ')}`,
        action: 'Complete all resume sections for maximum ATS compatibility.'
      });
    }
  }

  // Skill gap suggestions
  if (skillGaps.missingSkills.length > 3) {
    suggestions.push({
      category: 'Skills',
      priority: 'medium',
      suggestion: 'Expand your skill coverage for this role.',
      action: `Consider adding experience with: ${skillGaps.missingSkills.slice(0, 4).join(', ')}`
    });
  }

  // Metrics suggestion
  suggestions.push({
    category: 'Impact',
    priority: 'low',
    suggestion: 'Add quantifiable achievements where possible.',
    action: 'Include numbers, percentages, or metrics (e.g., "Improved performance by 40%")'
  });

  return suggestions.sort((a, b) => {
    const priority = { high: 0, medium: 1, low: 2 };
    return priority[a.priority] - priority[b.priority];
  });
}

/**
 * Get sections that need the most improvement
 */
export function getSectionsToImprove(atsResult) {
  const weakAreas = [];

  if (atsResult.breakdown.keyword < 70) {
    weakAreas.push({
      section: 'projects',
      reason: 'Low keyword density',
      currentScore: atsResult.breakdown.keyword
    });
  }

  if (atsResult.breakdown.formatting < 80) {
    weakAreas.push({
      section: 'experience',
      reason: 'Formatting needs improvement',
      currentScore: atsResult.breakdown.formatting
    });
  }

  if (atsResult.breakdown.readability < 70) {
    weakAreas.push({
      section: 'summary',
      reason: 'Readability could be better',
      currentScore: atsResult.breakdown.readability
    });
  }

  return weakAreas;
}
