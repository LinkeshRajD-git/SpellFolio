/**
 * ATS Scoring Service
 * Calculates ATS compatibility score based on multiple factors
 */

// Strong action verbs that ATS systems prefer
const actionVerbs = [
  'developed', 'designed', 'implemented', 'optimized', 'built',
  'engineered', 'created', 'improved', 'integrated', 'automated',
  'managed', 'led', 'coordinated', 'executed', 'delivered',
  'achieved', 'increased', 'reduced', 'streamlined', 'enhanced',
  'launched', 'spearheaded', 'architected', 'deployed', 'configured'
];

// Role-specific keywords for ATS matching
// Organized by Computer Science domains and related fields
const roleKeywords = {
  // === SOFTWARE DEVELOPMENT ===
  'Software Engineer': [
    'javascript', 'python', 'java', 'react', 'node', 'api', 'rest',
    'database', 'sql', 'git', 'agile', 'testing', 'deployment', 'aws',
    'docker', 'kubernetes', 'microservices', 'ci/cd', 'backend', 'frontend'
  ],
  'Frontend Developer': [
    'react', 'vue', 'angular', 'javascript', 'typescript', 'css', 'html',
    'responsive', 'ui/ux', 'webpack', 'sass', 'tailwind', 'bootstrap',
    'accessibility', 'performance', 'spa', 'pwa', 'redux', 'state management'
  ],
  'Backend Developer': [
    'node', 'python', 'java', 'api', 'rest', 'graphql', 'database',
    'sql', 'mongodb', 'postgresql', 'redis', 'microservices', 'docker',
    'aws', 'azure', 'security', 'authentication', 'scalability'
  ],
  'Full Stack Developer': [
    'react', 'node', 'javascript', 'typescript', 'api', 'database',
    'mongodb', 'postgresql', 'docker', 'aws', 'git', 'agile',
    'frontend', 'backend', 'deployment', 'testing', 'responsive'
  ],
  
  // === DATA & AI/ML ===
  'Data Analyst': [
    'python', 'sql', 'excel', 'power bi', 'tableau', 'statistics',
    'visualization', 'analysis', 'reporting', 'etl', 'data modeling',
    'insights', 'dashboards', 'metrics', 'kpi'
  ],
  'Data Scientist': [
    'python', 'machine learning', 'deep learning', 'tensorflow', 'pytorch',
    'pandas', 'numpy', 'sql', 'statistics', 'nlp', 'computer vision',
    'model training', 'data analysis', 'jupyter', 'scikit-learn'
  ],
  'Machine Learning Engineer': [
    'python', 'tensorflow', 'pytorch', 'machine learning', 'deep learning',
    'neural networks', 'model deployment', 'mlops', 'kubernetes', 'docker',
    'aws sagemaker', 'feature engineering', 'data pipelines', 'nlp', 'computer vision'
  ],
  'AI Engineer': [
    'python', 'machine learning', 'deep learning', 'llm', 'gpt', 'langchain',
    'transformers', 'nlp', 'computer vision', 'tensorflow', 'pytorch',
    'prompt engineering', 'rag', 'embeddings', 'fine-tuning', 'huggingface'
  ],
  'Data Engineer': [
    'python', 'sql', 'spark', 'hadoop', 'etl', 'data pipelines',
    'airflow', 'kafka', 'aws', 'gcp', 'snowflake', 'databricks',
    'data warehouse', 'data lake', 'big data', 'streaming'
  ],
  
  // === CLOUD & INFRASTRUCTURE ===
  'DevOps Engineer': [
    'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'terraform',
    'ansible', 'jenkins', 'ci/cd', 'linux', 'monitoring', 'logging',
    'infrastructure', 'automation', 'security', 'scripting'
  ],
  'Cloud Engineer': [
    'aws', 'azure', 'gcp', 'terraform', 'kubernetes', 'docker',
    'serverless', 'lambda', 'ec2', 's3', 'vpc', 'networking',
    'cloud architecture', 'cost optimization', 'security', 'iam'
  ],
  'Site Reliability Engineer': [
    'kubernetes', 'docker', 'aws', 'monitoring', 'prometheus', 'grafana',
    'incident management', 'slos', 'slis', 'automation', 'python', 'go',
    'reliability', 'scalability', 'on-call', 'postmortem'
  ],
  'Platform Engineer': [
    'kubernetes', 'docker', 'terraform', 'ci/cd', 'gitops', 'argocd',
    'internal developer platform', 'automation', 'aws', 'gcp', 'azure',
    'infrastructure as code', 'helm', 'service mesh', 'observability'
  ],
  
  // === SECURITY ===
  'Security Engineer': [
    'cybersecurity', 'penetration testing', 'vulnerability assessment', 'siem',
    'encryption', 'authentication', 'authorization', 'security audits',
    'compliance', 'soc2', 'iso27001', 'network security', 'cloud security', 'devsecops'
  ],
  'Cybersecurity Analyst': [
    'threat detection', 'incident response', 'siem', 'splunk', 'security monitoring',
    'vulnerability management', 'firewall', 'ids/ips', 'malware analysis',
    'forensics', 'risk assessment', 'compliance', 'security awareness'
  ],
  
  // === MOBILE DEVELOPMENT ===
  'Mobile Developer': [
    'ios', 'android', 'swift', 'kotlin', 'react native', 'flutter',
    'mobile ui/ux', 'app store', 'google play', 'push notifications',
    'offline storage', 'mobile security', 'performance optimization', 'testing'
  ],
  'iOS Developer': [
    'swift', 'objective-c', 'xcode', 'cocoapods', 'uikit', 'swiftui',
    'core data', 'app store', 'testflight', 'ios sdk', 'autolayout',
    'arkit', 'healthkit', 'watchos', 'notifications'
  ],
  'Android Developer': [
    'kotlin', 'java', 'android studio', 'jetpack compose', 'material design',
    'gradle', 'room database', 'retrofit', 'mvvm', 'google play',
    'firebase', 'notifications', 'android sdk', 'testing'
  ],
  
  // === SPECIALIZED ROLES ===
  'Embedded Systems Engineer': [
    'c', 'c++', 'embedded c', 'rtos', 'microcontrollers', 'arm',
    'firmware', 'hardware interfaces', 'i2c', 'spi', 'uart', 'jtag',
    'debugging', 'iot', 'low power', 'real-time systems'
  ],
  'Game Developer': [
    'unity', 'unreal engine', 'c#', 'c++', 'game physics', '3d modeling',
    'animation', 'shader programming', 'multiplayer', 'networking',
    'optimization', 'game design', 'graphics programming', 'ai'
  ],
  'Blockchain Developer': [
    'solidity', 'ethereum', 'smart contracts', 'web3', 'defi', 'nft',
    'blockchain', 'cryptocurrency', 'truffle', 'hardhat', 'ipfs',
    'consensus', 'cryptography', 'dapps', 'tokenomics'
  ],
  
  // === QA & TESTING ===
  'QA Engineer': [
    'testing', 'automation', 'selenium', 'cypress', 'jest', 'junit',
    'test cases', 'bug tracking', 'jira', 'regression testing',
    'performance testing', 'api testing', 'ci/cd', 'quality assurance'
  ],
  'SDET': [
    'test automation', 'selenium', 'cypress', 'playwright', 'api testing',
    'python', 'javascript', 'java', 'ci/cd', 'performance testing',
    'load testing', 'test frameworks', 'bdd', 'tdd', 'mocking'
  ],
  
  // === MANAGEMENT & PRODUCT ===
  'Product Manager': [
    'roadmap', 'stakeholder', 'agile', 'scrum', 'user research',
    'requirements', 'prioritization', 'metrics', 'strategy', 'launch',
    'cross-functional', 'backlog', 'mvp', 'analytics', 'customer'
  ],
  'Technical Lead': [
    'architecture', 'code review', 'mentoring', 'system design', 'agile',
    'technical decisions', 'team leadership', 'sprint planning', 'stakeholder management',
    'best practices', 'documentation', 'cross-functional', 'delivery'
  ],
  'Engineering Manager': [
    'team leadership', 'hiring', 'performance management', 'agile', 'scrum',
    'project management', 'stakeholder communication', 'mentoring', 'roadmap',
    'budget management', 'cross-functional', 'culture building', 'delivery'
  ],
  
  // === DATABASE & SYSTEMS ===
  'Database Administrator': [
    'sql', 'postgresql', 'mysql', 'oracle', 'mongodb', 'database design',
    'performance tuning', 'backup', 'recovery', 'replication', 'indexing',
    'query optimization', 'data migration', 'security', 'high availability'
  ],
  'Systems Administrator': [
    'linux', 'windows server', 'networking', 'active directory', 'dns',
    'virtualization', 'vmware', 'scripting', 'bash', 'powershell',
    'monitoring', 'security', 'backup', 'disaster recovery', 'troubleshooting'
  ],
  'Network Engineer': [
    'cisco', 'networking', 'tcp/ip', 'routing', 'switching', 'firewall',
    'vpn', 'dns', 'dhcp', 'load balancing', 'network security',
    'troubleshooting', 'sdwan', 'cloud networking', 'wireless'
  ]
};

