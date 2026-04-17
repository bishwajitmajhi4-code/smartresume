import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getAnalysisById } from '../controllers/analyzeController.js';

const router = express.Router();

// Get a specific analysis result by ID
router.get('/:id', requireAuth, getAnalysisById);

export default router;
