import { useState, useRef, useCallback, useEffect } from 'react';

const SLOW_REQUEST_THRESHOLD_MS = 15000;

/**
 * Generic hook for handling async AI requests with:
 * - loading / error / slow-request states
 * - AbortController-based cancellation of in-flight requests
 * - request-id based race condition protection (only the latest request wins)
 */
export function useAIRequest() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState(null);
  const [isSlow, setIsSlow] = useState(false);

  const abortControllerRef = useRef(null);
  const requestIdRef = useRef(0);
  const slowTimerRef = useRef(null);

  const cancelSlowTimer = () => {
    if (slowTimerRef.current) {
      clearTimeout(slowTimerRef.current);
      slowTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      cancelSlowTimer();
    };
  }, []);

  const run = useCallback(async (requestFn) => {
    // Cancel any request already in flight before starting a new one.
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const thisRequestId = ++requestIdRef.current;

    setStatus('loading');
    setError(null);
    setIsSlow(false);
    cancelSlowTimer();

    slowTimerRef.current = setTimeout(() => {
      if (requestIdRef.current === thisRequestId) setIsSlow(true);
    }, SLOW_REQUEST_THRESHOLD_MS);

    try {
      const data = await requestFn(controller.signal);
      cancelSlowTimer();

      if (requestIdRef.current !== thisRequestId) {
        return { stale: true }; // A newer request superseded this one.
      }

      setStatus('success');
      setIsSlow(false);
      return { stale: false, data };
    } catch (err) {
      cancelSlowTimer();

      if (requestIdRef.current !== thisRequestId) {
        return { stale: true };
      }

      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') {
        return { stale: true }; // Intentionally cancelled — no error shown.
      }

      setStatus('error');
      setIsSlow(false);
      setError(mapErrorToMessage(err));
      return { stale: false, error: err };
    }
  }, []);

  const reset = useCallback(() => {
    abortControllerRef.current?.abort();
    cancelSlowTimer();
    requestIdRef.current += 1;
    setStatus('idle');
    setError(null);
    setIsSlow(false);
  }, []);

  return { status, error, isSlow, run, reset };
}

function mapErrorToMessage(err) {
  if (err.response) {
    const serverMessage = err.response.data?.message;
    if (serverMessage) return serverMessage;

    switch (err.response.status) {
      case 401:
        return 'Authentication with the AI service failed.';
      case 429:
        return 'Too many requests. Please wait a moment and try again.';
      case 500:
      case 502:
      case 503:
        return 'The AI service is temporarily unavailable.';
      default:
        return 'Something went wrong while generating your study material.';
    }
  }

  if (err.code === 'ECONNABORTED') {
    return 'The request timed out. Please try again.';
  }

  return 'Network error. Please check your connection and try again.';
}