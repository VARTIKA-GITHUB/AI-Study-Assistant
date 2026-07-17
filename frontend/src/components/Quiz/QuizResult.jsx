import styles from './QuizResult.module.css';

export default function QuizResult({ results, onRetestWrong, onReset }) {
  const { score, total, details, wrongQuestions } = results;

  return (
    <div className={styles.result}>
      <h2 className={styles.score}>
        Score: {score} / {total}
      </h2>

      <div className={styles.list}>
        {details.map((item, idx) => (
          <div key={idx} className={`${styles.item} ${item.isCorrect ? styles.correct : styles.wrong}`}>
            <p className={styles.itemQuestion}>
              {idx + 1}. {item.question}
            </p>
            <p className={styles.itemAnswer}>
              Your answer: <strong>{item.selected ?? 'No answer'}</strong>
            </p>
            {!item.isCorrect && (
              <p className={styles.itemAnswer}>
                Correct answer: <strong>{item.correctAnswer}</strong>
              </p>
            )}
            {item.explanation && <p className={styles.explanation}>{item.explanation}</p>}
          </div>
        ))}
      </div>

      <div className={styles.actions}>
        {wrongQuestions.length > 0 && (
          <button className={styles.retestBtn} onClick={onRetestWrong}>
            Retest Wrong Questions
          </button>
        )}
        <button className={styles.resetBtn} onClick={onReset}>
          Start Over
        </button>
      </div>
    </div>
  );
}