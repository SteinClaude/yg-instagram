// YS78 — Why do we put stamps on letters?
// Nieuwe uitleg (Andries zo 20 dec 2026 ±12:45: "Goed, maak af" op proef YS77): het duo begint in het museum, de camera
// zoomt het schilderij in, het verhaal speelt in schermvullende getekende scènes met het duo erin, en terug.
// Opening met een verrassend feit: vóór 1840 betaalde de ontvanger, niet de verzender.
// Outfit: vlinderstrik (het Vraagteken) en wintermuts (Peertje), want het is januari.
// Bronnen (gelezen zo 20 dec 2026): Linda Hall Library (W.B. Ashworth Jr., 2018); UN News (2012); Brown University Library.
// Niet gezegd: 1 mei 1840; "a full day's wages"; wie de Penny Black ontwierp; Victoria niet getekend (alleen een
// eenvoudig silhouet zonder gezicht).
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, band, pop, zicht, sch, ellD } = DS;
const { lucht, kamer, tafel, kaars, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID, HUID2 } = V;
const LHL = 'Linda Hall Library', UN = 'UN News', BROWN = 'Brown University Library';
const PAPIER = '#F7EFD8', PAPIERD = '#E2D3A8', STEEN = '#C98A6A', STEEND = '#A86A4E', GROEN = '#3F7A4E';

// ---------------------------------------------------------------- onderdelen
const brief = (x, y, s = 1, r = 0, zegel = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})">`
  + cel('M -110 -70 L 110 -70 L 110 70 L -110 70 Z', 0, 0, PAPIER, PAPIERD, 10) + `<path d="M -110 -70 L 0 10 L 110 -70" fill="none" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M -60 30 L 30 30 M -60 48 L 10 48" stroke="#8A7A5A" stroke-width="6" stroke-linecap="round"/>`
  + (zegel > 0 ? `<g transform="translate(70 -36) scale(${(0.3 * Math.min(1, zegel)).toFixed(3)})">${pennyBlack(0, 0, 1)}</g>` : '') + '</g>';
const munt = (x, y, s = 1, kleur = '#C98A3A') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">` + cel(ellD(0, 0, 40, 40), 0, 0, kleur, '#9A6A2A', 8)
  + `<circle cx="0" cy="0" r="27" fill="none" stroke="#9A6A2A" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="34" fill="#6E4A1A">d</text>` + glans('M -24 -14 Q -16 -26 -4 -30', 6, 0.6) + '</g>';
// Penny Black: zwart zegeltje met tandjes en een eenvoudig profiel (geen gezicht), "ONE PENNY" onderin
const pennyBlack = (x, y, s = 1) => { let t = '';
  for (let k = -4; k <= 4; k++) t += `<circle cx="${k * 26}" cy="-130" r="10" fill="${WIT}"/><circle cx="${k * 26}" cy="130" r="10" fill="${WIT}"/>`;
  for (let k = -4; k <= 4; k++) t += `<circle cx="-112" cy="${k * 29}" r="10" fill="${WIT}"/><circle cx="112" cy="${k * 29}" r="10" fill="${WIT}"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-112" y="-130" width="224" height="260" fill="#1E1E22" stroke="${I}" stroke-width="6"/>${t}`
    + `<rect x="-88" y="-108" width="176" height="176" fill="#2E2E34" stroke="#55555E" stroke-width="4"/>`
    + `<path d="M 30 -80 Q -30 -86 -36 -30 Q -44 -10 -56 4 Q -40 10 -38 20 Q -30 40 0 46 L 0 68 L 50 68 L 46 30 Q 62 0 54 -40 Q 50 -70 30 -80 Z" fill="#8A8A94"/>`
    + `<text x="0" y="112" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="26" fill="#C9C6BC" letter-spacing="3">ONE PENNY</text></g>`; };
