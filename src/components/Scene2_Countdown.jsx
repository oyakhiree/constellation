import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/config.js';

/**
 * Scene2_Countdown
 *
 * 365 counts down rapidly to 0 (~2s, easeIn).
 * On reaching 0: particle burst from canvas center.
 * Particles dissolve → onComplete() fires → StarField mounts.
 */

const PARTICLE_COUNT = 80;

function createParticles(cx, cy) {
  return Array.from({ length: PARTICLE_COUNT }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 6;
    return {
      x: cx, y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.012 + Math.random() * 0.012,
      radius: 1 + Math.random() * 2.5,
    };
  });
}

export default function Scene2_Countdown({ onComplete }) {
  const [count, setCount] = useState(365);
  const [burstDone, setBurstDone] = useState(false);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const particlesRef = useRef([]);
  const burstStartedRef = useRef(false);

  // ── Countdown number ───────────────────────────────────────────────────────
  useEffect(() => {
    const duration = config.countdownDuration; // 2000ms
    const totalSteps = 365;
    const stepMs = duration / totalSteps;

    let current = 365;
    const interval = setInterval(() => {
      current -= 1;
      setCount(current);
      if (current <= 0) {
        clearInterval(interval);
        startBurst();
      }
    }, stepMs);

    return () => clearInterval(interval);
  }, []);

  // ── Particle burst ─────────────────────────────────────────────────────────
  const startBurst = () => {
    if (burstStartedRef.current) return;
    burstStartedRef.current = true;

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particlesRef.current = createParticles(canvas.width / 2, canvas.height / 2);

    const ctx = canvas.getContext('2d');
    let allDead = false;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      allDead = true;
      particlesRef.current.forEach((p) => {
        p.life -= p.decay;
        if (p.life <= 0) return;
        allDead = false;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97; // drag
        p.vy *= 0.97;

        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = '#f5e6c8';
        ctx.shadowColor = '#ffe8a3';
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (allDead) {
        setBurstDone(true);
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  // ── Trigger scene transition after burst ──────────────────────────────────
  useEffect(() => {
    if (burstDone) {
      // Small additional delay so stars can start appearing
      const t = setTimeout(onComplete, 300);
      return () => clearTimeout(t);
    }
  }, [burstDone, onComplete]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'fixed', inset: 0, zIndex: 'var(--z-canvas)', pointerEvents: 'none' }}
      />

      {/* Countdown number */}
      {!burstStartedRef.current && (
        <div
          className="scene"
          style={{ zIndex: 'var(--z-ui)', pointerEvents: 'none' }}
        >
          <motion.div
            key={count}
            initial={{ opacity: 0.6, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.05 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 300,
              fontSize: 'clamp(80px, 20vw, 180px)',
              color: 'var(--c-text)',
              letterSpacing: '-0.04em',
              userSelect: 'none',
              lineHeight: 1,
            }}
            aria-live="polite"
            aria-atomic="true"
          >
            {count}
          </motion.div>
        </div>
      )}
    </>
  );
}
