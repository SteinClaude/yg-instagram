// YS69 — Why do we put lights on Christmas trees? (kerstweek, wo 23 dec 2026)
// Gedeelde instellingen, besluiten en tekenregels: teksten/shorts/_kerst.cjs. Decors werkplaats en dorp.
// Bronnen (uitgezocht zo 6 dec 2026, zinnen nagelezen op de pagina's): Library of Congress (Wendi Maloney, 2017);
// IEEE Spectrum (Allison Marsh, 2021).
// Niet gezegd: dat Edison het zelf deed; een bedrag voor 1882 of 1903; een vast jaar waarin lampjes betaalbaar werden.
const K = require('./_kerst.cjs');
const { I, ROOD, GROEN, BLAUW, GEEL, WIT, PAPIER, klem, f1, pop, zicht, sch, label, tag, band, bonk, glinster, kruis, boompje, lampje, kaars, vuur } = K;
const LOC = 'Library of Congress', IEEE = 'IEEE Spectrum';
const RWB = [ROOD, WIT, BLAUW];

const peer = (x, y, s, aan) => `<circle cx="${f1(x)}" cy="${f1(y - 20 * s)}" r="${f1(90 * s)}" fill="${GEEL}" fill-opacity="${(0.3 * aan).toFixed(3)}"/><path d="M ${f1(x - 50 * s)} ${f1(y)} Q ${f1(x - 90 * s)} ${f1(y - 60 * s)} ${f1(x - 60 * s)} ${f1(y - 110 * s)} Q ${f1(x)} ${f1(y - 170 * s)} ${f1(x + 60 * s)} ${f1(y - 110 * s)} Q ${f1(x + 90 * s)} ${f1(y - 60 * s)} ${f1(x + 50 * s)} ${f1(y)} Z" fill="${aan > 0.5 ? '#FFF3C4' : '#EDEDED'}" stroke="${I}" stroke-width="${f1(8 * s)}"/>`
  + `<path d="M ${f1(x - 20 * s)} ${f1(y - 4 * s)} L ${f1(x - 10 * s)} ${f1(y - 60 * s)} L ${f1(x)} ${f1(y - 40 * s)} L ${f1(x + 10 * s)} ${f1(y - 60 * s)} L ${f1(x + 20 * s)} ${f1(y - 4 * s)}" fill="none" stroke="${aan > 0.5 ? '#E8822E' : '#8A8F99'}" stroke-width="${f1(6 * s)}" stroke-linejoin="round"/>`
  + `<rect x="${f1(x - 46 * s)}" y="${f1(y)}" width="${f1(92 * s)}" height="${f1(50 * s)}" rx="${f1(8 * s)}" fill="#8A8F99" stroke="${I}" stroke-width="${f1(7 * s)}"/><path d="M ${f1(x - 46 * s)} ${f1(y + 18 * s)} L ${f1(x + 46 * s)} ${f1(y + 18 * s)} M ${f1(x - 46 * s)} ${f1(y + 34 * s)} L ${f1(x + 46 * s)} ${f1(y + 34 * s)}" stroke="${I}" stroke-width="${f1(5 * s)}"/>`;
// snoer met n lampjes langs een golf
const snoer = (x1, x2, y, n, h, kleuren = RWB) => { let g = `<path d="M ${x1} ${y} ` + Array.from({ length: 8 }, (_, i) => `Q ${f1(x1 + (i + 0.5) * (x2 - x1) / 8)} ${y + (i % 2 ? -24 : 24)} ${f1(x1 + (i + 1) * (x2 - x1) / 8)} ${y}`).join(' ') + `" fill="none" stroke="${I}" stroke-width="5"/>`;
  for (let i = 0; i < n; i++) { const x = x1 + (i + 0.5) * (x2 - x1) / n; g += lampje(x, y + 6, 0.9, kleuren[i % kleuren.length], 0.5 + 0.5 * Math.abs(Math.sin(h.t * 3 + i))); } return g; };

