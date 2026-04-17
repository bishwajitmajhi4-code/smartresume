import { SKILL_BANKS, ACTION_VERBS, QUANT_PATTERNS, SECTION_HEADERS } from '../utils/keywords.js';
import { tokenize, getBigrams, buildTfVector, cosineSimilarity, clamp } from '../utils/helpers.js';

/**
 * Detect the most likely job role from the job description.
 */
const detectRole = (jobText) => {
  const lower = jobText.toLowerCase();
  const scores = {};

  for (const [role, keywords] of Object.entries(SKILL_BANKS)) {
    if (role === 'general') continue;
    scores[role] = keywords.filter(k => lower.includes(k)).length;
  }

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return sorted[0]?.[1] > 0 ? sorted[0][0] : 'fullstack';
};

/**
 * Extract required skills from job description using keyword banks.
 */
const extractRequiredSkills = (jobText) => {
  const lower = jobText.toLowerCase();
  const role = detectRole(jobText);
  const bank = [...(SKILL_BANKS[role] || []), ...SKILL_BANKS.general];
  return [...new Set(bank.filter(skill => lower.includes(skill)))];
};

/**
 * Perform skill gap analysis: matched, missing, and extra skills.
 */
export const analyzeSkillGap = (resumeText, jobText) => {
  const resumeLower = resumeText.toLowerCase();
  const required = extractRequiredSkills(jobText);

  const matched = required.filter(s => resumeLower.includes(s));
  const missing = required.filter(s => !resumeLower.includes(s));

  // Skills in resume but not required
  const role = detectRole(jobText);
  const allKnown = Object.values(SKILL_BANKS).flat();
  const resumeSkills = [...new Set(allKnown.filter(s => resumeLower.includes(s)))];
  const extra = resumeSkills.filter(s => !required.includes(s));

  return { matched, missing, extra };
};

/**
 * Calculate keyword density metrics for ATS optimization.
 */
export const analyzeKeywordDensity = (resumeText, jobText) => {
  const resumeTokens = tokenize(resumeText);
  const jobTokens = tokenize(jobText);
  const jobBigrams = getBigrams(jobTokens);

  // Find important job keywords (appear more than once or are in skill banks)
  const jobFreq = {};
  for (const t of jobTokens) {
    jobFreq[t] = (jobFreq[t] || 0) + 1;
  }

  const importantKeywords = Object.entries(jobFreq)
    .filter(([word, count]) => count >= 2 || word.length > 4)
    .map(([word]) => word);

  const resumeSet = new Set(resumeTokens);
  const matched = importantKeywords.filter(k => resumeSet.has(k));

  return {
    total: importantKeywords.length,
    matched: matched.length,
    density: importantKeywords.length > 0
      ? Math.round((matched.length / importantKeywords.length) * 100)
      : 50
  };
};

/**
 * Calculate TF-IDF cosine similarity score between resume and job description.
 */
export const calculateSimilarityScore = (resumeText, jobText) => {
  const resumeTokens = tokenize(resumeText);
  const jobTokens = tokenize(jobText);

  if (resumeTokens.length === 0 || jobTokens.length === 0) return 50;

  // Include bigrams for phrase matching
  const resumeBigrams = getBigrams(resumeTokens);
  const jobBigrams = getBigrams(jobTokens);

  const resumeAllTokens = [...resumeTokens, ...resumeBigrams];
  const jobAllTokens = [...jobTokens, ...jobBigrams];

  const resumeVec = buildTfVector(resumeAllTokens);
  const jobVec = buildTfVector(jobAllTokens);

  const similarity = cosineSimilarity(resumeVec, jobVec);
  return Math.round(similarity * 100);
};

/**
 * Analyze resume formatting and structure quality.
 */
export const analyzeFormatting = (resumeText) => {
  const lines = resumeText.split('\n').filter(l => l.trim());
  const issues = [];
  let structureScore = 0;
  let readabilityScore = 0;

  // Check for section headers
  const foundSections = SECTION_HEADERS.filter(h =>
    lines.some(l => l.toLowerCase().trim().startsWith(h))
  );

  structureScore += Math.min(foundSections.length * 12, 40);
  if (foundSections.length < 3) {
    issues.push('Missing key sections. Consider adding: Experience, Education, Skills.');
  }

  // Check for bullet points (action-oriented content)
  const bulletLines = lines.filter(l => /^[•\-●▪]\s/.test(l));
  if (bulletLines.length > 3) {
    structureScore += 20;
  } else {
    issues.push('Use more bullet points to describe your experience.');
  }

  // Check for action verbs
  const hasActionVerbs = ACTION_VERBS.filter(v =>
    resumeText.toLowerCase().includes(v)
  );
  structureScore += Math.min(hasActionVerbs.length * 3, 20);
  if (hasActionVerbs.length < 5) {
    issues.push(`Use stronger action verbs (e.g., ${ACTION_VERBS.slice(0, 5).join(', ')}).`);
  }

  // Check for quantifiable achievements
  const hasQuantification = QUANT_PATTERNS.some(p => p.test(resumeText));
  if (hasQuantification) {
    structureScore += 20;
  } else {
    issues.push('Add quantifiable achievements (e.g., "Improved performance by 40%").');
  }

  // Readability: line length and density
  const avgLineLength = lines.reduce((sum, l) => sum + l.length, 0) / lines.length;
  if (avgLineLength > 120) {
    issues.push('Some lines are very long. Keep bullet points concise.');
    readabilityScore += 40;
  } else {
    readabilityScore += 60;
  }

  // Length check
  const wordCount = resumeText.split(/\s+/).length;
  if (wordCount < 150) {
    issues.push('Resume is too short. Aim for at least 300-600 words.');
    readabilityScore += 10;
  } else if (wordCount > 1200) {
    issues.push('Resume may be too long. Keep it to 1-2 pages.');
    readabilityScore += 20;
  } else {
    readabilityScore += 40;
  }

  return {
    readabilityScore: clamp(readabilityScore, 0, 100),
    structureScore: clamp(structureScore, 0, 100),
    issues
  };
};

