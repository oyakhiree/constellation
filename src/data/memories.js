/**
 * memories.js
 * All memory star objects for The Constellation.
 *
 * Each entry:
 *   id        — unique slug (used for glyph selection + tracking)
 *   label     — short poetic line shown on hover (keep under 50 chars)
 *   note      — full memory text shown inside the capsule (2–4 sentences)
 *   position  — fractional {x, y} 0–1, relative to canvas size
 *   size      — star radius in px (2–8)
 *   brightness — opacity 0–1
 *
 * INSTRUCTIONS: Replace all PLACEHOLDER values before deployment.
 * The originStar below is fixed — do not change its id or isOrigin flag.
 */

export const memories = [
  {
    id: 'memory-01',
    label: 'The first voice note',
    note: 'PLACEHOLDER — e.g. "I replayed it four times. You didn\'t know that. I probably still won\'t tell you. But it\'s the one that made me realise I was in trouble."',
    position: { x: 0.18, y: 0.22 },
    size: 4,
    brightness: 0.85,
  },
  {
    id: 'memory-02',
    label: '2am and you were still there',
    note: 'PLACEHOLDER — describe a specific late-night conversation that meant something.',
    position: { x: 0.72, y: 0.15 },
    size: 3,
    brightness: 0.75,
  },
  {
    id: 'memory-03',
    label: 'The thing you said about...',
    note: 'PLACEHOLDER — a specific thing she said that stuck with you or changed how you saw something.',
    position: { x: 0.85, y: 0.38 },
    size: 3.5,
    brightness: 0.8,
  },
  {
    id: 'memory-04',
    label: 'Your laugh',
    note: 'PLACEHOLDER — describe specifically what her laugh does to you or a moment it happened.',
    position: { x: 0.78, y: 0.62 },
    size: 5,
    brightness: 0.9,
  },
  {
    id: 'memory-05',
    label: 'The day I told you',
    note: 'PLACEHOLDER — a moment of vulnerability and how she received it.',
    position: { x: 0.62, y: 0.80 },
    size: 3,
    brightness: 0.7,
  },
  {
    id: 'memory-06',
    label: 'When you checked on me',
    note: 'PLACEHOLDER — a specific time she reached out when you needed it, or just showed up.',
    position: { x: 0.35, y: 0.82 },
    size: 4,
    brightness: 0.82,
  },
  {
    id: 'memory-07',
    label: 'That one song',
    note: 'PLACEHOLDER — a song, playlist, or voice note she sent and what it meant.',
    position: { x: 0.15, y: 0.68 },
    size: 3.5,
    brightness: 0.78,
  },
  {
    id: 'memory-08',
    label: 'The way you think',
    note: 'PLACEHOLDER — something about her mind that amazes you — a perspective she holds, an argument she made, a question she asked.',
    position: { x: 0.08, y: 0.45 },
    size: 4.5,
    brightness: 0.88,
  },
  {
    id: 'memory-09',
    label: 'When you were honest with me',
    note: 'PLACEHOLDER — a moment of radical honesty between you two.',
    position: { x: 0.22, y: 0.55 },
    size: 3,
    brightness: 0.72,
  },
  {
    id: 'memory-10',
    label: 'Your ambition',
    note: 'PLACEHOLDER — something about what she is building or chasing and how it inspires you.',
    position: { x: 0.40, y: 0.18 },
    size: 4,
    brightness: 0.84,
  },
  {
    id: 'memory-11',
    label: 'Our inside joke',
    note: 'PLACEHOLDER — explain the inside joke and what it means to you.',
    position: { x: 0.68, y: 0.28 },
    size: 3,
    brightness: 0.76,
  },
  {
    id: 'memory-12',
    label: 'The first time I missed you',
    note: 'PLACEHOLDER — describe a moment you realised how much she had become part of your days.',
    position: { x: 0.28, y: 0.35 },
    size: 5,
    brightness: 0.92,
  },
];

export const originStar = {
  id: 'origin',
  label: 'May 5, 2025',
  note: 'Where it all started.',
  position: { x: 0.5, y: 0.5 },
  size: 8,
  brightness: 1.0,
  isOrigin: true,
};
