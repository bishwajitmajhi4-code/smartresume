import Resume from '../models/Resume.js';
import { extractText, extractStructuredData } from '../services/parserService.js';

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file.' });
    }

    const parsedText = await extractText(req.file.buffer, req.file.mimetype);

    if (!parsedText || parsedText.trim().length < 20) {
      return res.status(400).json({ success: false, message: 'Could not extract text from the file. It may be scanned/image-based.' });
    }

    const extractedData = extractStructuredData(parsedText);
    const fileType = req.file.mimetype.includes('pdf') ? 'pdf' : 'docx';

    // Determine version number
    const existingCount = await Resume.countDocuments({ userId: req.user._id });

    const resume = await Resume.create({
      userId: req.user._id,
      originalFileName: req.file.originalname,
      fileType,
      parsedText,
      extractedData,
      version: existingCount + 1
    });

    res.status(201).json({ success: true, data: resume });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ success: false, message: 'Error parsing file.', error: error.message });
  }
};

export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id })
      .select('-parsedText')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: resumes });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

export const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) return res.status(404).json({ success: false, message: 'Resume not found.' });
    res.json({ success: true, data: resume });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};
