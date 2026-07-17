import { callGemini } from '../config/gemini.js';
import { safeParseJSON } from '../utils/jsonExtractor.js';
import { validateQuiz } from '../utils/validators.js';
import { buildQuizPrompt, buildRetestPrompt } from '../utils/promptTemplates.js';

export async function generateQuiz(req, res, next) {
  try {
    const { notes } = req.body;

    if (!notes || !notes.trim()) {
      return res.status(400).json({ error: 'INPUT_REQUIRED', message: 'Please enter study notes.' });
    }

    const prompt = buildQuizPrompt(notes);
    const result = await runQuizPrompt(prompt);
    return res.status(result.status).json(result.body);
  } catch (error) {
    if (error.isEmpty) {
      return res.status(502).json({ error: 'EMPTY_RESPONSE', message: 'No study material generated.' });
    }
    next(error);
  }
}

export async function generateRetestQuiz(req, res, next) {
  try {
    const { topics } = req.body;

    if (!Array.isArray(topics) || topics.length === 0) {
      return res.status(400).json({ error: 'INPUT_REQUIRED', message: 'No topics provided for retest.' });
    }

    const prompt = buildRetestPrompt(topics);
    const result = await runQuizPrompt(prompt);
    return res.status(result.status).json(result.body);
  } catch (error) {
    if (error.isEmpty) {
      return res.status(502).json({ error: 'EMPTY_RESPONSE', message: 'No study material generated.' });
    }
    next(error);
  }
}

async function runQuizPrompt(prompt) {
  const rawText = await callGemini(prompt);

  const parsed = safeParseJSON(rawText);
  if (!parsed.success) {
    return { status: 422, body: { error: 'MALFORMED_JSON', message: 'AI returned invalid data.' } };
  }

  if (!validateQuiz(parsed.data)) {
    return { status: 422, body: { error: 'INVALID_SHAPE', message: 'Invalid AI response.' } };
  }

  return { status: 200, body: { quiz: parsed.data.quiz } };
}