// YS84 — Why is a basketball hoop 10 feet high?
// Format A "Waarom is dit zo?" (MANON-7, Andries ma 21 dec 2026 ±20:35): eerste beeld = de ring groot met de vraag erboven.
// Daarna de uitleg zoals in YS77–YS83: museum → zoom het schilderij in → verhaalscènes → terug naar het museum.
// Outfit: stopwatch (het Vraagteken) en zonnehoed (Peertje).
// Bronnen (gelezen di 22 dec 2026 via hulpagent): Mass Moments (Mass Humanities); Springfield College.
// Niet gezegd: waarom 10 voet later bleef (geen bron zegt het); de datum van de eerste openbare wedstrijd; dat de bodems
// later uit de manden gingen (niet nagelezen); de 9 voet uit een andere tekst.
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const opener = require('./opener-a.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, band, pop, zicht, sch } = DS;
const { mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID2, HUID3 } = V;
const MM = 'Mass Moments', SC = 'Springfield College';
const ORANJE = '#E8702A', ORANJED = '#B8521A', PERZIK = '#F2A65A', MAND = '#C9934A', MANDD = '#8E6430', MUUR = '#D9C7A4', MUURD = '#BFA984';

// ---------------------------------------------------------------- onderdelen
const bal = (x, y, r, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${f1(rot)})">` + cel(`M ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 A ${r} ${r} 0 1 0 ${-r} 0 Z`, 0, 0, ORANJE, ORANJED, 10)
  + `<path d="M ${-r} 0 L ${r} 0 M 0 ${-r} L 0 ${r} M ${f1(-r * 0.7)} ${f1(-r * 0.7)} Q 0 0 ${f1(-r * 0.7)} ${f1(r * 0.7)} M ${f1(r * 0.7)} ${f1(-r * 0.7)} Q 0 0 ${f1(r * 0.7)} ${f1(r * 0.7)}" fill="none" stroke="${I}" stroke-width="${f1(r * 0.08)}"/>` + glans(`M ${f1(-r * 0.5)} ${f1(-r * 0.6)} Q ${f1(-r * 0.2)} ${f1(-r * 0.8)} ${f1(r * 0.1)} ${f1(-r * 0.75)}`, 6, 0.6) + '</g>';
const ring = h => `<path d="M -20 -40 L -20 520" stroke="${I}" stroke-width="44"/><path d="M -20 -40 L -20 520" stroke="#8E949E" stroke-width="30"/>`
  + cel('M -300 -420 L 300 -420 L 300 -60 L -300 -60 Z', 0, -240, '#FFFFFF', '#D8DCE2', 14) + `<rect x="-110" y="-250" width="220" height="150" fill="none" stroke="${ORANJE}" stroke-width="14"/>`
  + [...Array(7)].map((_, k) => { const x = -150 + k * 50, sw = Math.sin(h.t * 3 + k) * 6; return `<path d="M ${x} -40 Q ${f1(x * 0.8 + sw)} 60 ${f1(x * 0.6)} 150" fill="none" stroke="#FFFFFF" stroke-width="7"/><path d="M ${x} -40 Q ${f1(x * 0.8 + sw)} 60 ${f1(x * 0.6)} 150" fill="none" stroke="${I}" stroke-width="2"/>`; }).join('')
  + `<ellipse cx="0" cy="-40" rx="170" ry="34" fill="none" stroke="${I}" stroke-width="26"/><ellipse cx="0" cy="-40" rx="170" ry="34" fill="none" stroke="${ORANJE}" stroke-width="14"/>`
  + bal(-260, 380, 70, h.t * 40);
// een perzikmand van gevlochten latten, met een paar perziken als hij nog vol is
const mand = (x, y, s, vol = false) => { let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  if (vol) for (const [px, py] of [[-50, -96], [0, -110], [50, -96], [-24, -120], [26, -122]]) g += cel(`M ${px - 28} ${py} A 28 28 0 1 0 ${px + 28} ${py} A 28 28 0 1 0 ${px - 28} ${py} Z`, px, py, PERZIK, '#D9783A', 6);
  g += cel('M -90 -90 L 90 -90 L 70 60 L -70 60 Z', 0, -15, MAND, MANDD, 10);
  for (let k = 0; k < 5; k++) g += `<path d="M ${-86 + k * 4} ${-60 + k * 28} L ${86 - k * 4} ${-60 + k * 28}" stroke="${MANDD}" stroke-width="7"/>`;
  for (let k = 0; k < 6; k++) g += `<path d="M ${-75 + k * 30} -90 L ${-60 + k * 24} 60" stroke="${MANDD}" stroke-width="4" opacity="0.7"/>`;
  return g + `<ellipse cx="0" cy="-90" rx="92" ry="16" fill="${MANDD}" stroke="${I}" stroke-width="8"/></g>`; };
const doos = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -70 -120 L 70 -120 L 70 20 L -70 20 Z', 0, -50, '#D9B98A', '#B08E5E', 10) + `<path d="M -70 -90 L 70 -90" stroke="#B08E5E" stroke-width="6"/>` + '</g>';
// de oude zaal: houten vloer, bakstenen muur, een balkon met een lage leuning op 10 voet
const RAIL = 980;
const zaal = (t, { manden = 0, maat = 0 } = {}) => { let g = `<rect x="-200" y="-200" width="1480" height="2400" fill="${MUUR}"/>`;
  for (let r = 0; r < 30; r++) g += `<path d="M -200 ${r * 64} L 1280 ${r * 64}" stroke="${MUURD}" stroke-width="3" opacity="0.6"/>`;
  for (const x of [120, 540, 960]) g += cel(`M ${x - 90} 260 L ${x + 90} 260 L ${x + 90} 600 L ${x - 90} 600 Z`, x, 430, '#BFE0F2', '#9CC8E2', 10) + `<path d="M ${x} 260 L ${x} 600 M ${x - 90} 430 L ${x + 90} 430" stroke="${I}" stroke-width="8"/>`;
  // balkon
  g += `<rect x="-200" y="${RAIL - 150}" width="1480" height="60" fill="${HOUTD}" stroke="${I}" stroke-width="8"/>`;
  for (let k = 0; k < 26; k++) g += `<path d="M ${-180 + k * 60} ${RAIL - 90} L ${-180 + k * 60} ${RAIL}" stroke="${HOUT}" stroke-width="12"/>`;
  g += `<rect x="-200" y="${RAIL - 10}" width="1480" height="34" fill="${HOUTL}" stroke="${I}" stroke-width="8"/>`;
  // vloer
  g += `<rect x="-200" y="1640" width="1480" height="600" fill="#D9A866"/>`;
  for (let k = 0; k < 14; k++) g += `<path d="M ${-200 + k * 110} 1640 L ${-400 + k * 140} 2240" stroke="#B88848" stroke-width="5"/>`;
  g += `<path d="M -200 1640 L 1280 1640" stroke="${I}" stroke-width="8"/>`;
  if (manden > 0) for (const x of [150, 930]) g += sch(x, RAIL + 20, manden, mand(x, RAIL + 100, 0.9) + `<path d="M ${x - 60} ${RAIL + 6} l 0 14 M ${x + 60} ${RAIL + 6} l 0 14" stroke="${I}" stroke-width="10" stroke-linecap="round"/>`);
  if (maat > 0) { const y0 = 1640, y1 = RAIL + 10, yy = y0 + (y1 - y0) * maat;
    g += `<path d="M 540 ${y0} L 540 ${f1(yy)}" stroke="${ROOD}" stroke-width="12" stroke-dasharray="30 18"/>` + `<path d="M 500 ${f1(yy)} L 580 ${f1(yy)}" stroke="${ROOD}" stroke-width="12"/>`; }
  return g; };
const naismith = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'geen', haar: '#3A2A1E', romp: '#2E3A5A', rompD: '#1E2638', knopen: true, kraag: true, been: '#2E2E36', baard: '#3A2A1E', ...o });
const conciërge = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'pet', hoofdKleur: '#5A4A3A', romp: '#7A8A6A', been: '#4A4A52', huid: HUID2, haar: '#9A9A9A', schort: '#C9B48A', ...o });
const speler = (x, y, s, t, kleur, o = {}) => mens(x, y, s, { t, hoofd: 'geen', romp: kleur, been: '#2E2E36', huid: o.huid || HUID3, haar: o.haar || '#1E1A16', ...o });

