// Letter sounds for the Family Pad (PAD-R3). ONE table to fix by ear.
//
// Texas TEKS, kindergarten ELAR, §110.2(b)(2)(B)(i): "identifying and matching the common sounds that
// letters represent"; and (2)(A)(ii): "recognizing spoken alliteration or groups of words that begin with
// the same spoken onset or initial sound". Quoted from TEA's June 2024 kindergarten TEKS (saved copy:
// Drive folder 1z4W9qjy14-xFemWsZlvchr1RFNwRKQhS, kinder-teks-062024-updated.md).
//
// HOW IT TALKS: the tablet's own voice can't say a sound on its own cleanly. "say" is spelled so the
// voice comes close, and the key word right after it carries the true sound ("sss ... sun").
// Not heard by a person yet (built 2026-12-15 without listening). If one sounds wrong on the Fire,
// change only its "say" (try a different spelling) and republish. Keep stop sounds short ("tuh").
//
// ORDER: letters come in sets in a common phonics teaching order (s a t p i n first, because they
// make many small words: sat, pin, tap, nap). No guessing from pictures: the page shows the letter,
// says the sound, and only then shows the word and its picture.
var LETTER_SETS = [
  ['s', 'a', 't', 'p', 'i', 'n'],
  ['m', 'd', 'g', 'o', 'c', 'k'],
  ['e', 'u', 'r', 'h', 'b', 'f', 'l'],
  ['j', 'v', 'w', 'x', 'y', 'z', 'q']
];
var LETTER_SOUNDS = {
  s: { say: 'sss', word: 'sun', pic: '☀️' },
  a: { say: 'aah', word: 'apple', pic: '🍎' },
  t: { say: 'tuh', word: 'tiger', pic: '🐯' },
  p: { say: 'puh', word: 'pig', pic: '🐷' },
  i: { say: 'ih', word: 'insect', pic: '🐛' },
  n: { say: 'nnn', word: 'nose', pic: '👃' },
  m: { say: 'mmm', word: 'moon', pic: '🌙' },
  d: { say: 'duh', word: 'dog', pic: '🐶' },
  g: { say: 'guh', word: 'goat', pic: '🐐' },
  o: { say: 'ah', word: 'octopus', pic: '🐙' },
  c: { say: 'kuh', word: 'cat', pic: '🐱' },
  k: { say: 'kuh', word: 'key', pic: '🔑' },
  e: { say: 'eh', word: 'egg', pic: '🥚' },
  u: { say: 'uh', word: 'umbrella', pic: '☂️' },
  r: { say: 'rrr', word: 'rabbit', pic: '🐰' },
  h: { say: 'hah', word: 'hat', pic: '🎩' },
  b: { say: 'buh', word: 'bear', pic: '🐻' },
  f: { say: 'fff', word: 'fish', pic: '🐟' },
  l: { say: 'lll', word: 'leaf', pic: '🍃' },
  j: { say: 'juh', word: 'jeans', pic: '👖' },
  v: { say: 'vvv', word: 'violin', pic: '🎻' },
  w: { say: 'wuh', word: 'whale', pic: '🐳' },
  x: { say: 'ks', word: 'box', pic: '📦', end: true },   // x is heard at the END of box
  y: { say: 'yuh', word: 'yellow', pic: '💛' },
  z: { say: 'zzz', word: 'zebra', pic: '🦓' },
  q: { say: 'kwuh', word: 'queen', pic: '👑' }
};
