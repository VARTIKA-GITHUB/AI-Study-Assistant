import styles from './QuizQuestion.module.css';

export default function QuizQuestion({ question, options, selectedOption, onSelect, disabled }) {
  return (
    <div className={styles.question}>
      <p className={styles.questionText}>{question}</p>
      <div className={styles.options}>
        {options.map((option, idx) => (
          <label key={idx} className={`${styles.option} ${selectedOption === option ? styles.selected : ''}`}>
            <input
              type="radio"
              name="quiz-option"
              value={option}
              checked={selectedOption === option}
              onChange={() => onSelect(option)}
              disabled={disabled}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}