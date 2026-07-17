import axios from 'axios';

function getGeminiConfig() {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  return { apiKey, url };
}

/**
 * Calls the Gemini API with a given prompt and returns the raw text response.
 * Never exposes the API key to the caller — it lives only in this module,
 * read from process.env (populated via .env, never hardcoded).
 */
export async function callGemini(prompt) {
  const { apiKey, url } = getGeminiConfig();

  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    err.status = 500;
    throw err;
  }

  try {
    const response = await axios.post(
      `${url}?key=${apiKey}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 2048
        }
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 20000
      }
    );

    const text = response?.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text || !text.trim()) {
      const err = new Error('Gemini returned an empty response.');
      err.status = 502;
      err.isEmpty = true;
      throw err;
    }

    return text;
  } catch (error) {
    if (error.isEmpty) throw error;

    if (error.response) {
  const status = error.response.status;
  const mapped = new Error(mapGeminiErrorMessage(status));
  mapped.status = status;
  throw mapped;
}
    if (error.code === 'ECONNABORTED') {
      const timeoutErr = new Error('The AI service took too long to respond.');
      timeoutErr.status = 504;
      throw timeoutErr;
    }

    const networkErr = new Error('Could not reach the AI service.');
    networkErr.status = 503;
    throw networkErr;
  }
}

function mapGeminiErrorMessage(status) {
  switch (status) {
    case 401:
    case 403:
      return 'Invalid or unauthorized Gemini API key.';
    case 429:
      return 'Gemini API rate limit exceeded. Please try again shortly.';
    case 500:
    case 503:
      return 'Gemini service is currently unavailable.';
    default:
      return 'Unexpected error from Gemini API.';
  }
}