// ---------------------------------------------------------------- museumscènes
const schilderij = h => `<rect x="140" y="670" width="800" height="330" fill="${MUUR}"/>` + `<rect x="140" y="830" width="800" height="18" fill="${HOUTL}" stroke="${I}" stroke-width="5"/>` + mand(300, 900, 0.5) + mand(780, 900, 0.5) + bal(540, 950, 36, h.t * 60);
const haak = h => sch(540, 835, pop(h, 0, 0.3), schilderij(h)) + tag(540, 720, 'A BALCONY', ROOD, zicht(h, h.op('balcony', 0.7), 0.2), 34);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="${MUUR}"/>` + `<rect x="140" y="830" width="800" height="18" fill="${HOUTL}" stroke="${I}" stroke-width="5"/>` + mand(540, 900, 0.5) + glinster(600, 760, 28, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · Springfield, 1891: een lege zaal en een docent met een idee
const school = h => zaal(h.t) + naismith(540, 1640, 1.0, h.t, { armL: 20, armR: 140, kijk: 1, uitdr: 'denk', gebaar: h.t > 0.5 ? null : 'denk', praat: true })
  + tag(540, 700, 'SPRINGFIELD, 1891', I, zicht(h, h.op('Springfield', 0.4), 0.2), 40) + tag(540, 780, 'JAMES NAISMITH', ROOD, zicht(h, h.op('Naismith', 0.8), 0.2), 34);
// 2 · hij vraagt de conciërge om twee dozen
const dozen = h => { const q = pop(h, h.op('boxes', 0.8), 0.3);
  return zaal(h.t) + naismith(320, 1640, 0.95, h.t, { armL: 30, armR: 120, kijk: 1, uitdr: 'grijns', gebaar: 'wijs', praat: true }) + conciërge(780, 1640, 0.95, h.t + 1, { kijk: -1, uitdr: 'denk', armL: 20, armR: 20 })
    + sch(540, 1250, q, doos(480, 1300, 0.9) + doos(600, 1300, 0.9)) + ballon(320, 1060, 'TWO BOXES?', klem((h.t - h.op('boxes', 0.8)) / 0.3), [40, 110]); };
// 3 · maar hij komt terug met twee perzikmanden
const manden = h => { const q = pop(h, h.op('peach', 0.8), 0.3);
  return zaal(h.t) + naismith(300, 1640, 0.95, h.t, { kijk: 1, uitdr: q > 0 ? 'verbaasd' : 'blij', armL: 20, armR: 20 }) + conciërge(760, 1640, 0.95, h.t + 1, { kijk: -1, uitdr: 'trots', gebaar: 'toon', praat: true })
    + sch(760, 1300, q, mand(640, 1380, 0.75, true) + mand(880, 1380, 0.75, true)) + tag(540, 760, 'PEACH BASKETS', ORANJED, zicht(h, h.op('peach', 0.9), 0.2), 44); };
// 4 · Naismith spijkert ze aan de lage balkonleuning
const spijkers = h => { const q = klem((h.t - h.op('nailed', 0.5)) / 0.5);
  let g = zaal(h.t, { manden: q });
  const tik = Math.abs(Math.sin(h.t * 14)) * 30;
  g += naismith(330, 1640, 0.95, h.t, { kijk: -1, armL: 20, armR: 160 - tik, uitdr: 'streng' }) + `<g transform="translate(240 ${f1(1150 - tik)}) rotate(-30)"><path d="M 0 0 L 0 90" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M 0 0 L 0 90" stroke="${HOUTL}" stroke-width="8"/>` + cel('M -34 -14 L 34 -14 L 34 14 L -34 14 Z', 0, 0, '#8E949E', '#5E646E', 6) + '</g>';
  return g + tag(660, 760, 'ONE AT EACH END', I, zicht(h, h.op('each', 0.6), 0.2), 36); };
