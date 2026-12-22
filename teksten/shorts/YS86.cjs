// YS86 — Why does a piano have 88 keys?
// Format A "Waarom is dit zo?" (MANON-7): eerste beeld = een klavier groot in beeld, de vraag erboven.
// Outfit: strik (het Vraagteken) en lauwerkrans (Peertje).
// Bronnen (gelezen di 22 dec 2026 via hulpagent): Yamaha Corporation of America (16 okt 2017); Classic FM (Maddy Shaw
// Roberts, 27 mrt 2025).
// Niet gezegd: wie de eerste piano met 88 toetsen bouwde (Steinway, Pohlmann: omstreden); "te hoog of laag om te horen"
// (we horen tot ±20 kHz; Yamaha zegt dat we de toonhoogtes niet meer uit elkaar houden); dat elke piano 88 toetsen heeft.
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const opener = require('./opener-a.cjs');
const { cel, glans, I, f1, klem, tag, pop, zicht, sch, ellD } = DS;
const { kamer, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID2, HUID3 } = V;
const YAM = 'Yamaha', CFM = 'Classic FM';
const ZWART = '#24242A', LAK = '#3A2A22', LAKD = '#22160F', GOUD = '#E0B44A';

// ---------------------------------------------------------------- onderdelen
// een klavier met n witte toetsen, breedte w, linksboven (x,y); druk = index van een ingedrukte toets
const klavier = (x, y, n, w, hgt, druk = -1, kleur = null) => { const b = w / n; let g = `<rect x="${f1(x - 8)}" y="${f1(y - 8)}" width="${f1(w + 16)}" height="${f1(hgt + 16)}" fill="${I}" rx="6"/>`;
  for (let k = 0; k < n; k++) g += `<rect x="${f1(x + k * b)}" y="${f1(y + (k === druk ? 6 : 0))}" width="${f1(b - 2)}" height="${f1(hgt)}" fill="${kleur && kleur(k) ? kleur(k) : '#FBF7EC'}" stroke="${I}" stroke-width="${f1(Math.max(1.5, b * 0.08))}"/>`;
  for (let k = 0; k < n - 1; k++) { const p = k % 7; if (p === 2 || p === 6) continue; g += `<rect x="${f1(x + (k + 1) * b - b * 0.3)}" y="${y}" width="${f1(b * 0.6)}" height="${f1(hgt * 0.6)}" fill="${ZWART}" rx="2"/>`; }
  return g; };
const piano = h => { const druk = Math.floor(h.t * 5) % 52;
  return cel('M -460 -260 L 460 -260 L 480 60 L -480 60 Z', 0, -100, LAK, LAKD, 14) + glans('M -420 -230 L 380 -230', 10, 0.35)
    + klavier(-440, -40, 52, 880, 170, druk) + cel('M -480 130 L 480 130 L 470 200 L -470 200 Z', 0, 165, LAK, LAKD, 12)
    + `<path d="M -420 200 L -420 520 M 420 200 L 420 520" stroke="${I}" stroke-width="40"/><path d="M -420 200 L -420 520 M 420 200 L 420 520" stroke="${LAK}" stroke-width="26"/>`
    + [0, 1, 2].map(k => { const u = (h.t * 0.8 + k * 0.33) % 1; return `<g transform="translate(${f1(-200 + k * 200 + Math.sin(u * 6) * 30)} ${f1(-300 - u * 260)})" opacity="${(1 - u).toFixed(2)}"><ellipse cx="0" cy="0" rx="22" ry="16" fill="${I}" transform="rotate(-20)"/><path d="M 18 -4 L 18 -80 Q 40 -60 50 -50" fill="none" stroke="${I}" stroke-width="8"/></g>`; }).join(''); };
const vleugel = (x, y, s, n, t) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -300 -60 L 300 -60 Q 340 -200 200 -260 Q 60 -300 -300 -240 Z', 0, -150, LAK, LAKD, 12)
  + klavier(-300, -60, n, 600, 90) + `<path d="M -270 40 L -270 220 M 250 40 L 250 220 M 0 40 L 0 220" stroke="${I}" stroke-width="22"/>` + '</g>';