/**
 * Analyze grammar quality and professional tone.
 */
export const analyzeGrammarAndTone = (resumeText) => {
  const sentences = resumeText.split(/[.!?]+/).filter(s => s.trim().length > 5);
  const issues = [];
  let score = 100;

  // Check for first-person pronouns (not ideal in resumes)
  const firstPersonCount = (resumeText.match(/\b(I|me|my|mine|myself)\b/gi) || []).length;
  if (firstPersonCount > 3) {
    issues.push({ type: 'tone', severity: 'warning', message: `Found ${firstPersonCount} first-person pronouns. Resumes should minimize "I/me/my" — use implied first person.` });
    score -= Math.min(firstPersonCount * 2, 15);
  }

  // Check for passive voice patterns
  const passivePatterns = /\b(was|were|been|being|is|are|am)\s+(being\s+)?\w+ed\b/gi;
  const passiveCount = (resumeText.match(passivePatterns) || []).length;
  if (passiveCount > 2) {
    issues.push({ type: 'grammar', severity: 'warning', message: `Detected ${passiveCount} passive voice constructions. Use active voice: "Built X" instead of "X was built".` });
    score -= Math.min(passiveCount * 3, 15);
  }

  // Check for weak/filler words
  const weakWords = ['very', 'really', 'just', 'basically', 'actually', 'stuff', 'things', 'various', 'many', 'several'];
  const foundWeak = weakWords.filter(w => resumeText.toLowerCase().includes(w));
  if (foundWeak.length > 0) {
    issues.push({ type: 'tone', severity: 'info', message: `Remove filler words: ${foundWeak.join(', ')}. Replace with specific, quantifiable language.` });
    score -= foundWeak.length * 2;
  }

  // Check for informal language
  const informalWords = ["don't", "can't", "won't", "couldn't", "wouldn't", "gonna", "wanna", "gotta", "kinda", "sorta", "awesome", "cool", "amazing"];
  const foundInformal = informalWords.filter(w => resumeText.toLowerCase().includes(w));
  if (foundInformal.length > 0) {
    issues.push({ type: 'tone', severity: 'error', message: `Informal language detected: ${foundInformal.join(', ')}. Use professional equivalents.` });
    score -= foundInformal.length * 5;
  }

  // Check sentence length (too long = hard to read)
  const longSentences = sentences.filter(s => s.split(/\s+/).length > 30);
  if (longSentences.length > 0) {
    issues.push({ type: 'readability', severity: 'warning', message: `${longSentences.length} sentences are too long (30+ words). Break them into shorter, impactful statements.` });
    score -= longSentences.length * 3;
  }

  // Check for repetitive word starts
  const bulletStarts = resumeText.split('\n')
    .map(l => l.trim())
    .filter(l => /^[•\-●]/.test(l))
    .map(l => l.replace(/^[•\-●]\s*/, '').split(' ')[0]?.toLowerCase());
  
  const startFreq = {};
  bulletStarts.forEach(w => { if (w) startFreq[w] = (startFreq[w] || 0) + 1; });
  const repeated = Object.entries(startFreq).filter(([, c]) => c > 2);
  if (repeated.length > 0) {
    issues.push({ type: 'tone', severity: 'info', message: `Repetitive bullet starts: "${repeated.map(([w]) => w).join(', ')}". Vary your action verbs for stronger impact.` });
    score -= repeated.length * 3;
  }

  // Tone classification
  let tone = 'professional';
  if (firstPersonCount > 5 || foundInformal.length > 1) tone = 'casual';
  else if (passiveCount > 4) tone = 'academic';
  else if (score >= 85) tone = 'executive';

  return {
    score: clamp(score, 0, 100),
    tone,
    issues,
    metrics: {
      firstPersonCount,
      passiveVoiceCount: passiveCount,
      weakWordCount: foundWeak.length,
      avgSentenceLength: sentences.length > 0
        ? Math.round(sentences.reduce((s, sent) => s + sent.split(/\s+/).length, 0) / sentences.length)
        : 0
    }
  };
};

/**
 * Industry benchmark data (simulated average scores by role).
 */
export const getIndustryBenchmark = (jobTitle) => {
  const benchmarks = {
    'Frontend Developer': { avgScore: 62, topScore: 88, applicants: 245 },
    'Backend Developer': { avgScore: 58, topScore: 85, applicants: 198 },
    'Full Stack Engineer': { avgScore: 55, topScore: 82, applicants: 312 },
    'Data Scientist': { avgScore: 60, topScore: 90, applicants: 178 },
    'DevOps Engineer': { avgScore: 57, topScore: 84, applicants: 142 },
    'Custom': { avgScore: 55, topScore: 82, applicants: 200 }
  };
  return benchmarks[jobTitle] || benchmarks['Custom'];
};