// 5 · hoe hoog? de leuning zat toevallig op 10 voet
const hoogte = (h, vast = false) => { const q = vast ? 1 : h.zacht(klem((h.t - h.op('happened', 0.4)) / 0.8));
  return zaal(h.t, { manden: 1, maat: q }) + naismith(900, 1640, 0.9, h.t, { kijk: -1, armL: 20, armR: 150, uitdr: q >= 1 ? 'verbaasd' : 'denk', gebaar: q >= 1 ? 'wijs' : null })
    + bord(400, 1430, '10 FEET', '', klem((h.t - h.op('ten', 1.2)) / 0.3), { g: 110 }); };
// 6 · 21 december 1891: de eerste wedstrijd
const wedstrijd = h => { let g = zaal(h.t, { manden: 1 });
  const k = ['#C9302C', '#2E5AA8'];
  for (let i = 0; i < 6; i++) { const x = 120 + i * 170, sp = Math.sin(h.t * 3 + i) * 30; g += speler(x + sp, 1640, 0.72, h.t + i, k[i % 2], { lopen: 1, armL: 60 + (i % 3) * 30, armR: 140 - (i % 2) * 40, uitdr: i % 2 ? 'lach' : 'grijns', kijk: i % 2 ? -1 : 1, huid: [HUID2, HUID3, V.HUID][i % 3], haar: ['#1E1A16', '#6B4226', '#C9A050'][i % 3] }); }
  const u = (h.t * 0.6) % 1, bx = 300 + 600 * u, by = 1300 - Math.sin(u * Math.PI) * 420;
  return g + bal(f1(bx), f1(by), 40, h.t * 300) + bord(540, 1150, 'DEC 21, 1891', 'FIRST GAME', klem((h.t - h.op('December', 0.6)) / 0.3), { g: 84 }); };

