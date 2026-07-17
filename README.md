# 🧠 AI Study Assistant

Turn your notes into flashcards and quizzes — powered by Gemini AI, built with React + Express.

Not a chatbot. You paste notes, the AI returns structured data, and the UI turns it into something you can actually study with.

---

## ✨ What it does

- 🎴 **Flashcards** — flip cards, question → answer, swipe through with Next/Previous
- 📝 **Quiz mode** — MCQs, progress bar, instant scoring
- 🔁 **Retest Wrong Answers** — auto-generates a fresh quiz on just the topics you missed
- 💥 **Bulletproof failure handling** — bad AI output, timeouts, rate limits, race conditions — all handled without crashing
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
