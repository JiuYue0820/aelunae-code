'use strict';
// A terminal-cell rendering of the approved Æ mark. A static lockup keeps
// idle frames cheap; only the separate task activity indicator animates.
const brandName = 'Aelunae';
const logo = [
  '00000111111111110',
  '00001111111111100',
  '00011001100000000',
  '01110001100000000',
  '01111111111111000',
  '01111111111111000',
  '01100001100000000',
  '01100001100000000',
  '01100000111111110',
  '01100000011111100',
];
const artwork = () =>
  logo.map((row) => [...row].map((pixel) => (pixel === '1' ? '#e6e6e6' : null)));
// Busy indicator: a small star that breathes while a companion orbits it on one row.
// Kept to single-width glyphs so it never shifts neighbouring cells.
// Glyphs are limited to ones Cascadia Mono and Consolas both ship, avoiding font fallback.
const CORE = ['+', '*', '×', '*'];
function star(tick = 0) {
  const angle = ((((tick % 12) + 12) % 12) / 12) * Math.PI * 2;
  const offset = Math.round(Math.cos(angle) * 2);
  return {
    core: CORE[Math.floor(tick / 3) % CORE.length],
    // Companion offset -2..2 from the core; it is hidden while passing behind the star.
    offset,
    front: Math.sin(angle) >= 0 || offset !== 0,
    bright: Math.sin(angle) > 0,
  };
}
module.exports = { artwork, brandName, star };
