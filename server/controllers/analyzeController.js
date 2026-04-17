import Resume from '../models/Resume.js';
import Analysis from '../models/Analysis.js';
import { calculateATSScore, generateSuggestions, generateRecruiterSummary, generateImprovedBullets } from '../services/scoringService.js';
import { analyzeGrammarAndTone, getIndustryBenchmark } from '../services/nlpService.js';
import { generateCoverLetter } from '../services/llmService.js';

export const analyzeResume = async (req, res) => {
  try {
    const { resumeId, jobDescription, jobTitle } = req.body;

    if (!resumeId || !jobDescription) {
      return res.status(400).json({ success: false, message: 'Resume ID and job description are required.' });
    }

    const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    // Run the full analysis pipeline
    const atsResult = calculateATSScore(resume.parsedText, jobDescription);
    const suggestions = generateSuggestions(atsResult);
    const recruiterSummary = generateRecruiterSummary(resume.extractedData, atsResult);
    const improvedBullets = generateImprovedBullets(resume.extractedData?.experience);
    const coverLetter = await generateCoverLetter(resume.parsedText, jobDescription, jobTitle);
    const grammarTone = analyzeGrammarAndTone(resume.parsedText);
    const industryBenchmark = getIndustryBenchmark(jobTitle);

    const analysis = await Analysis.create({
      userId: req.user._id,
      resumeId: resume._id,
      jobTitle: jobTitle || 'Untitled Position',
      jobDescription,
      matchScore: atsResult.matchScore,
      keywordDensity: atsResult.keywordDensity,
      skillGap: atsResult.skillGap,
      formatting: atsResult.formatting,
      suggestions,
      improvedBullets,
      coverLetter,
      recruiterSummary,
      grammarTone,
      industryBenchmark
    });

    res.status(201).json({ success: true, data: analysis });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ success: false, message: 'Analysis failed.', error: error.message });
  }
};

export const getAnalyses = async (req, res) => {
  try {
    const analyses = await Analysis.find({ userId: req.user._id })
      .populate('resumeId', 'originalFileName version')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: analyses });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

export const getAnalysisById = async (req, res) => {
  try {
    const analysis = await Analysis.findOne({ _id: req.params.id, userId: req.user._id })
      .populate('resumeId', 'originalFileName version extractedData');
    if (!analysis) {
      return res.status(404).json({ success: false, message: 'Analysis not found.' });
    }
    res.json({ success: true, data: analysis });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};
