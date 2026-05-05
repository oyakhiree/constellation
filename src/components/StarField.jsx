import { useEffect, useRef, useCallback } from 'react';
import { useStarField } from '../hooks/useStarField.js';
import { useParallax } from '../hooks/useParallax.js';
import { config } from '../data/config.js';
import { memories } from '../data/memories.js';

/**
 * StarField
 *
 * Owns the canvas and the rAF render loop.
 * Handles: twinkle, parallax drift, hover detection, click detection,
 * constellation lines, exit drift animation (phase="exiting").
 *
 * Props:
 *   phase            — 'entering' | 'active' | 'exiting'
 *   discoveredCount  — number of memories opened (gates origin pulse)
 *   onStarClick(id)  — called when a memory star is clicked
 *   onOriginClick()  — called when origin star is clicked
 *   onActivity()     — called on any canvas interaction (resets idle hint)
 */
export default function StarField({
  phase = 'active',
  discoveredCount = 0,
  onStarClick,
  onOriginClick,
  onActivity,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const timeRef = useRef(0);
  const hoveredStarRef = useRef(null);
  const { starsRef } = useStarField({ canvasRef });
  const { offsetRef, targetRef, smoothing } = useParallax({ maxOffset: 30, smoothing: 0.06 });

  // ── [GAP-1] Prevent touchmove scrolling on mobile ─────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const preventScroll = (e) => e.preventDefault();
    canvas.addEventListener('touchmove', preventScroll, { passive: false });
    return () => canvas.removeEventListener('touchmove', preventScroll);
  }, []);

  // ── Hit detection helper ──────────────────────────────────────────────────
  const getStarAtPoint = useCallback((x, y) => {
    const stars = starsRef.current;
    const offset = offsetRef.current;
    const HIT_RADIUS = 22;
    // Check memory/origin stars only — decorative stars are not interactive
    return stars.find((s) => {
      if (!s.isMemory && !s.isOrigin) return false;
      const sx = s.x + offset.x * (s.size / 8);
      const sy = s.y + offset.y * (s.size / 8);
      return Math.hypot(sx - x, sy - y) < Math.max(s.size * 2.5, HIT_RADIUS);
    });
  }, [starsRef, offsetRef]);

  // ── Mouse / Touch events ──────────────────────────────────────────────────
  const getCanvasXY = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches?.[0] ?? e;
    return {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleMouseMove = (e) => {
      onActivity?.();
      const { x, y } = getCanvasXY(e, canvas);
      const star = getStarAtPoint(x, y);
      hoveredStarRef.current = star?.id ?? null;
      // Update hover targets
      starsRef.current.forEach((s) => {
        s.hoverScaleTarget = s.id === hoveredStarRef.current ? 1.4 : 1;
      });
      canvas.style.cursor = star ? 'pointer' : 'default';
    };

    const handleClick = (e) => {
      const { x, y } = getCanvasXY(e, canvas);
      const star = getStarAtPoint(x, y);
      if (!star) return;
      if (star.isOrigin) {
        onOriginClick?.();
      } else if (star.isMemory) {
        onStarClick?.(star.id);
      }
    };

    const handleTouchStart = (e) => {
      onActivity?.();
      const { x, y } = getCanvasXY(e, canvas);
      const star = getStarAtPoint(x, y);
      if (!star) return;
      if (star.isOrigin) {
        onOriginClick?.();
      } else if (star.isMemory) {
        onStarClick?.(star.id);
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('touchstart', handleTouchStart);
    };
  }, [getStarAtPoint, onActivity, onOriginClick, onStarClick, starsRef]);

  // ── rAF Render loop ───────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Stars enter with staggered fade-in
    const enterStart = performance.now();
    const enterDuration = config.starAppearDuration;

    const tick = (timestamp) => {
      timeRef.current = timestamp * 0.001; // seconds
      const t = timeRef.current;

      // Lerp parallax offset (smoothing applied here, not in hook)
      offsetRef.current.x += (targetRef.current.x - offsetRef.current.x) * smoothing;
      offsetRef.current.y += (targetRef.current.y - offsetRef.current.y) * smoothing;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const stars = starsRef.current;
      const enterProgress = Math.min((timestamp - enterStart) / enterDuration, 1);

      // Draw constellation lines first (below stars)
      if (config.showConstellationLines && phase !== 'exiting') {
        drawConstellationLines(ctx, stars, offsetRef.current);
      }

      stars.forEach((star, idx) => {
        // ── Parallax depth — larger/closer stars move more ──────────────────
        const depthFactor = star.size / 8;
        const px = star.x + offsetRef.current.x * depthFactor;
        const py = star.y + offsetRef.current.y * depthFactor;

        // ── Entrance fade stagger ────────────────────────────────────────────
        const staggerOffset = (idx / stars.length) * 0.7;
        const entryOpacity = star.isMemory || star.isOrigin
          ? Math.min(Math.max((enterProgress - staggerOffset) / 0.3, 0), 1)
          : Math.min(Math.max((enterProgress - staggerOffset * 0.5) / 0.4, 0), 1);

        // ── Twinkle ─────────────────────────────────────────────────────────
        const twinkle = 0.7 + 0.3 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
        const baseOpacity = (star.opacity ?? star.brightness ?? 0.6) * twinkle;

        // ── Hover scale lerp ─────────────────────────────────────────────────
        star.hoverScale += (star.hoverScaleTarget - star.hoverScale) * 0.15;
        const radius = (star.size ?? 2) * star.hoverScale;

        // ── Exit drift (phase = 'exiting') ───────────────────────────────────
        if (phase === 'exiting') {
          star.x += star.exitVx;
          star.y += star.exitVy;
          star.exitFade = Math.max(0, (star.exitFade ?? 1) - 0.008);
        }

        // ── Origin star pulse ────────────────────────────────────────────────
        let finalOpacity = baseOpacity * entryOpacity * (star.exitFade ?? 1);
        if (star.isOrigin && discoveredCount >= 3) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 1.5);
          finalOpacity = Math.min(1, finalOpacity + pulse * 0.3);
        }

        drawStar(ctx, px, py, radius, finalOpacity, star);
      });

      // Draw origin star label after discoveredCount >= 3
      if (discoveredCount >= 3 && phase !== 'exiting') {
        const origin = stars.find((s) => s.isOrigin);
        if (origin) {
          const px = origin.x + offsetRef.current.x * 1;
          const py = origin.y + offsetRef.current.y * 1;
          drawOriginLabel(ctx, px, py, t);
        }
      }

      // Draw hover tooltip
      if (hoveredStarRef.current) {
        const hoveredStar = stars.find((s) => s.id === hoveredStarRef.current);
        if (hoveredStar) {
          const px = hoveredStar.x + offsetRef.current.x * (hoveredStar.size / 8);
          const py = hoveredStar.y + offsetRef.current.y * (hoveredStar.size / 8);
          drawTooltip(ctx, px, py, hoveredStar.label ?? hoveredStar.id);
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [phase, discoveredCount, offsetRef, targetRef, smoothing, starsRef]);

  return (
    <canvas
      ref={canvasRef}
      id="star-field-canvas"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-canvas)',
        width: '100vw',
        height: '100vh',
      }}
    />
  );
}

