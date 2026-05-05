import { useEffect, useRef } from 'react';

/**
 * useParallax
 *
 * Returns refs for current (smoothed) and target parallax offsets.
 * Desktop: driven by mousemove.
 * Mobile:  driven by DeviceOrientationEvent (permission must be granted first).
 *
 * The lerp smoothing is applied INSIDE the canvas rAF loop (not here)
 * to avoid a second animation frame.
 *
 * @param {{ maxOffset?: number, smoothing?: number }} options
 * @returns {{ offsetRef, targetRef, smoothing }}
 */
export function useParallax({ maxOffset = 30, smoothing = 0.08 } = {}) {
  const offsetRef = useRef({ x: 0, y: 0 }); // current (smoothed)
  const targetRef = useRef({ x: 0, y: 0 }); // raw from event

  useEffect(() => {
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);

    if (isMobile) {
      const handleOrientation = (e) => {
        if (e.gamma === null || e.beta === null) return;
        targetRef.current.x = clamp((e.gamma / 30) * maxOffset, -maxOffset, maxOffset);
        targetRef.current.y = clamp(((e.beta - 45) / 30) * maxOffset, -maxOffset, maxOffset);
      };
      window.addEventListener('deviceorientation', handleOrientation, true);
      return () => window.removeEventListener('deviceorientation', handleOrientation, true);
    } else {
      const handleMouse = (e) => {
        targetRef.current.x = ((e.clientX / window.innerWidth) - 0.5) * maxOffset * 2;
        targetRef.current.y = ((e.clientY / window.innerHeight) - 0.5) * maxOffset * 2;
      };
      window.addEventListener('mousemove', handleMouse);
      return () => window.removeEventListener('mousemove', handleMouse);
    }
  }, [maxOffset]);

  return { offsetRef, targetRef, smoothing };
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}
