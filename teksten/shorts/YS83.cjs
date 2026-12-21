// YS83 — Why do firefighters slide down poles?
// Nieuwe uitleg (Andries zo 20 dec 2026 ±12:45: "Goed, maak af" op proef YS77): museum → zoom het schilderij in →
// schermvullende getekende verhaalscènes met het duo erin → terug naar het museum.
// Opening met een verrassend feit: een van de eerste brandweerpalen stond op een hooizolder.
// Outfit: sjaal (het Vraagteken) en wintermuts (Peertje).
// Bronnen (gelezen zo 20 dec 2026): Hartsdale Fire District (4 feb 2021); CBS News Chicago (25 feb 2019).
// Niet gezegd: "de allereerste" paal (omstreden: ook New York en St. Joseph claimen het); 21 april 1878; wanneer heel
// Chicago palen kreeg ("soon"); dat Kenyon het onderhoud betaalde; dat de paal een hooibinderspaal was.
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const donkerK = c => DS.donker(c, 0.7);
const { cel, glans, I, GEEL, f1, klem, tag, band, pop, zicht, sch, ellD } = DS;
const { lucht, nacht, kamer, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID3 } = V;
const HFD = 'Hartsdale Fire District', CBS = 'CBS News Chicago';
const HOOI = '#E8C35A', HOOID = '#C99A2E', MESSING = '#E0B44A', MESSINGD = '#A8822A', BAKSTEEN = '#B8563E', BAKSTEEND = '#8E3E2C';

