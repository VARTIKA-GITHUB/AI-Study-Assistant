import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import flashcardsRoutes from './routes/flashcards.js';
import quizRoutes from './routes/quiz.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/flashcards', flashcardsRoutes);
app.use('/api/quiz', quizRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`AI Study Assistant backend running on port ${PORT}`);
});