const VR = { bal: () => bal(0, 20, 50), mand: () => mand(0, 60, 0.45, true), doos: () => doos(0, 70, 0.55), ring: () => `<g transform="translate(0 40) scale(0.22)">` + ring({ t: 0 }) + '</g>' };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS84',
  map: '2027-01-11-YS84-basketbalring',
  nummer: 'No. 84',
  onderwerp: 'THE HOOP',
  pakket: {
    dag: 'maandag 11 januari 2027', tijd: '20:00',
    gelezen: 'di 22 dec 2026',
    titel: 'Why is a basketball hoop 10 feet high?',
    intro: 'The first basketball hoops were nailed to a balcony. In December 1891, James Naismith of the International YMCA Training School in Springfield, Massachusetts (now Springfield College) needed goals for his new game. He asked the school janitor for two 18-inch square boxes; the janitor came back with two peach baskets instead. Naismith nailed them to the lower rail of the gymnasium balcony, one at each end. The height of that rail happened to be ten feet. On December 21, 1891, the first game was played.',
    feiten: ['"The School for Christian Workers (later the International YMCA Training School, now Springfield College)" (Mass Moments)',
      '"Naismith approached the school janitor, hoping he could find two, 18-inch square boxes to use as goals." (Springfield College)',
      '"The janitor came back with two peach baskets instead." (Springfield College)',
      '"Naismith then nailed them to the lower rail of the gymnasium balcony, one at each end." (Springfield College)',
      '"The height of that lower balcony rail happened to be ten feet." (Springfield College)',
      '"On December 21, 1891, Naismith nailed a peach basket to the lower rail of the balcony", "ten feet off the floor, at either end of the gym." (Mass Moments)'],
    bronnen: [['Mass Moments (Mass Humanities), "First game of basketball played in Springfield" (December 21, 1891)', 'https://www.massmoments.org/moment-details.html?mid=365'],
      ['Springfield College, "Where Basketball Was Invented: The Birthplace of Basketball"', 'https://springfield.edu/where-basketball-was-invented-the-birthplace-of-basketball']],
    hashtags: '#Shorts #basketball #history #sports',
    tags: 'basketball, basketball hoop, 10 feet, james naismith, springfield, peach baskets, 1891, sports history, history, why things are the way they are, everyday history, shorts',
    md: [['Mass Moments (Mass Humanities), "First game of basketball played in Springfield" (gelezen via hulpagent di 22 dec 2026)', 'https://www.massmoments.org/moment-details.html?mid=365',
      ['"The School for Christian Workers (later the International YMCA Training School, now Springfield College)". Daarom: "a YMCA training school in Springfield".',
        '"On December 21, 1891, Naismith nailed a peach basket to the lower rail of the balcony" … "ten feet off the floor, at either end of the gym." Daarom de datum van de eerste wedstrijd.']],
      ['Springfield College, "Where Basketball Was Invented" (gelezen via hulpagent di 22 dec 2026)', 'https://springfield.edu/where-basketball-was-invented-the-birthplace-of-basketball',
      ['"Naismith approached the school janitor, hoping he could find two, 18-inch square boxes to use as goals." Daarom: "He asked the janitor for two boxes."',
        '"The janitor came back with two peach baskets instead."',
        '"Naismith then nailed them to the lower rail of the gymnasium balcony, one at each end."',
        '"The height of that lower balcony rail happened to be ten feet." Daarom: "It just happened to be ten feet."']]],
    niet: '- Niet gezegd: waarom 10 voet later de vaste hoogte bleef (geen van beide bronnen zegt het); de datum van de eerste openbare wedstrijd (bronnen verschillen); dat de bodems later uit de manden gingen (niet nagelezen); een andere hoogte dan 10 voet. Naismith, de conciërge en de spelers zijn eenvoudige getekende figuren, niet naar een portret. Zaal, manden en decor zijn eigen tekenwerk.',
  },
  scenes: [
    opener({ vraag: 'Why is the hoop *10 feet* high?', stem: 'Why is a basketball hoop exactly ten feet high?', ding: ring, schaal: 1.15 }),
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Because of a balcony! The very first hoops were nailed to one.', stemStart: 0.05, bron: SC, bronStart: 'nailed', camera: { stoot: ['balcony'] }, geluid: [[0.04, 'klap'], ['balcony', 'boem', 0.5], ['nailed', 'tik', 0.4]],
      teken: h => haak(h) + h.kin('Nailed to a *balcony*!', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'A balcony? Who did that?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => schilderij(h) + h.kin('*Who* did that?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Springfield, 1891. James Naismith, at a YMCA training school, had just invented a new game.', bron: MM, bronStart: 'Springfield', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300], pan: [[0, -30], [0, 30]] }, geluid: [['Springfield', 'tik', 0.4], ['Naismith', 'pop', 0.4], ['game', 'ding', 0.5]],
      teken: school, tekst: h => h.kin('A *new* game', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'For goals, he asked the janitor for two boxes.', in: 'flits', bron: SC, bronStart: 'janitor', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300] }, geluid: [['janitor', 'tik', 0.4], ['boxes', 'pop', 0.5]],
      teken: dozen, tekst: h => h.kin('Two *boxes*, please', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'But the janitor came back with two peach baskets!', in: 'zweep', bron: SC, bronStart: 'peach', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.07], midden: [700, 1300], stoot: ['peach'] }, geluid: [['peach', 'boem', 0.5], ['baskets', 'pop', 0.4]],
      teken: manden, tekst: h => h.kin('*Peach* baskets!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So Naismith nailed them to the lower rail of the gym balcony, one at each end.', in: 'flits', bron: SC, bronStart: 'nailed', duoPlek: { x: 760, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1100], pan: [[-40, 0], [40, 0]] }, geluid: [['nailed', 'kras', 0.5], ['rail', 'tik', 0.4], ['end', 'klap', 0.4]],
      teken: spijkers, tekst: h => h.kin('Nailed to the *rail*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And how high was that rail?', in: 'flits', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [540, 1200] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => hoogte({ ...h, t: 0, op: () => 9 }), tekst: h => h.kin('How *high*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'It just happened to be ten feet!', bron: SC, bronStart: 'happened', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.08], midden: [540, 1300], stoot: ['ten'] }, geluid: [['happened', 'whoosh', 0.45], ['ten', 'boem', 0.55]],
      teken: hoogte, tekst: h => h.kin('Just *happened* to be', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And on December 21, 1891, the very first game was played.', in: 'zweep', bron: MM, bronStart: 'December', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300] }, geluid: [['December', 'tik', 0.4], ['first', 'ding', 0.55], ['played', 'klap', 0.4]],
      teken: wedstrijd, tekst: h => h.kin('The *first* game', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So ten feet was an accident!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('An *accident*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'A lucky one! One balcony rail, and the hoop has been ten feet high ever since.', camera: { zoom: [1.07, 1.0] }, geluid: [['lucky', 'ding', 0.5], ['rail', 'tik', 0.4], ['since', 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('One balcony *rail*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [1, 2, 10, 11],
  kast: { 1: [VR.bal, VR.mand], 2: [VR.doos, VR.bal], 10: [VR.mand, VR.ring], 11: [VR.bal, VR.mand] },
  kleding: { vraag: 'stopwatch', antwoord: 'zonnehoed' },
});