// ---------------------------------------------------------------- onderdelen
const hooi = (x, y, s, t) => { let g = `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -160 0 Q -170 -120 -60 -150 Q 0 -190 70 -150 Q 170 -120 160 0 Z', 0, -70, HOOI, HOOID, 10);
  for (let k = 0; k < 12; k++) { const a = -150 + k * 26; g += `<path d="M ${a} ${-20 - (k % 3) * 30} q ${10 + Math.sin(t * 3 + k) * 6} -30 ${20} -50" fill="none" stroke="${HOOID}" stroke-width="5" stroke-linecap="round"/>`; }
  return g + '</g>'; };
const paal = (x, y1, y2, messing = false) => `<path d="M ${x} ${y1} L ${x} ${y2}" stroke="${I}" stroke-width="34"/><path d="M ${x} ${y1} L ${x} ${y2}" stroke="${messing ? MESSING : HOUTL}" stroke-width="22"/>` + glans(`M ${x - 4} ${y1 + 10} L ${x - 4} ${y2 - 10}`, 6, messing ? 0.8 : 0.4);
const paard = (x, y, s, t) => { const b = Math.sin(t * 3) * 4;
  return `<g transform="translate(${x} ${y}) scale(${s})">` + [[-90], [-50], [60], [100]].map(([dx]) => band(`M ${dx} -70 L ${dx} 40`, 30, I) + band(`M ${dx} -70 L ${dx} 40`, 18, '#7A4A2A')).join('')
    + cel('M -130 -170 Q -150 -60 -100 -60 L 120 -60 Q 160 -80 150 -170 Q 80 -200 -100 -195 Z', 0, -120, '#9A5A34', '#6E3E20', 12)
    + cel(`M 120 -180 L 170 -310 Q 230 ${-330 + b} 250 -270 L 210 -200 Z`, 190, -250, '#9A5A34', '#6E3E20', 10) + `<circle cx="215" cy="-280" r="8" fill="${I}"/>`
    + `<path d="M 150 -300 Q 130 -240 120 -190" fill="none" stroke="#3A2A1E" stroke-width="16"/><path d="M -130 -160 Q -180 -120 -170 -60" fill="none" stroke="#3A2A1E" stroke-width="14" stroke-linecap="round"/></g>`; };
const wagen = (x, y, s, t) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -200 -160 L 200 -160 L 220 -40 L -220 -40 Z', 0, -100, ROOD, '#A8301E', 12)
  + `<circle cx="-130" cy="0" r="54" fill="${I}"/><circle cx="130" cy="0" r="54" fill="${I}"/><circle cx="-130" cy="0" r="38" fill="${MESSING}"/><circle cx="130" cy="0" r="38" fill="${MESSING}"/>`
  + `<g transform="rotate(${f1(t * 200)} -130 0)"><path d="M -168 0 L -92 0 M -130 -38 L -130 38" stroke="${I}" stroke-width="6"/></g><g transform="rotate(${f1(t * 200)} 130 0)"><path d="M 92 0 L 168 0 M 130 -38 L 130 38" stroke="${I}" stroke-width="6"/></g>`
  + cel('M -40 -240 L 40 -240 L 50 -160 L -50 -160 Z', 0, -200, MESSING, MESSINGD, 8) + `<circle cx="0" cy="-252" r="18" fill="${MESSING}" stroke="${I}" stroke-width="6"/>` + glans('M -180 -140 L 120 -140', 8, 0.5) + '</g>';
// drie verdiepingen door elkaar: hooizolder boven, slaapzaal midden, stal met wagen onder
const kazerne = (t, { open = 0, messing = false, alarm = 0 } = {}) => { let g = `<rect x="-200" y="-200" width="1480" height="2400" fill="${BAKSTEEN}"/>`;
  for (let r = 0; r < 44; r++) for (let c = -1; c < 11; c++) g += `<rect x="${c * 120 + (r % 2) * 60}" y="${r * 48}" width="112" height="40" fill="none" stroke="${BAKSTEEND}" stroke-width="3" stroke-opacity="0.5"/>`;
  const vloer = y => `<rect x="-200" y="${y}" width="1480" height="40" fill="${HOUT}" stroke="${I}" stroke-width="8"/>`;
  g += `<rect x="-200" y="400" width="1480" height="400" fill="#C9A06A"/>` + hooi(220, 780, 1.0, t) + hooi(560, 780, 0.8, t) + hooi(860, 780, 1.1, t);
  g += vloer(800) + `<rect x="-200" y="840" width="1480" height="420" fill="#E8DCC0"/>`;
  for (const x of [140, 420]) g += cel(`M ${x - 90} 1220 L ${x + 90} 1220 L ${x + 90} 1170 L ${x - 90} 1170 Z`, x, 1195, WIT, '#C9C6BC', 8) + `<path d="M ${x - 90} 1220 L ${x - 90} 1250 M ${x + 90} 1220 L ${x + 90} 1250" stroke="${I}" stroke-width="10"/>`;
  for (let k = 0; k < 4; k++) g += `<path d="M ${-200 + k * 380} 400 L ${-200 + k * 380} 800" stroke="${HOUTD}" stroke-width="26"/>`;
  for (const [hx, k] of [[640, '#2E3A5A'], [700, '#3A4A6A']]) g += `<circle cx="${hx}" cy="880" r="7" fill="${I}"/>` + cel(`M ${hx - 26} 884 L ${hx + 26} 884 L ${hx + 34} 1010 L ${hx - 34} 1010 Z`, hx, 950, k, donkerK(k), 8) + cel(`M ${hx - 34} 872 Q ${hx} 836 ${hx + 34} 872 Z`, hx, 860, ROOD, '#A8301E', 6);
  g += `<g transform="translate(1000 1120)">` + [44, 32, 20].map(r => `<circle r="${r}" fill="none" stroke="${I}" stroke-width="16"/><circle r="${r}" fill="none" stroke="#C9A04A" stroke-width="8"/>`).join('') + `</g>`;
  g += `<g transform="translate(560 1090) rotate(-20)"><path d="M 0 -70 L 0 70" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M 0 -70 L 0 70" stroke="${HOUTL}" stroke-width="8" stroke-linecap="round"/>` + cel('M 0 -70 L 40 -80 Q 50 -56 40 -36 L 0 -46 Z', 24, -58, '#C9CED6', '#8E949E', 6) + `</g>`;
  g += vloer(1260) + `<rect x="-200" y="1300" width="1480" height="800" fill="#9A8A74"/>`;
  if (open > 0) g += `<rect x="${f1(740 - 70 * open)}" y="800" width="${f1(140 * open)}" height="40" fill="${I}"/><rect x="${f1(740 - 70 * open)}" y="1260" width="${f1(140 * open)}" height="40" fill="${I}"/>`;
  if (open > 0.5) g += paal(740, 420, 1820, messing);
  if (alarm > 0) g += `<g transform="translate(960 900) rotate(${f1(Math.sin(t * 40) * 14 * alarm)})"><path d="M -40 40 Q -40 -30 0 -40 Q 40 -30 40 40 Z" fill="${MESSING}" stroke="${I}" stroke-width="7"/><circle cx="0" cy="48" r="10" fill="${I}"/></g>`
    + `<path d="M 900 860 l -30 -20 M 1020 860 l 30 -20 M 900 940 l -30 20 M 1020 940 l 30 20" stroke="${I}" stroke-width="7" stroke-linecap="round" opacity="${alarm.toFixed(2)}"/>`;
  return g; };
