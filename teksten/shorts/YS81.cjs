// YS81 — Why does a day have 24 hours?
// Nieuwe uitleg (Andries zo 20 dec 2026 ±12:45: "Goed, maak af" op proef YS77): museum → zoom het schilderij in →
// schermvullende getekende verhaalscènes met het duo erin → terug naar het museum.
// Opening met een verrassend feit: Egyptische uren waren in de zomer langer dan in de winter.
// Outfit: halsdoek (het Vraagteken) en zonnehoed (Peertje, in de Egyptische zon).
// Bronnen (gelezen zo 20 dec 2026): Scientific American (Michael A. Lombardi, NIST, 5 mrt 2007); McMaster University
// (Robert Cockcroft & Sarah Symons, 4 jul 2023).
// Niet gezegd: waarom het er 12 zijn (omstreden; tellen op knokkels niet); dat Egypte al een dag van 24 gelijke uren had.
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, band, pop, zicht, sch, ellD } = DS;
const { lucht, nacht, kamer, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID2 } = V;
const SA = 'Scientific American', MCM = 'McMaster University';
const ZAND = '#E8C987', ZANDD = '#C9A35E', STEEN = '#D9BE8A', STEEND = '#B39A68';

// ---------------------------------------------------------------- onderdelen
const woestijn = (t, nachtje = false) => { let g = nachtje ? nacht(t, { maan: [820, 600] }) : lucht(t, { boven: '#8CC8E8', onder: '#FBE3B4', zon: [800, 620], vogels: false });
  g += `<path d="M 700 1220 L 900 900 L 1100 1220 Z" fill="${nachtje ? '#5A5070' : STEEN}" stroke="${I}" stroke-width="8"/><path d="M 900 900 L 1000 1220 L 1100 1220 Z" fill="${nachtje ? '#463E5A' : STEEND}"/>`;
  g += `<path d="M 480 1220 L 600 1030 L 720 1220 Z" fill="${nachtje ? '#5A5070' : STEEN}" stroke="${I}" stroke-width="8"/><path d="M 600 1030 L 660 1220 L 720 1220 Z" fill="${nachtje ? '#463E5A' : STEEND}"/>`;
  g += `<path d="M -200 1200 Q 300 1150 700 1210 Q 1000 1250 1300 1190 L 1300 2100 L -200 2100 Z" fill="${nachtje ? '#6A5A6E' : ZAND}"/>`;
  for (let k = 0; k < 6; k++) g += `<path d="M ${-100 + k * 230} ${1400 + (k % 3) * 120} q 60 -20 120 0" fill="none" stroke="${nachtje ? '#584A5E' : ZANDD}" stroke-width="7" stroke-linecap="round"/>`;
  return g; };
// paaltje met schaduw; de schaduw draait met de zon (u 0..1 over de dag)
const paal = (x, y, u, s = 1) => { const a = (-70 + 140 * u) * Math.PI / 180, l = 120 + 260 * Math.abs(u - 0.5) * 2;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 0 L ${f1(-Math.sin(a) * l)} ${f1(Math.cos(a) * l * 0.25)}" stroke="#00000055" stroke-width="22" stroke-linecap="round"/>`
    + cel('M -12 0 L 12 0 L 8 -200 L -8 -200 Z', 0, -100, HOUT, HOUTD, 8) + '</g>'; };