// gevel met deur en raam (Londen, 1830)
const gevel = (t, open = 0) => { let g = `<rect x="-200" y="380" width="${1480}" height="1280" fill="${STEEN}"/>`;
  for (let r = 0; r < 26; r++) for (let c = -1; c < 11; c++) g += `<rect x="${c * 120 + (r % 2) * 60}" y="${400 + r * 48}" width="112" height="40" fill="none" stroke="${STEEND}" stroke-width="4"/>`;
  g += cel('M 330 760 L 750 760 L 750 1580 L 330 1580 Z', 540, 1170, '#5A3A28', '#3E2618', 12);
  g += `<path d="M 330 760 Q 540 640 750 760" fill="#F4EFE4" stroke="${I}" stroke-width="10"/>`;
  g += `<g transform="translate(${360} 0) scale(${(1 - 0.7 * open).toFixed(3)} 1) translate(-360 0)">` + cel('M 360 790 L 720 790 L 720 1580 L 360 1580 Z', 540, 1180, GROEN, '#2C5A38', 10)
    + `<rect x="400" y="840" width="120" height="280" rx="8" fill="none" stroke="#2C5A38" stroke-width="10"/><rect x="560" y="840" width="120" height="280" rx="8" fill="none" stroke="#2C5A38" stroke-width="10"/>`
    + `<circle cx="660" cy="1200" r="16" fill="${GEEL}" stroke="${I}" stroke-width="5"/></g>`;
  g += `<rect x="300" y="1580" width="480" height="40" fill="#B8A47E" stroke="${I}" stroke-width="6"/><rect x="-200" y="1620" width="1480" height="400" fill="#8C8C8C"/>`;
  for (let x = -100; x < 1200; x += 140) g += `<path d="M ${x} 1640 L ${x - 60} 1940" stroke="#6E6E6E" stroke-width="6"/>`;
  g += `<path d="M 820 820 L 820 1380" stroke="${I}" stroke-width="12"/><circle cx="820" cy="800" r="40" fill="#FFE9A8" fill-opacity="${(0.5 + 0.3 * Math.sin(t * 6)).toFixed(2)}" stroke="${I}" stroke-width="8"/>`;
  return g; };

// ---------------------------------------------------------------- museumscènes
const bordje = h => `<rect x="140" y="670" width="800" height="330" fill="#F3E7C8"/>` + brief(420, 840, 1.1, -6, 1) + munt(700, 820, 1.2) + munt(780, 880, 1.0) + glinster(840, 760, 22, (h.t % 1.6) / 1.6);
const haak = h => sch(540, 835, pop(h, 0, 0.3), bordje(h)) + tag(560, 720, 'WHO PAYS?', ROOD, zicht(h, h.op('receive', 1.0), 0.2), 30);
const slot = h => { const r = klem((h.t - h.op('red', 0.6)) / 0.3);
  return `<rect x="140" y="670" width="800" height="330" fill="#F3E7C8"/>` + brief(400, 840, 1.1, -4, 1)
    + `<g transform="translate(700 835) scale(0.75)">${pennyBlack(0, 0, 1)}<g opacity="${r.toFixed(3)}"><rect x="-112" y="-130" width="224" height="260" fill="${ROOD}" fill-opacity="0.85"/></g></g>`; };

// ---------------------------------------------------------------- verhaalscènes
// 1 · de postbode belt aan; de vrouw betaalt aan de deur
const deur = h => { const o = h.zacht(klem((h.t - 0.5) / 0.6)), b = h.op('collected', 1.2);
  let g = lucht(h.t, { zon: [900, 480] }) + gevel(h.t, o);
  g += mens(830, 1720, 1.05, { t: h.t, hoofd: 'pet', hoofdKleur: ROOD, romp: ROOD, rompD: '#A8301E', knopen: true, armL: 10, armR: 80, kijk: -1, praat: h.t > 0.6 && h.t < b, uitdr: h.t > b + 0.4 ? 'grijns' : null, inHand: brief(40, 0, 0.45, -10) });
  if (o > 0.05) g += mens(520, 1600, o, { t: h.t, hoofd: 'geen', haar: '#8A5A34', romp: '#7A5CC9', rompD: '#5A3F9A', jurk: true, haarStijl: 'knot', armL: 10, armR: 70, kijk: 1, uitdr: h.t > b ? 'verbaasd' : 'blij', gebaar: h.t > b + 0.5 ? 'schouders' : null });
  for (let k = 0; k < 3; k++) { const q = klem((h.t - b - k * 0.25) / 0.5); if (q > 0) g += munt(600 + 70 * q + k * 10, 1320 - 120 * Math.sin(q * Math.PI) + 60 * q, 0.7); }
  return g + tag(540, 680, 'RECEIVER PAYS', ROOD, zicht(h, h.op('person', b + 0.5), 0.2), 36); };
