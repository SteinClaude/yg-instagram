// YS82 — Why is a mile 5,280 feet?
// Nieuwe uitleg (Andries zo 20 dec 2026 ±12:45: "Goed, maak af" op proef YS77): museum → zoom het schilderij in →
// schermvullende getekende verhaalscènes met het duo erin → terug naar het museum.
// Opening met een verrassend feit: een mijl was ooit gewoon duizend Romeinse dubbele passen.
// Outfit: toga (het Vraagteken, Romeins) en lauwerkrans (Peertje).
// Bronnen (gelezen zo 20 dec 2026): NBS/NIST Letter Circular LC 1035 (1985); University of Nottingham, "Measurements".
// Niet gezegd: dat soldaten stappen telden; de reden voor 5.280 als vaststaand feit (we zeggen: het past precies op 8
// furlongs); het exacte jaar (we zeggen "in the 1590s").
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, band, pop, zicht, sch, ellD } = DS;
const { lucht, kamer, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL } = V;
const NBS = 'NIST (NBS LC 1035)', NOT = 'University of Nottingham';
const GRAS = '#8DBF7A', GRASD = '#74A866', AARDE = '#9A6A3E', AARDED = '#7A4E2A', STEEN = '#D9D2C0', STEEND = '#B8AE98';

// ---------------------------------------------------------------- onderdelen
const land = (t, { weg = true } = {}) => { let g = lucht(t, { boven: '#8CC8E8', onder: '#EEF4D8' });
  g += `<path d="M -200 1150 Q 300 1080 700 1150 Q 1000 1200 1300 1130 L 1300 2100 L -200 2100 Z" fill="${GRAS}"/><path d="M -200 1300 Q 500 1240 1300 1320 L 1300 2100 L -200 2100 Z" fill="${GRASD}"/>` + V.gras(t, 1170, 1580, { zaad: 3 });
  if (weg) { g += `<path d="M -200 1700 L 1300 1600 L 1300 1760 L -200 1880 Z" fill="${STEEN}"/>`;
    for (let k = 0; k < 14; k++) { const x = -200 + k * 120; g += `<path d="M ${x} ${f1(1700 - k * 8)} L ${x} ${f1(1880 - k * 10)}" stroke="${STEEND}" stroke-width="5"/>`; }
    g += `<path d="M -200 1700 L 1300 1600 M -200 1880 L 1300 1760" stroke="${I}" stroke-width="7"/>`; }
  return g; };
const mijlpaal = (x, y, s, tekst, q = 1) => q <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${(s * (0.6 + 0.4 * Math.min(1, q * 2))).toFixed(3)})">` + cel('M -60 0 L -60 -220 Q 0 -280 60 -220 L 60 0 Z', 0, -120, STEEN, STEEND, 10)
  + `<text x="0" y="-130" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="54" fill="${I}">${tekst}</text></g>`;
// Romeinse soldaat (helm, rode tuniek, schild)
const romein = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'helm', romp: ROOD, rompD: '#A8301E', been: '#C9A04A', knopen: false, mouw: ROOD, ...o });
// voetafdruk
const voet = (x, y, s, r, q) => q <= 0 ? '' : `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" opacity="${Math.min(1, q * 3).toFixed(2)}"><ellipse cx="0" cy="0" rx="20" ry="34" fill="#00000044"/>${[-14, -4, 6, 15].map((dx, i) => `<circle cx="${dx}" cy="${-44 + Math.abs(i - 1.5) * 4}" r="6" fill="#00000044"/>`).join('')}</g>`;
// os met ploeg
const os = (x, y, s, t) => { const b = Math.sin(t * 6) * 6;
  return `<g transform="translate(${x} ${y}) scale(${s})">` + [[-90, 0], [-40, 0], [60, 0], [110, 0]].map(([dx], i) => band(`M ${dx} -60 L ${dx + (i % 2 ? b : -b)} 40`, 30, I) + band(`M ${dx} -60 L ${dx + (i % 2 ? b : -b)} 40`, 18, '#8A5A34')).join('')
    + cel('M -140 -150 Q -150 -40 -110 -40 L 140 -40 Q 170 -60 160 -140 Q 100 -180 -100 -170 Z', 0, -100, '#A8743E', '#7A4E2A', 12)
    + cel('M 140 -170 Q 230 -190 240 -120 Q 236 -80 190 -84 L 150 -110 Z', 190, -130, '#A8743E', '#7A4E2A', 10) + `<circle cx="210" cy="-140" r="8" fill="${I}"/>`
    + `<path d="M 160 -170 Q 150 -220 120 -224 M 200 -176 Q 214 -226 244 -226" fill="none" stroke="#F2E6C8" stroke-width="12" stroke-linecap="round"/>`
    + `<path d="M -140 -110 L -300 -40" stroke="${I}" stroke-width="12"/>` + cel('M -330 -60 L -270 -60 L -290 20 L -340 20 Z', -305, -20, HOUTL, HOUTD, 8) + '</g>'; };
