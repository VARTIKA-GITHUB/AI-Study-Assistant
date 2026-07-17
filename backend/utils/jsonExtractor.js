/**
 * Safely extracts a JSON object from raw AI text output.
 * Handles cases where Gemini wraps JSON in markdown code fences,
 * adds explanatory text before/after, or returns malformed JSON.
 *
 * Returns { success: true, data } or { success: false, error }.
 */
export function safeParseJSON(rawText) {
  if (!rawText || !rawText.trim()) {
    return { success: false, error: 'EMPTY' };
  }

  let cleaned = rawText.trim();

  // Strip markdown code fences (```json ... ``` or ``` ... ```)
  cleaned = cleaned.replace(/```json/gi, '```');
  if (cleaned.startsWith('```')) {
    const firstFenceEnd = cleaned.indexOf('\n');
    cleaned = firstFenceEnd === -1 ? cleaned.slice(3) : cleaned.slice(firstFenceEnd + 1);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.slice(0, cleaned.lastIndexOf('```'));
  }

  cleaned = cleaned.trim();

  // Extract the substring between the first { and the last }
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');

  if (firstBrace === -1 || lastBrace === -1 || lastBrace < firstBrace) {
    return { success: false, error: 'NO_JSON_FOUND' };
  }

  const jsonCandidate = cleaned.slice(firstBrace, lastBrace + 1);

  try {
    const data = JSON.parse(jsonCandidate);
    return { success: true, data };
  } catch (err) {
    return { success: false, error: 'MALFORMED_JSON' };
  }
}