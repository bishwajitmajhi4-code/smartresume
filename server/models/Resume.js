import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  originalFileName: { type: String, required: true },
  fileType: { type: String, enum: ['pdf', 'docx'], default: 'pdf' },
  parsedText: { type: String, required: true },
  extractedData: {
    name: String,
    email: String,
    phone: String,
    skills: [String],
    experience: [{
      title: String,
      company: String,
      duration: String,
      bullets: [String]
    }],
    education: [{
      degree: String,
      institution: String,
      year: String
    }],
    certifications: [String]
  },
  version: { type: Number, default: 1 }
}, { timestamps: true });

export default mongoose.model('Resume', resumeSchema);
