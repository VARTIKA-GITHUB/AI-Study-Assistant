import styles from './Flashcard.module.css';

export default function Flashcard({ question, answer, isFlipped, onFlip }) {
  return (
    <div className={styles.scene} onClick={onFlip}>
      <div className={`${styles.card} ${isFlipped ? styles.flipped : ''}`}>
        <div className={`${styles.face} ${styles.front}`}>
          <span className={styles.label}>Question</span>
          <p className={styles.text}>{question}</p>
          <span className={styles.hint}>Click to reveal answer</span>
        </div>
        <div className={`${styles.face} ${styles.back}`}>
          <span className={styles.label}>Answer</span>
          <p className={styles.text}>{answer}</p>
          <span className={styles.hint}>Click to see question</span>
        </div>
      </div>
    </div>
  );
}