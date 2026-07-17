\# AI Study Assistant



\## Project Overview

AI Study Assistant is a full-stack web app that converts pasted study notes into

interactive \*\*flashcards\*\* or a \*\*multiple-choice quiz\*\*, powered by the Gemini API.

This is not a chatbot: the AI is never shown raw text output. It is instructed to

return strict JSON, which the backend validates before the frontend renders it as UI.



\## Features

\- \*\*Flashcard mode\*\*: flip-card UI, question-first/answer-back, Previous/Next, "Card X / Y" counter.

\- \*\*Quiz mode\*\*: 4-option radio questions, Previous/Next, progress bar, Submit Quiz,

&#x20; score + per-question correct/wrong breakdown + explanations.

\- \*\*Retest Wrong Answers\*\*: generates a brand-new quiz focused only on topics answered incorrectly.

\- Full failure handling: malformed JSON, wrong shape, empty AI response, slow requests,

&#x20; network/API errors, race conditions, duplicate request prevention, input validation.

\- Responsive, modern UI with smooth flip animation and hover states.



\## Architecture

Browser (React/Vite) --axios--> Express backend --axios--> Gemini API

\- The Gemini API key lives \*\*only\*\* in `backend/.env` and is read via `process.env`.

&#x20; It is never sent to or referenced by the frontend.

\- The backend builds strict-JSON prompts (`utils/promptTemplates.js`), calls Gemini

&#x20; (`config/gemini.js`), extracts JSON safely from the raw text

&#x20; (`utils/jsonExtractor.js`), validates its shape (`utils/validators.js`), and only

&#x20; then responds to the frontend with clean, typed JSON.

\- The frontend never touches Gemini directly and never renders raw AI text — only

&#x20; parsed, validated data through dedicated components.



\## Setup Instructions



\### 1. Get a Gemini API key

1\. Go to https://aistudio.google.com/app/apikey

2\. Sign in with a Google account.

3\. Click "Create API key" and copy it.



\### 2. Backend

```bash

cd backend

cp .env.example .env

\# paste your key into .env as GEMINI\_API\_KEY=...

npm install

npm run dev

```

Backend runs on `http://localhost:5000`.



\### 3. Frontend

```bash

cd frontend

cp .env.example .env

npm install

npm run dev

```

Frontend runs on `http://localhost:5173`.



\## Environment Variables

\*\*backend/.env\*\*

| Variable | Description |

|---|---|

| `GEMINI\_API\_KEY` | Your Gemini API key (never commit this) |

| `PORT` | Backend port (default 5000) |

| `GEMINI\_MODEL` | Gemini model name (default `gemini-1.5-flash`) |



\*\*frontend/.env\*\*

| Variable | Description |

|---|---|

| `VITE\_API\_BASE\_URL` | Base URL of the backend API |



\## AI Usage Note

Gemini is prompted with an explicit strict-JSON instruction block on every call

("You MUST return valid JSON only... no markdown, no code fences, no explanation").

Despite this, LLMs are non-deterministic, so the backend never trusts the raw

output — it always runs it through the JSON extractor and shape validator before

it reaches the client.



\## Failure Handling Explanation

| Case | Handling |

|---|---|

| Malformed JSON / code fences / preamble | `jsonExtractor.js` strips fences and extracts the `{...}` substring; on parse failure the API returns 422 `AI returned invalid data.` with a Retry button in the UI |

| Wrong shape | `validators.js` checks required fields/types/array lengths; returns 422 `Invalid AI response.` |

| Empty AI response | Detected in `config/gemini.js`; returns 502 `No study material generated.` |

| Loading | Buttons disabled, spinner + message shown via `LoadingState` |

| Slow requests (>15s) | A UI-only timer shows "This is taking longer than expected..." without blocking or cancelling the request |

| API errors (401/429/500/network) | Mapped to friendly messages in `useAIRequest.js`, with a Retry button |

| Race conditions | `useAIRequest` aborts the in-flight request via `AbortController` and tags every call with an incrementing request ID; stale responses are discarded even if they resolve late |

| Duplicate requests | All action buttons are disabled while `status === 'loading'` |

| Empty textarea | Validated client-side before firing any request: `Please enter study notes.` |



\## Known Limitations

\- No persistence — refreshing the page clears all generated content.

\- No user accounts/history of previous study sessions.

\- Retest quiz reuses the wrong question \*\*text\*\* as the "topic" sent back to Gemini

&#x20; rather than a more structured topic/tag system.



\## Future Improvements

\- Persist sessions with localStorage or a database.

\- Support PDF/DOCX upload instead of paste-only notes.

\- Add difficulty levels and spaced-repetition scheduling for flashcards.

\- Add unit tests (Vitest + React Testing Library) for hooks and validators.



\## Time Spent

Approximately 5–6 hours (architecture, backend failure handling, frontend UI/animations, README).



\## Folder Structure

See the folder tree at the top of this document / project delivery.



\## Screenshots

\_Add screenshots here after running the app locally:\_

\- `screenshots/flashcards.png`

\- `screenshots/quiz.png`

\- `screenshots/quiz-result.png`

\- `screenshots/error-state.png`