// T-vormige schaduwklok met 12 streepjes; schaduw schuift
const tklok = (x, y, u, s = 1) => { let g = `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -420 -20 L 420 -20 L 420 20 L -420 20 Z', 0, 0, STEEN, STEEND, 10);
  for (let k = 0; k <= 12; k++) { const xx = -380 + k * 63; g += `<path d="M ${xx} -20 L ${xx} ${k % 3 ? -44 : -64}" stroke="${I}" stroke-width="6"/>`; }
  g += cel('M -440 -20 L -400 -20 L -400 -180 L -440 -180 Z', -420, -100, STEEN, STEEND, 10) + cel('M -470 -180 L -370 -180 L -370 -150 L -470 -150 Z', -420, -165, STEEN, STEEND, 8);
  const sx = -380 + 760 * u; g += `<path d="M -400 -14 L ${f1(sx)} -14" stroke="#00000055" stroke-width="18" stroke-linecap="round"/>`;
  return g + '</g>'; };
// doodskistdeksel met sterrentabel (rijen ster-tekens)
const kist = (x, y, s, t, licht = 0) => { let g = `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -300 -420 Q -330 -360 -320 -200 L -300 420 L 300 420 L 320 -200 Q 330 -360 300 -420 Z', 0, 0, '#C9A06A', '#9A7444', 12);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) { const xx = -240 + c * 96, yy = -300 + r * 84, on = (r * 6 + c) < licht * 48;
    g += `<rect x="${xx}" y="${yy}" width="84" height="72" fill="none" stroke="#6E4A2A" stroke-width="4"/>`
      + `<path d="M ${xx + 42} ${yy + 14} l 8 18 l 20 2 l -15 13 l 5 19 l -18 -10 l -18 10 l 5 -19 l -15 -13 l 20 -2 Z" fill="${on ? GEEL : '#E8D2A6'}" stroke="${I}" stroke-width="3"/>`; }
  return g + '</g>'; };
// 12 + 12 op een wijzerplaat
const klok24 = (x, y, r, q, t) => { let g = `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${WIT}" stroke="${I}" stroke-width="12"/><path d="M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0 Z" fill="#FFE9A8"/><path d="M ${-r} 0 A ${r} ${r} 0 0 0 ${r} 0 Z" fill="#3B3F78"/>`;
  for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2 - Math.PI, on = k < q * 24; g += `<circle cx="${f1(Math.cos(a) * r * 0.82)}" cy="${f1(Math.sin(a) * r * 0.82)}" r="${on ? 14 : 8}" fill="${on ? (k < 12 ? '#F2A03A' : GEEL) : '#9A9AA8'}" stroke="${I}" stroke-width="4"/>`; }
  const a = t * 1.2; g += `<path d="M 0 0 L ${f1(Math.cos(a) * r * 0.6)} ${f1(Math.sin(a) * r * 0.6)}" stroke="${I}" stroke-width="16" stroke-linecap="round"/><circle r="18" fill="${ROOD}" stroke="${I}" stroke-width="6"/>`;
  return g + '</g>'; };

// ---------------------------------------------------------------- museumscènes
const bordje = h => `<rect x="140" y="670" width="800" height="330" fill="#F3E3C0"/>` + `<g transform="translate(0 0)">${paal(360, 940, 0.3 + 0.4 * ((h.t * 0.3) % 1), 0.9)}</g>` + `<circle cx="760" cy="760" r="44" fill="#FFF4C8" stroke="#F2C230" stroke-width="6"/>` + `<text x="660" y="950" font-family="Archivo Black, Inter" font-weight="900" font-size="90" fill="${I}">24</text>`;
const haak = h => sch(540, 835, pop(h, 0, 0.3), bordje(h)) + tag(540, 720, 'SUMMER ≠ WINTER', ROOD, zicht(h, h.op('summer', 1.0), 0.2), 28);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#F3E3C0"/>` + klok24(540, 835, 140, 1, h.t);

// ---------------------------------------------------------------- verhaalscènes
// 1 · een stok in de grond; de schaduw draait
const stok = h => { const u = klem(h.t / Math.max(1.5, h.duur));
  let g = woestijn(h.t) + paal(540, 1520, u, 1.6);
  g += mens(250, 1860, 1.0, { t: h.t, hoofd: 'hoofddoek', romp: WIT, rompD: '#D9D6E2', huid: HUID2, armL: 20, armR: 90, kijk: 1, uitdr: h.t > 1.1 ? 'grijns' : 'denk', gebaar: h.t > 1.1 ? 'toon' : 'denk', praat: h.t > 1.1 });
  return g + tag(540, 760, 'A STICK', I, zicht(h, h.op('stake', 0.4), 0.2), 48); };
