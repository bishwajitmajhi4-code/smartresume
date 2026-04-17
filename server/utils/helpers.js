/**
 * Tokenize text into lowercase words, removing punctuation.
 */
export const tokenize = (text) => {
  if (!text) return [];
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s\.\+\#\-\/]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 1);
};

/**
 * Extract bigrams (two-word phrases) from token array.
 */
export const getBigrams = (tokens) => {
  const bigrams = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    bigrams.push(`${tokens[i]} ${tokens[i + 1]}`);
  }
  return bigrams;
};

/**
 * Calculate cosine similarity between two term-frequency vectors.
 */
export const cosineSimilarity = (vecA, vecB) => {
  const allTerms = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
  let dotProduct = 0;
  let magA = 0;
  let magB = 0;

  for (const term of allTerms) {
    const a = vecA[term] || 0;
    const b = vecB[term] || 0;
    dotProduct += a * b;
    magA += a * a;
    magB += b * b;
  }

  if (magA === 0 || magB === 0) return 0;
  return dotProduct / (Math.sqrt(magA) * Math.sqrt(magB));
};

/**
 * Build TF-IDF vector from tokens.
 */
export const buildTfVector = (tokens) => {
  const tf = {};
  const total = tokens.length;
  for (const token of tokens) {
    tf[token] = (tf[token] || 0) + 1;
  }
  // Normalize
  for (const key of Object.keys(tf)) {
    tf[key] = tf[key] / total;
  }
  return tf;
};

/**
 * Clamp a number between min and max.
 */
export const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