// meetlint / balk met verdeling
const balk = (x, y, w, delen, q, kleur, label) => { let g = `<text x="${x}" y="${y - 24}" font-family="Archivo Black, Inter" font-weight="900" font-size="44" fill="${I}">${label}</text>`;
  for (let k = 0; k < delen; k++) { const on = k < q * delen; g += `<rect x="${f1(x + k * w / delen)}" y="${y}" width="${f1(w / delen - 6)}" height="90" rx="8" fill="${on ? kleur : '#FFFFFF66'}" stroke="${I}" stroke-width="5"/>`; }
  return g; };

// ---------------------------------------------------------------- museumscènes
const bordje = h => `<rect x="140" y="670" width="800" height="330" fill="#EEF0DC"/>` + mijlpaal(400, 980, 1.0, 'I') + voet(620, 900, 1.2, 10, 1) + voet(720, 860, 1.2, -6, 1) + voet(820, 900, 1.2, 10, 1);
const haak = h => sch(540, 835, pop(h, 0, 0.3), bordje(h)) + tag(700, 990, '1,000 PACES', ROOD, zicht(h, h.op('thousand', 1.0), 0.2), 28);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#EEF0DC"/>` + `<text x="540" y="880" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="120" fill="${I}">5,280</text>` + glinster(840, 740, 26, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · Romeinse soldaten marcheren; elke dubbele pas laat voetafdrukken
const mars = h => { const u = h.t * 0.9;
  let g = land(h.t) + mijlpaal(900, 1640, 1.0, 'M', 1);
  for (let k = 0; k < 10; k++) g += voet(-60 + k * 70 + ((u * 70) % 70) * 0, 1790 - k * 6, 0.9, 80, klem((h.t * 4 - k) / 2));
  for (let i = 0; i < 3; i++) g += romein(160 + i * 210 + ((h.t * 40) % 40), 1760 - i * 30, 0.85, h.t + i * 0.3, { lopen: 1, kijk: 1, armL: 20, armR: 40, uitdr: i === 0 ? 'streng' : 'grijns', praat: i === 1 });
  return g + tag(540, 780, 'ROMAN MILE', I, zicht(h, h.op('Roman', 0.4), 0.2), 48); };
// 2 · één dubbele pas = 5 voet; 1.000 × = 5.000
const pas = h => { const q = klem((h.t - 0.3) / 1.2);
  let g = land(h.t, { weg: false }) + `<rect x="-200" y="1500" width="1480" height="600" fill="${STEEN}"/>`;
  g += romein(540, 1700, 1.15, h.t, { lopen: Math.sin(h.t * 4) > 0 ? 1 : 0.3, kijk: 1, praat: h.t < h.op('thousand', 1.6), uitdr: h.t > h.op('thousand', 1.6) ? 'trots' : 'grijns', gebaar: h.t > h.op('thousand', 1.6) ? 'wijs' : null });
  for (let k = 0; k < 5; k++) g += `<rect x="${f1(200 + k * 136)}" y="1780" width="130" height="60" rx="8" fill="${k < q * 5 ? GEEL : '#FFFFFF88'}" stroke="${I}" stroke-width="6"/><text x="${f1(265 + k * 136)}" y="1826" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="40" fill="${I}">${k + 1}</text>`;
  return g + bord(540, 800, '× 1,000', '= 5,000 FEET', klem((h.t - h.op('thousand', 1.6)) / 0.3), { g: 110 }) + tag(540, 1000, '1 DOUBLE STEP = 5 FEET', I, zicht(h, h.op('five', 0.8), 0.2), 34); };
