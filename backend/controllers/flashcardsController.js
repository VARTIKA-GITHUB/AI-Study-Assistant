import { callGemini } from '../config/gemini.js';
import { safeParseJSON } from '../utils/jsonExtractor.js';
import { validateFlashcards } from '../utils/validators.js';
import { buildFlashcardPrompt } from '../utils/promptTemplates.js';

export async function generateFlashcards(req, res, next) {
  try {
    const { notes } = req.body;

    if (!notes || !notes.trim()) {
      return res.status(400).json({ error: 'INPUT_REQUIRED', message: 'Please enter study notes.' });
    }

    const prompt = buildFlashcardPrompt(notes);
    const rawText = await callGemini(prompt);

    const parsed = safeParseJSON(rawText);
    if (!parsed.success) {
      return res.status(422).json({ error: 'MALFORMED_JSON', message: 'AI returned invalid data.' });
    }

    if (!validateFlashcards(parsed.data)) {
      return res.status(422).json({ error: 'INVALID_SHAPE', message: 'Invalid AI response.' });
    }

    return res.status(200).json({ flashcards: parsed.data.flashcards });
  } catch (error) {
    if (error.isEmpty) {
      return res.status(502).json({ error: 'EMPTY_RESPONSE', message: 'No study material generated.' });
    }
    next(error);
  }
}