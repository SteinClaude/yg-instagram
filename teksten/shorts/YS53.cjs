// YS53 — Why are carrots orange?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Gemaakt na "Ja, maak ze" (Andries za 28 nov 2026 ±22:12).
// Bronnen (uitgezocht za 28 nov 2026, docs/bronnen-voorraad.md): P.W. Simon, "Simon: Carrot Facts", USDA ARS (2020);
// USDA ARS publicatierecord (Simon 2023); Coe e.a., Nature Plants (2023); Live Science (2020), alleen voor de legende.
// Niet gezegd: de legende van Willem van Oranje als feit, "alle wortels waren paars", "5000 jaar geleden", nachtzicht.
const US = 'USDA ARS';
const NP = 'Nature Plants';
const LS = 'Live Science';

const I = '#16161A', KRIJT = '#F4F1E6', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#5FA35A', BLAUW = '#4E8FB8', GRIJS = '#6E7179';
const ORANJE = '#EE8A2A', PAARS = '#7B3F8C', GEELW = '#E9C23B', BLAD = '#4E9A45';
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).
const meng = (a, b, u) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * u).toString(16).padStart(2, '0')).join(''); };

// Wortel, midden op (x, y), punt naar beneden; hoogte ±230 bij s = 1
const wortel = (x, y, s = 1, kleur = ORANJE, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">`
  + `<path d="M -14 -78 C -26 -110 -40 -128 -30 -140 C -18 -132 -10 -112 -6 -82 Z" fill="${BLAD}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`
  + `<path d="M 0 -80 C -2 -118 4 -142 14 -152 C 22 -138 14 -110 6 -80 Z" fill="${BLAD}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`
  + `<path d="M 12 -78 C 26 -104 42 -118 50 -112 C 46 -96 30 -84 18 -74 Z" fill="${BLAD}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`
  + `<path d="M -30 -76 C -34 -20 -12 60 0 112 C 12 60 34 -20 30 -76 Q 0 -90 -30 -76 Z" fill="${kleur}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M -22 -30 L -6 -26 M 8 0 L 22 -4 M -16 30 L -4 34 M 4 62 L 14 58" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round" stroke-opacity="0.35"/></g>`;
// Molen (Nederland)
const molen = (x, y, s = 1, hoek = 0) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M -50 0 L -36 -150 L 36 -150 L 50 0 Z" fill="#B98A5E" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M -42 -150 L 0 -190 L 42 -150 Z" fill="#7A4E36" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
  + `<rect x="-14" y="-40" width="28" height="40" rx="12" fill="#5A3A28" stroke="${I}" stroke-width="4"/>`
  + `<g transform="translate(0 -150) rotate(${hoek.toFixed(1)})">` + [0, 90, 180, 270].map(a => `<g transform="rotate(${a})"><rect x="-10" y="-120" width="20" height="112" fill="#F4EEDC" stroke="${I}" stroke-width="4"/><path d="M -10 -110 L 10 -110 M -10 -80 L 10 -80 M -10 -50 L 10 -50" stroke="${I}" stroke-width="2" stroke-opacity="0.5"/></g>`).join('')
  + `<circle r="10" fill="${I}"/></g></g>`;
// Kroon met vraagteken (de legende)
const kroon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M -80 30 L -90 -50 L -45 -10 L 0 -70 L 45 -10 L 90 -50 L 80 30 Z" fill="${ORANJE}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
  + `<rect x="-82" y="30" width="164" height="26" rx="6" fill="${ORANJE}" stroke="${I}" stroke-width="6"/></g>`;
// Stempel
const stempel = (x, y, tekst, op, hoek = -8) => `<g transform="translate(${x} ${y}) rotate(${hoek})" opacity="${op}"><rect x="-190" y="-42" width="380" height="84" rx="10" fill="none" stroke="${ROOD}" stroke-width="8"/>`
  + `<text x="0" y="16" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="46" fill="${ROOD}" letter-spacing="3">${tekst}</text></g>`;
// Molecuul (eenvoudige ketting van zeshoeken)
const ring = (x, y, r, kleur) => { let d = ''; for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; d += `${k ? 'L' : 'M'} ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)} `; }
  return `<path d="${d}Z" fill="none" stroke="${kleur}" stroke-width="7" stroke-linejoin="round"/>`; };
const molecuul = (x, y, n, kleur) => { let s = ring(x - 170, y, 34, kleur) + ring(x + 170, y, 34, kleur);
  if (n < 0.02) return s;
  let d = `M ${x - 136} ${y}`; for (let k = 1; k <= 8; k++) d += ` L ${(x - 136 + k * 34).toFixed(0)} ${y + (k % 2 ? -16 : 16)}`;
  return s + `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="7" stroke-linejoin="round" stroke-dasharray="${(272 * n).toFixed(0)} 400"/>`; };