// 3 · de Romeinen brengen de mijl naar Engeland
const engeland = h => { const u = h.zacht(klem((h.t - 0.2) / 1.6));
  let g = lucht(h.t, { boven: '#9CB8D8', onder: '#E8EEF2' });
  let d = 'M -200 2200 L -200 1300'; for (let x = -200; x <= 1280; x += 24) d += ` L ${x} ${f1(1300 + Math.sin(x / 50 + h.t * 2.4) * 8)}`;
  g += `<path d="${d} L 1280 2200 Z" fill="#4E8FB8"/>` + `<path d="M 600 1300 Q 800 1180 1300 1210 L 1300 1320 L 600 1320 Z" fill="${GRAS}" stroke="${I}" stroke-width="8"/><path d="M 760 1230 L 780 1180 L 820 1240 Z" fill="${WIT}"/>`;
  const bx = -100 + 620 * u; g += `<g transform="translate(${f1(bx)} ${f1(1310 + Math.sin(h.t * 2) * 8)})"><path d="M -200 0 L 200 0 L 160 70 L -160 70 Z" fill="${HOUT}" stroke="${I}" stroke-width="8"/>`
    + `<path d="M 0 0 L 0 -300" stroke="${I}" stroke-width="12"/>` + cel('M 0 -290 Q 120 -200 0 -60 Z', 40, -170, WIT, '#D9D6E2', 8) + `<path d="M 30 -230 L 70 -170 L 30 -110" stroke="${ROOD}" stroke-width="14" fill="none"/>`
    + romein(-90, 0, 0.5, h.t, { armR: 60, uitdr: 'grijns', gebaar: 'zwaai' }) + romein(110, 0, 0.5, h.t + 1, { armR: -20, uitdr: u > 0.6 ? 'roep' : 'blij', gebaar: u > 0.6 ? 'wijs' : null }) + '</g>';
  return g + tag(540, 760, 'TO ENGLAND', I, zicht(h, h.op('England', 0.6), 0.2), 48); };
// 4 · een os ploegt een vore: een furlong
const ploeg = h => { const u = klem((h.t - 0.2) / Math.max(1.6, h.duur - 0.6));
  let g = lucht(h.t, { boven: '#9CCDEA', onder: '#F4EED6' }) + `<rect x="-200" y="1150" width="1480" height="1000" fill="${AARDE}"/>`;
  for (let k = 0; k < 7; k++) { const y = 1200 + k * k * 18, l = k === 3 ? -100 + 1200 * u : 1300; g += `<path d="M -200 ${y} L ${f1(l)} ${y}" stroke="${AARDED}" stroke-width="${6 + k * 2}" stroke-linecap="round"/>`; }
  g += os(-100 + 1200 * u + 360, 1440, 0.9, h.t);
  g += mens(-100 + 1200 * u, 1640, 0.8, { t: h.t, lopen: 1, hoofd: 'muts', hoofdKleur: '#5A3A28', romp: '#C9B48A', rompD: '#A8987A', armL: 90, armR: 90, kijk: 1, uitdr: Math.sin(h.t * 1.5) > 0 ? 'streng' : 'grijns', baard: '#5A3A28' });
  return g + tag(540, 780, '"A FURROW LONG"', I, zicht(h, h.op('furrow', 0.6), 0.2), 44); };