// 2 · de prijs groeit met het aantal vellen en de afstand
const prijs = h => { const e = h.zacht(klem((h.t - h.op('far', 1.2)) / 1.4)), n = Math.min(3, 1 + Math.floor(klem((h.t - h.op('sheets', 0.6)) / 1.2) * 3));
  let g = lucht(h.t, { boven: '#9CCDEA', onder: '#EAF2D6' }) + `<path d="M -200 1100 Q 300 1040 600 1110 Q 900 1170 1300 1090 L 1300 2100 L -200 2100 Z" fill="#8DBF7A"/><path d="M -200 1250 Q 400 1200 1300 1270 L 1300 2100 L -200 2100 Z" fill="#74A866"/>` + V.gras(h.t, 1140, 1800, { zaad: 5 });
  g += `<path d="M 120 1700 Q 300 1400 520 1380 Q 760 1360 960 1150" fill="none" stroke="#C9B48A" stroke-width="60" stroke-linecap="round"/><path d="M 120 1700 Q 300 1400 520 1380 Q 760 1360 960 1150" fill="none" stroke="${I}" stroke-width="6" stroke-dasharray="30 26"/>`;
  for (const [x, y, m] of [[250, 1540, 1], [520, 1380, 2], [800, 1300, 3]]) g += `<g transform="translate(${x} ${y})"><path d="M -24 0 L 24 0 L 18 -70 Q 0 -86 -18 -70 Z" fill="#E4DCC8" stroke="${I}" stroke-width="5"/><text x="0" y="-26" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="28">${m}</text></g>`;
  const t = e, kx = 120 + 840 * t, ky = 1700 - 550 * t;
  g += `<g transform="translate(${f1(kx)} ${f1(ky - 60)})">` + cel('M -90 -40 L 90 -40 L 90 40 L -90 40 Z', 0, 0, ROOD, '#A8301E', 10) + `<circle cx="-60" cy="50" r="28" fill="${I}"/><circle cx="60" cy="50" r="28" fill="${I}"/><circle cx="-60" cy="50" r="12" fill="${GEEL}"/><circle cx="60" cy="50" r="12" fill="${GEEL}"/>`
    + brief(0, -70, 0.5, Math.sin(h.t * 6) * 6) + '</g>';
  for (let k = 0; k < n; k++) g += `<g transform="translate(${160 + k * 26} ${560 + k * 18}) rotate(${-8 + k * 6})">` + cel('M -80 -100 L 80 -100 L 80 100 L -80 100 Z', 0, 0, PAPIER, PAPIERD, 8) + [0, 1, 2, 3].map(r => `<path d="M -50 ${-60 + r * 34} L 50 ${-60 + r * 34}" stroke="#8A7A5A" stroke-width="5"/>`).join('') + '</g>';
  return g + bord(830, 640, `${n}d`, 'PRICE', klem((h.t - 0.3) / 0.3), { g: 110 }); };
// 3 · acht pence: de munten stapelen zich op, de vrouw schrikt
const acht = h => { const s = h.op('eight', 0.8), n = Math.max(0, Math.min(8, Math.floor((h.t - s + 0.2) / 0.12)));
  let g = kamer(h.t, { raam: [700, 600, 240, 340] }) + tafel(540, 1440, 640);
  for (let k = 0; k < n; k++) g += munt(380 + (k % 2) * 22, 1410 - k * 22, 0.9);
  g += brief(700, 1390, 0.9, 8) + kaars(860, 1434, h.t, 0.9);
  g += mens(240, 1780, 1.1, { t: h.t, hoofd: 'geen', haar: '#3A2A1E', romp: '#7A5CC9', rompD: '#5A3F9A', jurk: true, haarStijl: 'knot', armL: 60, armR: 120, kijk: 1, uitdr: n >= 8 ? 'schrik' : n >= 3 ? 'verbaasd' : 'denk', gebaar: n >= 8 ? 'handenzij' : n >= 3 ? null : 'denk' });
  return g + bord(540, 760, '8d', 'ONE LETTER', klem((h.t - s) / 0.3), { g: 130 }); };
