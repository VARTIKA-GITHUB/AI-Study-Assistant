export function validateFlashcards(data) {
  if (!data || !Array.isArray(data.flashcards)) return false;
  if (data.flashcards.length === 0) return false;

  return data.flashcards.every(
    (card) =>
      card &&
      typeof card.question === 'string' &&
      card.question.trim() !== '' &&
      typeof card.answer === 'string' &&
      card.answer.trim() !== ''
  );
}

export function validateQuiz(data) {
  if (!data || !Array.isArray(data.quiz)) return false;
  if (data.quiz.length === 0) return false;

  return data.quiz.every((q) => {
    if (!q || typeof q.question !== 'string' || q.question.trim() === '') return false;
    if (!Array.isArray(q.options) || q.options.length !== 4) return false;
    if (q.options.some((opt) => typeof opt !== 'string' || opt.trim() === '')) return false;
    if (typeof q.correctAnswer !== 'string') return false;
    if (!q.options.includes(q.correctAnswer)) return false;
    return true;
  });
}