const zaal = (t, { muur = '#E8D6B0' } = {}) => kamer(t, { muur, muurD: '#CDB88E', vloer: HOUT, vloerY: 1640, raam: [760, 560, 220, 360] });
const bouwer = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'pruik', hoofdKleur: '#E8E4DA', romp: '#5A3A6A', rompD: '#3E2848', knopen: true, kraag: true, been: '#2E2E36', ...o });
const componist = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'geen', haar: '#6B4226', haarStijl: 'krul', romp: '#2E3A5A', rompD: '#1E2638', kraag: true, been: '#2E2E36', ...o });
const oor = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -60 -120 Q 60 -150 80 -20 Q 90 80 20 120 Q -10 140 -20 100 Q -10 60 10 30 Q -40 10 -60 -60 Z', 0, -10, '#F2C8A0', '#D9A878', 12)
  + `<path d="M -20 -70 Q 30 -90 40 -20 Q 40 20 10 30" fill="none" stroke="#B88858" stroke-width="10" stroke-linecap="round"/></g>`;
const golf = (x, y, w, f, t, kleur = ROOD, op = 1) => { let d = `M ${x} ${y}`; for (let i = 1; i <= 60; i++) { const xx = x + w * i / 60; d += ` L ${f1(xx)} ${f1(y + Math.sin(i / 60 * f * Math.PI * 2 + t * 8) * 40)}`; }
  return `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="9" stroke-linejoin="round" opacity="${op}"/>`; };

// ---------------------------------------------------------------- museumscènes
const schilderij = h => `<rect x="140" y="670" width="800" height="330" fill="#E8D6B0"/>` + vleugel(540, 900, 0.5, 18, h.t);
const haak = h => sch(540, 835, pop(h, 0, 0.3), schilderij(h)) + tag(540, 720, '54 KEYS', ROOD, zicht(h, h.op('54', 0.8), 0.2), 34);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#E8D6B0"/>` + klavier(170, 820, 52, 740, 120) + glinster(840, 760, 28, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · Italië: Bartolomeo Cristofori bouwt de eerste piano, met maar 54 toetsen
const eerste = h => zaal(h.t) + vleugel(560, 1500, 1.25, 32, h.t) + bouwer(220, 1640, 0.9, h.t, { kijk: 1, armL: 20, armR: 130, uitdr: 'trots', gebaar: 'toon', praat: true })
  + tag(540, 720, 'ITALY', I, zicht(h, h.op('Italy', 0.3), 0.2), 44) + tag(540, 800, 'BARTOLOMEO CRISTOFORI', ROOD, zicht(h, h.op('Cristofori', 0.6), 0.2), 30)
  + bord(760, 1050, '54', 'KEYS', klem((h.t - h.op('54', 1.4)) / 0.3), { g: 120 });
// 2 · componisten willen meer: hogere en lagere noten
const meer = h => { let g = zaal(h.t) + vleugel(540, 1500, 1.25, 32, h.t);
  g += componist(200, 1640, 0.9, h.t, { kijk: 1, armL: 30, armR: 150, uitdr: 'roep', gebaar: 'wijs', praat: true }) + componist(880, 1640, 0.9, h.t + 1, { kijk: -1, haar: '#C9A050', armL: 150, armR: 30, uitdr: 'grijns', gebaar: 'wijs' });
  return g + ballon(240, 1000, 'HIGHER!', klem((h.t - h.op('higher', 0.8)) / 0.3), [-20, 110]) + ballon(840, 1000, 'LOWER!', klem((h.t - h.op('lower', 1.1)) / 0.3), [20, 110]); };
// 3 · de bouwers voegen telkens toetsen toe: het klavier groeit
const groei = h => { const u = h.zacht(klem((h.t - 0.2) / 2.0)), n = Math.round(32 + 20 * u), w = 600 + 340 * u;
  let g = zaal(h.t) + `<g transform="translate(540 1300)">` + cel(`M ${f1(-w / 2 - 30)} -120 L ${f1(w / 2 + 30)} -120 L ${f1(w / 2 + 30)} 40 L ${f1(-w / 2 - 30)} 40 Z`, 0, -40, LAK, LAKD, 12) + klavier(-w / 2, -60, n, w, 140) + '</g>';
  g += bouwer(160, 1640, 0.85, h.t, { kijk: 1, armL: 20, armR: 150, uitdr: 'denk' }) + bouwer(920, 1640, 0.85, h.t + 1, { kijk: -1, armL: 150, armR: 20, uitdr: 'grijns' });
  return g + tag(540, 1060, `${Math.round(54 + 34 * u)} KEYS`, ROOD, 1, 44); };
// 4 · rond 1890: 88 toetsen, meer dan zeven octaven
const acht = h => zaal(h.t, { muur: '#E2D8C0' }) + `<g transform="translate(540 1320)">` + cel('M -500 -140 L 500 -140 L 500 40 L -500 40 Z', 0, -50, LAK, LAKD, 12) + klavier(-490, -70, 52, 980, 150, -1, k => (h.t * 20) > k ? null : null) + '</g>'
  + bord(540, 1000, '88', '7 1/4 OCTAVES', klem((h.t - h.op('88', 0.6)) / 0.3), { g: 150 }) + glinster(880, 1120, 40, (h.t % 1.2) / 1.2) + tag(540, 720, 'BY THE 1890s', I, zicht(h, h.op('1890s', 0.3), 0.2), 44);