const brandweer = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'brandweer', romp: '#2E3A5A', rompD: '#1E2638', knopen: true, been: '#2E3A5A', huid: HUID3, haar: '#1E1A16', ...o });
const trap = (x, y1, y2, n) => { let g = ''; for (let k = 0; k < n; k++) { const yy = y1 + (y2 - y1) * k / n, xx = x + k * 30; g += cel(`M ${xx} ${f1(yy)} L ${xx + 90} ${f1(yy)} L ${xx + 90} ${f1(yy + 26)} L ${xx} ${f1(yy + 26)} Z`, xx + 45, yy + 13, HOUTL, HOUTD, 6); } return g; };

// ---------------------------------------------------------------- museumscènes
const bordje = h => `<rect x="140" y="670" width="800" height="330" fill="#F3E3C8"/>` + paal(540, 680, 990, true) + `<g transform="translate(0 ${f1(Math.min(240, (h.t * 140) % 300))})">` + `<circle cx="540" cy="740" r="26" fill="${ROOD}" stroke="${I}" stroke-width="6"/></g>` + hooi(300, 990, 0.6, h.t) + wagen(780, 985, 0.4, h.t);
const haak = h => sch(540, 835, pop(h, 0, 0.3), bordje(h)) + tag(300, 720, 'HAYLOFT?', ROOD, zicht(h, h.op('hayloft', 1.0), 0.2), 30);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#F3E3C8"/>` + paal(380, 680, 990, true) + wagen(700, 985, 0.42, h.t) + glinster(380, 740, 26, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · Chicago, 1870s: drie verdiepingen; boven het hooi voor de paarden
const station = h => { let g = kazerne(h.t);
  g += paard(220, 1820, 0.9, h.t) + wagen(760, 1800, 1.0, 0);
  g += brandweer(140, 1250, 0.7, h.t, { armL: 10, armR: 40, uitdr: 'grijns', praat: true }) + brandweer(420, 1250, 0.7, h.t + 1, { armL: 10, armR: 30, kijk: -1, uitdr: 'lach' });
  return g + tag(540, 600, 'HAY FOR THE HORSES', I, zicht(h, h.op('hay', 0.6), 0.2), 40) + tag(800, 1000, 'COMPANY 21', ROOD, zicht(h, h.op('21', 0.6), 0.2), 34); };
// 2 · de bel gaat; trappen zijn te traag
const traag = h => { const u = klem((h.t - 0.4) / 1.6);
  let g = kazerne(h.t, { alarm: klem(h.t / 0.3) }) + trap(80, 1240, 1780, 10);
  g += brandweer(120 + 300 * u, 1240 + 540 * u, 0.75, h.t, { lopen: 1, armL: 40, armR: 60, uitdr: 'roep' });
  g += brandweer(60 + 200 * klem(u - 0.2), 1240 + 360 * klem(u - 0.2), 0.75, h.t + 1, { lopen: 1, armL: 40, armR: 60, uitdr: 'schrik' });
  g += paard(800, 1820, 0.85, h.t);
  return g + ballon(560, 1000, 'SLOW!', klem((h.t - h.op('slow', 1.2)) / 0.3), [-80, 100]); };
