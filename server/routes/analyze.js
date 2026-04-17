import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { analyzeResume, getAnalyses, getAnalysisById } from '../controllers/analyzeController.js';

const router = express.Router();

router.post('/', requireAuth, analyzeResume);
router.get('/', requireAuth, getAnalyses);
router.get('/:id', requireAuth, getAnalysisById);

export default router;
