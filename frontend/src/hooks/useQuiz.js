import { useState, useEffect, useMemo } from 'react';

export function useQuiz(quiz) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setSubmitted(false);
  }, [quiz]);

  const total = quiz?.length || 0;

  const selectAnswer = (option) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: option }));
  };

  const goNext = () => {
    if (currentIndex < total - 1) setCurrentIndex((prev) => prev + 1);
  };

  const goPrevious = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const submitQuiz = () => setSubmitted(true);

  const results = useMemo(() => {
    if (!submitted || !quiz) return null;

    let score = 0;
    const details = quiz.map((q, index) => {
      const selected = answers[index] ?? null;
      const isCorrect = selected === q.correctAnswer;
      if (isCorrect) score += 1;
      return { ...q, selected, isCorrect };
    });

    return {
      score,
      total: quiz.length,
      details,
      wrongQuestions: details.filter((d) => !d.isCorrect)
    };
  }, [submitted, quiz, answers]);

  return {
    currentIndex,
    total,
    currentQuestion: quiz?.[currentIndex] || null,
    selectedOption: answers[currentIndex] ?? null,
    submitted,
    selectAnswer,
    goNext,
    goPrevious,
    submitQuiz,
    results,
    isFirst: currentIndex === 0,
    isLast: currentIndex === total - 1,
    answeredCount: Object.keys(answers).length
  };
}