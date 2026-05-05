import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/config.js';

/**
 * Scene4_Transition
 *
 * When origin star is clicked:
 * 1. Stars drift outward and fade (handled by StarField phase="exiting")
 * 2. A radial warm light expands from center, filling the screen
 * 3. After transitionDuration ms → onComplete()
 *
 * The StarField from Scene3 is kept alive here (same instance would
 * need to be passed down; here we spawn a fresh one in exit mode via
 * App.jsx passing the phase prop).
 */
export default function Scene4_Transition({ onComplete }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const startRef = useRef(null);
  const duration = config.transitionDuration; // 3000ms

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const maxRadius = Math.hypot(cx, cy) * 1.2;

    const tick = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // easeInOut
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Radial gradient from center
      const radius = eased * maxRadius;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(radius, 1));
      grad.addColorStop(0, `rgba(255, 232, 163, ${0.85 * eased})`);
      grad.addColorStop(0.4, `rgba(201, 133, 107, ${0.5 * eased})`);
      grad.addColorStop(1, `rgba(4, 4, 8, 0)`);

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        onComplete();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [duration, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: 'var(--z-ui)', pointerEvents: 'none' }}
    />
  );
}
