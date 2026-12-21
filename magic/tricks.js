// The Magic tile's tricks: words and pictures. Edit the words here; the page (index.html) only turns the screens.
// Plain old JavaScript on purpose (no arrows, no let): the Fire 7's Silk browser is old.
// Each screen: kind (its color and badge), say (shown AND read aloud), frames (1 or more pictures, shown in turn).
// House rule (research 2026-12-21): never tell a child to keep a secret. It's a "magic surprise", and Mom or Dad may always know.
(function () {
  var SKIN = '#b5764a', NAIL = '#f3c9ae', INK = '#2b2340';

  function g(x, y, rot, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' + inner + '</g>'; }
  function svg(inner) { return '<svg viewBox="0 0 560 280" width="560" height="280" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'; }
  function text(x, y, size, t, fill) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="bold" text-anchor="middle" fill="' + (fill || INK) + '" font-family="Trebuchet MS,Arial,sans-serif">' + t + '</text>'; }
  function arrow(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#6646c4" stroke-width="9" stroke-linecap="round"/>' +
      g(x2, y2, a, 1, '<path d="M-6 -17 L20 0 L-6 17 Z" fill="#6646c4"/>');
  }
  function sparkle(x, y, s) { return g(x, y, 0, s, '<path d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z" fill="#ffb800"/>'); }
  function sparkles(list) { var o = ''; for (var i = 0; i < list.length; i++) o += sparkle(list[i][0], list[i][1], list[i][2]); return o; }

  // a pointing finger, tip at 0,0, hand below it (the child's own view)
  function finger(x, y, rot, s, nail) {
    return g(x, y, rot, s || 1,
      '<rect x="-26" y="150" width="86" height="60" rx="10" fill="#6646c4"/>' +
      '<rect x="-22" y="76" width="78" height="84" rx="26" fill="' + SKIN + '"/>' +
      '<rect x="-15" y="0" width="30" height="110" rx="15" fill="' + SKIN + '"/>' +
      '<rect x="-8" y="5" width="16" height="20" rx="7" fill="' + (nail || NAIL) + '"/>' +
      '<path d="M17 92 v26 M35 92 v26" stroke="#8d5631" stroke-width="3" stroke-linecap="round"/>');
  }
  function star(x, y, s, rot) {
    var p = '', i, a, r;
    for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; r = i % 2 ? 13 : 30; p += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); }
    return g(x, y, rot || 0, s, '<path d="' + p + 'Z" fill="#ffd23f" stroke="#b98500" stroke-width="3" stroke-linejoin="round"/>');
  }

  // ---- pepper
  function plate(where) {   // where: 'none' | 'middle' | 'edge'
    var o = '<ellipse cx="280" cy="150" rx="190" ry="112" fill="#fff" stroke="#b9b3c9" stroke-width="5"/><ellipse cx="280" cy="150" rx="156" ry="88" fill="#bfe6ff"/>';
    if (where === 'none') return o;
    for (var i = 0; i < 90; i++) {
      var a = i * 2.39996, r = where === 'middle' ? Math.sqrt(i / 90) * 0.9 : 0.86 + (i % 5) * 0.025;
      o += '<circle cx="' + (280 + Math.cos(a) * r * 152).toFixed(1) + '" cy="' + (150 + Math.sin(a) * r * 84).toFixed(1) + '" r="' + (2.6 + i % 3 * 0.7) + '" fill="#2f2a26"/>';
    }
    return o;
  }
  function soapDish(x, y, s) { return g(x, y, 0, s, '<ellipse cx="0" cy="0" rx="66" ry="30" fill="#fff" stroke="#b9b3c9" stroke-width="4"/><ellipse cx="0" cy="-3" rx="42" ry="16" fill="#58c26e"/>'); }
  function soapBottle(x, y) { return g(x, y, 0, 1, '<rect x="-10" y="-88" width="20" height="24" fill="#fff" stroke="#8a84a0" stroke-width="3"/><rect x="-34" y="-66" width="68" height="126" rx="16" fill="#58c26e" stroke="#2f7d43" stroke-width="4"/><rect x="-24" y="-24" width="48" height="44" rx="8" fill="#fff"/><circle cx="-8" cy="2" r="9" fill="#bfe6ff" stroke="#5aa7d6" stroke-width="2"/><circle cx="9" cy="-7" r="6" fill="#bfe6ff" stroke="#5aa7d6" stroke-width="2"/>'); }
  function shaker(x, y, rot) { return g(x, y, rot || 0, 1, '<path d="M-26 -30 h52 l8 86 h-68 Z" fill="#fff" stroke="#8a84a0" stroke-width="4"/><path d="M-30 14 h60 l4 42 h-68 Z" fill="#2f2a26"/><path d="M-26 -30 a26 24 0 0 1 52 0 Z" fill="#8a84a0"/><circle cx="-9" cy="-41" r="3"/><circle cx="3" cy="-44" r="3"/><circle cx="13" cy="-38" r="3"/>'); }
  function smallPlate(x, y) { return g(x, y, 0, 1, '<ellipse rx="78" ry="46" fill="#fff" stroke="#b9b3c9" stroke-width="4"/><ellipse rx="60" ry="33" fill="#bfe6ff"/>'); }

  // ---- crayons
  function crayon(x, y, rot, s, c, dark) { return g(x, y, rot, s, '<path d="M-10 -58 L0 -84 L10 -58 Z" fill="' + c + '"/><rect x="-16" y="-58" width="32" height="112" rx="4" fill="' + c + '"/><rect x="-16" y="-36" width="32" height="68" fill="' + dark + '"/><rect x="-16" y="-28" width="32" height="5" fill="#fff"/><rect x="-16" y="19" width="32" height="5" fill="#fff"/>'); }
  function red(x, y, r, s) { return crayon(x, y, r, s, '#e2383f', '#a81f28'); }
  function blue(x, y, r, s) { return crayon(x, y, r, s, '#2f7de1', '#1c549e'); }
  function yellow(x, y, r, s) { return crayon(x, y, r, s, '#ffd23f', '#c99700'); }
  function green(x, y, r, s) { return crayon(x, y, r, s, '#35a853', '#1f7336'); }
  function back(x, y, inHand) {   // a kid seen from behind: hands meet at the back
    return g(x, y, 0, 1, '<path d="M-62 160 V46 q0 -40 40 -40 h44 q40 0 40 40 V160 Z" fill="#c7d8ff" stroke="#5b76b8" stroke-width="4"/>' +
      '<rect x="-14" y="-16" width="28" height="28" fill="' + SKIN + '"/><circle cx="0" cy="-44" r="38" fill="#3a2418"/><circle cx="-32" cy="-80" r="18" fill="#3a2418"/><circle cx="32" cy="-80" r="18" fill="#3a2418"/><circle cx="-22" cy="-69" r="7" fill="#ff5fa2"/><circle cx="22" cy="-69" r="7" fill="#ff5fa2"/>' +
      '<path d="M-60 40 Q-84 100 -20 112 M60 40 Q84 100 20 112" stroke="#8fa7d9" stroke-width="26" fill="none" stroke-linecap="round"/>' +
      (inHand || '') + '<circle cx="-13" cy="112" r="17" fill="' + SKIN + '"/><circle cx="15" cy="112" r="17" fill="' + SKIN + '"/>');
  }
  function friendHand(x, y) { return g(x, y, 0, 1, '<rect x="40" y="-24" width="150" height="48" rx="10" fill="#ffd59e"/><rect x="-8" y="-22" width="62" height="44" rx="20" fill="#8a5432"/>'); }
  function bubble(x, y, inner) { return g(x, y, 0, 1, '<ellipse rx="84" ry="58" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle cx="-70" cy="62" r="11" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + inner); }
  function face(x, y, s, mouth) { return g(x, y, 0, s, '<circle cx="-40" cy="-62" r="22" fill="#3a2418"/><circle cx="40" cy="-62" r="22" fill="#3a2418"/><ellipse cy="-14" rx="50" ry="44" fill="#3a2418"/><circle cx="-29" cy="-47" r="8" fill="#ff5fa2"/><circle cx="29" cy="-47" r="8" fill="#ff5fa2"/><circle cx="-45" cy="6" r="8" fill="' + SKIN + '"/><circle cx="45" cy="6" r="8" fill="' + SKIN + '"/><path d="M-44 -6 Q-40 -30 0 -34 Q40 -30 44 -6 Q48 46 0 48 Q-48 46 -44 -6 Z" fill="' + SKIN + '"/><circle cx="-28" cy="14" r="7" fill="#d98a6a"/><circle cx="28" cy="14" r="7" fill="#d98a6a"/><path d="M-23 -16 q7 -6 14 0 M9 -16 q7 -6 14 0" stroke="#3a2418" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-16" cy="-2" r="6" fill="' + INK + '"/><circle cx="16" cy="-2" r="6" fill="' + INK + '"/>' + (mouth === 'open' ? '<ellipse cy="22" rx="12" ry="11" fill="#7a1f2b"/>' : '<path d="M-18 16 Q0 36 18 16" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/>')); }
  function eye(x, y) { return g(x, y, 0, 1, '<path d="M-60 0 Q0 -52 60 0 Q0 52 -60 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/><circle r="22" fill="#6b3f22"/><circle r="10" fill="#111"/><circle cx="6" cy="-7" r="5" fill="#fff"/>'); }

  // ---- vanishing star
  var MAT = '#7fcfc0', MATD = '#4b9f90';
  function mat() { return '<path d="M70 120 H490 L540 262 H20 Z" fill="' + MAT + '" stroke="' + MATD + '" stroke-width="4"/>'; }
  function cup(x, y, disc) {   // clear cup, upside down; y = where the mouth sits. disc: the matching paper on the mouth
    return g(x, y, 0, 1, (disc ? '<ellipse rx="58" ry="19" fill="' + MAT + '"/>' : '') +
      '<path d="M-58 0 L-40 -118 H40 L58 0 A58 19 0 0 1 -58 0 Z" fill="#dff3ff" fill-opacity="0.45" stroke="#5a88a8" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cy="-118" rx="40" ry="11" fill="#eefaff" stroke="#5a88a8" stroke-width="4"/><path d="M-34 -96 L-44 -22" stroke="#fff" stroke-width="7" stroke-linecap="round"/>');
  }
  function cloth(x, y) { return g(x, y, 0, 1, '<path d="M-50 -134 Q0 -152 50 -134 L78 10 Q62 24 44 8 Q24 26 2 10 Q-20 26 -42 8 Q-60 24 -78 10 Z" fill="#ff8fb8" stroke="#b8386f" stroke-width="4" stroke-linejoin="round"/><circle cx="-24" cy="-88" r="8" fill="#fff"/><circle cx="22" cy="-60" r="8" fill="#fff"/><circle cx="-30" cy="-28" r="8" fill="#fff"/><circle cx="34" cy="-112" r="8" fill="#fff"/>'); }
  function clothFlat(x, y) { return g(x, y, 0, 1, '<path d="M-56 -40 L50 -48 L60 38 L-48 46 Z" fill="#ff8fb8" stroke="#b8386f" stroke-width="4" stroke-linejoin="round"/><circle cx="-24" cy="-14" r="8" fill="#fff"/><circle cx="24" cy="-20" r="8" fill="#fff"/><circle cx="4" cy="18" r="8" fill="#fff"/>'); }
  function sheet(x, y) { return g(x, y, 0, 1, '<rect x="-46" y="-58" width="92" height="116" fill="' + MAT + '" stroke="' + MATD + '" stroke-width="4"/>'); }

  // ---- shared endings
  function bow() { return svg(face(150, 128, 0.95, 'smile') + '<path d="M92 180 h116 l22 100 h-160 Z" fill="#6646c4"/>' + face(390, 140, 0.72, 'open') + '<path d="M348 176 h84 l16 104 h-116 Z" fill="#ffd59e"/>' + face(500, 156, 0.62, 'open') + '<path d="M464 188 h72 l14 92 h-100 Z" fill="#b8e6c9"/>' + sparkles([[250, 50, 1.3], [290, 110, 0.9], [40, 50, 1], [250, 170, 0.8]])); }
  function box(things) { return svg('<rect x="60" y="24" width="440" height="16" rx="6" fill="#a9713f"/><path d="M190 88 h180 l-14 96 h-152 Z" fill="#c78d55" stroke="#7d4f27" stroke-width="5" stroke-linejoin="round"/>' + things + '<rect x="60" y="184" width="440" height="16" rx="6" fill="#a9713f"/>' + arrow(440, 262, 440, 218) + face(110, 250, 0.6, 'smile')); }

  window.MAGIC_TRICKS = [
    { id: 'pepper', name: 'Pepper Run', color: '#bfe6ff',
      cover: svg(plate('edge') + finger(280, 150, -8, 0.9)),
      screens: [
        { kind: 'watch', say: 'Watch! The pepper runs away from my magic finger!', frames: [svg(plate('middle') + finger(350, 70, -8, 0.9)), svg(plate('edge') + finger(280, 150, -8, 0.9) + sparkles([[60, 60, 1.2], [500, 70, 1.2]]))] },
        { kind: 'get', say: 'Get a plate of water, some pepper, and dish soap.', frames: [svg(smallPlate(120, 160) + shaker(290, 160) + soapBottle(440, 170))] },
        { kind: 'help', say: 'Grown-up: shake pepper on the water. Put a drop of soap in a little dish.', frames: [svg(g(-60, 30, 0, 0.8, plate('middle')) + shaker(170, 62, 160) + soapBottle(500, 110) + soapDish(440, 226, 1))] },
        { kind: 'step', say: 'Before the show, dip one finger in the soap.', frames: [svg(soapDish(280, 110, 2) + finger(300, 20, -8, 0.9)), svg(soapDish(280, 110, 2) + finger(290, 100, -8, 0.9, '#58c26e'))] },
        { kind: 'step', say: 'Say the magic word. Abracadabra!', frames: [svg(face(170, 160, 1.5, 'open') + bubble(400, 100, text(0, 9, 24, 'Abracadabra!')) + sparkles([[300, 220, 1.2], [500, 210, 1]]))] },
        { kind: 'step', say: 'Touch the middle of the water!', frames: [svg(plate('middle') + finger(310, 100, -8, 0.9, '#58c26e')), svg(plate('edge') + finger(280, 150, -8, 0.9, '#58c26e'))] },
        { kind: 'try', say: 'Your turn! Get clean water, new pepper, and more soap.', frames: [svg(smallPlate(110, 170) + shaker(280, 160) + soapDish(450, 180, 1.1) + sparkles([[60, 60, 1.2], [500, 60, 1.2]]))] },
        { kind: 'show', say: 'Set it up fresh, and show someone you love. Take a bow!', frames: [bow()] },
        { kind: 'clean', say: 'All done! Wash your hands before you touch your eyes.', frames: [svg('<path d="M250 20 h90 q34 0 34 34 v26 h-34 v-22 h-90 Z" fill="#8a84a0"/><path d="M350 84 q-16 60 0 100 h16 q-14 -50 0 -100 Z" fill="#7cc7f2"/><path d="M130 190 h380 q-20 76 -90 76 h-200 q-70 0 -90 -76 Z" fill="#fff" stroke="#b9b3c9" stroke-width="5"/>' + g(262, 196, 70, 0.75, '<rect x="-34" y="-62" width="68" height="84" rx="28" fill="' + SKIN + '"/><rect x="-34" y="-100" width="15" height="60" rx="7" fill="' + SKIN + '"/><rect x="-16" y="-110" width="15" height="70" rx="7" fill="' + SKIN + '"/><rect x="2" y="-108" width="15" height="70" rx="7" fill="' + SKIN + '"/><rect x="20" y="-96" width="15" height="60" rx="7" fill="' + SKIN + '"/>') + '<g fill="#fff" stroke="#5aa7d6" stroke-width="3"><circle cx="300" cy="150" r="14"/><circle cx="330" cy="176" r="18"/><circle cx="270" cy="184" r="12"/><circle cx="392" cy="170" r="12"/></g>')] }
      ] },

    { id: 'crayon', name: 'Crayon Mind Reader', color: '#ffe3a6',
      cover: svg(red(140, 160, -14, 1.3) + blue(280, 160, 0, 1.3) + yellow(420, 160, 14, 1.3)),
      screens: [
        { kind: 'watch', say: 'Watch! I can feel what color you picked!', frames: [svg(face(150, 160, 1.5, 'smile') + bubble(400, 100, text(0, 22, 62, '?'))), svg(face(150, 160, 1.5, 'open') + bubble(400, 100, red(6, 6, 80, 0.75)) + sparkles([[290, 220, 1.2], [510, 200, 1]]))] },
        { kind: 'get', say: 'Get four old crayons, all different colors.', frames: [svg(red(110, 160, 0, 1.2) + blue(225, 160, 0, 1.2) + yellow(340, 160, 0, 1.2) + green(455, 160, 0, 1.2))] },
        { kind: 'step', say: 'Hands behind your back! Your friend puts one crayon in your hand.', frames: [svg(back(200, 104) + red(390, 216, 80, 0.8) + friendHand(410, 216)), svg(back(200, 104, red(10, 104, 80, 0.8)) + friendHand(330, 216))] },
        { kind: 'step', say: 'Keep it behind you. Scratch the color end with your fingernail.', frames: [svg(red(240, 150, 90, 2) + finger(300, 110, -20, 1.05)), svg(red(240, 150, 90, 2) + finger(336, 124, -20, 1.05, '#e2383f') + '<g fill="#e2383f"><circle cx="312" cy="98" r="5"/><circle cx="352" cy="94" r="6"/><circle cx="332" cy="84" r="4"/><circle cx="374" cy="104" r="4"/></g>')] },
        { kind: 'step', say: 'Give the crayon back. Your friend hides it with the others.', frames: [svg(back(200, 104, red(10, 104, 80, 0.8)) + friendHand(330, 216)), svg(back(200, 104) + red(390, 216, 80, 0.8) + friendHand(410, 216) + arrow(300, 150, 400, 150))] },
        { kind: 'step', say: 'Peek at your nail. Say the color!', frames: [svg(finger(180, 50, 0, 1.5, '#e2383f') + eye(370, 80)), svg(finger(180, 50, 0, 1.5, '#e2383f') + eye(370, 80) + bubble(420, 200, text(0, 14, 40, 'Red!', '#c3202a')))] },
        { kind: 'try', say: 'Your turn! Wipe your nail and try a new color.', frames: [svg(blue(150, 160, -10, 1.3) + yellow(280, 160, 0, 1.3) + green(410, 160, 10, 1.3) + sparkles([[60, 50, 1.2], [500, 50, 1.2]]))] },
        { kind: 'show', say: 'Show someone you love. Then take a bow!', frames: [bow()] },
        { kind: 'clean', say: 'All done! Count your crayons and put them up high.', frames: [box(red(236, 96, -8, 0.6) + blue(266, 92, 0, 0.6) + yellow(296, 92, 4, 0.6) + green(326, 96, 10, 0.6) + '<path d="M192 100 h176 l-12 84 h-152 Z" fill="#c78d55"/>')] }
      ] },

    { id: 'star', name: 'Vanishing Star', color: '#c9efe7',
      cover: svg(mat() + star(170, 200, 1.1) + cup(370, 200, true) + sparkles([[280, 60, 1.2], [480, 70, 1]])),
      screens: [
        { kind: 'watch', say: 'Watch! The star goes away. Where did it go?', frames: [svg(mat() + star(190, 210, 0.9) + cup(380, 210, true)), svg(mat() + cloth(190, 210)), svg(mat() + cup(190, 210, true) + sparkles([[90, 70, 1.2], [290, 70, 1.2], [190, 40, 1]]))] },
        { kind: 'get', say: 'Get a clear cup, clear tape, a cloth, two papers that match, and one yellow paper.', frames: [svg(cup(90, 200) + g(196, 96, 0, 0.8, sheet(0, 0)) + g(226, 108, 0, 0.8, sheet(0, 0)) + g(316, 102, 0, 0.8, '<rect x="-46" y="-58" width="92" height="116" fill="#ffd23f" stroke="#b98500" stroke-width="4"/>') + g(210, 218, 0, 0.8, '<circle r="38" fill="#ffd59e" stroke="#a9713f" stroke-width="4"/><circle r="17" fill="#fff4e0" stroke="#a9713f" stroke-width="4"/>') + g(330, 222, 90, 0.8, '<path d="M-10 6 L8 -74 M10 6 L-8 -74" stroke="#8a84a0" stroke-width="11" stroke-linecap="round"/><circle cx="-17" cy="24" r="17" fill="none" stroke="#e2383f" stroke-width="9"/><circle cx="17" cy="24" r="17" fill="none" stroke="#e2383f" stroke-width="9"/>') + clothFlat(476, 146))] },
        { kind: 'help', say: 'Grown-up: trace the cup on one matching paper. Cut out the circle. Tape it on the open end.', frames: [svg(g(110, 90, 0, 1, '<path d="M-58 0 L-40 118 H40 L58 0" fill="#dff3ff" stroke="#5a88a8" stroke-width="4" stroke-linejoin="round"/><ellipse rx="58" ry="19" fill="#eefaff" stroke="#5a88a8" stroke-width="4"/>') + '<ellipse cx="110" cy="38" rx="58" ry="19" fill="' + MAT + '" stroke="' + MATD + '" stroke-width="4"/>' + arrow(110, 58, 110, 72) + arrow(210, 150, 250, 150) + '<path d="M320 176 H500 L540 262 H280 Z" fill="' + MAT + '" stroke="' + MATD + '" stroke-width="4"/>' + cup(410, 222, true))] },
        { kind: 'help', say: 'Grown-up: cut a small yellow star. Put the star and the cup on the other matching paper.', frames: [svg(mat() + star(180, 206, 0.9) + cup(380, 210, true))] },
        { kind: 'step', say: 'Put the cloth over the cup.', frames: [svg(mat() + star(180, 206, 0.9) + cup(380, 210, true) + g(380, 44, 0, 0.8, clothFlat(0, 0))), svg(mat() + star(180, 206, 0.9) + cloth(380, 210))] },
        { kind: 'step', say: 'Set the cup on top of the star.', frames: [svg(mat() + star(180, 206, 0.9) + cloth(380, 210) + arrow(300, 100, 230, 100)), svg(mat() + cloth(180, 210))] },
        { kind: 'step', say: 'Say the magic word, and pull off the cloth!', frames: [svg(mat() + cloth(180, 210) + bubble(420, 80, text(0, 9, 24, 'Abracadabra!'))), svg(mat() + cup(180, 210, true) + clothFlat(420, 100) + sparkles([[80, 70, 1.2], [280, 60, 1.2]]))] },
        { kind: 'try', say: 'Your turn! Cloth on. Move the cup away. The star comes back!', frames: [svg(mat() + cup(180, 210, true) + g(180, 44, 0, 0.8, clothFlat(0, 0))), svg(mat() + cloth(180, 210) + arrow(280, 100, 350, 100)), svg(mat() + star(180, 206, 0.9) + cloth(380, 210) + sparkles([[90, 80, 1.1], [270, 80, 1.1]]))] },
        { kind: 'show', say: 'Show someone you love. Then take a bow!', frames: [bow()] },
        { kind: 'clean', say: 'All done! Put your magic things up high.', frames: [box(star(250, 74, 0.8, -12) + g(312, 96, 0, 0.6, cup(0, 0, true)) + '<path d="M192 100 h176 l-12 84 h-152 Z" fill="#c78d55"/>')] }
      ] }
  ];
})();
