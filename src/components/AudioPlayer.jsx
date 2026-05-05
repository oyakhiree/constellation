import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../data/config.js';

/**
 * AudioPlayer
 *
 * Ambient music toggle. Appears after audioShowDelay ms.
 * Muted by default (browser autoplay policy compliance).
 * Volume capped at config.audioVolume (0.35).
 */
export default function AudioPlayer() {
  const [visible, setVisible] = useState(false);
  const [muted, setMuted] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), config.audioShowDelay);
    return () => clearTimeout(timer);
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (muted) {
      audio.volume = config.audioVolume;
      audio.muted = false;
      audio.play().catch(() => {
        // Autoplay still blocked — user may need another interaction
      });
    } else {
      audio.muted = true;
    }
    setMuted(!muted);
  };

  return (
    <>
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src="/assets/audio/ambient.mp3"
        loop
        muted
        preload="auto"
      />

      {/* Toggle button */}
      <AnimatePresence>
        {visible && (
          <motion.button
            id="audio-toggle"
            key="audio-btn"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            onClick={handleToggle}
            aria-label={muted ? 'Unmute ambient music' : 'Mute ambient music'}
            title={muted ? 'Play music' : 'Mute music'}
            style={{
              position: 'fixed',
              top: '1.25rem',
              right: '1.25rem',
              zIndex: 'var(--z-audio)',
              background: 'none',
              border: '1px solid rgba(168, 144, 144, 0.2)',
              borderRadius: '50%',
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--c-text-muted)',
              transition: 'border-color 0.3s, color 0.3s',
            }}
          >
            {muted ? <IconMuted /> : <IconUnmuted />}
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

function IconMuted() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function IconUnmuted() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}