// 2 · de T-klok van 1500 v.Chr.: de dag in 12 delen
const tbalk = h => { const u = klem((h.t - 0.2) / Math.max(1.6, h.duur - 0.4)), n = Math.min(12, Math.floor(klem((h.t - h.op('twelve', 1.2)) / 0.8) * 12));
  let g = woestijn(h.t) + tklok(540, 1500, u, 1.1);
  for (let k = 0; k < n; k++) g += `<text x="${f1(540 + (-380 + k * 63 + 31) * 1.1)}" y="1420" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="34" fill="${ROOD}">${k + 1}</text>`;
  g += mens(900, 1860, 1.0, { t: h.t, hoofd: 'hoofddoek', romp: WIT, rompD: '#D9D6E2', huid: HUID2, armL: 20, armR: 120, kijk: -1, uitdr: n >= 12 ? 'trots' : n > 0 ? 'grijns' : 'denk', gebaar: n > 0 && n < 12 ? 'wijs' : n >= 12 ? 'juich' : null, praat: n > 0 && n < 12 });
  return g + tag(540, 760, '1500 BC', I, zicht(h, h.op('1500', 0.4), 0.2), 52) + bord(540, 1000, '12', 'DAY PARTS', klem((h.t - h.op('twelve', 1.2)) / 0.3), { g: 110 }); };
// 3 · 's nachts: geen schaduw, dus sterren tellen
const sterren = h => { const q = klem((h.t - h.op('stars', 0.6)) / 1.6);
  let g = woestijn(h.t, true);
  for (let k = 0; k < 12; k++) { const x = 140 + k * 72, y = 820 + Math.sin(k * 1.3) * 90, on = k < q * 12;
    g += `<circle cx="${x}" cy="${y}" r="${on ? 40 : 0}" fill="${GEEL}" fill-opacity="0.25"/>` + `<path d="M ${x} ${y - 22} l 7 15 l 16 2 l -12 11 l 4 16 l -15 -9 l -15 9 l 4 -16 l -12 -11 l 16 -2 Z" fill="${on ? GEEL : '#8A8AA8'}" stroke="${I}" stroke-width="4"/>`;
    if (on) g += `<text x="${x}" y="${f1(y + 64)}" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="30" fill="${WIT}">${k + 1}</text>`; }
  g += mens(540, 1860, 1.05, { t: h.t, hoofd: 'hoofddoek', romp: '#3B3F78', rompD: '#2A2E5A', huid: HUID2, armL: 20, armR: 160, kijk: 1, uitdr: q >= 1 ? 'grijns' : q > 0 ? 'verbaasd' : 'denk', praat: q > 0 && q < 1, haarStijl: 'kort' });
  return g + bord(540, 1180, '12', 'NIGHT STARS', klem((h.t - h.op('twelve', 1.6)) / 0.3), { g: 110 }); };
// 4 · sterrentabel binnen in een kistdeksel
const tabel = h => { let g = kamer(h.t, { muur: '#C9A87A', muurD: '#B3905E', vloer: '#8A6A44', raam: null });
  for (let k = 0; k < 6; k++) g += `<path d="M ${80 + k * 180} 440 l 30 50 l 30 -50" fill="none" stroke="${ROOD}" stroke-width="10"/>`;
  g += kist(540, 1150, 1.0, h.t, klem((h.t - 0.4) / Math.max(1.4, h.duur - 0.6)));
  return g + tag(540, 640, 'STAR TABLE', I, zicht(h, h.op('table', 0.6), 0.2), 44); };
