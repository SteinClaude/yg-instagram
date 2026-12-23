// YS85 — Why is a golf hole 4.25 inches wide?
// Format A "Waarom is dit zo?" (MANON-7): eerste beeld = de hole met vlag groot, de vraag erboven.
// Outfit: strik (het Vraagteken) en kapiteinspet (Peertje).
// Bronnen (gelezen di 22 dec 2026 via hulpagent): Golf Monthly (Roderick Easdale, 27 aug 2024); The Society of Golf
// Historians, nieuwsbrief #85 (Connor Lewis, 26 aug 2025).
// Voorzichtig: de afvoerpijp is een overlevering ("thought to be", "believed"); daarom "the story goes".
// Niet gezegd: de naam van de smid (Gay of Gray verschilt per bron); andere jaren voor de regel van de R&A (1893, 1894).
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const opener = require('./opener-a.cjs');
const { cel, glans, I, f1, klem, tag, pop, zicht, sch, ellD } = DS;
const { lucht, gras, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID2, HUID3 } = V;
const GM = 'Golf Monthly', SGH = 'Society of Golf Historians';
const GROEN = '#6FAE4E', GROEND = '#4E8A36', PIJP = '#9A8A7A', PIJPD = '#6E6052', VUUR = '#F28A2E', IJZER = '#5E646E';

// ---------------------------------------------------------------- onderdelen
const vlag = (x, y, h, t, kleur = ROOD) => `<path d="M ${x} ${y} L ${x} ${y - h}" stroke="${I}" stroke-width="14"/><path d="M ${x} ${y} L ${x} ${y - h}" stroke="${WIT}" stroke-width="7"/>`
  + `<path d="M ${x} ${y - h} Q ${f1(x + 60)} ${f1(y - h + 10 + Math.sin(t * 4) * 8)} ${x + 120} ${f1(y - h + 30 + Math.sin(t * 4 + 1) * 6)} Q ${f1(x + 60)} ${f1(y - h + 50)} ${x} ${y - h + 70} Z" fill="${kleur}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`;
const gat = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * 0.32)}" fill="${I}"/><ellipse cx="${x}" cy="${f1(y + r * 0.08)}" rx="${f1(r * 0.86)}" ry="${f1(r * 0.24)}" fill="#2A2A30"/>`;
const golfbal = (x, y, r) => cel(ellD(x, y, r, r), x, y, WIT, '#C9CED6', 8) + [[-0.3, -0.2], [0.2, -0.3], [0.1, 0.2], [-0.25, 0.25], [0.35, 0.05]].map(([a, b]) => `<circle cx="${f1(x + a * r)}" cy="${f1(y + b * r)}" r="${f1(r * 0.09)}" fill="#C9CED6"/>`).join('');
const hole = h => cel(ellD(0, 200, 420, 150), 0, 200, GROEN, GROEND, 14) + gat(40, 200, 150) + vlag(80, 190, 560, h.t) + golfbal(-230, 230, 46)
  + `<path d="M -110 330 L 190 330" stroke="${ROOD}" stroke-width="8"/><path d="M -110 310 L -110 350 M 190 310 L 190 350" stroke="${ROOD}" stroke-width="8"/>`;
const pijp = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">` + cel('M -60 -160 L 60 -160 L 60 160 L -60 160 Z', 0, 0, PIJP, PIJPD, 10)
  + `<ellipse cx="0" cy="-160" rx="60" ry="20" fill="#3A332C" stroke="${I}" stroke-width="8"/><path d="M -60 -60 L 60 -60 M -60 60 L 60 60" stroke="${PIJPD}" stroke-width="6"/>` + glans('M -36 -130 L -36 140', 8, 0.4) + '</g>';
// een veld van de Schotse kust: duinen, zee, gras
const links = (t, { zee = true } = {}) => { let g = lucht(t, { boven: '#8EC5E8', onder: '#E6F0EC', zon: [880, 560] });
  if (zee) g += `<rect x="-200" y="980" width="1480" height="160" fill="#5A9AC8"/>` + [0, 1, 2].map(k => `<path d="M ${-200 + k * 40} ${1010 + k * 40} q 60 -16 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.6" transform="translate(${f1(Math.sin(t + k) * 20)} 0)"/>`).join('');
  g += `<path d="M -200 1140 Q 100 1060 400 1120 Q 700 1180 1000 1100 Q 1150 1070 1280 1110 L 1280 2200 L -200 2200 Z" fill="${GROEN}" stroke="${I}" stroke-width="8"/>`;
  return g + gras(t, 1200, 1900, { kleur: GROEND, bloem: false }); };