// 1 · haak: een boom met knipperende lampjes
const haak = h => sch(540, 830, pop(h, 0, 0.3), boompje(540, 690, 0.95, { lampjes: 0.5 + 0.5 * Math.abs(Math.sin(h.t * 4)), t: h.t })) + tag(820, 700, 'LIGHTS?', ROOD, zicht(h, h.op('lights', 0.7), 0.2), 28);
// 2 · kaarsjes in de boom waren te gevaarlijk
const gevaar = h => sch(540, 830, pop(h, h.op('candles', 0.5), 0.3), boompje(540, 690, 0.95, { kaarsen: true, ballen: false, t: h.t })) + bonk(700, 760, klem((h.t - h.op('dangerous', 1.5)) / 0.4), 52) + tag(820, 1062, 'DANGEROUS', ROOD, zicht(h, h.op('dangerous', 1.5), 0.2), 28);
// 4 · echte kaarsjes op de takken: veel woningbranden
const brand = h => { const tf = h.op('fires', 2.6), q = klem((h.t - tf + 0.4) / 0.6);
  let g = boompje(420, 690, 0.95, { kaarsen: true, ballen: false, t: h.t });
  if (q > 0) g += sch(700, 940, q, vuur(700, 960, 1.4, h.t) + vuur(620, 960, 0.8, h.t + 1));
  return g + tag(780, 700, 'HOME FIRES', ROOD, zicht(h, tf, 0.2), 28) + tag(300, 1062, 'REAL CANDLES', I, zicht(h, h.op('real', 0.8), 0.2), 26); };
// 5 · 1882: Edward Johnson, vriend en partner van Edison, probeert elektrische lampjes
const peertje = h => sch(540, 860, pop(h, h.op('electric', 2.4), 0.3), peer(540, 900, 1.15, klem((h.t - h.op('bulbs', 2.8)) / 0.3))) + tag(270, 700, '1882', I, zicht(h, h.op('1882', 0.4), 0.2), 32) + tag(540, 1062, "EDISON'S PARTNER", I, zicht(h, h.op('partner', 1.4), 0.2), 26);
// 6 · tachtig rode, witte en blauwe lampjes, met de hand bedraad
const tachtig = h => { const n = Math.round(80 * klem((h.t - 0.3) / 1.8)), rij = 20; let g = '';
  for (let r = 0; r < 4; r++) { const k = Math.max(0, Math.min(rij, n - r * rij)); if (k) g += snoer(180, 180 + 36 * k, 728 + r * 76, k, h); }
  return g + tag(820, 700, `${n} BULBS`, ROOD, zicht(h, 0.3, 0.2), 28); };
// 8 · de boom stond op een draaiende kist
const draai = h => { const sx = Math.cos(h.t * 3);
  let g = `<g transform="translate(540 0) scale(${sx.toFixed(3)} 1) translate(-540 0)">${boompje(540, 690, 0.85, { lampjes: 1, ballen: false, t: h.t })}</g>`;
  g += `<rect x="440" y="950" width="200" height="40" rx="8" fill="#8A5A34" stroke="${I}" stroke-width="6"/>`;
  g += band(`M 680 760 Q 740 820 690 900`, 8, I) + `<path d="M 676 910 L 700 880 L 712 912 Z" fill="${I}"/>`;
  return g + tag(820, 1062, 'IT SPUN!', ROOD, zicht(h, h.op('spin', 1.8), 0.2), 30); };
// 10 · 1903: kant-en-klare sets te koop, maar duur
const sets = h => { let g = sch(450, 850, pop(h, h.op('ready', 1.0), 0.3), `<rect x="290" y="760" width="320" height="200" rx="10" fill="${ROOD}" stroke="${I}" stroke-width="7"/><rect x="310" y="780" width="280" height="160" rx="6" fill="${PAPIER}" stroke="${I}" stroke-width="5"/>` + snoer(330, 570, 850, 6, h));
  g += sch(740, 850, pop(h, h.op('expensive', 2.6), 0.3), `<path d="M 660 800 L 800 800 L 840 850 L 800 900 L 660 900 Z" fill="${GEEL}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/><circle cx="810" cy="850" r="10" fill="${PAPIER}" stroke="${I}" stroke-width="4"/>` + label(730, 868, '$$$', I, 1, 44));
  return g + tag(270, 700, '1903', I, zicht(h, h.op('1903', 0.6), 0.2), 32) + tag(760, 1062, 'EXPENSIVE', ROOD, zicht(h, h.op('expensive', 2.6), 0.2), 28); };