// 3 · George Reid glijdt langs de hooipaal naar beneden
const reid = h => { const s = h.op('slid', 0.8), u = h.zacht(klem((h.t - s) / 0.6));
  let g = kazerne(h.t, { open: 1 });
  g += brandweer(740, 760 + 1060 * u, 0.75, h.t, { armL: 170, armR: 170, uitdr: u > 0 && u < 1 ? 'lach' : u >= 1 ? 'trots' : 'verbaasd', gebaar: u >= 1 ? 'juich' : null });
  if (u > 0 && u < 1) for (let k = 0; k < 4; k++) g += `<path d="M ${700 + k * 26} ${f1(560 + 1060 * u - 80 - k * 30)} l 0 -60" stroke="${WIT}" stroke-width="8" stroke-linecap="round" opacity="0.7"/>`;
  return g + paard(220, 1820, 0.85, h.t) + tag(400, 1120, 'WHOOSH!', ROOD, zicht(h, s + 0.2, 0.2), 52); };
// 4 · kapitein Kenyon heeft een idee: een vaste paal
const idee = h => { const q = klem((h.t - h.op('permanent', 0.6)) / 0.4);
  let g = kazerne(h.t, { open: q });
  g += brandweer(400, 1250, 0.95, h.t, { hoofd: 'pet', hoofdKleur: '#1E2638', armL: 20, armR: 150, kijk: 1, baard: '#1E1A16', uitdr: q > 0 ? 'grijns' : h.t > 0.35 ? 'verbaasd' : 'denk', gebaar: q > 0 ? 'wijs' : h.t > 0.35 ? null : 'denk', praat: q > 0 });
  { const q = klem((h.t - 0.2) / 0.4); if (q > 0) g += `<g transform="translate(400 700) scale(${(0.4 + 0.6 * V.veer(q)).toFixed(3)})"><circle r="70" fill="#FFE08A" fill-opacity="0.35"/>` + cel('M -34 10 Q -46 -20 -30 -42 Q 0 -70 30 -42 Q 46 -20 34 10 Q 20 22 18 34 L -18 34 Q -20 22 -34 10 Z', 0, -10, '#FFF4C8', '#F2C230', 8) + `<rect x="-18" y="34" width="36" height="24" rx="4" fill="#B8BEC8" stroke="${I}" stroke-width="6"/><path d="M -10 0 q 10 -16 20 0" fill="none" stroke="#E8A020" stroke-width="5"/>` + [0, 1, 2, 3, 4].map(k => { const an = (-150 + k * 30) * Math.PI / 180; return `<path d="M ${f1(Math.cos(an) * 62)} ${f1(Math.sin(an) * 62 - 10)} L ${f1(Math.cos(an) * 84)} ${f1(Math.sin(an) * 84 - 10)}" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`; }).join('') + '</g>'; }
  return g + tag(620, 1120, 'CAPT. DAVID B. KENYON', I, zicht(h, h.op('Kenyon', 0.4), 0.2), 36) + bord(800, 1000, '1878', 'A HOLE + A POLE', klem((h.t - h.op('1878', 1.4)) / 0.3), { g: 100 }); };
// 5 · iedereen glijdt naar beneden; Chicago neemt het over
const glijden = h => { let g = kazerne(h.t, { open: 1, alarm: 1 });
  for (let i = 0; i < 3; i++) { const u = klem((h.t - 0.2 - i * 0.45) / 0.6); if (u > 0) g += brandweer(740, 900 + 900 * h.zacht(u), 0.7, h.t + i, { armL: 170, armR: 170, uitdr: u < 1 ? 'lach' : 'grijns' }); }
  g += wagen(330, 1800, 1.0, h.t * klem(h.t - 1.6)) + paard(-40, 1820, 0.85, h.t);
  return g + tag(540, 600, 'CHICAGO', I, zicht(h, h.op('Chicago', 0.4), 0.2), 52); };
// 6 · 1880: een glanzende koperen paal
const messing = h => { let g = kazerne(h.t, { open: 1, messing: true });
  for (let k = 0; k < 4; k++) g += glinster(740 + (k % 2 ? 24 : -24), 600 + k * 280, 36, ((h.t * 0.8 + k * 0.25) % 1));
  g += brandweer(400, 1820, 1.0, h.t, { armL: 20, armR: 120, kijk: 1, uitdr: 'trots', gebaar: 'toon', praat: true }) + wagen(900, 1800, 0.9, 0);
  return g + bord(540, 1000, '1880', 'BRASS', klem((h.t - h.op('1880', 0.6)) / 0.3), { g: 110 }); };

