import styles from './LoadingState.module.css';

export default function LoadingState({ isSlow }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner} />
      <p className={styles.message}>Generating your study material...</p>
      {isSlow && <p className={styles.slowMessage}>This is taking longer than expected...</p>}
    </div>
  );
}