// 5 · ons oor: boven de bovenste toets houden we tonen nauwelijks uit elkaar, onder de onderste wordt het gerommel
const oorScene = (h, kant = 'hoog') => { let g = `<rect x="-200" y="-200" width="1480" height="2400" fill="#2E2E4A"/>`;
  g += oor(540, 1000, 2.2);
  const hoog = kant === 'hoog';
  g += golf(80, 1420, 920, hoog ? 14 : 2.2, h.t, hoog ? '#F2C230' : '#7AB8E8');
  g += golf(80, 1520, 920, hoog ? 15 : 1.6, h.t + 0.3, hoog ? '#F2C230' : '#7AB8E8', 0.6);
  return g + tag(540, 1660, hoog ? 'TOP KEY: 4,186 HZ' : 'LOWER = RUMBLE', hoog ? '#C9302C' : '#2E5AA8', zicht(h, 0.3, 0.2), 38); };
const oren = h => h.t < h.op('lower', 2.0) ? oorScene(h, 'hoog') : oorScene(h, 'laag');

const VR = { noot: () => `<g transform="translate(0 20)"><ellipse cx="-10" cy="30" rx="26" ry="18" fill="${I}" transform="rotate(-20 -10 30)"/><path d="M 12 26 L 12 -60 Q 40 -40 46 -26" fill="none" stroke="${I}" stroke-width="8"/></g>`,
  toetsen: () => `<g transform="translate(-60 0)">` + klavier(0, 0, 7, 120, 70) + '</g>', oor: () => oor(0, 20, 0.45), vleugel: () => vleugel(0, 50, 0.18, 14, 0) };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS86',
  map: '2027-01-13-YS86-piano',
  nummer: 'No. 86',
  onderwerp: 'PIANO KEYS',
  pakket: {
    dag: 'woensdag 13 januari 2027', tijd: '20:00',
    gelezen: 'di 22 dec 2026',
    titel: 'Why does a piano have 88 keys?',
    intro: 'The piano that Bartolomeo Cristofori first invented in Italy had only 54 keys. As piano music developed, the range was gradually expanded in response to requests from composers. By the 1890s, the modern keyboard had become established with 88 keys spanning 7¼ octaves, from 27.5 Hz to 4,186 Hz. Why stop there? According to Yamaha, the upper limit of frequencies the human brain can discriminate is at most around 4,000 Hz, and extra notes at the bass end would sound like nothing more than a rumbling noise. (Some pianos do have more than 88 keys.)',
    feiten: ['"The piano that Bartolomeo Cristofori first invented in Italy had only 54 keys." (Yamaha, 2017)',
      '"As piano music developed and evolved, this was gradually expanded in response to requests from composers" (Yamaha)',
      '"By the 1890s, today\'s modern keyboard had become established with 88 keys spanning 7 ¼ octaves." (Yamaha)',
      '"These produce frequencies from 27.5 Hz to 4,186 Hz (4.186 kHz) when A is tuned to 440 Hz." (Yamaha)',
      '"the upper limit of frequencies that the human brain can discriminate is at the very most around 4,000 Hz." (Yamaha)',
      '"the extra notes at the bass end would, to the human ear, sound like nothing more than a rumbling noise," (Yamaha)',
      '"But the instrument\'s four-octave range was limiting." (Classic FM, 2025)'],
    bronnen: [['Yamaha Corporation of America, "Why Aren\'t There More Than 88 Keys on a Piano?" (October 16, 2017)', 'https://hub.yamaha.com/?p=4830'],
      ['Classic FM, "Why does a piano have 88 keys?", Maddy Shaw Roberts (March 27, 2025)', 'https://www.classicfm.com/discover-music/instruments/piano/why-88-keys/']],
    hashtags: '#Shorts #piano #music #history',
    tags: 'piano, 88 keys, piano keys, cristofori, keyboard, octaves, music history, hearing, pitch, history, why things are the way they are, everyday history, shorts',
    md: [['Yamaha Corporation of America (16 okt 2017; gelezen via hulpagent di 22 dec 2026)', 'https://hub.yamaha.com/?p=4830',
      ['"The piano that Bartolomeo Cristofori first invented in Italy had only 54 keys." Daarom de haak: "The first piano had only 54 keys".',
        '"gradually expanded in response to requests from composers". Daarom: "Composers kept asking for more".',
        '"By the 1890s, today\'s modern keyboard had become established with 88 keys spanning 7 ¼ octaves."',
        '"frequencies from 27.5 Hz to 4,186 Hz"; "the upper limit of frequencies that the human brain can discriminate is at the very most around 4,000 Hz." Daarom: "our brains can barely tell the notes apart" (niet: "we horen het niet").',
        '"the extra notes at the bass end would, to the human ear, sound like nothing more than a rumbling noise,"']],
      ['Classic FM, Maddy Shaw Roberts (27 mrt 2025)', 'https://www.classicfm.com/discover-music/instruments/piano/why-88-keys/',
      ['"But the instrument\'s four-octave range was limiting." Steunt dat het bereik groter moest. Hun zin over Steinway gebruiken we niet: wie de eerste 88 bouwde is omstreden.']]],
    niet: '- Niet gezegd: wie de eerste piano met 88 toetsen bouwde (Steinway, Pohlmann: omstreden); dat we tonen boven de bovenste toets niet horen (we horen veel hoger; we houden ze alleen moeilijk uit elkaar); dat elke piano 88 toetsen heeft (sommige hebben er meer; staat in de beschrijving). Cristofori en de componisten zijn eenvoudige getekende figuren, niet naar een portret. Piano, zaal en decor zijn eigen tekenwerk.',
  },
  scenes: [
    opener({ vraag: 'Why do pianos have *88 keys*?', stem: 'Why does a piano have exactly eighty-eight keys?', ding: piano, schaal: 1.0, kleur: ['#E8DDF2', '#D6C6EA'] }),
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Fun fact: the first piano had only 54 keys!', stemStart: 0.05, bron: YAM, bronStart: '54', camera: { stoot: ['54'] }, geluid: [[0.04, 'klap'], ['54', 'boem', 0.5]],
      teken: h => haak(h) + h.kin('Only *54* keys!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Only 54? So who added the rest?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => schilderij(h) + h.kin('Who added the *rest*?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'It started in Italy. Bartolomeo Cristofori invented the piano, with just 54 keys.', bron: YAM, bronStart: 'Italy', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1250] }, geluid: [['Italy', 'tik', 0.4], ['Cristofori', 'pop', 0.4], ['54', 'ding', 0.5]],
      teken: eerste, tekst: h => h.kin('The *first* piano', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'But composers kept asking for more. Higher notes! Lower notes!', in: 'flits', bron: YAM, bronStart: 'composers', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300], schud: [1.0] }, geluid: [['composers', 'tik', 0.4], ['Higher', 'pop', 0.5], ['Lower', 'boem', 0.5]],
      teken: meer, tekst: h => h.kin('More *notes*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So piano makers kept adding keys, bit by bit.', in: 'flits', bron: YAM, bronStart: 'adding', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1300] }, geluid: [['adding', 'pop', 0.4], ['bit', 'tik', 0.4], [-0.6, 'stijg', 0.4]],
      teken: groei, tekst: h => h.kin('*More* keys', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So why did they stop at 88?', in: 'flits', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [540, 1200] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => groei({ ...h, t: 9, op: () => 0 }), tekst: h => h.kin('Why *stop* at 88?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'By the 1890s, 88 keys was the standard: over seven octaves.', bron: YAM, bronStart: '1890s', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1200], stoot: ['88'] }, geluid: [['1890s', 'tik', 0.4], ['88', 'boem', 0.55], ['octaves', 'ding', 0.5]],
      teken: acht, tekst: h => h.kin('The *standard*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Above the top key, our brains can barely tell notes apart. And lower notes would just sound like a rumble.', in: 'flits', bron: YAM, bronStart: 'brains', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1100], stoot: ['rumble'] }, geluid: [['brains', 'tik', 0.4], ['apart', 'pop', 0.4], ['rumble', 'boem', 0.6]],
      teken: oren, tekst: h => h.kin('Your *ears* decide', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So 88 is all about our ears!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('All about our *ears*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Composers wanted more, and our ears said enough. Eighty-eight keys!', camera: { zoom: [1.07, 1.0] }, geluid: [['more', 'pop', 0.4], ['enough', 'klap', 0.4], ['keys', 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Ears said *enough*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [1, 2, 9, 10],
  kast: { 1: [VR.toetsen, VR.noot], 2: [VR.vleugel, VR.noot], 9: [VR.oor, VR.toetsen], 10: [VR.noot, VR.oor] },
  kleding: { vraag: 'strik', antwoord: 'lauwerkrans' },
});
