import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { config } from '../data/config.js';

/**
 * Scene6_Ending
 *
 * Deep rose background. Her name glows. "Year two starts now."
 * Delicate confetti falls once. WhatsApp CTA appears. Replay link.
 */
export default function Scene6_Ending({ onReplay }) {
  // ── Confetti — fires once on mount ────────────────────────────────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 110,
        startVelocity: 22,
        gravity: 0.55,
        colors: ['#f5e6c8', '#c9856b', '#7a3f5e', '#ffe8a3', '#f0e8e0'],
        shapes: ['circle'],
        scalar: 0.75,
        drift: 0.25,
        ticks: 350,
        origin: { y: 0.3 },
      });
    }, 800); // slight delay after scene mounts

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.8, ease: 'easeIn' }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--c-ending-bg)',
        zIndex: 'var(--z-ui)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      {/* Warm radial glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(201,133,107,0.18) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* Her name — glowing */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 300,
          fontSize: 'clamp(40px, 10vw, 72px)',
          letterSpacing: '0.1em',
          color: 'var(--c-text)',
          animation: 'glowPulse 2.5s ease-in-out infinite',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {config.herName}
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 1.8 }}
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 'clamp(16px, 3vw, 24px)',
          color: 'var(--c-accent-warm)',
          letterSpacing: '0.06em',
          marginTop: '1rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        Year two starts now.
      </motion.p>

      {/* WhatsApp CTA */}
      <motion.a
        href={config.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        id="reaction-cta"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 3 }}
        style={{
          marginTop: '3rem',
          padding: '0.75rem 2rem',
          border: '1px solid rgba(201, 133, 107, 0.4)',
          borderRadius: 40,
          fontFamily: 'var(--font-mono)',
          fontWeight: 300,
          fontSize: 12,
          letterSpacing: '0.1em',
          color: 'var(--c-text)',
          textDecoration: 'none',
          background: 'rgba(201, 133, 107, 0.08)',
          cursor: 'pointer',
          transition: 'background 0.3s, border-color 0.3s',
          position: 'relative',
          zIndex: 1,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(201, 133, 107, 0.18)';
          e.currentTarget.style.borderColor = 'rgba(201, 133, 107, 0.7)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(201, 133, 107, 0.08)';
          e.currentTarget.style.borderColor = 'rgba(201, 133, 107, 0.4)';
        }}
      >
        Send him a reaction ✦
      </motion.a>

      {/* Replay link */}
      <motion.button
        id="replay-btn"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 4 }}
        onClick={onReplay}
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'none',
          border: 'none',
          fontFamily: 'var(--font-mono)',
          fontWeight: 300,
          fontSize: 10,
          letterSpacing: '0.1em',
          color: 'var(--c-text-muted)',
          cursor: 'pointer',
          zIndex: 1,
        }}
      >
        replay from the start
      </motion.button>
    </motion.div>
  );
}