const VR = { helm: () => `<g transform="translate(0 40)">` + cel('M -60 0 Q -50 -70 0 -74 Q 50 -70 60 0 Q 20 -10 0 -10 Q -20 -10 -60 0 Z', 0, -40, ROOD, '#A8301E', 8) + '</g>', hooi: () => hooi(0, 60, 0.35, 0), wagen: () => wagen(0, 60, 0.3, 0), bel: () => `<path d="M -40 40 Q -40 -30 0 -40 Q 40 -30 40 40 Z" fill="${MESSING}" stroke="${I}" stroke-width="7"/>` };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS83',
  map: '2027-01-10-YS83-brandweerpaal',
  nummer: 'No. 83',
  onderwerp: 'FIRE POLES',
  pakket: {
    dag: 'zondag 10 januari 2027', tijd: '20:00',
    gelezen: 'zo 20 dec 2026',
    titel: 'Why do firefighters slide down poles?',
    intro: 'In the 1870s, Captain David B. Kenyon of Chicago\'s Engine Company No. 21, the city\'s first African-American engine company, worked in a three-story fire station. The top floor was the hayloft for the hay of the fire engine horses. Stairs were not particularly fast. One day firefighter George Reid slid down a pole from the hayloft to answer a call, which inspired Kenyon to create a permanent pole. In 1878 he convinced his chief to cut the hole and install it, and the chief soon ordered poles in all Chicago fire stations. In 1880 the first brass pole was installed, in Worcester. Other cities also claim early poles.',
    feiten: ['"Captain David B. Kenyon of Chicago\'s all-black Engine Company No. 21 worked in a three-story fire station." (Hartsdale Fire District, 2021)',
      '"the top floor was the hayloft to store the winter supply of hay for the fire engines\' horses" (Hartsdale Fire District)',
      'Stairs and chutes were "not particularly fast in getting the firefighters down to the apparatus" (Hartsdale Fire District)',
      '"Firefighter George Reid slid down the pole to respond to a call for help once"; "which inspired Kenyon to create a permanent pole" (Hartsdale Fire District)',
      '"In 1878 Kenyon convinced his chief to make the necessary hole in the building and install the pole"; "the chief of the department ordered the poles to be installed in all Chicago fire stations" (Hartsdale Fire District)',
      '"In 1880 the first brass pole was installed in the Worcester Fire Department" (Hartsdale Fire District)',
      'Engine 21 was "Chicago\'s first African-American engine company" (CBS News Chicago, 2019)'],
    bronnen: [['Hartsdale Fire District, "Celebrating Black History Month – Inventor of the Fire Pole" (February 4, 2021)', 'https://www.hartsdalefire.gov/2021-02-04-celebrating-black-history-month-inventor-of-the-fire-pole'],
      ['CBS News Chicago, "History Of The Fire Pole Started With Black Chicago Firehouse In 1870s" (February 25, 2019)', 'https://www.cbsnews.com/chicago/news/fire-pole-black-history-month-chicago-fire-department']],
    hashtags: '#Shorts #firefighters #history #chicago',
    tags: 'fire pole, firefighters, fire station, firehouse, chicago, david kenyon, engine company 21, brass pole, history, why things are the way they are, everyday history, shorts',
    md: [['Hartsdale Fire District (4 feb 2021; gelezen via hulpagent zo 20 dec 2026)', 'https://www.hartsdalefire.gov/2021-02-04-celebrating-black-history-month-inventor-of-the-fire-pole',
      ['"Captain David B. Kenyon of Chicago\'s all-black Engine Company No. 21 worked in a three-story fire station."',
        '"the top floor was the hayloft to store the winter supply of hay for the fire engines\' horses". Daarom de opening: "a pole in a hayloft".',
        'Trappen en glijbanen "not particularly fast". Daarom: "Stairs were slow."',
        '"Firefighter George Reid slid down the pole to respond to a call for help once"; "inspired Kenyon to create a permanent pole".',
        '"In 1878 Kenyon convinced his chief to make the necessary hole in the building and install the pole"; daarna "ordered the poles to be installed in all Chicago fire stations". Daarom "soon", zonder datum.',
        '"In 1880 the first brass pole was installed in the Worcester Fire Department".']],
      ['CBS News Chicago (25 feb 2019)', 'https://www.cbsnews.com/chicago/news/fire-pole-black-history-month-chicago-fire-department',
      ['"Chicago\'s first African-American engine company". Deze bron noemt een andere volgorde voor de uitrol; daarom zeggen we "soon" zonder jaar.']]],
    niet: '- Niet gezegd: dat dit de allereerste brandweerpaal was (New York en St. Joseph claimen ook vroege palen; we zeggen "one of the first"); 21 april 1878; wanneer heel Chicago palen kreeg; dat Kenyon het onderhoud betaalde. Kenyon en Reid zijn eenvoudige getekende figuren, niet naar een portret. Kazerne, hooi, paarden, wagen en decor zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'One of the first fire poles stood in a hayloft!', stemStart: 0.05, bron: HFD, bronStart: 'hayloft', camera: { stoot: ['hayloft'] }, geluid: [[0.04, 'klap'], ['poles', 'whoosh', 0.45], ['hayloft', 'boem', 0.5]],
      teken: h => haak(h) + h.kin('A pole in a *hayloft*!', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Hay? In a fire station?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('*Hay* in a fire station?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Yes! Chicago, the 1870s. Engine Company 21 had three floors, and up top: hay for the horses.', bron: HFD, bronStart: 'Chicago', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1100], pan: [[0, -40], [0, 40]] }, geluid: [['Chicago', 'tik', 0.4], ['hay', 'pop', 0.4], ['horses', 'tik', 0.4]],
      teken: station, tekst: h => h.kin('Hay for the *horses*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'When the bell rang, everyone ran down the stairs. Too slow!', in: 'flits', bron: HFD, bronStart: 'stairs', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.07], midden: [500, 1400], schud: [0.0, 0.8] }, geluid: [[0.05, 'ding', 0.6], ['stairs', 'tik', 0.4], ['slow', 'boem', 0.5]],
      teken: traag, tekst: h => h.kin('Stairs: too *slow*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Then firefighter George Reid slid down a pole from the hayloft. Fast!', in: 'zweep', bron: HFD, bronStart: 'Reid', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [740, 1200], pan: [[0, -60], [0, 60]] }, geluid: [['slid', 'whoosh', 0.55], ['Fast', 'klap', 0.5]],
      teken: reid, tekst: h => h.kin('*Whoosh!*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And the captain saw that?', in: 'flits', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [500, 1200] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => idee({ ...h, t: 0, op: () => 9 }), tekst: h => h.kin('The *captain* saw?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'He did! Captain David Kenyon wanted a permanent pole. In 1878, his chief let him cut the hole.', bron: HFD, bronStart: 'Kenyon', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1100], draai: [-0.5, 0.5] }, geluid: [['Kenyon', 'tik', 0.4], ['permanent', 'ding', 0.5], ['hole', 'kras', 0.5]],
      teken: idee, tekst: h => h.kin('A *permanent* pole', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'It worked so well that the chief soon ordered poles for every Chicago station.', in: 'zweep', bron: HFD, bronStart: 'Chicago', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [600, 1300], stoot: ['every'] }, geluid: [['worked', 'whoosh', 0.45], ['every', 'boem', 0.5]],
      teken: glijden, tekst: h => h.kin('*Every* station!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And in 1880, the first shiny brass pole went up, in Worcester.', in: 'flits', bron: HFD, bronStart: '1880', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.07], midden: [740, 1100] }, geluid: [['1880', 'tik', 0.4], ['brass', 'ding', 0.6]],
      teken: messing, tekst: h => h.kin('*Brass* poles', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So it all started with hay!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('Started with *hay*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Hay, horses, and one fast slide. That is how the fire pole began!', camera: { zoom: [1.07, 1.0] }, geluid: [['horses', 'tik', 0.4], ['slide', 'whoosh', 0.5], ['pole', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('One fast *slide*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 9, 10],
  kast: { 0: [VR.helm, VR.hooi], 10: [VR.wagen, VR.bel] },
  kleding: { vraag: 'sjaal', antwoord: 'wintermuts' },
});
