import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarField from './StarField.jsx';
import MemoryCapsule from './MemoryCapsule.jsx';
import AudioPlayer from './AudioPlayer.jsx';
import { useIdleHint } from '../hooks/useIdleHint.js';
import { memories } from '../data/memories.js';
import { config } from '../data/config.js';

/**
 * Scene3_Constellation
 *
 * The heart of the experience.
 * Manages: active memory capsule, discovered set, idle hint, origin star gating.
 */
export default function Scene3_Constellation({ onOriginClick }) {
  const [activeMemoryId, setActiveMemoryId] = useState(null);
  const [discoveredIds, setDiscoveredIds] = useState(new Set());

  const isMobile = /Mobi|Android/i.test(navigator.userAgent);
  const idleMs = isMobile ? config.idleHintDelay.mobile : config.idleHintDelay.desktop;
  const { showHint, resetTimer } = useIdleHint({ idleMs, maxShows: config.idleHintMaxShows });

  const activeMemory = memories.find((m) => m.id === activeMemoryId) ?? null;
  const discoveredCount = discoveredIds.size;

  const handleStarClick = (id) => {
    setActiveMemoryId(id);
    setDiscoveredIds((prev) => new Set([...prev, id]));
    resetTimer();
  };

  const handleCapsuleClose = () => {
    setActiveMemoryId(null);
    resetTimer();
  };

  const handleOriginClick = () => {
    if (discoveredCount >= 3) {
      onOriginClick();
    }
    // If < 3 discovered, origin click is silently ignored — origin pulse will guide her
  };

  return (
    <>
      {/* Star field canvas */}
      <StarField
        phase="active"
        discoveredCount={discoveredCount}
        onStarClick={handleStarClick}
        onOriginClick={handleOriginClick}
        onActivity={resetTimer}
      />

      {/* Memory capsule */}
      <MemoryCapsule memory={activeMemory} onClose={handleCapsuleClose} />

      {/* Audio player */}
      <AudioPlayer />

      {/* Discovery counter */}
      {config.showDiscoveryCounter && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: discoveredCount > 0 ? 1 : 0 }}
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.25rem',
            zIndex: 'var(--z-discovery)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 300,
            fontSize: 10,
            color: 'var(--c-text-muted)',
            letterSpacing: '0.1em',
            userSelect: 'none',
          }}
        >
          {discoveredCount} of {memories.length} discovered
        </motion.div>
      )}

      {/* [GAP-6] Idle hint */}
      <AnimatePresence>
        {showHint && !activeMemory && (
          <motion.p
            key="hint"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'fixed',
              bottom: '3rem',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 'var(--z-hint)',
              fontFamily: 'var(--font-mono)',
              fontWeight: 300,
              fontSize: 10,
              color: 'var(--c-text-muted)',
              letterSpacing: '0.15em',
              userSelect: 'none',
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {isMobile ? 'tap a star' : 'click a star'}
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}