// 11 · bijna veertig jaar voordat het een traditie was
const veertig = h => { const u = h.zacht(klem((h.t - 0.4) / 1.6));
  let g = band('M 200 860 L 880 860', 10) + label(230, 940, '1882', I, 1, 32) + `<rect x="230" y="830" width="${f1(560 * u)}" height="60" rx="12" fill="${GEEL}" fill-opacity="0.8" stroke="${I}" stroke-width="6"/>`;
  g += lampje(230, 790, 1.2, ROOD, 1) + (u > 0.95 ? sch(800, 790, pop(h, 2.2, 0.3), `<g transform="translate(800 690) scale(0.42)">${boompje(0, 0, 1, { lampjes: 1, t: h.t })}</g>`) : '');
  return g + tag(520, 1062, 'ALMOST 40 YEARS', I, zicht(h, h.op('forty', 1.2), 0.2), 28); };
// 12 · slot
const slot = h => sch(540, 830, pop(h, 0.1, 0.3), boompje(540, 690, 0.95, { lampjes: 0.5 + 0.5 * Math.abs(Math.sin(h.t * 4)), t: h.t })) + kruis(260, 830, 40, klem((h.t - h.op('candles', 1.8)) / 0.4)) + kaars(260, 810, 1.2, h.t) + glinster(820, 780, 24, klem((h.t - h.op('dangerous', 2.6)) / 0.3));

