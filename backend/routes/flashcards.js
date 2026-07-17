import { Router } from 'express';
import { generateFlashcards } from '../controllers/flashcardsController.js';

const router = Router();

router.post('/', generateFlashcards);

export default router;