import Flashcard from './Flashcard.jsx';
import styles from './FlashcardDeck.module.css';
import { useFlashcards } from '../../hooks/useFlashcards.js';

export default function FlashcardDeck({ flashcards }) {
  const { currentIndex, total, isFlipped, currentCard, flip, goNext, goPrevious, isFirst, isLast } =
    useFlashcards(flashcards);

  if (!currentCard) return null;

  return (
    <div className={styles.deck}>
      <p className={styles.counter}>
        Card {currentIndex + 1} / {total}
      </p>

      <Flashcard question={currentCard.question} answer={currentCard.answer} isFlipped={isFlipped} onFlip={flip} />

      <div className={styles.controls}>
        <button className={styles.navBtn} onClick={goPrevious} disabled={isFirst}>
          Previous
        </button>
        <button className={styles.navBtn} onClick={goNext} disabled={isLast}>
          Next
        </button>
      </div>
    </div>
  );
}