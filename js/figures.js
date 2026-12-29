/* One plate per principle. Each figure tries to show the idea, not illustrate it.
   400 x 400 canvas. Classes fa/fb/fi fill and sa/sb/si stroke with theme colours. */
(function () {
  'use strict';
  const c = (x, y, r, k, extra) => `<circle cx="${x}" cy="${y}" r="${r}" class="${k}" ${extra || ''}/>`;
  const r = (x, y, w, h, k, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${k}" ${extra || ''}/>`;
  const p = (d, k, w) => `<path d="${d}" class="${k}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  const F = {
    // Many identical doors, one with its handle on the unexpected side.
    'jakobs-law': () => rep(8, (i) => { const x = 20 + (i % 4) * 94, y = 20 + Math.floor(i / 4) * 188, odd = i === 6;
      return r(x, y, 78, 172, odd ? 'fb' : 'sa', 'stroke-width="3"') + c(odd ? x + 14 : x + 64, y + 90, 6, odd ? 'fi' : 'fa'); }),
    // One line that keeps splitting.
    'hicks-law': () => { let s = ''; const go = (x, y, w, d) => { if (d === 5) { s += c(x, y, 5, 'fa'); return; } const ny = y + 72;
      [-1, 1].forEach((k) => { s += p(`M${x} ${y}V${y + 36}H${x + k * w}V${ny}`, 'sa', 2.5); go(x + k * w, ny, w / 2, d + 1); }); };
      go(200, 20, 94, 0); return s + p('M200 20V56H294V92M294 92V128H247V164M247 164V200H270.500V236M270.500 236V272H258.750V308M258.750 308V344H264.600V380', 'sb', 5) + c(264.6, 380, 9, 'fb'); },
    // The same throw at three target sizes.
    'fitts-law': () => [[70, 14], [180, 32], [320, 62]].map(([y, R]) => p(`M20 ${y}H${336 - R - 12}`, 'sa', 2.5) + c(20, y, 6, 'fa') + c(330, y, R, R === 14 ? 'fb' : 'sa', 'stroke-width="3"') + c(330, y, 3, 'fi')).join(''),
    // A regular pulse, and one gap that is too long.
    'doherty-threshold': () => rep(22, (i) => { const x = 14 + i * 17.5; if (i > 10 && i < 17) return c(x, 200, 2, 'fb'); const h = [60, 130, 90, 160, 110][i % 5]; return p(`M${x} ${200 - h / 1}V${200 + h}`, 'sa', 5); }),
    // Water finds its level: volume moves, total stays.
    'teslers-law': () => r(34, 150, 122, 206, 'fa') + r(244, 262, 122, 94, 'fb') + r(150, 322, 100, 34, 'fa') + p('M30 40V360H370V40M160 40V318H240V40', 'si', 4),
    'proximity': () => rep(36, (i) => { const col = i % 6, row = Math.floor(i / 6); return c(40 + col * 38 + Math.floor(col / 2) * 65, 40 + row * 64, 13, 'fa'); }),
    'similarity': () => rep(36, (i) => { const x = 40 + (i % 6) * 64, y = 40 + Math.floor(i / 6) * 64, on = [8, 9, 13, 16, 19, 22, 26, 27].includes(i); return on ? r(x - 14, y - 14, 28, 28, 'fb') : c(x, y, 14, 'fa'); }),
    'common-region': () => r(14, 60, 236, 116, 'sb', 'stroke-width="3" rx="4"') + r(150, 224, 236, 116, 'sb', 'stroke-width="3" rx="4"') + rep(10, (i) => c(50 + (i % 5) * 75, i < 5 ? 118 : 282, 15, 'fa')),
    'continuity': () => rep(26, (i) => { const t = i / 25; return c(20 + t * 360, 330 - 260 * Math.pow(t, 1.8), 6.5, 'fa'); }) + rep(26, (i) => { const t = i / 25; return c(20 + t * 360, 70 + 260 * Math.pow(t, .7), 6.5, 'fb'); }),
    // Three notched discs, one triangle that is not there.
    'closure': () => [[200, 80, 60, 120], [80, 296, -60, 0], [320, 296, 180, 240]].map(([x, y, a, b]) => { const R = 62, q = (d) => [x + R * Math.cos(d * Math.PI / 180), y + R * Math.sin(d * Math.PI / 180)]; const [x1, y1] = q(b), [x2, y2] = q(a); return `<path d="M${x} ${y}L${x1} ${y1}A${R} ${R} 0 1 1 ${x2} ${y2}Z" class="fa"/>`; }).join('') + p('M200 206v0', 'sb', 18),
    'common-fate': () => rep(30, (i) => { const x = 36 + (i % 6) * 60, y = 50 + Math.floor(i / 6) * 74, m = [1, 8, 10, 15, 21, 23, 28].includes(i); return m ? p(`M${x} ${y}l26 -26`, 'sb', 3) + c(x + 26, y - 26, 10, 'fb') : c(x, y, 10, 'fa'); }),
    // Same cup, twice. One drawn with care.
    'aesthetic-usability-effect': () => p('M30 140c6 70 -2 90 24 128c30 10 60 8 92 -4c22 -34 14 -70 22 -122c-50 8 -90 -6 -138 -2ZM166 168c34 -8 36 44 -6 46', 'sa', 3) + p('M232 140h132c0 80 -16 128 -66 128s-66 -48 -66 -128ZM362 160a26 26 0 0 1 -8 54', 'sb', 5) + p('M222 292h152M26 296c40 -8 100 6 150 -4', 'si', 3) + p('M280 116c-10 -16 10 -24 0 -40M310 116c-10 -16 10 -24 0 -40', 'sb', 3),
    'von-restorff-effect': () => rep(25, (i) => { const x = 40 + (i % 5) * 80, y = 40 + Math.floor(i / 5) * 80; return i === 13 ? c(x, y, 30, 'fb') : c(x, y, 13, 'sa', 'stroke-width="3"'); }),
    // A tangle and the straight way through.
    'occams-razor': () => p('M20 200C60 40 130 60 110 190S30 330 130 340 260 260 190 170 150 40 250 60 330 180 250 260 220 370 320 330 340 250 380 200', 'sa', 2.5) + p('M20 200H380', 'sb', 6) + c(20, 200, 10, 'fi') + c(380, 200, 10, 'fi'),
    // Twelve strokes, then the same twelve in four groups.
    'millers-law': () => rep(12, (i) => p(`M${35 + i * 30} 50V160`, 'sa', 6)) + rep(12, (i) => p(`M${35 + i * 18 + Math.floor(i / 3) * 44} 240V350`, i < 3 ? 'sb' : 'sa', 6)),
    'serial-position-effect': () => { const v = [320, 270, 200, 140, 105, 90, 95, 120, 180, 260, 330]; return v.map((h, i) => r(16 + i * 34, 370 - h, 24, h, i === 0 || i === 10 ? 'fb' : 'fa')).join(''); },
    'zeigarnik-effect': () => { const a = (R, end, k, w) => { const t = (end - 90) * Math.PI / 180; return `<path d="M200 ${200 - R}A${R} ${R} 0 ${end > 180 ? 1 : 0} 1 ${200 + R * Math.cos(t)} ${200 + R * Math.sin(t)}" class="${k}" stroke-width="${w}" stroke-linecap="round"/>`; }; return a(170, 359.9, 'sa', 6) + a(125, 359.9, 'sa', 6) + a(80, 285, 'sb', 14); },
    'peak-end-rule': () => p('M16 270C60 260 70 210 110 220S150 300 180 260 205 50 235 50 262 250 295 270 340 190 372 150', 'sa', 4) + p('M16 340H384', 'si', 2) + p('M235 74V340M372 172V340', 'sb', 2) + c(235, 50, 16, 'fb') + c(372, 150, 16, 'fb'),
    // Any shape in, one shape out.
    'postels-law': () => c(52, 60, 24, 'sa', 'stroke-width="3"') + r(28, 134, 48, 48, 'sa', 'stroke-width="3"') + p('M52 218l28 48h-56Z', 'sa', 3) + p('M28 322c10 -30 50 -20 48 6s-54 30 -48 -6Z', 'sa', 3) + p('M100 40L210 170V230L100 360', 'si', 4) + rep(4, (i) => r(238 + i * 38, 187, 26, 26, 'fb')),
    'pareto-principle': () => { const v = [340, 210, 70, 52, 40, 32, 26, 20, 16, 12]; return v.map((h, i) => r(14 + i * 38, 376 - h, 28, h, i < 2 ? 'fb' : 'fa')).join(''); }
  };

  window.Figures = {
    has: (id) => !!F[id],
    el(id) { return U.h('div.fig', { html: `<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">${F[id] ? F[id]() : ''}</svg>` }); }
  };
})();
