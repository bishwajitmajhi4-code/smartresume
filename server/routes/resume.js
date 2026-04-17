import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import { uploadResume, getResumes, getResumeById } from '../controllers/resumeController.js';

const router = express.Router();

router.post('/upload', requireAuth, upload.single('resume'), uploadResume);
router.get('/', requireAuth, getResumes);
router.get('/:id', requireAuth, getResumeById);

export default router;