// 5 · 1590s: Elizabeth I's wet; 5.000 wordt 5.280 = 8 furlongs
const wet = h => { const q = klem((h.t - h.op('eight', 1.6)) / 1.2);
  let g = kamer(h.t, { muur: '#C9B896', muurD: '#B3A07C', vloer: '#7A5A3E', raam: [800, 520, 200, 300] });
  g += cel('M 120 480 L 960 480 L 960 1020 L 120 1020 Z', 540, 750, '#F7EFD8', '#E2D3A8', 10) + `<circle cx="160" cy="480" r="40" fill="${HOUTL}" stroke="${I}" stroke-width="8"/><circle cx="920" cy="480" r="40" fill="${HOUTL}" stroke="${I}" stroke-width="8"/>`;
  g += `<text x="540" y="580" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="40" fill="${I}">1 MILE =</text>`;
  g += `<text x="540" y="740" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="${f1(140)}" fill="${q > 0.3 ? ROOD : I}">${q > 0.3 ? '5,280' : '5,000'}</text>`;
  g += balk(200, 880, 680, 8, q, '#F2A03A', '8 FURLONGS');
  g += `<circle cx="860" cy="980" r="46" fill="${ROOD}" stroke="${I}" stroke-width="6"/>`;
  g += mens(250, 1860, 1.05, { t: h.t, hoofd: 'kroon', romp: '#7A2E22', rompD: '#5A2018', jurk: true, kraag: true, cape: '#C9A04A', armL: 20, armR: 130, kijk: 1, haar: '#C96A2E', haarStijl: 'lang', uitdr: q > 0.3 ? 'trots' : 'denk', gebaar: q > 0.3 ? 'toon' : 'denk', praat: q > 0.3 });
  return g + tag(780, 1200, '1590s', I, zicht(h, h.op('1590s', 0.4), 0.2), 52); };