// 4 · Rowland Hill schrijft zijn plan bij kaarslicht
const plan = h => { const p = h.op('penny', 1.5);
  let g = kamer(h.t, { muur: '#D9C8A8', muurD: '#C4B08A', raam: [720, 560, 220, 320], lucht: '#3B3F78' }) + tafel(560, 1400, 620, { kleed: null });
  g += kaars(760, 1394, h.t, 1.1);
  for (let k = 0; k < 4; k++) g += `<g transform="translate(${430 + k * 6} ${1380 - k * 5}) rotate(${-4 + k * 3})">` + cel('M -100 -20 L 100 -20 L 100 20 L -100 20 Z', 0, 0, PAPIER, PAPIERD, 6) + '</g>';
  const schrijf = klem((h.t - 0.3) / 1.6);
  g += `<path d="M 360 1340 L ${f1(360 + 180 * schrijf)} 1340" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
  g += mens(300, 1780, 1.12, { t: h.t, hoofd: 'geen', haar: '#6B4226', romp: '#2D2D36', rompD: '#1E1E24', kraag: true, armL: 20, armR: 100 + (h.t < p ? Math.sin(h.t * 14) * 6 : 0), kijk: 1, baard: false, uitdr: h.t < p ? 'denk' : 'idee', gebaar: h.t < p ? null : 'wijs' });
  return g + tag(560, 1100, '1837', I, zicht(h, h.op('1837', 0.3), 0.2), 44) + bord(540, 760, '1d', 'FLAT PRICE', klem((h.t - p) / 0.3), { g: 140 }); };
// 5 · de Penny Black klapt op de brief
const zegel = h => { const k = h.op('Penny', 1.0), q = klem((h.t - k) / 0.35);
  let g = kamer(h.t, { muur: '#E9D8B8', raam: null }) + tafel(540, 1440, 760, { kleed: '#F7F2E6' });
  g += brief(540, 1330, 2.2, 0, 0);
  const s = 1.6 - 0.9 * q, y = 600 + 620 * q;
  g += q < 1 ? `<g transform="translate(700 ${f1(y)}) rotate(${f1(20 * (1 - q))}) scale(${s.toFixed(3)})">${pennyBlack(0, 0, 0.7)}</g>` : `<g transform="translate(694 1250)">${pennyBlack(0, 0, 0.42 * 1.6)}</g>`;
  if (q >= 1) for (let j = 0; j < 4; j++) g += glinster(620 + j * 60, 1140 + (j % 2) * 30, 26, klem((h.t - k - 0.35 - j * 0.08) / 0.5));
  return g + tag(540, 820, '6 MAY 1840', I, zicht(h, h.op('May', k + 0.4), 0.2), 44); };
// 6 · drukte bij het postkantoor; brieven vliegen; twee keer zoveel
const druk = h => { let g = kamer(h.t, { muur: '#E4D2AE', raam: [760, 560, 220, 300] });
  g += cel('M -120 1300 L 1200 1300 L 1200 1420 L -120 1420 Z', 540, 1360, HOUT, HOUTD, 12) + `<rect x="-120" y="1290" width="1320" height="24" fill="${HOUTL}" stroke="${I}" stroke-width="6"/>`;
  g += `<rect x="140" y="560" width="420" height="120" rx="10" fill="${ROOD}" stroke="${I}" stroke-width="8"/><text x="350" y="640" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="62" fill="${WIT}">POST</text>`;
  for (let k = 0; k < 9; k++) { const u = ((h.t * 0.6 + k / 9) % 1), x = 100 + ((k * 211) % 900), y = 1260 - 520 * u; g += brief(x + Math.sin(u * 6 + k) * 30, y, 0.5, Math.sin(h.t * 3 + k) * 20, 1); }
  [[150, '#7A5CC9', true], [330, '#3F7A4E', false], [510, '#2D2D36', false]].forEach(([x, k, j], i) => { g += mens(x + Math.sin(h.t * 2 + i) * 6, 1700, 0.95, { t: h.t + i, hoofd: i === 2 ? 'hogehoed' : 'geen', romp: k, rompD: '#00000044', jurk: j, haarStijl: j ? 'lang' : 'kort', armL: 20, armR: 60, inHand: brief(30, 0, 0.35, 0, 1), kijk: 1, uitdr: ['grijns', 'lach', 'trots'][i], praat: i === 1, gebaar: i === 1 ? 'zwaai' : null }); });
  return g + bord(800, 800, '×2', 'BY 1841', klem((h.t - h.op('twice', 0.8)) / 0.3), { g: 130 }); };

const VR = { brief: () => brief(0, 10, 0.55, -8, 1), munt: () => munt(-14, 20, 0.9) + munt(18, -6, 0.8), zegel: () => pennyBlack(0, 0, 0.42), pen: () => `<path d="M -40 60 L 40 -60" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M 30 -50 Q 70 -110 20 -100 Q 0 -70 30 -50 Z" fill="${WIT}" stroke="${I}" stroke-width="6"/>` };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS78',
  map: '2027-01-05-YS78-postzegels',
  nummer: 'No. 78',
  onderwerp: 'STAMPS',
  pakket: {
    dag: 'dinsdag 5 januari 2027', tijd: '20:00',
    gelezen: 'zo 20 dec 2026',
    titel: 'Why do we put stamps on letters?',
    intro: 'Before stamps existed, the person who received a letter paid for it, at the door. The price depended on the number of sheets and the distance, and a single letter could easily cost 8 pence. In 1837 Rowland Hill published a plan for one flat rate: one penny. The Penny Black, the world\'s first postage stamp, was officially issued on 6 May 1840, and the number of letters sent doubled by 1841. The black design soon changed to red, because the dark ink hid the postmarks.',
    feiten: ['"Before stamps existed, the recipient of a letter paid for the delivery cost, based on a complex tariff scheme." (UN News, 2012)',
      'Rates were "based on the size of the letter (number of sheets) and the distance the letter was to travel"; a letter could "easily cost 8 pence". (Linda Hall Library)',
      'In 1837 Hill published "Post Office Reform its Importance and Practicability", proposing "a flat rate for a letter, namely one penny". (Linda Hall Library)',
      'The Penny Black was "officially issued on 6 May 1840". (UN News)',
      '"Parliament approved the Uniform Penny Post in 1840 and the annual number of sent letters doubled by 1841." (Brown University Library)',
      '"The design soon changed to red when postal workers realized the dark ink obscured cancellations." (Brown University Library)'],
    bronnen: [['Linda Hall Library, William B. Ashworth Jr., "Scientist of the Day – Rowland Hill" (December 3, 2018)', 'https://www.lindahall.org/about/news/scientist-of-the-day/rowland-hill/'],
      ['UN News, "UN postal union acquires world\'s first postage stamp issued in 1840" (February 15, 2012)', 'https://news.un.org/en/node/403502'],
      ['Brown University Library, "Thousands of Little Colored Windows: Brown University\'s Stamp Collections"', 'https://library.brown.edu/create/stamps/?p=191']],
    hashtags: '#Shorts #stamps #history #mail',
    tags: 'stamps, postage stamp, penny black, rowland hill, letters, mail, post office, 1840, history, why things are the way they are, everyday history, shorts',
    md: [['Linda Hall Library, W.B. Ashworth Jr., "Scientist of the Day – Rowland Hill" (3 dec 2018; gelezen via hulpagent zo 20 dec 2026)', 'https://www.lindahall.org/about/news/scientist-of-the-day/rowland-hill/',
      ['"the fee was collected after delivery, from the recipient". Daarom: "The postman collected the fee at the door".',
        'Tarieven "based on the size of the letter (number of sheets) and the distance the letter was to travel"; een brief kon "easily cost 8 pence". Daarom: "how many sheets, and how far" en "eight pence".',
        'In 1837 "Post Office Reform its Importance and Practicability"; "a flat rate for a letter, namely one penny". Daarom: "In 1837, Rowland Hill wrote a plan: one flat price. Just one penny."']],
      ['UN News (15 feb 2012)', 'https://news.un.org/en/node/403502',
      ['"Before stamps existed, the recipient of a letter paid for the delivery cost". Daarom de opening.', '"officially issued on 6 May 1840". Daarom: "from the sixth of May, 1840".']],
      ['Brown University Library, "Thousands of Little Colored Windows"', 'https://library.brown.edu/create/stamps/?p=191',
      ['"the annual number of sent letters doubled by 1841". Daarom: "By 1841, people sent twice as many letters!"', '"The design soon changed to red when postal workers realized the dark ink obscured cancellations." Daarom het slot.']]],
    niet: '- Niet gezegd: 1 mei 1840; dat een brief een dagloon kostte (één bron); wie de zegel ontwierp. Het profiel op de zegel is een eenvoudig silhouet zonder gezicht. Gevel, postbode, vrouw, munten, brieven, zegel, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Before 1840, you paid to receive a letter. Not to send it!', stemStart: 0.05, bron: UN, bronStart: 'receive', camera: { stoot: ['receive'] }, geluid: [[0.04, 'klap'], ['receive', 'boem', 0.55], ['send', 'tik', 0.4]],
      teken: h => haak(h) + h.kin('You paid to *receive*!', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Wait. The person getting the letter paid?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('The *receiver* paid?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Yes! The postman knocked, and collected the money right at the door.', bron: LHL, bronStart: 'collected', duoPlek: { x: 160, y: 1860, s: 0.55 }, camera: { zoom: [1.0, 1.08], midden: [600, 1300], pan: [[20, 0], [-20, 0]] }, geluid: [['knocked', 'klap', 0.5], ['collected', 'pop', 0.4], ['door', 'ding', 0.4]],
      teken: deur, tekst: h => h.kin('Pay at the *door*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'The price grew with every sheet of paper, and with every mile it travelled.', in: 'flits', bron: LHL, bronStart: 'sheet', duoPlek: { x: 300, y: 1900, s: 0.55 }, camera: { zoom: [1.06, 1.0], midden: [540, 1300], pan: [[-30, 0], [30, 0]] }, geluid: [['sheet', 'pop', 0.4], ['mile', 'whoosh', 0.45]],
      teken: prijs, tekst: h => h.kin('Sheets and *miles*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'One letter could easily cost eight pence!', in: 'zweep', bron: LHL, bronStart: 'eight', duoPlek: { x: 820, y: 1860, s: 0.6 }, camera: { zoom: [1.0, 1.08], midden: [480, 1350], stoot: ['eight'] }, geluid: [['eight', 'boem', 0.55]],
      teken: acht, tekst: h => h.kin('*Eight* pence!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'That is a lot. Who fixed it?', duoPlek: { x: 820, y: 1860, s: 0.6 }, camera: { zoom: [1.08, 1.12], midden: [700, 1500] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => acht({ ...h, t: 3, op: () => 0.5 }), tekst: h => h.kin('Who *fixed* it?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'In 1837, Rowland Hill wrote a plan. One flat price for every letter: just one penny.', in: 'flits', bron: LHL, bronStart: '1837', duoPlek: { x: 830, y: 1880, s: 0.58 }, camera: { zoom: [1.0, 1.07], midden: [480, 1300], draai: [-0.5, 0.5] }, geluid: [['1837', 'tik', 0.4], ['flat', 'pop', 0.4], ['penny', 'ding', 0.55]],
      teken: plan, tekst: h => h.kin('One price: *1 penny*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And the sender paid first, with a little sticker. The Penny Black, from the sixth of May, 1840!', in: 'zweep', bron: UN, bronStart: 'Penny', duoPlek: { x: 200, y: 1880, s: 0.58 }, camera: { zoom: [1.0, 1.06], midden: [600, 1300], stoot: ['Penny'] }, geluid: [['sticker', 'pop', 0.4], ['Penny', 'stempel', 0.6], ['1840', 'ding', 0.45]],
      teken: zegel, tekst: h => h.kin('The *Penny Black*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'People loved it. By 1841, they sent twice as many letters!', in: 'flits', bron: BROWN, bronStart: 'twice', duoPlek: { x: 830, y: 1880, s: 0.58 }, camera: { zoom: [1.0, 1.05], midden: [540, 1300], pan: [[30, 0], [-30, 0]] }, geluid: [['loved', 'stijg', 0.4], ['twice', 'ding', 0.55]],
      teken: druk, tekst: h => h.kin('*Twice* as many!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So why are stamps not black anymore?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot({ ...h, t: 0, op: () => 9 }) + h.kin('Why not *black*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Black hid the postmark! So it soon turned red. But the stamp was here to stay!', bron: BROWN, bronStart: 'postmark', camera: { zoom: [1.07, 1.0] }, geluid: [['postmark', 'tik', 0.4], ['red', 'pop', 0.45], ['stay', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Black hid the *postmark*!', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 9, 10],
  kast: { 0: [VR.brief, VR.munt], 10: [VR.zegel, VR.pen] },
  kleding: { vraag: 'strik', antwoord: 'wintermuts' },
});
