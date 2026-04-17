import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');

/**
 * Extract raw text from uploaded file buffer.
 * Supports PDF. DOCX support can be added with mammoth library.
 */
export const extractText = async (buffer, mimetype) => {
  if (mimetype === 'application/pdf') {
    const data = await pdfParse(buffer);
    return data.text || '';
  }

  // DOCX support placeholder - add mammoth if needed
  if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    throw new Error('DOCX support coming soon. Please upload a PDF.');
  }

  throw new Error('Unsupported file type.');
};

/**
 * Extract structured data from resume text using regex patterns.
 */
export const extractStructuredData = (text) => {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  return {
    name: extractName(lines),
    email: extractEmail(text),
    phone: extractPhone(text),
    skills: extractSkillsFromText(text),
    experience: extractExperience(lines),
    education: extractEducation(lines),
    certifications: extractCertifications(lines)
  };
};

function extractName(lines) {
  // First non-empty line that looks like a name (2-4 words, no special chars)
  for (const line of lines.slice(0, 5)) {
    const cleaned = line.replace(/[^a-zA-Z\s]/g, '').trim();
    const words = cleaned.split(/\s+/);
    if (words.length >= 2 && words.length <= 4 && words.every(w => /^[A-Z]/.test(w))) {
      return cleaned;
    }
  }
  return '';
}

function extractEmail(text) {
  const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0] : '';
}

function extractPhone(text) {
  const match = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  return match ? match[0] : '';
}

function extractSkillsFromText(text) {
  const lower = text.toLowerCase();
  const knownSkills = [
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'ruby', 'go', 'rust', 'swift',
    'react', 'angular', 'vue', 'next.js', 'node.js', 'express', 'django', 'flask', 'spring',
    'html', 'css', 'sass', 'tailwind', 'bootstrap', 'jquery',
    'mongodb', 'postgresql', 'mysql', 'redis', 'elasticsearch', 'sql',
    'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'terraform', 'jenkins',
    'git', 'github', 'gitlab', 'ci/cd', 'agile', 'scrum',
    'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'pandas', 'numpy',
    'rest api', 'graphql', 'microservices', 'system design',
    'figma', 'photoshop', 'illustrator'
  ];

  return knownSkills.filter(skill => lower.includes(skill));
}

function extractExperience(lines) {
  const experiences = [];
  const expHeaders = /^(experience|work\s*experience|professional\s*experience|employment)/i;
  const datePattern = /(\d{4}|\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*\s+\d{4})\s*[-–—to]+\s*(\d{4}|present|current)/i;

  let inExpSection = false;
  let current = null;

  for (const line of lines) {
    if (expHeaders.test(line)) {
      inExpSection = true;
      continue;
    }

    if (inExpSection) {
      // Stop at next major section
      if (/^(education|skills|projects|certifications|awards|summary)/i.test(line)) break;

      const dateMatch = line.match(datePattern);
      if (dateMatch) {
        if (current) experiences.push(current);
        current = { title: '', company: '', duration: dateMatch[0], bullets: [] };
        const beforeDate = line.replace(datePattern, '').trim();
        if (beforeDate) {
          const parts = beforeDate.split(/[|,–—-]/).map(p => p.trim()).filter(Boolean);
          current.title = parts[0] || '';
          current.company = parts[1] || '';
        }
      } else if (current && (line.startsWith('•') || line.startsWith('-') || line.startsWith('●'))) {
        current.bullets.push(line.replace(/^[•\-●]\s*/, ''));
      }
    }
  }
  if (current) experiences.push(current);
  return experiences;
}

function extractEducation(lines) {
  const education = [];
  const eduHeaders = /^(education|academic|qualification)/i;
  let inEduSection = false;

  for (const line of lines) {
    if (eduHeaders.test(line)) {
      inEduSection = true;
      continue;
    }
    if (inEduSection) {
      if (/^(experience|skills|projects|certifications)/i.test(line)) break;
      const degreeMatch = line.match(/(bachelor|master|ph\.?d|b\.?s\.?|m\.?s\.?|b\.?tech|m\.?tech|mba|b\.?a\.?|m\.?a\.?)/i);
      if (degreeMatch) {
        education.push({ degree: line, institution: '', year: '' });
      }
    }
  }
  return education;
}

function extractCertifications(lines) {
  const certs = [];
  let inCertSection = false;
  for (const line of lines) {
    if (/^(certifications?|licenses?)/i.test(line)) {
      inCertSection = true;
      continue;
    }
    if (inCertSection) {
      if (/^(experience|skills|education|projects)/i.test(line)) break;
      if (line.length > 5) certs.push(line.replace(/^[•\-●]\s*/, ''));
    }
  }
  return certs;
}
