import { motion, AnimatePresence } from 'framer-motion';
import { getGlyphForMemory } from '../assets/glyphs/index.jsx';

/**
 * MemoryCapsule
 *
 * Desktop: centered modal (scale + fade)
 * Mobile (<640px): bottom sheet (slide up, swipe-down-to-close)
 *
 * Props:
 *   memory   — { id, label, note } | null
 *   onClose  — callback
 */
export default function MemoryCapsule({ memory, onClose }) {
  const isMobile = window.innerWidth < 640;
  const Glyph = memory ? getGlyphForMemory(memory.id) : null;

  const desktopVariants = {
    hidden:  { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1,
      transition: { type: 'spring', stiffness: 280, damping: 24 } },
    exit:    { opacity: 0, scale: 0.95,
      transition: { duration: 0.2, ease: 'easeIn' } },
  };

  const mobileVariants = {
    hidden:  { opacity: 0, y: '100%' },
    visible: { opacity: 1, y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit:    { opacity: 0, y: '100%',
      transition: { duration: 0.25, ease: 'easeIn' } },
  };

  const handleDragEnd = (_, info) => {
    if (info.velocity.y > 500 || info.offset.y > 100) {
      onClose();
    }
  };

  return (
    <AnimatePresence mode="wait">
      {memory && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 'var(--z-capsule-backdrop)',
              background: 'rgba(4, 4, 8, 0.75)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          />

          {/* Capsule card */}
          <motion.div
            key="capsule"
            id={`capsule-${memory.id}`}
            role="dialog"
            aria-modal="true"
            aria-label={memory.label}
            variants={isMobile ? mobileVariants : desktopVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            drag={isMobile ? 'y' : false}
            dragConstraints={{ top: 0 }}
            dragElastic={0.2}
            onDragEnd={isMobile ? handleDragEnd : undefined}
            style={{
              position: 'fixed',
              zIndex: 'var(--z-capsule)',
              // Desktop
              ...(isMobile ? {
                bottom: 0,
                left: 0,
                right: 0,
                borderRadius: '20px 20px 0 0',
                padding: '2rem 1.5rem 3rem',
              } : {
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '90%',
                maxWidth: 'var(--max-w-capsule)',
                borderRadius: 16,
                padding: '2rem',
              }),
              background: 'var(--c-capsule-bg)',
              border: '1px solid rgba(201, 133, 107, 0.15)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
              cursor: isMobile ? 'grab' : 'default',
            }}
          >
            {/* Mobile drag handle */}
            {isMobile && (
              <div style={{
                width: 40, height: 4, borderRadius: 2,
                background: 'rgba(201, 133, 107, 0.3)',
                margin: '0 auto 1.5rem',
              }} />
            )}

            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close memory"
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                color: 'var(--c-text-muted)',
                fontSize: 20,
                cursor: 'pointer',
                lineHeight: 1,
                padding: '0.25rem 0.5rem',
                fontFamily: 'var(--font-mono)',
              }}
            >
              ×
            </button>

            {/* [GAP-3] Constellation glyph — deterministic per memory */}
            <div style={{ textAlign: 'center', marginBottom: '1rem', opacity: 0.2 }}>
              <Glyph />
            </div>

            {/* Memory label / title */}
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(18px, 4vw, 22px)',
              color: 'var(--c-text)',
              marginBottom: '1rem',
              letterSpacing: '0.04em',
              textAlign: 'center',
            }}>
              {memory.label}
            </h2>

            {/* Divider */}
            <div style={{
              width: 40,
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(201,133,107,0.5), transparent)',
              margin: '0 auto 1.25rem',
            }} />

            {/* Memory note */}
            <p style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 15,
              lineHeight: 1.8,
              color: 'var(--c-text)',
              textAlign: 'center',
            }}>
              {memory.note}
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
