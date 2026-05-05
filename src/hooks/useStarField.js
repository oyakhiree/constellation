import { useEffect, useRef, useCallback } from 'react';
import { memories, originStar } from '../data/memories.js';
import { config } from '../data/config.js';

/**
 * useStarField
 *
 * Initialises and manages all star data:
 * - Memory stars (from memories.js) with collision resolution
 * - Decorative background stars via Poisson disk sampling
 * - Origin star (always center)
 * - Handles canvas resize (debounced 200ms)
 *
 * Returns a ref to the star array so canvas rAF loop reads without
 * triggering React re-renders.
 *
 * @param {{ canvasRef: React.RefObject }} options
 * @returns {{ starsRef: React.RefObject }}
 */
export function useStarField({ canvasRef }) {
  const starsRef = useRef([]);
  const resizeTimerRef = useRef(null);

  const isMobile = () => /Mobi|Android/i.test(navigator.userAgent);

  // ── Poisson Disk Sampling ──────────────────────────────────────────────────
  const poissonDiskSample = useCallback(({ width, height, minDist, maxAttempts = 30 }) => {
    const cellSize = minDist / Math.SQRT2;
    const cols = Math.ceil(width / cellSize);
    const rows = Math.ceil(height / cellSize);
    const grid = new Array(cols * rows).fill(null);
    const active = [];
    const result = [];

    const toGridIdx = (p) =>
      Math.floor(p.x / cellSize) + Math.floor(p.y / cellSize) * cols;

    const isValid = (p) => {
      if (p.x < 0 || p.x >= width || p.y < 0 || p.y >= height) return false;
      const gx = Math.floor(p.x / cellSize);
      const gy = Math.floor(p.y / cellSize);
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const nx = gx + dx;
          const ny = gy + dy;
          if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
            const neighbour = grid[nx + ny * cols];
            if (neighbour && Math.hypot(neighbour.x - p.x, neighbour.y - p.y) < minDist) {
              return false;
            }
          }
        }
      }
      return true;
    };

    const first = { x: Math.random() * width, y: Math.random() * height };
    result.push(first);
    active.push(first);
    grid[toGridIdx(first)] = first;

    while (active.length > 0) {
      const randIdx = Math.floor(Math.random() * active.length);
      const point = active[randIdx];
      let found = false;

      for (let i = 0; i < maxAttempts; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const dist = minDist + Math.random() * minDist;
        const candidate = {
          x: point.x + Math.cos(angle) * dist,
          y: point.y + Math.sin(angle) * dist,
        };
        if (isValid(candidate)) {
          result.push(candidate);
          active.push(candidate);
          grid[toGridIdx(candidate)] = candidate;
          found = true;
          break;
        }
      }
      if (!found) active.splice(randIdx, 1);
    }
    return result;
  }, []);

  // ── Memory star collision resolution ──────────────────────────────────────
  const resolveCollisions = useCallback((stars, canvasW, canvasH, minSep = 40) => {
    return stars.map((star, i) => {
      let { x, y } = star;
      let attempts = 0;
      while (attempts < 50) {
        const hasCollision = stars.slice(0, i).some(
          (s) => Math.hypot(s.x - x, s.y - y) < minSep
        );
        if (!hasCollision) break;
        x = clamp(star.baseX + (Math.random() - 0.5) * 80, star.baseX * 0.5, canvasW);
        y = clamp(star.baseY + (Math.random() - 0.5) * 80, star.baseY * 0.5, canvasH);
        attempts++;
      }
      return { ...star, x, y };
    });
  }, []);

  // ── Build star list ────────────────────────────────────────────────────────
  const buildStars = useCallback((canvasW, canvasH) => {
    const mobile = isMobile();
    const decorativeCount = mobile
      ? config.decorativeStarCount.mobile
      : config.decorativeStarCount.desktop;

    // Memory stars — fractional → absolute px
    let memoryStars = memories.map((m) => {
      const bx = m.position.x * canvasW;
      const by = m.position.y * canvasH;
      return {
        ...m,
        x: bx,
        y: by,
        baseX: bx,
        baseY: by,
        isMemory: true,
        isOrigin: false,
        isDiscovered: false,
        hoverScale: 1,
        hoverScaleTarget: 1,
        opacity: m.brightness,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.5 + Math.random(),
        exitVx: 0,
        exitVy: 0,
        exitFade: 1,
      };
    });

    // Resolve collisions after converting to absolute coords
    memoryStars = resolveCollisions(memoryStars, canvasW, canvasH);

    // Origin star — always center
    const ox = originStar.position.x * canvasW;
    const oy = originStar.position.y * canvasH;
    const origin = {
      ...originStar,
      x: ox,
      y: oy,
      baseX: ox,
      baseY: oy,
      isMemory: false,
      isDiscovered: false,
      hoverScale: 1,
      hoverScaleTarget: 1,
      opacity: originStar.brightness,
      twinklePhase: 0,
      twinkleSpeed: 0.3,
      exitVx: 0,
      exitVy: 0,
      exitFade: 1,
      pulseIntensity: 0, // 0–1, grows when discoveredCount >= 3
    };

    // Decorative background stars via Poisson disk
    const decorativePoints = poissonDiskSample({
      width: canvasW,
      height: canvasH,
      minDist: mobile ? 30 : 20,
    }).slice(0, decorativeCount);

    const decorativeStars = decorativePoints.map((p, idx) => ({
      id: `deco-${idx}`,
      x: p.x,
      y: p.y,
      baseX: p.x,
      baseY: p.y,
      radius: 0.5 + Math.random() * 1.5,
      brightness: 0.2 + Math.random() * 0.5,
      opacity: 0.2 + Math.random() * 0.5,
      isMemory: false,
      isOrigin: false,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.3 + Math.random() * 0.8,
      hoverScale: 1,
      hoverScaleTarget: 1,
      exitVx: 0,
      exitVy: 0,
      exitFade: 1,
    }));

    // Assign exit velocities (set now, used when phase=exiting)
    const allStars = [...memoryStars, origin, ...decorativeStars].map((star) => {
      const cx = canvasW / 2;
      const cy = canvasH / 2;
      const angle = Math.atan2(star.y - cy, star.x - cx);
      const speed = 0.5 + Math.random() * 1.5;
      return {
        ...star,
        size: star.size ?? star.radius ?? 2,
        exitVx: Math.cos(angle) * speed,
        exitVy: Math.sin(angle) * speed,
      };
    });

    starsRef.current = allStars;
  }, [poissonDiskSample, resolveCollisions]);

  // ── Initial build + resize ─────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      buildStars(canvas.width, canvas.height);
    };

    setSize();

    const handleResize = () => {
      clearTimeout(resizeTimerRef.current);
      resizeTimerRef.current = setTimeout(setSize, 200);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimerRef.current);
    };
  }, [canvasRef, buildStars]);

  return { starsRef };
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}
