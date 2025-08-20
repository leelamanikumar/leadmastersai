import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getStartExam, submitExam } from '../controllers/exam.controller.js';

const router = Router();

router.get('/start', requireAuth, getStartExam);
router.post('/submit', requireAuth, submitExam);

export default router;


