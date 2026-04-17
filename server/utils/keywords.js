// Industry-specific keyword banks for role-based scoring

export const SKILL_BANKS = {
  frontend: [
    'react', 'angular', 'vue', 'javascript', 'typescript', 'html', 'css', 'sass',
    'tailwind', 'bootstrap', 'webpack', 'vite', 'next.js', 'nuxt', 'redux',
    'graphql', 'responsive design', 'accessibility', 'jest', 'cypress',
    'storybook', 'figma', 'ui', 'ux', 'dom', 'spa', 'pwa', 'web components'
  ],
  backend: [
    'node.js', 'express', 'python', 'django', 'flask', 'java', 'spring',
    'rest api', 'graphql', 'microservices', 'docker', 'kubernetes', 'aws',
    'azure', 'gcp', 'sql', 'postgresql', 'mongodb', 'redis', 'rabbitmq',
    'kafka', 'nginx', 'ci/cd', 'linux', 'authentication', 'jwt', 'oauth'
  ],
  fullstack: [
    'react', 'node.js', 'javascript', 'typescript', 'mongodb', 'sql',
    'rest api', 'graphql', 'docker', 'aws', 'git', 'ci/cd', 'agile',
    'html', 'css', 'express', 'next.js', 'postgresql', 'redis',
    'testing', 'microservices', 'system design', 'kubernetes'
  ],
  data_science: [
    'python', 'r', 'sql', 'machine learning', 'deep learning', 'tensorflow',
    'pytorch', 'pandas', 'numpy', 'scikit-learn', 'data visualization',
    'tableau', 'power bi', 'statistics', 'nlp', 'computer vision',
    'spark', 'hadoop', 'jupyter', 'keras', 'feature engineering'
  ],
  devops: [
    'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'terraform', 'ansible',
    'jenkins', 'github actions', 'ci/cd', 'linux', 'bash', 'python',
    'monitoring', 'prometheus', 'grafana', 'elk', 'networking', 'security',
    'infrastructure as code', 'helm', 'nginx', 'load balancing'
  ],
  general: [
    'communication', 'leadership', 'teamwork', 'problem solving',
    'project management', 'agile', 'scrum', 'critical thinking',
    'time management', 'presentation', 'mentoring', 'collaboration',
    'strategic planning', 'stakeholder management', 'analytical'
  ]
};

// Action verbs that indicate strong resume bullets
export const ACTION_VERBS = [
  'achieved', 'built', 'created', 'delivered', 'designed', 'developed',
  'drove', 'established', 'executed', 'generated', 'implemented',
  'improved', 'increased', 'launched', 'led', 'managed', 'optimized',
  'orchestrated', 'reduced', 'scaled', 'spearheaded', 'streamlined',
  'transformed', 'architected', 'automated', 'consolidated', 'engineered',
  'mentored', 'pioneered', 'revamped', 'standardized'
];

// Quantification patterns (regex)
export const QUANT_PATTERNS = [
  /\d+%/,           // percentages
  /\$[\d,]+/,       // dollar amounts
  /\d+x/,           // multipliers
  /\d+\+?\s*(users|customers|clients|teams|projects|applications)/i,
  /\d+\s*(million|billion|thousand|k\b)/i
];

// Section headers to detect structure
export const SECTION_HEADERS = [
  'experience', 'education', 'skills', 'projects', 'certifications',
  'summary', 'objective', 'professional summary', 'work experience',
  'technical skills', 'achievements', 'awards', 'publications',
  'volunteer', 'interests', 'languages', 'references'
];
