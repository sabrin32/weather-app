import { useState, useEffect } from 'react';

/**
 * Persist a piece of state to localStorage under `key`.
 * Falls back to `initialValue` when nothing is stored yet or storage
 * is unavailable (e.g. private browsing).
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage unavailable — state still works for this session
    }
  }, [key, value]);

  return [value, setValue];
}
