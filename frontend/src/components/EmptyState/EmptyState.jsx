import styles from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <div className={styles.wrapper}>
      <p className={styles.icon}>📚</p>
      <p className={styles.message}>Paste your study notes above, then generate flashcards or a quiz.</p>
    </div>
  );
}