// Wereldbol met een stip (Centraal-Azië)
const bol = (x, y, s = 1, stip = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="90" fill="#8EC3E0" stroke="${I}" stroke-width="6"/>`
  + `<path d="M -60 -40 C -20 -70 30 -60 60 -30 C 70 0 40 10 20 0 C 0 -10 -20 10 -40 0 C -60 -10 -70 -20 -60 -40 Z" fill="#9CC07A" stroke="${I}" stroke-width="4"/>`
  + `<path d="M -30 30 C 0 20 30 40 20 60 C 0 70 -30 60 -30 30 Z" fill="#9CC07A" stroke="${I}" stroke-width="4"/>`
  + (stip > 0 ? `<circle cx="30" cy="-30" r="${(14 * stip).toFixed(1)}" fill="${ROOD}" stroke="${I}" stroke-width="4"/>` : '') + `</g>`;

// Scène 1 (kamer): een oranje wortel
const vraag1 = h => sch(540, 880, pop(h, 0, 0.35), wortel(540, 880, 1.05, ORANJE, 0));
// Scène 2 (atelier): de oranje wortel wordt paars en geel
const nietOranje = h => { const u = h.zacht(h.klem((h.t - h.op('weren', 1.6)) / 0.6));
  return sch(700, 890, pop(h, 0, 0.35), wortel(700, 890, 1.0, meng(ORANJE, PAARS, u), 0))
    + label(340, 880, 'NOT ORANGE?', ROOD, zicht(h, h.op('weren', 1.6)), 36); };
// Scène 3 (atelier): Centraal-Azië, paars en geel
const azie = h => { const a = pop(h, h.op('Central', 1.0)), b = pop(h, h.op('purple', 2.4)), c = pop(h, h.op('yellow', 2.8));
  return sch(280, 860, pop(h, 0, 0.35), bol(280, 860, 0.85, a)) + label(280, 978, 'CENTRAL ASIA', I, Math.min(1, a).toFixed(3), 28)
    + (b > 0 ? sch(640, 860, b, wortel(640, 860, 0.8, PAARS, -10)) : '') + (c > 0 ? sch(820, 860, c, wortel(820, 860, 0.8, GEELW, 10)) : '')
    + label(730, 978, '1000+ YEARS AGO', I, zicht(h, h.op('thousand', 0.6)), 26); };
// Scène 5 (klas): 500 jaar geleden, geel wordt oranje, met een molen
const kweek = h => { const q = pop(h, 0, 0.35), m = pop(h, h.op('Western', 1.4)), u = h.zacht(h.klem((h.t - h.op('bred', 2.2)) / 0.8));
  return (m > 0 ? sch(270, 970, m, molen(270, 970, 0.85, h.t * 40)) : '')
    + sch(640, 880, q, wortel(640, 880, 0.85, GEELW, -8)) + `<path d="M 700 880 L 760 880" stroke="${KRIJT}" stroke-width="8" stroke-linecap="round" stroke-opacity="${Math.min(1, u * 2).toFixed(3)}"/>`
    + (u > 0 ? sch(840, 880, u, wortel(840, 880, 0.85, ORANJE, 8)) : '')
    + label(700, 770, '~500 YEARS AGO', GEEL, zicht(h, h.op('500', 0.3)), 34); };
// Scène 7 (plein): de legende van Oranje, geen bewijs
const legende = h => { const q = pop(h, 0, 0.35), s = h.klem((h.t - h.op('evidence', 2.0)) / 0.2);
  return sch(540, 875, q, kroon(540, 875, 1.0)) + label(540, 770, 'LEGEND', I, zicht(h, h.op('legend', 0.8)), 34)
    + (s > 0 ? stempel(540, 960, 'NO EVIDENCE', s.toFixed(3)) : ''); };
// Scène 9 (kamer): caroteen en vitamine A
const caroteen = h => { const n = h.zacht(h.klem((h.t - h.op('carotene', 0.6)) / 0.8)), a = pop(h, h.op('vitamin', 2.0));
  return molecuul(540, 830, n, ORANJE) + label(540, 900, 'CAROTENE', ORANJE, zicht(h, h.op('carotene', 0.6)), 40)
    + (a > 0 ? sch(540, 975, a, label(540, 990, 'VITAMIN A', GROEN, '1', 40)) : ''); };
// Scène 10 (kamer): slot: een metamorfose van 500 jaar
const slot = h => { const q = pop(h, 0, 0.35), m = pop(h, h.op('makeover', 1.6));
  return sch(420, 880, q, wortel(420, 880, 1.0, ORANJE, -6))
    + (m > 0 ? sch(760, 880, m, `<g>${[0, 1, 2, 3].map(k => `<path d="M ${760 + [-60, 60, -30, 40][k]} ${860 + [-40, -30, 50, 40][k]} l 8 18 l 18 8 l -18 8 l -8 18 l -8 -18 l -18 -8 l 18 -8 Z" fill="${GEEL}" stroke="${I}" stroke-width="3"/>`).join('')}</g>`)
      + label(760, 990, '500-YEAR MAKEOVER', ORANJE, Math.min(1, m).toFixed(3), 28) : ''); };

module.exports = {
  code: 'YS53',
  versie: 2,
  vorm: 3,
  lus: 0.5,
  stijl: 3,   // stijl OK: Andries za 14 nov 2026 ±20:43, "stijl OK stijl 3"
  watermerk: true,   // Andries zo 15 nov 2026 ±12:50 en ±13:26: "A, onder het kaartje"
  stemPlafond: 1500,   // ElevenLabs staat sinds 25 nov op Creator (ruim tegoed)
  stem: { stem: 'am_fenrir', tempo: 1.1 },
  // Stemmen van ElevenLabs, gekozen door Andries (za 14 nov 2026 ±20:02: "vraag tegen laura, peertje liam")
  stemmen: { vraag: { dienst: 'elevenlabs', stem: 'FGY2WhTYpPnrIDTdsKH5', naam: 'Laura', tempo: 1.12 }, antwoord: { dienst: 'elevenlabs', stem: 'TX3LPaxmHKxFdv7VOQHJ', naam: 'Liam', tempo: 1.12 } },
  duo: { vloer: 1590, vraag: { code: 'A', x: 285, spiegel: false, fase: 0.4 }, antwoord: { code: 'D', x: 785, spiegel: true, fase: 1.9 } },
  map: '2026-12-05-YS53-wortels',
  nummer: 'No. 53',
  onderwerp: 'CARROTS',
  pakket: {
    dag: 'zaterdag 5 december 2026', tijd: '20:00',
    gelezen: 'za 28 nov 2026',
    titel: 'Why are carrots orange?',
    intro: 'The first carrots were not orange at all. Over a thousand years ago, carrots in Central Asia were purple and yellow. Orange carrots were bred much later, about 500 years ago, probably in Western Europe.',
    feiten: ['"yellow and purple were the original colors of carrots in Central Asia (especially Afghanistan) over 1000 years ago". (USDA Agricultural Research Service)',
      'The "orange carrot was selected during the Renaissance period, probably in western Europe", from yellow carrots, with support for "a Dutch (or perhaps Belgian) origin". (Nature Plants, 2023)',
      'The story that the Dutch bred orange carrots for their royal family, the House of Orange, is a legend: there is "no documentary evidence". (Live Science, quoting the World Carrot Museum)',
      '"Carrots are orange because they accumulate of alpha- and beta-carotene, which are converted to vitamin A when we eat orange carrots." (USDA Agricultural Research Service)'],
    bronnen: [['P.W. Simon, "Simon: Carrot Facts", USDA Agricultural Research Service (last modified August 17, 2020)', 'https://www.ars.usda.gov/midwest-area/madison-wi/vegetable-crops-research/docs/simon-carrot-facts/'],
      ['USDA Agricultural Research Service, publication record (P.W. Simon, 2023)', 'https://www.ars.usda.gov/research/publications/publication/?seqNo115=404907'],
      ['Coe et al., "Population genomics identifies genetic signatures of carrot domestication and improvement and uncovers the origin of high-carotenoid orange carrots", Nature Plants (September 28, 2023)', 'https://www.nature.com/articles/s41477-023-01526-6'],
      ['Benjamin Plackett, "Are carrots orange because of a Dutch revolutionary?", Live Science (September 5, 2020)', 'https://www.livescience.com/why-are-carrots-orange.html']],
    hashtags: '#Shorts #carrots #history #everydaythings',
    tags: 'carrots, why are carrots orange, orange carrots, purple carrots, carrot history, carotene, vitamin a, house of orange, food history, everyday things, why things are the way they are, shorts',
    md: [['P.W. Simon, "Simon: Carrot Facts", USDA ARS (bijgewerkt 17 aug 2020)', 'https://www.ars.usda.gov/midwest-area/madison-wi/vegetable-crops-research/docs/simon-carrot-facts/',
      ['"Carrots originated in Afghanistan and possibly northern Iran and Pakistan."', '"Vitamin A is synthesized in the human metabolism by the breakdown of carotenes, the orange pigments in carrot roots."']],
      ['USDA ARS, publicatierecord (Simon 2023) en record 382685', 'https://www.ars.usda.gov/research/publications/publication/?seqNo115=404907',
      ['"yellow and purple were the original colors of carrots in Central Asia (especially Afghanistan) over 1000 years ago".', 'Oranje wortels "were only first described around 500 years ago."', '"Carrots are orange because they accumulate of alpha- and beta-carotene, which are converted to vitamin A when we eat orange carrots." (record 382685)']],
      ['Coe e.a., Nature Plants 9 (28 sep 2023), open access', 'https://www.nature.com/articles/s41477-023-01526-6',
      ['"orange carrot was selected during the Renaissance period, probably in western Europe."', 'Gele wortels uit Nederland als voorouders: steun voor "a Dutch (or perhaps Belgian) origin of Western orange carrots that were selected from yellow domesticated carrots".']],
      ['Benjamin Plackett, Live Science (5 sep 2020)', 'https://www.livescience.com/why-are-carrots-orange.html',
      ['Over de legende van Willem van Oranje: "no documentary evidence that the Dutch invented orange carrots to honor their royal family" (de conservator van het World Carrot Museum).']]],
    niet: '- Niet gezegd: dat de Nederlanders oranje wortels kweekten ter ere van het Huis van Oranje (een legende zonder bewijs; zo staat het ook in de video), "alle wortels waren paars" (er waren ook gele), "5000 jaar geleden", "oranje wortels bij de Romeinen", wortels en nachtzicht, en een precies jaartal (de bronnen verschillen). "About 500 years ago" volgt "first described around 500 years ago" (USDA ARS) en "the Renaissance period" (Nature Plants). Wortels, wereldbol, molen, kroon, molecuul, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'kamer', duur: 2.0, stem: 'Why are carrots orange?', stemStart: 0.05, camera: { zoom: [1, 1.05], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.7], ['orange', 'pop', 0.5]],
      teken: h => vraag1(h) + h.kin('Why are carrots *orange*?', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'atelier', duur: 3.4, stem: 'Because people made them that way! The first carrots weren\'t orange at all.', in: 'zweep', bron: US, bronStart: 'first', camera: { zoom: [1, 1.05] }, geluid: [['people', 'klap', 0.4], ['weren', 'whoosh', 0.4]],
      teken: h => nietOranje(h) + h.kin('They weren\'t *orange*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'atelier', duur: 3.6, stem: 'Over a thousand years ago, carrots in Central Asia were purple and yellow.', bron: US, bronStart: 'thousand', camera: { zoom: [1.02, 1.06] }, geluid: [['Central', 'tik', 0.5], ['purple', 'pop', 0.5], ['yellow', 'pop', 0.5]],
      teken: h => azie(h) + h.kin('*Purple* and *yellow*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'atelier', shot: 'dichtbij', duur: 1.6, stem: 'So who made them orange?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Who made them *orange*?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 4.4, stem: 'About 500 years ago, growers in Western Europe bred orange ones, probably from Dutch yellow carrots.', in: 'zweep', bron: NP, bronStart: '500', camera: { zoom: [1, 1.05] }, geluid: [['500', 'tik', 0.5], ['bred', 'whoosh', 0.4], ['Dutch', 'pop', 0.5]],
      teken: h => kweek(h) + h.kin('Bred *orange*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'klas', shot: 'dichtbij', duur: 2.0, stem: 'To honor the Dutch royal family, the House of Orange?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('For the House of *Orange*?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'plein', duur: 3.2, stem: 'That\'s a famous legend, but there\'s no evidence for it!', in: 'zweep', bron: LS, bronStart: 'legend', camera: { zoom: [1.02, 1.06] }, geluid: [['legend', 'ding', 0.4], ['evidence', 'klap', 0.6]],
      teken: h => legende(h) + h.kin('Just a *legend*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'kamer', shot: 'dichtbij', duur: 1.6, stem: 'Then what makes them orange?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('What makes them *orange*?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kamer', duur: 3.4, stem: 'A pigment called carotene. Your body turns it into vitamin A.', in: 'zweep', bron: US, bronStart: 'carotene', camera: { zoom: [1, 1.05] }, geluid: [['carotene', 'pop', 0.5], ['vitamin', 'ding', 0.5]],
      teken: h => caroteen(h) + h.kin('A pigment: *carotene*.', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kamer', duur: 3.0, stem: 'So your orange carrot is a 500-year-old makeover!', pose: { antwoord: 'verbaasd' }, bron: NP, bronStart: 'orange', camera: { zoom: [1.03, 1.0] }, geluid: [['makeover', 'stijg', 0.4], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('A 500-year *makeover*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
  ],
};
