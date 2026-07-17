import QuizQuestion from './QuizQuestion.jsx';
import QuizResult from './QuizResult.jsx';
import ProgressBar from './ProgressBar.jsx';
import styles from './QuizDeck.module.css';
import { useQuiz } from '../../hooks/useQuiz.js';

export default function QuizDeck({ quiz, onRetestWrong, onReset }) {
  const {
    currentIndex,
    total,
    currentQuestion,
    selectedOption,
    submitted,
    selectAnswer,
    goNext,
    goPrevious,
    submitQuiz,
    results,
    isFirst,
    isLast,
    answeredCount
  } = useQuiz(quiz);

  if (submitted && results) {
    return (
      <QuizResult
        results={results}
        onRetestWrong={() => onRetestWrong(results.wrongQuestions.map((q) => q.question))}
        onReset={onReset}
      />
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className={styles.deck}>
      <p className={styles.counter}>
        Question {currentIndex + 1} / {total}
      </p>
      <ProgressBar current={currentIndex + 1} total={total} />

      <QuizQuestion
        question={currentQuestion.question}
        options={currentQuestion.options}
        selectedOption={selectedOption}
        onSelect={selectAnswer}
      />

      <div className={styles.controls}>
        <button className={styles.navBtn} onClick={goPrevious} disabled={isFirst}>
          Previous
        </button>

        {isLast ? (
          <button className={styles.submitBtn} onClick={submitQuiz} disabled={answeredCount < total}>
            Submit Quiz
          </button>
        ) : (
          <button className={styles.navBtn} onClick={goNext}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}