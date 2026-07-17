const STRICT_JSON_RULES = `
You MUST return valid JSON only.
Do not use markdown formatting.
Do not use code fences.
Do not add any explanation, preamble, or commentary.
Return ONLY the raw JSON object described below.
`;

export function buildFlashcardPrompt(notes) {
  return `
You are a study assistant that converts notes into flashcards.

${STRICT_JSON_RULES}

JSON shape (return exactly this structure):
{
  "flashcards": [
    { "question": "string", "answer": "string" }
  ]
}

Rules:
- Generate between 6 and 12 flashcards.
- Questions must be concise and test understanding, not just recall of a single word.
- Answers must be short and accurate (1-3 sentences).
- Base the flashcards strictly on the notes provided below.

Notes:
"""
${notes}
"""
`.trim();
}

export function buildQuizPrompt(notes) {
  return `
You are a study assistant that converts notes into a multiple-choice quiz.

${STRICT_JSON_RULES}

JSON shape (return exactly this structure):
{
  "quiz": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": "string (must exactly match one item in options)",
      "explanation": "string (short reason why the answer is correct)"
    }
  ]
}

Rules:
- Generate between 5 and 10 questions.
- Exactly 4 options per question, all plausible.
- "correctAnswer" must be an exact copy of one of the 4 options.
- Base all questions strictly on the notes provided below.

Notes:
"""
${notes}
"""
`.trim();
}

export function buildRetestPrompt(topics) {
  return `
You are a study assistant generating a retest quiz focused only on topics
the student previously got wrong.

${STRICT_JSON_RULES}

JSON shape (return exactly this structure):
{
  "quiz": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": "string (must exactly match one item in options)",
      "explanation": "string (short reason why the answer is correct)"
    }
  ]
}

Rules:
- Generate one NEW question per topic below (do not repeat the original wording).
- Exactly 4 options per question, all plausible.
- "correctAnswer" must be an exact copy of one of the 4 options.

Topics to retest:
${topics.map((t, i) => `${i + 1}. ${t}`).join('\n')}
`.trim();
}