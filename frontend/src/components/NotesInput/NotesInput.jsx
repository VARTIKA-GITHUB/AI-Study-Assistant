import styles from './NotesInput.module.css';

export default function NotesInput({ value, onChange, disabled }) {
  return (
    <div className={styles.wrapper}>
      <textarea
        className={styles.textarea}
        placeholder="Paste notes..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        rows={10}
      />
    </div>
  );
}