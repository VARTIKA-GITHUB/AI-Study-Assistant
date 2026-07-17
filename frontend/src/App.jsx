import { useState, useCallback } from 'react';
import Header from './components/Header/Header.jsx';
import NotesInput from './components/NotesInput/NotesInput.jsx';
import ActionButtons from './components/ActionButtons/ActionButtons.jsx';
import LoadingState from './components/LoadingState/LoadingState.jsx';
import ErrorState from './components/ErrorState/ErrorState.jsx';
import EmptyState from './components/EmptyState/EmptyState.jsx';
import FlashcardDeck from './components/Flashcards/FlashcardDeck.jsx';
import QuizDeck from './components/Quiz/QuizDeck.jsx';
import { useAIRequest } from './hooks/useAIRequest.js';
import { fetchFlashcards, fetchQuiz, fetchRetestQuiz } from './api/studyApi.js';
import './App.css';

export default function App() {
  const [notes, setNotes] = useState('');
  const [mode, setMode] = useState(null); // 'flashcards' | 'quiz' | null
  const [flashcards, setFlashcards] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [inputError, setInputError] = useState('');
  const [lastAction, setLastAction] = useState(null);

  const { status, error, isSlow, run, reset: resetRequest } = useAIRequest();
  const isLoading = status === 'loading';

  const handleGenerateFlashcards = useCallback(async () => {
    if (!notes.trim()) {
      setInputError('Please enter study notes.');
      return;
    }
    setInputError('');
    setMode('flashcards');
    setLastAction(() => handleGenerateFlashcards);

    const result = await run((signal) => fetchFlashcards(notes, signal));
    if (!result.stale && result.data) {
      setFlashcards(result.data.flashcards);
    }
  }, [notes, run]);

  const handleGenerateQuiz = useCallback(async () => {
    if (!notes.trim()) {
      setInputError('Please enter study notes.');
      return;
    }
    setInputError('');
    setMode('quiz');
    setLastAction(() => handleGenerateQuiz);

    const result = await run((signal) => fetchQuiz(notes, signal));
    if (!result.stale && result.data) {
      setQuiz(result.data.quiz);
    }
  }, [notes, run]);

  const handleRetestWrong = useCallback(
    async (wrongTopics) => {
      setMode('quiz');
      setLastAction(() => () => handleRetestWrong(wrongTopics));

      const result = await run((signal) => fetchRetestQuiz(wrongTopics, signal));
      if (!result.stale && result.data) {
        setQuiz(result.data.quiz);
      }
    },
    [run]
  );

  const handleReset = useCallback(() => {
    setNotes('');
    setMode(null);
    setFlashcards(null);
    setQuiz(null);
    setInputError('');
    resetRequest();
  }, [resetRequest]);

  const handleRetry = () => {
    if (lastAction) lastAction();
  };

  const renderContent = () => {
    if (isLoading) return <LoadingState isSlow={isSlow} />;
    if (status === 'error') return <ErrorState message={error} onRetry={handleRetry} />;

    if (mode === 'flashcards' && flashcards) {
      return <FlashcardDeck flashcards={flashcards} />;
    }

    if (mode === 'quiz' && quiz) {
      return <QuizDeck quiz={quiz} onRetestWrong={handleRetestWrong} onReset={handleReset} />;
    }

    return <EmptyState />;
  };

  return (
    <div className="app">
      <Header />

      <main className="mainCard">
        <NotesInput value={notes} onChange={setNotes} disabled={isLoading} />
        {inputError && <p className="inputError">{inputError}</p>}

        <ActionButtons
          onGenerateFlashcards={handleGenerateFlashcards}
          onGenerateQuiz={handleGenerateQuiz}
          onReset={handleReset}
          disabled={isLoading}
        />

        <section className="resultArea">{renderContent()}</section>
      </main>
    </div>
  );
}