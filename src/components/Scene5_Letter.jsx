import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTypingEffect } from '../hooks/useTypingEffect.js';
import { letter } from '../data/letter.js';
import { config } from '../data/config.js';

/**
 * WaxSeal — pure SVG component, feature-flagged
 */
function WaxSeal({ initials }) {
  return (
    <motion.svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{ display: 'block', margin: '0 auto 2rem' }}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" fill="#7a3f5e" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#c9856b" strokeWidth="0.8" />
      <text
        x="32" y="39"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="22"
        fontWeight="300"
        fill="#f0e8e0"
      >
        {initials}
      </text>
    </motion.svg>
  );
}

/**
 * Scene5_Letter
 *
 * The emotional climax. Letter types itself word by word.
 * Auto-scrolls. Cannot be scrolled ahead (overflow hidden + scroll driven by hook).
 * Blinking cursor follows the text.
 * After typing completes: 1.5s pause → onComplete().
 */
export default function Scene5_Letter({ onComplete }) {
  const scrollRef = useRef(null);
  const { displayedText, isComplete } = useTypingEffect(letter, {
    speed: 28,
    variability: 18,
  });

  // ── Auto-scroll ────────────────────────────────────────────────────────────
  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [displayedText]);

  // ── Scene transition after completion ─────────────────────────────────────
  useEffect(() => {
    if (!isComplete) return;
    const timer = setTimeout(onComplete, config.letterCompleteDelay);
    return () => clearTimeout(timer);
  }, [isComplete, onComplete]);

  // Render paragraphs — split on \n\n
  const paragraphs = displayedText.split('\n\n');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: 'easeIn' }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--c-letter-bg)',
        zIndex: 'var(--z-ui)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
      }}
    >
      {/* Subtle warm gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center top, rgba(201,133,107,0.08) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      {/* Letter scroll container — overflow hidden prevents skip-ahead */}
      <div
        ref={scrollRef}
        className="letter-scroll"
        style={{
          width: '100%',
          maxWidth: 'var(--max-w-letter)',
          height: '100%',
          padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)',
          position: 'relative',
          zIndex: 1,
          overflowY: 'hidden', // No scroll-ahead — driven by hook only
        }}
      >
        {/* [GAP-4] Wax seal */}
        {config.showWaxSeal && (
          <WaxSeal initials={config.waxSealInitials} />
        )}

        {/* Letter content */}
        <div style={{
          fontFamily: 'var(--font-body)',
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: 'clamp(15px, 2.2vw, 17px)',
          lineHeight: 2.0,
          color: 'var(--c-text)',
        }}>
          {paragraphs.map((para, i) => (
            <p
              key={i}
              style={{ marginBottom: '1.5em', whiteSpace: 'pre-wrap' }}
            >
              {para}
              {/* Blinking cursor on the last paragraph */}
              {i === paragraphs.length - 1 && !isComplete && (
                <span className="cursor" />
              )}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
