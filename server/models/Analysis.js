import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  resumeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume', required: true },
  jobTitle: { type: String, default: 'Untitled Position' },
  jobDescription: { type: String, required: true },
  matchScore: { type: Number, required: true, min: 0, max: 100 },
  keywordDensity: {
    total: Number,
    matched: Number,
    density: Number
  },
  skillGap: {
    matched: [String],
    missing: [String],
    extra: [String]
  },
  formatting: {
    readabilityScore: { type: Number, default: 0 },
    structureScore: { type: Number, default: 0 },
    issues: [String]
  },
  suggestions: [String],
  improvedBullets: [{
    original: String,
    improved: String
  }],
  coverLetter: String,
  recruiterSummary: String,
  grammarTone: {
    score: { type: Number, default: 0 },
    tone: { type: String, default: 'professional' },
    issues: [{
      type: { type: String },
      severity: String,
      message: String
    }],
    metrics: {
      firstPersonCount: Number,
      passiveVoiceCount: Number,
      weakWordCount: Number,
      avgSentenceLength: Number
    }
  },
  industryBenchmark: {
    avgScore: Number,
    topScore: Number,
    applicants: Number
  }
}, { timestamps: true });

export default mongoose.model('Analysis', analysisSchema);