module.exports = {
  ...K.basis('YS69', '2026-12-23-YS69-kerstlampjes', 'No. 69', 'TREE LIGHTS'),
  pakket: {
    dag: 'woensdag 23 december 2026', tijd: '20:00',
    gelezen: 'zo 6 dec 2026',
    titel: 'Why do we put lights on Christmas trees?',
    intro: 'Christmas trees used to be lit with real candles. That practice was dangerous and led to many home fires. In 1882, Edward H. Johnson, Thomas Edison\'s friend and partner, hand-wired 80 red, white and blue light bulbs and wound them around his Christmas tree, which he mounted on a revolving box. In 1903, General Electric began to offer preassembled kits of Christmas lights, but it would take almost 40 years for electric Christmas lights to become a tradition.',
    feiten: ['Candles on trees: "This practice was dangerous, and led to many home fires." (Library of Congress)',
      '"In 1882, Edward H. Johnson, Edison\'s friend and partner, put together the very first string of electric lights" (Library of Congress)',
      '"He hand-wired 80 red, white and blue light bulbs and wound them around his Christmas tree." (Library of Congress)',
      '"he mounted the tree on a revolving box" (IEEE Spectrum)',
      '"In 1903, General Electric began to offer preassembled kits of stringed Christmas lights." (Library of Congress); IEEE Spectrum on how costly the first sets were.',
      '"But it would take almost 40 years for electric Christmas lights to become a tradition." (Library of Congress)'],
    bronnen: [['Library of Congress, Wendi Maloney, "Trending: Who Invented Electric Christmas Lights?" (December 19, 2017)', 'https://blogs.loc.gov/loc/2017/12/trending-who-invented-electric-christmas-lights/'],
      ['IEEE Spectrum, Allison Marsh, "The History of Electric Christmas Lights" (December 3, 2021)', 'https://spectrum.ieee.org/history-electric-christmas-lights']],
    hashtags: '#Shorts #christmas #christmaslights #history',
    tags: 'why do we put lights on christmas trees, christmas lights, christmas tree lights, edward johnson, edison, 1882, candles, christmas history, why things are the way they are, shorts',
    md: [['Library of Congress, Wendi Maloney (19 dec 2017; gelezen 6 dec 2026)', 'https://blogs.loc.gov/loc/2017/12/trending-who-invented-electric-christmas-lights/',
      ['"This practice was dangerous, and led to many home fires." Daarom: "candles on trees were too dangerous" en "That led to many home fires."',
        '"In 1882, Edward H. Johnson, Edison\'s friend and partner, put together the very first string of electric lights" Daarom: "Edison\'s friend and partner Edward Johnson".',
        '"He hand-wired 80 red, white and blue light bulbs and wound them around his Christmas tree." Daarom: "eighty red, white and blue bulbs".',
        '"In 1903, General Electric began to offer preassembled kits of stringed Christmas lights." Daarom: "In 1903, ready-made sets went on sale".',
        '"But it would take almost 40 years for electric Christmas lights to become a tradition." Daarom: "almost forty years".']],
      ['IEEE Spectrum, Allison Marsh (3 dec 2021; gelezen 6 dec 2026)', 'https://spectrum.ieee.org/history-electric-christmas-lights',
      ['"Johnson opted for red, white, and blue bulbs, and he mounted the tree on a revolving box" Daarom: "he put the tree on a box that made it spin".',
        '"In 1903, GE rocked the home-decorating world by introducing the first strings of prewired light sockets." De bron noemt ook hoe duur de eerste sets waren; daarom "but they were expensive" (zonder bedrag).']]],
    niet: '- Niet gezegd: dat Edison de lampjes zelf in een boom hing; een bedrag voor 1882 of 1903 (bronnen verschillen); een vast jaar waarin lampjes betaalbaar werden. Bomen, kaarsjes, vuur, lamp, snoer, doos, prijskaartje, decors en figuren zijn eigen tekenwerk; de tijdbalk is geen meting.',
  },
  scenes: [
    { wie: 'vraag', decor: 'werkplaats', duur: 1.0, stem: 'Why do we put lights on Christmas trees?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['lights', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('Why tree *lights*?', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: 'Because candles on trees were too dangerous!', bron: LOC, bronStart: 'candles', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['dangerous'] }, geluid: [[0.1, 'whoosh', 0.35], ['candles', 'pop', 0.45], ['dangerous', 'boem', 0.55]],
      teken: h => gevaar(h) + h.kin('Candles were *dangerous*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'werkplaats', shot: 'dichtbij', duur: 1.0, stem: 'Candles? On a tree?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Candles* on a tree?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: 'Yes! People put real candles on the branches. That led to many home fires.', in: 'zweep', bron: LOC, bronStart: 'real', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['fires'] }, geluid: [[0.2, 'whoosh', 0.4], ['real', 'pop', 0.45], ['fires', 'boem', 0.55]],
      teken: h => brand(h) + h.kin('Many home *fires*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: "Then in 1882, Edison's friend and partner Edward Johnson tried electric bulbs.", bron: LOC, bronStart: '1882', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['1882', 'tik', 0.45], ['electric', 'ding', 0.5]],
      teken: h => peertje(h) + h.kin('*Electric* bulbs!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: 'He hand-wired eighty red, white and blue bulbs!', pose: { antwoord: 'verbaasd' }, bron: LOC, bronStart: 'eighty', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['eighty'] }, geluid: [['eighty', 'boem', 0.5], ['blue', 'ding', 0.45]],
      teken: h => tachtig(h) + h.kin('*80* bulbs!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'werkplaats', shot: 'dichtbij', duur: 1.0, stem: 'Eighty bulbs? In 1882?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('In *1882*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: 'And he put the tree on a box that made it spin!', in: 'zweep', bron: IEEE, bronStart: 'box', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['spin', 'stijg', 0.5]],
      teken: h => draai(h) + h.kin('It *spun*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'werkplaats', shot: 'dichtbij', duur: 1.0, stem: 'So everyone got electric lights?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Everyone*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: 'Not yet! In 1903, ready-made sets went on sale, but they were expensive.', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: LOC, bronStart: '1903', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['expensive'] }, geluid: [[0.2, 'whoosh', 0.4], ['ready', 'pop', 0.45], ['expensive', 'boem', 0.55]],
      teken: h => sets(h) + h.kin('Too *expensive*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: 'It took almost forty years for electric lights to become a tradition.', bron: LOC, bronStart: 'forty', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['forty', 'tik', 0.45], ['tradition', 'ding', 0.5]],
      teken: h => veertig(h) + h.kin('Almost *40* years.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'So we have tree lights because candles were too dangerous!', in: 'zweep', bron: LOC, bronStart: 'candles', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['dangerous', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Candles were *dangerous*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
  ],
};
