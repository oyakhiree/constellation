import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useIdleHint
 *
 * Shows a hint after idleMs of inactivity.
 * Resets on any activity (mousemove, touchstart, capsule close).
 * Stops showing after maxShows times — never spams.
 *
 * @param {{ idleMs: number, maxShows?: number }} options
 * @returns {{ showHint: boolean, resetTimer: () => void }}
 */
export function useIdleHint({ idleMs, maxShows = 2 }) {
  const [showHint, setShowHint] = useState(false);
  const showCountRef = useRef(0);
  const timerRef = useRef(null);
  const hideTimerRef = useRef(null);

  const resetTimer = useCallback(() => {
    // Immediately hide if showing
    setShowHint(false);
    clearTimeout(timerRef.current);
    clearTimeout(hideTimerRef.current);

    // Don't schedule again if we've hit the max
    if (showCountRef.current >= maxShows) return;

    timerRef.current = setTimeout(() => {
      setShowHint(true);
      showCountRef.current += 1;

      // Auto-hide after 2.5s
      hideTimerRef.current = setTimeout(() => {
        setShowHint(false);
      }, 2500);
    }, idleMs);
  }, [idleMs, maxShows]);

  useEffect(() => {
    // Kick off the initial idle timer
    resetTimer();
    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(hideTimerRef.current);
    };
  }, [resetTimer]);

  return { showHint, resetTimer };
}