// 5 · zomeruren lang, winteruren kort: twee balken
const seizoen = h => { const q = h.zacht(klem((h.t - 0.3) / 1.2));
  let g = lucht(h.t, { boven: '#8CC8E8', onder: '#FBE3B4', zon: [180, 560], vogels: false }) + `<rect x="-200" y="1000" width="1480" height="1100" fill="${ZAND}"/>`;
  const bar = (y, n, w, kl, txt) => { let s = `<text x="140" y="${y - 30}" font-family="Archivo Black, Inter" font-weight="900" font-size="54" fill="${I}">${txt}</text>`;
    for (let k = 0; k < n; k++) s += `<rect x="${f1(140 + k * w * q)}" y="${y}" width="${f1(Math.max(1, w * q - 6))}" height="120" rx="10" fill="${kl}" stroke="${I}" stroke-width="6"/>`; return s; };
  g += bar(1180, 12, 66, '#F2A03A', 'SUMMER HOUR') + bar(1480, 12, 44, '#7DBDE6', 'WINTER HOUR');
  return g + tag(540, 820, 'NOT THE SAME!', ROOD, zicht(h, h.op('shorter', 1.0), 0.2), 44); };
// 6 · 1300s: mechanische klok in een toren; alle uren even lang
const toren = h => { let g = lucht(h.t, { boven: '#9CB8D8', onder: '#E8EEF2', zon: [860, 520] }) + `<rect x="-200" y="1500" width="1480" height="600" fill="#8DBF7A"/>`;
  g += cel('M 320 1560 L 320 640 L 760 640 L 760 1560 Z', 540, 1100, '#C9B89A', '#A8987A', 12) + cel('M 290 660 L 540 420 L 790 660 Z', 540, 560, '#7A4A3A', '#5A3428', 12);
  for (let r = 0; r < 10; r++) g += `<path d="M 320 ${700 + r * 86} L 760 ${700 + r * 86}" stroke="#A8987A" stroke-width="4"/>`;
  g += `<g transform="translate(540 880)"><circle r="150" fill="${WIT}" stroke="${I}" stroke-width="12"/>`;
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; g += `<path d="M ${f1(Math.sin(a) * 120)} ${f1(-Math.cos(a) * 120)} L ${f1(Math.sin(a) * 140)} ${f1(-Math.cos(a) * 140)}" stroke="${I}" stroke-width="8"/>`; }
  const a = h.t * 1.6; g += `<path d="M 0 0 L ${f1(Math.sin(a) * 100)} ${f1(-Math.cos(a) * 100)}" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M 0 0 L ${f1(Math.sin(a / 12) * 64)} ${f1(-Math.cos(a / 12) * 64)}" stroke="${I}" stroke-width="16" stroke-linecap="round"/><circle r="14" fill="${ROOD}"/></g>`;
  g += cel('M 470 1560 L 470 1400 Q 540 1340 610 1400 L 610 1560 Z', 540, 1470, HOUT, HOUTD, 10);
  g += mens(180, 1860, 0.95, { t: h.t, hoofd: 'muts', hoofdKleur: '#7A2E22', romp: '#3F7A4E', rompD: '#2C5A38', armL: 20, armR: 150, kijk: 1, uitdr: 'grijns', gebaar: 'zwaai', sproet: true });
  return g + tag(540, 1260, '1300s', I, zicht(h, h.op('1300s', 0.4), 0.2), 48); };

