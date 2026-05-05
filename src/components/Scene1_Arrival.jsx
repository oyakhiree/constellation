import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../data/config.js';

/**
 * Scene1_Arrival
 *
 * Full-black screen. Her name types in character by character.
 * Tagline fades in. A pulsing button appears — "Open" on hover/tap.
 * On click: requests gyro permission (iOS) then calls onEnter().
 */

async function requestGyroPermission() {
  if (typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const result = await DeviceOrientationEvent.requestPermission();
      return result === 'granted';
    } catch {
      return false;
    }
  }
  return true; // Android / desktop — no permission needed
}

export default function Scene1_Arrival({ onEnter }) {
  const [nameChars, setNameChars] = useState([]);
  const [showTagline, setShowTagline] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [buttonHovered, setButtonHovered] = useState(false);
  const name = config.herName;

  // ── Character-by-character name reveal ────────────────────────────────────
  useEffect(() => {
    const chars = name.split('');
    const charDelay = 2500 / chars.length; // total 2.5s spread across chars
    const timers = [];

    chars.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setNameChars((prev) => [...prev, chars[i]]);
        }, i * charDelay)
      );
    });

    // Tagline: starts 3.5s after name completes
    const taglineTimer = setTimeout(
      () => setShowTagline(true),
      2500 + 1000
    );

    // Button: 1.5s after tagline
    const buttonTimer = setTimeout(
      () => setShowButton(true),
      2500 + 1000 + 1500
    );

    timers.push(taglineTimer, buttonTimer);
    return () => timers.forEach(clearTimeout);
  }, [name]);

  const handleEnter = async () => {
    await requestGyroPermission();
    onEnter();
  };

  return (
    <div
      className="scene"
      style={{
        flexDirection: 'column',
        gap: '1.5rem',
        background: 'var(--c-bg)',
      }}
    >
      {/* Her name */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 300,
          fontSize: 'clamp(36px, 8vw, 64px)',
          letterSpacing: '0.12em',
          color: 'var(--c-text)',
          display: 'flex',
        }}
        aria-label={name}
      >
        {nameChars.map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {char === ' ' ? '\u00a0' : char}
          </motion.span>
        ))}
      </motion.h1>

      {/* Tagline */}
      <AnimatePresence>
        {showTagline && (
          <motion.p
            key="tagline"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: 'clamp(14px, 2.5vw, 20px)',
              color: 'var(--c-text-muted)',
              letterSpacing: '0.06em',
            }}
          >
            {config.tagline}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Open button */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            key="open-btn"
            id="open-button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            onClick={handleEnter}
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
            onFocus={() => setButtonHovered(true)}
            onBlur={() => setButtonHovered(false)}
            style={{
              marginTop: '1.5rem',
              width: 56,
              height: 56,
              borderRadius: '50%',
              border: `1px solid rgba(201, 133, 107, ${buttonHovered ? 0.9 : 0.4})`,
              background: buttonHovered
                ? 'rgba(201, 133, 107, 0.12)'
                : 'transparent',
              color: 'var(--c-accent-warm)',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 300,
              letterSpacing: '0.1em',
              cursor: 'pointer',
              transition: 'border-color 0.3s, background 0.3s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Open the constellation"
          >
            <motion.span
              animate={buttonHovered ? { opacity: 1 } : {
                opacity: [0.4, 1, 0.4],
              }}
              transition={buttonHovered ? {} : {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {buttonHovered ? 'Open' : ''}
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
