import { useState, useEffect } from 'react';

export function useFlashcards(flashcards) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [flashcards]);

  const total = flashcards?.length || 0;

  const flip = () => setIsFlipped((prev) => !prev);

  const goNext = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsFlipped(false);
    }
  };

  const goPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setIsFlipped(false);
    }
  };

  return {
    currentIndex,
    total,
    isFlipped,
    currentCard: flashcards?.[currentIndex] || null,
    flip,
    goNext,
    goPrevious,
    isFirst: currentIndex === 0,
    isLast: currentIndex === total - 1
  };
}