const VR = { zon: () => `<circle r="44" fill="#FFF4C8" stroke="#F2C230" stroke-width="6"/>`, paal: () => paal(0, 60, 0.3, 0.5), ster: () => `<path d="M 0 -40 l 12 26 l 28 4 l -20 20 l 6 28 l -26 -14 l -26 14 l 6 -28 l -20 -20 l 28 -4 Z" fill="${GEEL}" stroke="${I}" stroke-width="5"/>`, klok: () => klok24(0, 0, 50, 1, 0) };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS81',
  map: '2027-01-08-YS81-24-uur',
  nummer: 'No. 81',
  onderwerp: '24 HOURS',
  pakket: {
    dag: 'vrijdag 8 januari 2027', tijd: '20:00',
    gelezen: 'zo 20 dec 2026',
    titel: 'Why does a day have 24 hours?',
    intro: 'Most historians credit the ancient Egyptians with being the first to divide the day into smaller parts. Their first sundials were simply stakes in the ground; by 1500 BC they had a T-shaped shadow clock that split the daylight into 12 parts. At night they used stars: in the New Kingdom, 12 stars marked the hours of darkness, and star tables were even painted inside coffin lids. 12 for the day and 12 for the night makes 24. But their hours were not equal: summer hours were much longer than winter hours. Hours of fixed length only became common after mechanical clocks appeared in Europe in the 14th century.',
    feiten: ['"most historians credit them with being the first civilization to divide the day into smaller parts" (Scientific American, 2007)',
      '"The first sundials were simply stakes placed in the ground"; "As early as 1500 B.C., the Egyptians had developed a more advanced sundial. A T-shaped bar placed in the ground" divided the daylight into 12 parts. (Scientific American)',
      '"During the New Kingdom (1550 to 1070 B.C.), this measuring system was simplified to use a set of 24 stars"; "The period of total darkness was marked by the remaining 12 stars." (Scientific American)',
      '"the inside of wooden rectangular coffin lids are sometimes decorated with an astronomical table" (McMaster University, 2023)',
      '"summer hours being much longer than winter hours"; "Hours of fixed length became commonplace only after mechanical clocks first appeared in Europe during the 14th century." (Scientific American)'],
    bronnen: [['Scientific American, Michael A. Lombardi (NIST), "Why is a minute divided into 60 seconds, an hour into 60 minutes, yet there are only 24 hours in a day?" (March 5, 2007)', 'https://www.scientificamerican.com/article/experts-time-division-days-hours-minutes/'],
      ['McMaster University, Robert Cockcroft & Sarah Symons, "Ancient Egyptians measured the first hour, and changed how we related to time" (July 4, 2023)', 'https://news.mcmaster.ca/analysis-ancient-egyptians-measured-the-first-hour-and-changed-how-we-related-to-time/']],
    hashtags: '#Shorts #time #history #egypt',
    tags: '24 hours, hours in a day, time, ancient egypt, sundial, shadow clock, star clock, decans, clocks, history, why things are the way they are, everyday history, shorts',
    md: [['Scientific American, M.A. Lombardi (5 mrt 2007; gelezen via hulpagent zo 20 dec 2026)', 'https://www.scientificamerican.com/article/experts-time-division-days-hours-minutes/',
      ['"most historians credit them with being the first civilization to divide the day into smaller parts".',
        '"The first sundials were simply stakes placed in the ground". Daarom: "a stick in the sand".',
        '"As early as 1500 B.C. ... A T-shaped bar ... calibrated to divide the interval" in 12 delen. Daarom: "By 1500 BC, a T-shaped shadow clock split daylight into twelve parts."',
        '"The period of total darkness was marked by the remaining 12 stars." Daarom: "twelve stars for the night".',
        '"summer hours being much longer than winter hours". Daarom de opening.',
        '"Hours of fixed length became commonplace only after mechanical clocks first appeared in Europe during the 14th century." Daarom het slot.']],
      ['McMaster University, R. Cockcroft & S. Symons (4 jul 2023)', 'https://news.mcmaster.ca/analysis-ancient-egyptians-measured-the-first-hour-and-changed-how-we-related-to-time/',
      ['"the inside of wooden rectangular coffin lids are sometimes decorated with an astronomical table". Daarom de scène met de sterrentabel.', '"Day time was measured using shadows cast by the sun, while night hours were primarily measured by the stars."']]],
    niet: '- Niet gezegd: waarom het juist 12 zijn (omstreden; geen verhaal over tellen op knokkels); dat de Egyptenaren al 24 gelijke uren hadden. Woestijn, piramides, schaduwklok, sterren, kistdeksel, toren en figuren zijn eigen tekenwerk; de sterrentabel is versiering, geen nagetekende echte tabel.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'In ancient Egypt, an hour in summer was longer than an hour in winter!', stemStart: 0.05, bron: SA, bronStart: 'summer', camera: { stoot: ['summer'] }, geluid: [[0.04, 'klap'], ['summer', 'boem', 0.5], ['winter', 'tik', 0.4]],
      teken: h => haak(h) + h.kin('Summer hours were *longer*!', { y: 300, g: 96, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Wait. How can an hour change length?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('An hour *changes*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'The Egyptians were among the first to split up the day. It began with a stake in the ground, and its shadow.', bron: SA, bronStart: 'stake', duoPlek: { x: 840, y: 1900, s: 0.52 }, camera: { zoom: [1.0, 1.07], midden: [540, 1350], pan: [[20, 0], [-20, 0]] }, geluid: [['stake', 'tik', 0.45], ['shadow', 'whoosh', 0.4]],
      teken: stok, tekst: h => h.kin('Follow the *shadow*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'By 1500 BC, a T-shaped shadow clock split the daylight into twelve parts.', in: 'flits', bron: SA, bronStart: '1500', duoPlek: { x: 200, y: 1900, s: 0.52 }, camera: { zoom: [1.0, 1.06], midden: [540, 1350] }, geluid: [['1500', 'tik', 0.4], ['twelve', 'ding', 0.55]],
      teken: tbalk, tekst: h => h.kin('*12* parts of day', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And at night, with no shadow?', in: 'flits', duoPlek: { x: 200, y: 1900, s: 0.52 }, camera: { zoom: [1.06, 1.1], midden: [540, 1300] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => sterren({ ...h, t: 0, op: () => 9 }), tekst: h => h.kin('And at *night*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'They watched the stars! Twelve stars marked the hours of the night.', bron: SA, bronStart: 'stars', duoPlek: { x: 880, y: 1900, s: 0.52 }, camera: { zoom: [1.0, 1.06], midden: [540, 1100], pan: [[-30, 0], [30, 0]] }, geluid: [['stars', 'ding', 0.45], ['Twelve', 'pop', 0.4], ['night', 'stijg', 0.4]],
      teken: sterren, tekst: h => h.kin('*12* night stars', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'They even painted star tables inside coffin lids. Twelve for the day, twelve for the night: twenty-four!', in: 'zweep', bron: MCM, bronStart: 'coffin', duoPlek: { x: 860, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1150], draai: [-0.5, 0.5] }, geluid: [['coffin', 'kras', 0.4], ['twenty-four', 'boem', 0.55]],
      teken: tabel, tekst: h => h.kin('12 + 12 = *24*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'But summer days are long, so each summer hour was long too. Winter hours were shorter.', in: 'flits', bron: SA, bronStart: 'summer', duoPlek: { x: 880, y: 1940, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1300] }, geluid: [['long', 'stijg', 0.4], ['shorter', 'pop', 0.45]],
      teken: seizoen, tekst: h => h.kin('Long *and* short hours', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Equal hours only caught on after mechanical clocks appeared in Europe, in the 1300s.', in: 'zweep', bron: SA, bronStart: 'mechanical', duoPlek: { x: 880, y: 1940, s: 0.5 }, camera: { zoom: [1.0, 1.07], midden: [540, 1000] }, geluid: [['Equal', 'tik', 0.4], ['clocks', 'ding', 0.5], ['1300s', 'tik', 0.4]],
      teken: toren, tekst: h => h.kin('*Equal* hours', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So our 24 hours come from Egypt?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('From *Egypt*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'The twenty-four, yes! Only now, every hour is the same length.', camera: { zoom: [1.07, 1.0] }, geluid: [['twenty-four', 'ding', 0.5], ['same', 'tik', 0.4], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Now all hours are *equal*!', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 9, 10],
  kast: { 0: [VR.zon, VR.paal], 10: [VR.ster, VR.klok] },
  kleding: { vraag: 'halsdoek', antwoord: 'zonnehoed' },
});
