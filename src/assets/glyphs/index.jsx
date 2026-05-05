// SVG Constellation Glyphs — decorative elements for MemoryCapsule
// 5 variants, deterministically selected by memory id hash

export function GlyphOrion() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <circle cx="15" cy="12" r="2" fill="#f5e6c8" />
      <circle cx="45" cy="18" r="1.5" fill="#f5e6c8" />
      <circle cx="30" cy="30" r="2.5" fill="#f5e6c8" />
      <circle cx="20" cy="48" r="1.5" fill="#f5e6c8" />
      <line x1="15" y1="12" x2="45" y2="18" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
      <line x1="45" y1="18" x2="30" y2="30" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
      <line x1="30" y1="30" x2="20" y2="48" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

export function GlyphCygnus() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <circle cx="30" cy="10" r="2" fill="#f5e6c8" />
      <circle cx="10" cy="30" r="1.5" fill="#f5e6c8" />
      <circle cx="30" cy="30" r="3" fill="#f5e6c8" />
      <circle cx="50" cy="30" r="1.5" fill="#f5e6c8" />
      <circle cx="30" cy="50" r="2" fill="#f5e6c8" />
      <line x1="30" y1="10" x2="30" y2="50" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
      <line x1="10" y1="30" x2="50" y2="30" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

export function GlyphLyra() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <circle cx="30" cy="10" r="2.5" fill="#f5e6c8" />
      <circle cx="15" cy="42" r="1.5" fill="#f5e6c8" />
      <circle cx="45" cy="42" r="1.5" fill="#f5e6c8" />
      <line x1="30" y1="10" x2="15" y2="42" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
      <line x1="30" y1="10" x2="45" y2="42" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
      <line x1="15" y1="42" x2="45" y2="42" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

export function GlyphAquila() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <circle cx="30" cy="10" r="2" fill="#f5e6c8" />
      <circle cx="10" cy="30" r="1.5" fill="#f5e6c8" />
      <circle cx="30" cy="50" r="2" fill="#f5e6c8" />
      <circle cx="50" cy="30" r="1.5" fill="#f5e6c8" />
      <line x1="30" y1="10" x2="50" y2="30" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
      <line x1="50" y1="30" x2="30" y2="50" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
      <line x1="30" y1="50" x2="10" y2="30" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
      <line x1="10" y1="30" x2="30" y2="10" stroke="#c9856b" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

export function GlyphPleiades() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <circle cx="22" cy="15" r="2" fill="#f5e6c8" />
      <circle cx="38" cy="18" r="1.5" fill="#f5e6c8" />
      <circle cx="15" cy="30" r="1.5" fill="#f5e6c8" />
      <circle cx="30" cy="28" r="2.5" fill="#f5e6c8" />
      <circle cx="44" cy="33" r="1.5" fill="#f5e6c8" />
      <circle cx="25" cy="44" r="1.5" fill="#f5e6c8" />
      <line x1="22" y1="15" x2="38" y2="18" stroke="#c9856b" strokeWidth="0.8" opacity="0.4" />
      <line x1="22" y1="15" x2="30" y2="28" stroke="#c9856b" strokeWidth="0.8" opacity="0.4" />
      <line x1="38" y1="18" x2="44" y2="33" stroke="#c9856b" strokeWidth="0.8" opacity="0.4" />
      <line x1="30" y1="28" x2="44" y2="33" stroke="#c9856b" strokeWidth="0.8" opacity="0.4" />
      <line x1="30" y1="28" x2="25" y2="44" stroke="#c9856b" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}

// ── Deterministic glyph selector ──────────────────────────────────────────
const GLYPHS = [GlyphOrion, GlyphCygnus, GlyphLyra, GlyphAquila, GlyphPleiades];

/**
 * Returns a glyph component deterministically based on memoryId.
 * Same memory always gets the same glyph — stable across renders.
 */
export function getGlyphForMemory(memoryId) {
  const hash = String(memoryId)
    .split('')
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return GLYPHS[hash % GLYPHS.length];
}