// ── Canvas drawing helpers ────────────────────────────────────────────────────

function drawStar(ctx, x, y, radius, opacity, star) {
  if (opacity <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = Math.min(opacity, 1);

  if (radius > 3) {
    // Glow for larger / memory stars
    ctx.shadowColor = star.isOrigin ? '#ffe8a3' : '#f5e6c8';
    ctx.shadowBlur = star.isOrigin ? radius * 5 : radius * 3;
  }

  ctx.fillStyle = star.isOrigin ? '#ffe8a3' : '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Origin star — extra halo ring
  if (star.isOrigin) {
    ctx.globalAlpha = opacity * 0.15;
    ctx.beginPath();
    ctx.arc(x, y, radius * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawTooltip(ctx, x, y, text) {
  ctx.save();
  ctx.font = '300 11px "DM Mono", monospace';
  ctx.fillStyle = '#a89090';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText(text, x, y - 16);
  ctx.restore();
}

function drawOriginLabel(ctx, x, y, t) {
  const alpha = 0.4 + 0.2 * Math.sin(t * 0.8);
  ctx.save();
  ctx.font = '300 10px "DM Mono", monospace';
  ctx.fillStyle = `rgba(255, 232, 163, ${alpha})`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('May 5, 2025', x, y + 18);
  ctx.restore();
}

function drawConstellationLines(ctx, stars, offset) {
  const memoryStars = stars.filter((s) => s.isMemory);
  const MAX_LINE_DIST = 180;

  ctx.save();
  ctx.strokeStyle = 'rgba(201, 133, 107, 0.08)';
  ctx.lineWidth = 0.5;

  memoryStars.forEach((a, i) => {
    memoryStars.slice(i + 1).forEach((b) => {
      const ax = a.x + offset.x * (a.size / 8);
      const ay = a.y + offset.y * (a.size / 8);
      const bx = b.x + offset.x * (b.size / 8);
      const by = b.y + offset.y * (b.size / 8);
      const dist = Math.hypot(ax - bx, ay - by);
      if (dist < MAX_LINE_DIST) {
        ctx.globalAlpha = (1 - dist / MAX_LINE_DIST) * 0.4;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }
    });
  });

  ctx.restore();
}
