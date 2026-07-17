import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>AI Study Assistant</h1>
      <p className={styles.subtitle}>Turn your notes into flashcards and quizzes, instantly.</p>
    </header>
  );
}