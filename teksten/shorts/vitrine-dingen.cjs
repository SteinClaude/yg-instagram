// Voorwerpen voor de vitrines in het museum (nieuwe duo-stijl, stijl OK za 19 dec 2026). Elk voorwerp rond 0,0,
// bodem op y 70, getekend in de stijl van het duo: inktrand, schaduwkant en glans. Eigen tekenwerk.
'use strict';
const { cel, glans, I } = require('./duostijl.cjs');
const WIT = '#FFFDF7', BLAUW = '#4E8FB8', LBLAUW = '#BFE3F2', ROOD = '#D9432B', GEEL = '#F2C230', GROEN = '#4E9A4A', ORANJE = '#E8873A';
const zeshoek = (cx, cy, r) => 'M ' + Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' L ') + ' Z';
const D = {
  // sneeuw en ijs
  sneeuwvlok: () => { let g = ''; for (let i = 0; i < 6; i++) { const a = i * 60;
      g += `<g transform="rotate(${a})"><path d="M 0 0 L 0 -62 M 0 -38 L -16 -52 M 0 -38 L 16 -52 M 0 -20 L -12 -30 M 0 -20 L 12 -30" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M 0 0 L 0 -62 M 0 -38 L -16 -52 M 0 -38 L 16 -52 M 0 -20 L -12 -30 M 0 -20 L 12 -30" stroke="${LBLAUW}" stroke-width="7" stroke-linecap="round"/></g>`; }
    return `<g transform="translate(0 6)">${g}${cel(zeshoek(0, 0, 14), 0, 0, WIT, LBLAUW, 8)}</g>`; },
  ijsblok: () => cel('M -48 -10 L 8 -40 L 56 -14 L 56 46 L 0 70 L -48 46 Z', 4, 16, LBLAUW, '#8EC3DA', 12)
    + `<path d="M -48 -10 L 0 14 L 56 -14 M 0 14 L 0 70" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>` + glans('M -36 0 L -36 34', 7, 0.8) + glans('M -20 -14 L 10 -28', 5, 0.7),
  honingraat: () => [[0, 0], [-40, -23], [40, -23], [-40, 23], [40, 23], [0, -46], [0, 46]].map(([x, y]) => cel(zeshoek(x, y + 10, 24), x, y + 10, GEEL, '#C99A1C', 8)).join(''),
  want: () => cel('M -36 70 L -40 -10 Q -40 -50 -6 -52 Q 30 -52 32 -10 L 34 4 Q 56 -6 60 12 Q 62 30 36 40 L 34 70 Z', 0, 10, ROOD, '#A8301E', 12)
    + cel('M -42 44 L 40 44 L 40 70 L -42 70 Z', 0, 57, WIT, '#D9D6E2', 10) + glans('M -26 -20 L -26 24', 6, 0.5),
  sneeuwbol: () => cel('M -44 70 L -50 44 L 50 44 L 44 70 Z', 0, 57, '#8A5A34', '#6E4627', 10)
    + `<circle cx="0" cy="-4" r="54" fill="${I}"/><circle cx="0" cy="-4" r="48" fill="${LBLAUW}"/>`
    + cel('M -22 40 L -22 10 L 0 -12 L 22 10 L 22 40 Z', 0, 20, WIT, '#D9D6E2', 8)
    + [[-30, -30], [18, -36], [32, 0], [-10, -44], [-34, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${WIT}"/>`).join('') + glans('M -30 -36 Q -40 -10 -34 10', 6, 0.8),
  thermometer: () => cel('M -12 40 L -12 -60 Q -12 -74 0 -74 Q 12 -74 12 -60 L 12 40 Q 26 48 26 64 Q 26 82 0 82 Q -26 82 -26 64 Q -26 48 -12 40 Z', 0, 0, WIT, '#D9D6E2', 12)
    + `<path d="M 0 66 L 0 6" stroke="${BLAUW}" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="64" r="13" fill="${BLAUW}"/>`
    + `<path d="M 14 -50 L 24 -50 M 14 -30 L 24 -30 M 14 -10 L 24 -10 M 14 10 L 24 10" stroke="${I}" stroke-width="4"/>`,
  // badkamer en vingers
  badeend: () => cel('M -58 30 Q -60 70 0 70 Q 58 70 60 26 Q 40 34 26 20 Q 40 -4 30 -30 Q 14 -60 -14 -48 Q -36 -36 -26 -6 Q -50 0 -58 30 Z', 0, 14, GEEL, '#C99A1C', 12)
    + cel('M 26 -24 Q 54 -26 58 -14 Q 46 -4 26 -10 Z', 40, -16, ORANJE, '#B5602A', 8) + `<circle cx="6" cy="-28" r="7" fill="${I}"/><circle cx="4" cy="-31" r="2.5" fill="#FFFFFF"/>` + glans('M -40 28 Q -30 52 -4 56', 6, 0.6),
  knikkers: () => cel('M -40 -30 L 40 -30 L 46 70 L -46 70 Z', 0, 20, '#E4F1F6', '#B8CFD8', 12) + cel('M -46 -48 L 46 -48 L 46 -30 L -46 -30 Z', 0, -39, BLAUW, '#2F6F99', 10)
    + [[-20, 48, ROOD], [6, 52, BLAUW], [26, 40, GROEN], [-6, 28, GEEL], [18, 16, ROOD], [-24, 14, GROEN]].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="12" fill="${k}" stroke="${I}" stroke-width="4"/><circle cx="${x - 4}" cy="${y - 4}" r="3.5" fill="#FFFFFF"/>`).join(''),
  zeep: () => cel('M -56 14 Q -56 -10 -32 -10 L 32 -10 Q 56 -10 56 14 L 56 50 Q 56 70 32 70 L -32 70 Q -56 70 -56 50 Z', 0, 30, '#F4B6C8', '#D98AA2', 12)
    + [[-30, -30, 14], [6, -46, 18], [36, -26, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${LBLAUW}" fill-opacity="0.6" stroke="${I}" stroke-width="4"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${(r * 0.25).toFixed(1)}" fill="#FFFFFF"/>`).join('') + glans('M -40 10 L 20 10', 6, 0.6),
  handdoekje: () => cel('M -50 -50 L 50 -50 L 50 70 L -50 70 Z', 0, 10, WIT, '#D9D6E2', 12) + `<path d="M -50 30 L 50 30 M -50 44 L 50 44" stroke="${BLAUW}" stroke-width="8"/>`
    + cel('M -58 -62 L 58 -62 L 58 -46 L -58 -46 Z', 0, -54, '#8A5A34', '#6E4627', 8),
  // lucht en licht
  prisma: () => `<path d="M 34 10 L 80 -8 M 34 16 L 80 6 M 34 22 L 80 22" stroke-width="8" stroke-linecap="round" fill="none" stroke="${I}"/>`
    + `<path d="M 34 10 L 78 -8" stroke="${ROOD}" stroke-width="5"/><path d="M 34 16 L 78 6" stroke="${GEEL}" stroke-width="5"/><path d="M 34 22 L 78 22" stroke="${BLAUW}" stroke-width="5"/>`
    + `<path d="M -80 26 L -20 16" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M -80 26 L -20 16" stroke="${WIT}" stroke-width="6" stroke-linecap="round"/>`
    + cel('M 0 -56 L 56 66 L -56 66 Z', 0, 26, '#D8EEF6', '#A9CFDD', 12) + glans('M -8 -30 L -34 40', 6, 0.8),
  zon: () => [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M 0 -58 L 0 -78" transform="rotate(${i * 45})" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M 0 -58 L 0 -78" transform="rotate(${i * 45})" stroke="${GEEL}" stroke-width="7" stroke-linecap="round"/>`).join('')
    + cel('M -46 0 A 46 46 0 1 0 46 0 A 46 46 0 1 0 -46 0 Z', 0, 0, GEEL, '#C99A1C', 12) + `<circle cx="-14" cy="-14" r="10" fill="#FFFFFF" fill-opacity="0.6"/>`,
  regenboog: () => [[ROOD, 62], [ORANJE, 50], [GEEL, 38], [GROEN, 26], [BLAUW, 14]].map(([k, r]) => `<path d="M ${-r - 6} 60 A ${r + 6} ${r + 6} 0 0 1 ${r + 6} 60" fill="none" stroke="${I}" stroke-width="16"/><path d="M ${-r - 6} 60 A ${r + 6} ${r + 6} 0 0 1 ${r + 6} 60" fill="none" stroke="${k}" stroke-width="10"/>`).join('')
    + cel('M -84 70 Q -96 46 -70 40 Q -64 24 -46 32 Q -30 30 -30 50 Q -24 70 -84 70 Z', -60, 52, WIT, '#D9D6E2', 8) + cel('M 84 70 Q 96 46 70 40 Q 64 24 46 32 Q 30 30 30 50 Q 24 70 84 70 Z', 60, 52, WIT, '#D9D6E2', 8),
  mars: () => cel('M -56 0 A 56 56 0 1 0 56 0 A 56 56 0 1 0 -56 0 Z', 0, 0, '#C8552E', '#9A3E20', 12)
    + `<circle cx="-18" cy="-14" r="12" fill="#9A3E20"/><circle cx="20" cy="18" r="9" fill="#9A3E20"/><circle cx="16" cy="-26" r="6" fill="#9A3E20"/>` + glans('M -36 -30 Q -44 -6 -34 16', 7, 0.5),
  oog: () => cel('M -66 0 Q 0 -60 66 0 Q 0 60 -66 0 Z', 0, 0, WIT, '#D9D6E2', 12) + `<circle cx="0" cy="0" r="26" fill="${BLAUW}" stroke="${I}" stroke-width="5"/><circle cx="0" cy="0" r="12" fill="${I}"/><circle cx="-8" cy="-8" r="6" fill="#FFFFFF"/>`,
  wolk: () => cel('M -70 40 Q -84 10 -54 4 Q -50 -30 -14 -26 Q 6 -50 34 -30 Q 64 -34 66 0 Q 88 10 74 40 Z', 0, 6, WIT, '#C3CCD6', 12),
};
module.exports = D;
