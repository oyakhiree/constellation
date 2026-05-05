import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * useTypingEffect
 *
 * Types a string character-by-character at a human-feeling pace.
 * Punctuation triggers a dramatic pause — commas, periods, etc.
 * Line breaks (\n) get a longer pause to feel like a breath.
 *
 * @param {string} text — full text to type
 * @param {{ speed?: number, variability?: number }} options
 * @returns {{ displayedText: string, isComplete: boolean }}
 */
export function useTypingEffect(text, { speed = 30, variability = 15 } = {}) {
  const [displayedLength, setDisplayedLength] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!text) return;

    setDisplayedLength(0);
    setIsComplete(false);

    let i = 0;

    const type = () => {
      i++;
      setDisplayedLength(i);

      if (i >= text.length) {
        setIsComplete(true);
        return;
      }

      const char = text[i];
      let delay;

      if (char === '\n') {
        // Line break — a breath between paragraphs
        delay = speed * 12 + Math.random() * 150;
      } else if ('.!?'.includes(char)) {
        // End of sentence — dramatic pause
        delay = speed * 10 + Math.random() * 200;
      } else if (',;:—'.includes(char)) {
        // Mid-sentence pause
        delay = speed * 5 + Math.random() * 100;
      } else {
        // Normal character — add human variability
        delay = speed + (Math.random() * variability * 2 - variability);
      }

      timeoutRef.current = setTimeout(type, Math.max(delay, 10));
    };

    timeoutRef.current = setTimeout(type, speed);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text, speed, variability]);

  return {
    displayedText: text ? text.slice(0, displayedLength) : '',
    isComplete,
  };
}