const VR = { paal: () => mijlpaal(0, 80, 0.5, 'M'), voet: () => voet(-20, 30, 1, 10, 1) + voet(20, -10, 1, -6, 1), os: () => os(0, 60, 0.28, 0), rol: () => `<rect x="-60" y="-40" width="120" height="80" rx="10" fill="#F7EFD8" stroke="${I}" stroke-width="6"/><circle cx="-60" cy="0" r="40" fill="#F7EFD8" stroke="${I}" stroke-width="6"/>` };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS82',
  map: '2027-01-09-YS82-mijl',
  nummer: 'No. 82',
  onderwerp: 'THE MILE',
  pakket: {
    dag: 'zaterdag 9 januari 2027', tijd: '20:00',
    gelezen: 'zo 20 dec 2026',
    titel: 'Why is a mile 5,280 feet?',
    intro: 'The Romans introduced the mile: 1,000 paces, or double steps, with each pace equal to 5 Roman feet. That made 5,000 feet, and the Roman mile came to England during the occupation. The English also measured land in furlongs: "a furrow long", the distance an ox could plough without a rest. In the 1590s, a statute under Queen Elizabeth I set the mile at 5,280 feet, or exactly 8 furlongs. The international mile and the US survey mile differ by about 3 millimeters, but both are 5,280 feet.',
    feiten: ['"The Romans also introduced the mile of 1 000 paces or double steps, the pace being equal to 5 Roman feet." (NBS LC 1035)',
      '"The Roman mile of 5 000 feet was introduced into England during the occupation." (NBS LC 1035)',
      '"The word \'furlong\' comes from \'a furrow long\', or the distance that could be ploughed by an ox without a rest." (University of Nottingham)',
      '"Queen Elizabeth, who reigned from 1558 to 1603, changed by statute the mile to 5 280 feet or 8 furlongs" (NBS LC 1035)',
      '"The international mile and the U.S. statute mile differ by about 3 millimeters although both are defined as being equal to 5280 feet." (NBS LC 1035)'],
    bronnen: [['U.S. National Bureau of Standards (now NIST), Letter Circular LC 1035, "Units and Systems of Weights and Measures: Their Origin, Development, and Present Status" (1985)', 'https://nvlpubs.nist.gov/nistpubs/Legacy/LC/nbslettercircular1035r1985.pdf'],
      ['University of Nottingham, Manuscripts and Special Collections, "Measurements"', 'https://www.nottingham.ac.uk/manuscriptsandspecialcollections/researchguidance/weightsandmeasures/measurements.aspx']],
    hashtags: '#Shorts #mile #history #measurement',
    tags: 'mile, 5280 feet, furlong, roman mile, imperial units, measurement, queen elizabeth, history, why things are the way they are, everyday history, shorts',
    md: [['NBS/NIST Letter Circular LC 1035 (1985; gelezen via hulpagent zo 20 dec 2026)', 'https://nvlpubs.nist.gov/nistpubs/Legacy/LC/nbslettercircular1035r1985.pdf',
      ['"the mile of 1 000 paces or double steps, the pace being equal to 5 Roman feet". Daarom de opening en "one double step was five feet".',
        '"The Roman mile of 5 000 feet was introduced into England during the occupation." Daarom: "The Romans brought it to England."',
        '"Queen Elizabeth ... changed by statute the mile to 5 280 feet or 8 furlongs". Het jaar van de wet is 1592/93 (oude kalender); daarom: "in the 1590s".',
        '"differ by about 3 millimeters although both are defined as being equal to 5280 feet". Niet gebruikt in de stem.']],
      ['University of Nottingham, "Measurements"', 'https://www.nottingham.ac.uk/manuscriptsandspecialcollections/researchguidance/weightsandmeasures/measurements.aspx',
      ['"\'furlong\' comes from \'a furrow long\', or the distance that could be ploughed by an ox without a rest." Daarom de ploegscène.']]],
    niet: '- Niet gezegd: dat soldaten stappen telden (folklore); waarom de mijl precies 8 furlongs werd als vaststaand feit (we zeggen alleen dat 5.280 precies 8 furlongs is); het exacte jaar van de wet. Koningin is een eenvoudige figuur met kroon, niet naar een portret. Land, soldaten, schip, os, rol en decor zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'A mile was once just a thousand Roman double steps!', stemStart: 0.05, bron: NBS, bronStart: 'thousand', camera: { stoot: ['thousand'] }, geluid: [[0.04, 'klap'], ['thousand', 'boem', 0.55], ['steps', 'tik', 0.4]],
      teken: h => haak(h) + h.kin('1,000 *double steps*!', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Then why is a mile 5,280 feet? That is such a weird number!', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('Why *5,280*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'It starts with the Romans. Their mile was a thousand paces.', bron: NBS, bronStart: 'Romans', duoPlek: { x: 880, y: 1880, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1500], pan: [[-30, 0], [30, 0]] }, geluid: [['Romans', 'klap', 0.45], ['thousand', 'pop', 0.4], ['paces', 'tik', 0.4]],
      teken: mars, tekst: h => h.kin('A *Roman* mile', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'One pace was a double step: five Roman feet. A thousand of those makes five thousand feet.', in: 'flits', bron: NBS, bronStart: 'five', duoPlek: { x: 880, y: 1940, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1400] }, geluid: [['five', 'tik', 0.4], ['thousand', 'ding', 0.55]],
      teken: pas, tekst: h => h.kin('*5,000* feet', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'The Romans brought their mile to England.', in: 'zweep', bron: NBS, bronStart: 'England', duoPlek: { x: 200, y: 1940, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1250] }, geluid: [['brought', 'whoosh', 0.45], ['England', 'ding', 0.45]],
      teken: engeland, tekst: h => h.kin('Off to *England*', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So where do the extra feet come from?', in: 'flits', duoPlek: { x: 200, y: 1940, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [540, 1300] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => ploeg({ ...h, t: 0.2, op: () => 9 }), tekst: h => h.kin('The *extra* feet?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'From farming! The English measured fields in furlongs: a furrow long. As far as an ox could plough without a rest.', bron: NOT, bronStart: 'furrow', duoPlek: { x: 200, y: 1940, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1350], pan: [[40, 0], [-40, 0]] }, geluid: [['farming', 'pop', 0.4], ['furrow', 'kras', 0.4], ['rest', 'tik', 0.4]],
      teken: ploeg, tekst: h => h.kin('A *furrow* long', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'In the 1590s, a law under Queen Elizabeth set the mile at 5,280 feet. Exactly eight furlongs!', in: 'zweep', bron: NBS, bronStart: '1590s', duoPlek: { x: 860, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 900], stoot: ['eight'] }, geluid: [['1590s', 'tik', 0.4], ['5,280', 'stempel', 0.55], ['eight', 'ding', 0.55]],
      teken: wet, tekst: h => h.kin('*8* furlongs', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So the mile met the farm!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('Mile meets *farm*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Yes! Roman steps, English fields, and one odd number: 5,280.', camera: { zoom: [1.07, 1.0] }, geluid: [['steps', 'tik', 0.4], ['fields', 'tik', 0.4], ['5,280', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Steps + fields = *5,280*', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 8, 9],
  kast: { 0: [VR.paal, VR.voet], 9: [VR.os, VR.rol] },
  kleding: { vraag: 'toga', antwoord: 'lauwerkrans' },
});
