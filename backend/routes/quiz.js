import { Router } from 'express';
import { generateQuiz, generateRetestQuiz } from '../controllers/quizController.js';

const router = Router();

router.post('/', generateQuiz);
router.post('/retest', generateRetestQuiz);

export default router;