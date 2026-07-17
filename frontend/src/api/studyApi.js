import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000
});

export async function fetchFlashcards(notes, signal) {
  const { data } = await apiClient.post('/flashcards', { notes }, { signal });
  return data;
}

export async function fetchQuiz(notes, signal) {
  const { data } = await apiClient.post('/quiz', { notes }, { signal });
  return data;
}

export async function fetchRetestQuiz(topics, signal) {
  const { data } = await apiClient.post('/quiz/retest', { topics }, { signal });
  return data;
}