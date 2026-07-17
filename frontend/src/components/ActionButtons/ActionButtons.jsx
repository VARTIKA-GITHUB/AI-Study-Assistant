import styles from './ActionButtons.module.css';

export default function ActionButtons({ onGenerateFlashcards, onGenerateQuiz, onReset, disabled }) {
  return (
    <div className={styles.actions}>
      <button className={`${styles.btn} ${styles.primary}`} onClick={onGenerateFlashcards} disabled={disabled}>
        Generate Flashcards
      </button>
      <button className={`${styles.btn} ${styles.secondary}`} onClick={onGenerateQuiz} disabled={disabled}>
        Generate Quiz
      </button>
      <button className={`${styles.btn} ${styles.ghost}`} onClick={onReset} disabled={disabled}>
        Reset
      </button>
    </div>
  );
}