const golfer = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'pet', hoofdKleur: '#7A5A3A', romp: '#C9A06A', streep: '#8E6A3A', been: '#5A4A3A', ...o });
const smid = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'geen', romp: '#8A7A6A', been: '#3A3A42', huid: HUID2, haar: '#3A2A1E', baard: '#3A2A1E', schort: '#5A3A22', ...o });
const smederij = t => { let g = `<rect x="-200" y="-200" width="1480" height="2400" fill="#5A4436"/>`;
  for (let r = 0; r < 26; r++) for (let c = -1; c < 10; c++) g += `<rect x="${c * 140 + (r % 2) * 70}" y="${r * 70}" width="132" height="62" fill="none" stroke="#3E2E24" stroke-width="4" opacity="0.6"/>`;
  g += cel('M 700 1100 L 1100 1100 L 1100 1500 L 700 1500 Z', 900, 1300, '#6E5A4A', '#4A3A2E', 12);
  for (let k = 0; k < 5; k++) { const fl = 40 + Math.sin(t * 9 + k * 1.7) * 20; g += `<path d="M ${760 + k * 70} 1110 q 20 ${f1(-fl)} 10 ${f1(-fl * 2)} q 30 ${f1(fl * 0.8)} 30 ${f1(fl * 2)} Z" fill="${k % 2 ? VUUR : '#FFC24A'}" stroke="${I}" stroke-width="5"/>`; }
  g += `<rect x="-200" y="1640" width="1480" height="600" fill="#3E322A"/><path d="M -200 1640 L 1280 1640" stroke="${I}" stroke-width="8"/>`;
  g += cel('M 300 1480 L 560 1480 L 520 1540 L 340 1540 Z', 430, 1510, IJZER, '#3E434A', 10) + cel('M 370 1540 L 490 1540 L 470 1640 L 390 1640 Z', 430, 1590, IJZER, '#3E434A', 10);
  return g; };
const kaartSchotland = (q, t) => { let g = `<rect x="-200" y="-200" width="1480" height="2400" fill="#7DB8E0"/>`;
  g += cel('M 380 300 Q 300 420 360 560 Q 260 700 330 860 Q 260 1000 380 1120 Q 300 1260 420 1380 Q 520 1500 640 1460 Q 760 1520 820 1400 Q 760 1260 860 1140 Q 940 980 820 880 Q 900 700 780 600 Q 820 420 700 340 Q 560 240 380 300 Z', 600, 880, '#A8CF8A', '#7FAE62', 14);
  const plek = [[560, 1230], [720, 1180], [460, 980], [760, 900], [520, 720], [650, 560], [430, 1320], [700, 1360]];
  plek.forEach(([x, y], k) => { const u = klem(q * 9 - k); if (u > 0) g += `<g transform="translate(${x} ${y}) scale(${(0.5 + 0.5 * V.veer(u)).toFixed(3)})">` + vlag(0, 0, 120, t + k) + `<circle cx="0" cy="0" r="12" fill="${I}"/></g>`; });
  return g; };
const regelboek = (q, t) => `<g transform="translate(540 1250) scale(${(0.6 + 0.4 * q).toFixed(3)})" opacity="${Math.min(1, q * 3).toFixed(3)}">` + cel('M -260 -340 L 260 -340 L 260 340 L -260 340 Z', 0, 0, '#2E5A3A', '#1E3E28', 14)
  + `<rect x="-200" y="-280" width="400" height="200" fill="#E8D8A8" stroke="${I}" stroke-width="6"/><text x="0" y="-200" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="44" fill="${I}">RULES</text><text x="0" y="-130" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="44" fill="${ROOD}">1891</text>`
  + `<text x="0" y="60" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="40" fill="#E8D8A8">HOLE:</text><text x="0" y="140" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="58" fill="#F2C230">4.25 in</text>` + '</g>' + glinster(760, 900, 40, (t % 1.3) / 1.3);

