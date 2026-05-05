/**
 * config.js
 * Central configuration for The Constellation.
 * All personal content and feature flags live here.
 * Fill in HER_NAME, TAGLINE, WA_LINK, and waxSealInitials before deploy.
 */

export const config = {
  // ── Content ──────────────────────────────────────────────────────────────
  herName: 'HER_NAME',          // e.g. "Amara"
  tagline: 'Something has been waiting for you.',

  // ── Scene 6 CTA ──────────────────────────────────────────────────────────
  // Pre-filled WhatsApp link — replace with your number
  whatsappLink: 'https://wa.me/2348000000000?text=I+just+saw+this+and+I+%F0%9F%A5%BA',

  // ── Feature Flags ─────────────────────────────────────────────────────────
  showWaxSeal: true,
  waxSealInitials: 'M',         // single letter or two-char monogram
  showConstellationLines: true, // draw lines between nearby memory stars
  showDiscoveryCounter: true,   // "[X] of [N] discovered" badge

  // ── Star Field ────────────────────────────────────────────────────────────
  decorativeStarCount: {
    desktop: 140,
    mobile: 60,                 // added to 20 memory stars = 80 cap total
  },

  // ── Timing (ms) ───────────────────────────────────────────────────────────
  countdownDuration: 2000,      // 365 → 0 spin
  starAppearDuration: 4000,     // stagger window for stars fading in
  transitionDuration: 3000,     // scene 3 → 5 transition
  letterCompleteDelay: 1500,    // pause after letter finishes before scene 6

  // ── Audio ─────────────────────────────────────────────────────────────────
  audioVolume: 0.35,
  audioShowDelay: 3000,         // ms after Scene 3 mounts before unmute btn appears

  // ── Idle Hint ─────────────────────────────────────────────────────────────
  idleHintDelay: {
    desktop: 6000,
    mobile: 4000,
  },
  idleHintMaxShows: 2,
};
