# 🧠 AI Study Assistant

Turn your notes into flashcards and quizzes — powered by Gemini AI, built with React + Express.

Not a chatbot. You paste notes, the AI returns structured data, and the UI turns it into something you can actually study with.

---
##Video Link 
https://drive.google.com/file/d/1TMUWATyuiO9t1WfLWv7TfgBdMiPyKY6u/view?usp=drive_link

## ✨ What it does

- 🎴 **Flashcards** — flip cards, question → answer, swipe through with Next/Previous
- 📝 **Quiz mode** — MCQs, progress bar, instant scoring
- 🔁 **Retest Wrong Answers** — auto-generates a fresh quiz on just the topics you missed
- 💥 **Bulletproof failure handling** — bad AI output, timeouts, rate limits, race conditions — all handled without crashing
---
## 🏗️ How it works
React (Vite) → Express Backend → Gemini API

Your Gemini API key never touches the frontend. The backend prompts Gemini for **strict JSON only**, validates the shape before trusting it, and only then hands it to the UI. Raw AI text is never shown to the user.

---

## 🚀 Quick Start

**1. Get a Gemini API key** → [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

**2. Backend**
```bash
cd backend
npm install
```
Create `.env`:
GEMINI_API_KEY=your_key_here
PORT=5000
GEMINI_MODEL=gemini-3.5-flash
```bash
npm run dev
```

**3. Frontend**
```bash
cd frontend
npm install
```
Create `.env`:
VITE_API_BASE_URL=http://localhost:5000/api
```bash
npm run dev
```

Open `http://localhost:5173` and start studying. 🎓

---

## 🛡️ Failure Handling

| Problem | Handled by |
|---|---|
| Gemini returns broken/wrapped JSON | Auto-extracted & cleaned, or shows "AI returned invalid data" + Retry |
| Wrong response shape | Rejected before it ever reaches the UI |
| Empty response | "No study material generated" |
| Slow requests | Non-blocking "taking longer than expected" notice |
| 401 / 429 / 500 errors | Friendly messages + Retry, no crashes |
| Rapid double-clicks / race conditions | Only the latest request wins (AbortController) |
| Empty notes | Caught before any API call is made |

---

## 🧰 Tech Stack

React 18 · Vite · Express · Axios · Gemini API · CSS Modules

---

## 🔮 What's Next

- Persist sessions
- Upload PDFs/DOCX instead of pasting
- Spaced repetition for flashcards
- Auto-retry on transient AI errors

---

Built as a frontend  assignment 💻