// ---------------------------------------------------------------- museumscènes
const schilderij = h => `<rect x="140" y="670" width="800" height="330" fill="#BFE0F2"/><rect x="140" y="860" width="800" height="140" fill="${GROEN}"/>` + gat(560, 900, 60) + vlag(580, 900, 180, h.t) + pijp(300, 860, 0.4, -70);
const haak = h => sch(540, 835, pop(h, 0, 0.3), schilderij(h)) + tag(320, 730, 'A PIPE?', ROOD, zicht(h, h.op('drainpipe', 0.8), 0.2), 30);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#BFE0F2"/><rect x="140" y="860" width="800" height="140" fill="${GROEN}"/>` + gat(540, 900, 60) + vlag(560, 900, 180, h.t) + glinster(700, 760, 28, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · vroeger koos elke club zijn eigen maat
const maten = h => { let g = links(h.t);
  const a = klem((h.t - h.op('Aberdeen', 0.5)) / 0.3), m = klem((h.t - h.op('Musselburgh', 0.8)) / 0.3);
  g += sch(300, 1400, a, gat(300, 1420, 150) + vlag(320, 1410, 380, h.t, '#2E5AA8')) + sch(800, 1400, m, gat(800, 1420, 100) + vlag(820, 1410, 380, h.t + 1));
  g += golfer(540, 1700, 0.7, h.t, { armL: 30, armR: 120, uitdr: 'verbaasd', gebaar: 'schouders' });
  return g + tag(300, 1560, '6 INCHES', '#2E5AA8', zicht(h, h.op('six', 0.6), 0.2), 36) + tag(800, 1560, '4.25 INCHES', ROOD, zicht(h, h.op('Musselburgh', 0.9), 0.2), 36); };
// 2 · 1829: Musselburgh betaalt een smid voor een gatensnijder
const smidScene = h => { let g = smederij(h.t);
  const tik = Math.abs(Math.sin(h.t * 12)) * 40;
  g += smid(300, 1640, 1.0, h.t, { kijk: 1, armL: 20, armR: 150 - tik, uitdr: 'streng' }) + golfer(820, 1640, 0.95, h.t + 1, { kijk: -1, armL: 20, armR: 120, uitdr: 'grijns', gebaar: 'wijs', praat: true });
  if (Math.sin(h.t * 12) > 0.8) for (let k = 0; k < 5; k++) g += `<path d="M 430 1470 l ${-40 + k * 20} ${-30 - (k % 2) * 20}" stroke="#FFC24A" stroke-width="7" stroke-linecap="round"/>`;
  return g + bord(540, 860, '1829', 'A HOLE CUTTER', klem((h.t - h.op('1829', 0.4)) / 0.3), { g: 110 }); };
// 3 · de overlevering: een stuk oude afvoerpijp
const pijpScene = h => { const q = pop(h, h.op('drainpipe', 0.6), 0.35);
  let g = smederij(h.t) + smid(300, 1640, 1.0, h.t, { kijk: 1, armL: 20, armR: 120, uitdr: 'idee', gebaar: 'toon', praat: true });
  g += sch(760, 1250, q, pijp(760, 1250, 1.3, 0));
  const m = klem((h.t - h.op('across', 1.1)) / 0.4);
  if (m > 0) g += `<path d="M ${f1(682 + 0 * m)} 1020 L ${f1(682 + 156 * m)} 1020" stroke="${ROOD}" stroke-width="10"/><path d="M 682 1000 L 682 1040 M ${f1(682 + 156 * m)} 1000 L ${f1(682 + 156 * m)} 1040" stroke="${ROOD}" stroke-width="10"/>`;
  return g + tag(760, 930, '4.25 INCHES', ROOD, zicht(h, h.op('across', 1.3), 0.2), 40) + tag(540, 640, 'THE STORY GOES', I, zicht(h, h.op('story', 0.2), 0.2), 36); };
// 4 · het werkte zo goed dat heel Schotland meedeed
const schotland = h => kaartSchotland(klem(h.t / 2.4), h.t) + tag(540, 1700, 'ACROSS SCOTLAND', I, zicht(h, h.op('Scotland', 0.8), 0.2), 44);
// 5 · 1891: de R&A maakt 4,25 inch de regel
const regel = h => links(h.t, { zee: false }) + regelboek(pop(h, h.op('1891', 0.3), 0.35), h.t)
  + golfer(200, 1840, 0.8, h.t, { armL: 20, armR: 160, uitdr: 'lach', gebaar: 'juich' }) + golfer(880, 1840, 0.8, h.t + 1, { kijk: -1, armL: 160, armR: 20, uitdr: 'lach', gebaar: 'klap' });