/**
 * Check formatting quality of resume content
 */
function checkFormatting(aiContent) {
  let score = 100;
  let issues = [];

  const checkBullets = (bullets) => {
    bullets?.forEach(bullet => {
      // Check bullet length
      if (bullet.split(' ').length > 25) {
        score -= 3;
        issues.push('Bullet point too long (over 25 words)');
      }

      // Check for action verb
      const firstWord = bullet.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
      if (!actionVerbs.includes(firstWord)) {
        score -= 2;
        issues.push(`Weak action verb: "${firstWord}"`);
      }

      // Check for metrics/numbers
      if (!/\d/.test(bullet)) {
        score -= 1;
        // Don't add as issue, just reduce score slightly
      }
    });
  };

  // Check experience bullets
  aiContent.experience?.forEach(exp => {
    checkBullets(exp.bullets);
  });

  // Check project bullets
  aiContent.projects?.forEach(proj => {
    checkBullets(proj.bullets);
  });

  return { 
    formattingScore: Math.max(score, 0), 
    issues: [...new Set(issues)].slice(0, 5) // Unique issues, max 5
  };
}

/**
 * Calculate keyword match score
 */
function calculateKeywordScore(jobRole, aiContent) {
  // Get keywords for the role, fallback to Software Engineer
  const keywords = roleKeywords[jobRole] || roleKeywords['Software Engineer'];
  
  // Combine all text for searching
  const text = JSON.stringify(aiContent).toLowerCase();

  let matched = 0;
  let matchedKeywords = [];

  keywords.forEach(keyword => {
    if (text.includes(keyword.toLowerCase())) {
      matched++;
      matchedKeywords.push(keyword);
    }
  });

  const score = keywords.length > 0 ? (matched / keywords.length) * 100 : 50;

  return { 
    keywordScore: Math.round(score),
    matchedKeywords,
    totalKeywords: keywords.length,
    matchedCount: matched
  };
}

