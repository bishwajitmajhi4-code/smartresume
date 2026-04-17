import { analyzeSkillGap, analyzeKeywordDensity, calculateSimilarityScore, analyzeFormatting } from './nlpService.js';
import { clamp } from '../utils/helpers.js';

/**
 * Composite ATS scoring engine.
 * Combines multiple signals into a weighted final score.
 */
export const calculateATSScore = (resumeText, jobDescription) => {
  // 1. TF-IDF Cosine Similarity (40% weight)
  const similarityScore = calculateSimilarityScore(resumeText, jobDescription);

  // 2. Skill Gap Analysis (30% weight)
  const skillGap = analyzeSkillGap(resumeText, jobDescription);
  const skillScore = skillGap.matched.length > 0
    ? Math.round((skillGap.matched.length / (skillGap.matched.length + skillGap.missing.length)) * 100)
    : 30;

  // 3. Keyword Density (15% weight)
  const keywordDensity = analyzeKeywordDensity(resumeText, jobDescription);

  // 4. Formatting & Structure (15% weight)
  const formatting = analyzeFormatting(resumeText);
  const formatScore = Math.round((formatting.readabilityScore + formatting.structureScore) / 2);

  // Weighted composite
  const compositeScore = Math.round(
    similarityScore * 0.40 +
    skillScore * 0.30 +
    keywordDensity.density * 0.15 +
    formatScore * 0.15
  );

  return {
    matchScore: clamp(compositeScore, 0, 100),
    similarityScore,
    skillScore,
    skillGap,
    keywordDensity,
    formatting
  };
};

/**
 * Generate actionable suggestions based on analysis results.
 */
export const generateSuggestions = (analysisResult) => {
  const suggestions = [];
  const { skillGap, keywordDensity, formatting, matchScore } = analysisResult;

  // Skill-based suggestions
  if (skillGap.missing.length > 0) {
    const top3 = skillGap.missing.slice(0, 3).join(', ');
    suggestions.push(`Add these critical missing skills: ${top3}.`);
  }

  if (skillGap.missing.length > 5) {
    suggestions.push(`You're missing ${skillGap.missing.length} required skills. Consider upskilling or highlighting transferable experience.`);
  }

  // Keyword density suggestions
  if (keywordDensity.density < 40) {
    suggestions.push('Your keyword density is low. Mirror the exact language used in the job description.');
  }

  // Formatting suggestions
  formatting.issues.forEach(issue => suggestions.push(issue));

  // Score-based suggestions
  if (matchScore > 80) {
    suggestions.push('Your resume is highly optimized for this role. Focus on tailoring your cover letter.');
  } else if (matchScore > 60) {
    suggestions.push('Good match! Small tweaks to keyword usage could push your score above 80%.');
  } else {
    suggestions.push('Significant gaps detected. Consider restructuring your resume to emphasize relevant experience.');
  }

  // General best practices
  suggestions.push('Ensure each bullet point starts with a strong action verb and includes quantifiable results.');

  return suggestions;
};

/**
 * Generate a recruiter-style summary of the candidate.
 */
export const generateRecruiterSummary = (extractedData, analysisResult) => {
  const { matchScore, skillGap } = analysisResult;
  const name = extractedData?.name || 'The candidate';
  const skillCount = skillGap.matched.length;
  const totalSkills = skillGap.matched.length + skillGap.missing.length;

  let verdict = '';
  if (matchScore >= 80) verdict = 'STRONG MATCH — recommend for interview.';
  else if (matchScore >= 60) verdict = 'MODERATE MATCH — worth a phone screen.';
  else if (matchScore >= 40) verdict = 'PARTIAL MATCH — may need additional screening.';
  else verdict = 'WEAK MATCH — significant skill gaps detected.';

  return `${name} demonstrates ${skillCount}/${totalSkills} required competencies. ` +
    `Top strengths: ${skillGap.matched.slice(0, 3).join(', ') || 'N/A'}. ` +
    `Key gaps: ${skillGap.missing.slice(0, 3).join(', ') || 'None'}. ` +
    `Overall ATS score: ${matchScore}%. Verdict: ${verdict}`;
};

/**
 * Generate improved bullet points from experience bullets.
 */
export const generateImprovedBullets = (experience) => {
  if (!experience || experience.length === 0) return [];

  const improvements = [];
  const allBullets = experience.flatMap(exp => exp.bullets || []);

  for (const bullet of allBullets.slice(0, 5)) {
    if (bullet.length < 10) continue;

    let improved = bullet;
    // Ensure starts with action verb
    const firstWord = bullet.split(' ')[0].toLowerCase();
    const isActionVerb = ['developed', 'built', 'created', 'led', 'managed', 'implemented', 'designed', 'improved', 'reduced', 'increased'].some(v => firstWord.includes(v));

    if (!isActionVerb) {
      improved = `Spearheaded ${bullet.charAt(0).toLowerCase()}${bullet.slice(1)}`;
    }

    // Add quantification suggestion if none exists
    if (!/\d/.test(improved)) {
      improved += ' [Add specific metrics: %, $, time saved, team size]';
    }

    improvements.push({ original: bullet, improved });
  }

  return improvements;
};