const VR = { bal: () => golfbal(0, 30, 44), vlag: () => `<g transform="translate(-30 70)">` + vlag(0, 0, 150, 0) + '</g>', pijp: () => pijp(0, 20, 0.3, 0), gat: () => `<g transform="translate(0 50) scale(0.3)">` + gat(0, 0, 150) + '</g>' };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS85',
  map: '2027-01-12-YS85-golfgat',
  nummer: 'No. 85',
  onderwerp: 'THE GOLF HOLE',
  pakket: {
    dag: 'dinsdag 12 januari 2027', tijd: '20:00',
    gelezen: 'di 22 dec 2026',
    titel: 'Why is a golf hole 4.25 inches wide?',
    intro: 'Golf holes used to come in different sizes: Royal Aberdeen\'s were six inches across, Royal Musselburgh\'s 4.25 inches. In 1829 Royal Musselburgh paid a local blacksmith for a device for "forming the hole". The story goes that it used a piece of old drainpipe that happened to measure 4.25 inches. The cutter worked so well that Musselburgh\'s size became the accepted norm across Scotland, and when the R&A drew up the first national rules of golf in 1891, it set the hole at 4.25 inches.',
    feiten: ['"For example Royal Aberdeen had holes six inches in diameter; at Royal Musselburgh it was 4.25 inches." (Golf Monthly, 2024)',
      '"In 1829 Royal Musselburgh had paid a local blacksmith" … "for a device for \'forming the hole\'." (Golf Monthly)',
      'The 1829 cutter was made "from iron" and "utilized a section of drainpipe that happened to measure 4.25 inches across." (Society of Golf Historians, 2025)',
      'Golf Monthly tells it a little differently: before the blacksmith\'s cutter, "it is believed another tool was used", "thought to be an old bit of drainpipe whose diameter happened to be 4.25 inches." (Golf Monthly)',
      '"The new cutter worked so well that Musselburgh\'s hole size quickly became the accepted norm across Scotland." (Society of Golf Historians, 2025)',
      '"When the R&A came to draw up the first national rules of golf in 1891," … "it set a size for the diameter of the hole at 4.25 inches" (Golf Monthly)'],
    bronnen: [['Golf Monthly, "What Size Is The Golf Hole – And Why?", Roderick Easdale (August 27, 2024)', 'https://www.golfmonthly.com/features/what-size-is-the-golf-hole-and-why'],
      ['The Society of Golf Historians, "The SOCIETY Newsletter #85", Connor Lewis (August 26, 2025)', 'https://thesocietyofgolfhistorians.beehiiv.com/p/the-society-newsletter-85']],
    hashtags: '#Shorts #golf #history #scotland',
    tags: 'golf, golf hole, 4.25 inches, musselburgh, royal aberdeen, hole cutter, drainpipe, R&A, rules of golf, 1891, sports history, history, why things are the way they are, everyday history, shorts',
    md: [['Golf Monthly, Roderick Easdale (27 aug 2024; gelezen via hulpagent di 22 dec 2026)', 'https://www.golfmonthly.com/features/what-size-is-the-golf-hole-and-why',
      ['"For example Royal Aberdeen had holes six inches in diameter; at Royal Musselburgh it was 4.25 inches." Daarom: "every club picked its own size".',
        '"In 1829 Royal Musselburgh had paid a local blacksmith" … "for a device for \'forming the hole\'."',
        '"Before Robert Gay built his hole cutter, it is believed another tool was used to cut the holes at Royal Musselburgh," … "thought to be an old bit of drainpipe whose diameter happened to be 4.25 inches." Let op: hier is de afvoerpijp het gereedschap vóór de snijder van de smid, niet de snijder zelf (gezien door Eva wo 23 dec 2026, door Manon nagelezen). De zin in de video over de snijder rust daarom op de Society of Golf Historians.',
        '"When the R&A came to draw up the first national rules of golf in 1891," … "it set a size for the diameter of the hole at 4.25 inches".']],
      ['The Society of Golf Historians, nieuwsbrief #85, Connor Lewis (26 aug 2025)', 'https://thesocietyofgolfhistorians.beehiiv.com/p/the-society-newsletter-85',
      ['"fashioned a hole-cutter from iron and utilized a section of drainpipe that happened to measure 4.25 inches across." De afvoerpijp zat hier in de snijder van 1829 zelf. Daarom: "the story goes he used a piece of old drainpipe" (de bronnen verschillen; daarom "the story goes").',
        '"The new cutter worked so well that Musselburgh\'s hole size quickly became the accepted norm across Scotland." Daarom: "it spread across Scotland".']]],
    niet: '- Niet gezegd: de naam van de smid (Gay of Gray: de bronnen verschillen); andere jaren voor de regel van de R&A (1893, 1894 elders); dat de afvoerpijp zeker is (alleen "the story goes"). De smid en de golfers zijn eenvoudige getekende figuren, niet naar een portret. Veld, smederij, kaart en decor zijn eigen tekenwerk.',
  },
  scenes: [
    opener({ vraag: 'Why is a golf hole *4.25 inches*?', stem: 'Why is a golf hole exactly four and a quarter inches wide?', ding: hole, schaal: 1.0, kleur: ['#D8EFC8', '#BFE3A8'] }),
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'The story goes: because of an old drainpipe!', stemStart: 0.05, bron: SGH, bronStart: 'drainpipe', camera: { stoot: ['drainpipe'] }, geluid: [[0.04, 'klap'], ['drainpipe', 'boem', 0.5]],
      teken: h => haak(h) + h.kin('An old *drainpipe*!', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'A drainpipe? On a golf course?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => schilderij(h) + h.kin('A *drainpipe*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Long ago, every club picked its own size. Royal Aberdeen had six inch holes, Royal Musselburgh four and a quarter.', bron: GM, bronStart: 'Aberdeen', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1400] }, geluid: [['Aberdeen', 'pop', 0.4], ['Musselburgh', 'pop', 0.4]],
      teken: maten, tekst: h => h.kin('Every club its *own* size', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'In 1829, Musselburgh paid a local blacksmith for a tool to cut the holes.', in: 'flits', bron: GM, bronStart: '1829', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300], schud: [0.6] }, geluid: [['1829', 'tik', 0.4], ['blacksmith', 'klap', 0.5], ['tool', 'ding', 0.5]],
      teken: smidScene, tekst: h => h.kin('A hole *cutter*', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'The story goes he used a piece of old drainpipe, four and a quarter inches across.', in: 'flits', bron: SGH, bronStart: 'drainpipe', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.07], midden: [700, 1200], stoot: ['drainpipe'] }, geluid: [['drainpipe', 'boem', 0.5], ['across', 'streep', 0.5]],
      teken: pijpScene, tekst: h => h.kin('Old *drainpipe*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And then everyone copied it?', in: 'flits', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [700, 1200] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => pijpScene({ ...h, t: 3, op: () => 0 }), tekst: h => h.kin('Everyone *copied*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Pretty much! It worked so well, the size spread across Scotland.', bron: SGH, bronStart: 'spread', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [600, 900] }, geluid: [['worked', 'whoosh', 0.45], ['spread', 'pop', 0.4], ['Scotland', 'ding', 0.5]],
      teken: schotland, tekst: h => h.kin('All over *Scotland*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Then in 1891, the R and A wrote the first national rules of golf, and made four and a quarter inches the size.', in: 'flits', bron: GM, bronStart: '1891', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1250], stoot: ['size'] }, geluid: [['1891', 'tik', 0.4], ['rules', 'stempel', 0.6], ['size', 'ding', 0.55]],
      teken: regel, tekst: h => h.kin('The *rule*: 4.25', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So golf runs on plumbing!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('Golf runs on *plumbing*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Maybe! One old pipe, and every hole since is four and a quarter inches wide.', camera: { zoom: [1.07, 1.0] }, geluid: [['pipe', 'tik', 0.4], ['every', 'pop', 0.4], ['wide', 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('One old *pipe*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [1, 2, 9, 10],
  kast: { 1: [VR.pijp, VR.bal], 2: [VR.gat, VR.vlag], 9: [VR.bal, VR.pijp], 10: [VR.vlag, VR.gat] },
  kleding: { vraag: 'strik', antwoord: 'kapiteinspet' },
});