/**
 * Calculate readability score
 */
function calculateReadabilityScore(aiContent) {
  const text = JSON.stringify(aiContent);
  
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = text.split(/\s+/).filter(w => w.length > 0);
  
  const avgSentenceLength = sentences.length > 0 ? words.length / sentences.length : 0;

  let score = 100;

  if (avgSentenceLength > 30) score -= 30;
  else if (avgSentenceLength > 25) score -= 20;
  else if (avgSentenceLength > 20) score -= 10;

  // Check for common readability issues
  const issues = [];
  
  if (text.includes('  ')) {
    score -= 5;
    issues.push('Double spaces detected');
  }

  return { 
    readabilityScore: Math.max(score, 0),
    avgSentenceLength: Math.round(avgSentenceLength),
    issues
  };
}

/**
 * Calculate completeness score
 */
function calculateCompletenessScore(aiContent) {
  let score = 0;
  let missing = [];

  // Check summary
  if (aiContent.summary && aiContent.summary.length > 50) {
    score += 20;
  } else {
    missing.push('Professional summary');
  }

  // Check experience
  if (aiContent.experience && aiContent.experience.length > 0) {
    score += 25;
    if (aiContent.experience.some(e => e.bullets && e.bullets.length >= 3)) {
      score += 10;
    }
  } else {
    missing.push('Work experience');
  }

  // Check projects
  if (aiContent.projects && aiContent.projects.length > 0) {
    score += 20;
  } else {
    missing.push('Projects');
  }

  // Check skills
  if (aiContent.skills) {
    if (aiContent.skills.technical && aiContent.skills.technical.length > 0) score += 15;
    if (aiContent.skills.soft && aiContent.skills.soft.length > 0) score += 5;
    if (aiContent.skills.tools && aiContent.skills.tools.length > 0) score += 5;
  } else {
    missing.push('Skills section');
  }

  return {
    completenessScore: score,
    missingSections: missing
  };
}

/**
 * Main ATS Score Calculator
 */
export function calculateATSScore(jobRole, aiContent) {
  const formatting = checkFormatting(aiContent);
  const keyword = calculateKeywordScore(jobRole, aiContent);
  const readability = calculateReadabilityScore(aiContent);
  const completeness = calculateCompletenessScore(aiContent);

  // Weighted total score
  const totalScore = Math.round(
    (keyword.keywordScore * 0.35) +
    (formatting.formattingScore * 0.25) +
    (readability.readabilityScore * 0.15) +
    (completeness.completenessScore * 0.25)
  );

  // Determine grade
  let grade;
  if (totalScore >= 90) grade = 'A+';
  else if (totalScore >= 80) grade = 'A';
  else if (totalScore >= 70) grade = 'B';
  else if (totalScore >= 60) grade = 'C';
  else grade = 'D';

  return {
    totalScore: Math.min(totalScore, 100),
    grade,
    breakdown: {
      keyword: keyword.keywordScore,
      formatting: formatting.formattingScore,
      readability: readability.readabilityScore,
      completeness: completeness.completenessScore
    },
    details: {
      matchedKeywords: keyword.matchedKeywords,
      keywordCoverage: `${keyword.matchedCount}/${keyword.totalKeywords}`,
      formattingIssues: formatting.issues,
      readabilityIssues: readability.issues,
      missingSections: completeness.missingSections
    }
  };
}

export { roleKeywords };
