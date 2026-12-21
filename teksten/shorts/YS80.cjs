// YS80 — Why do we eat with forks?
// Nieuwe uitleg (Andries zo 20 dec 2026 ±12:45: "Goed, maak af" op proef YS77): museum → zoom het schilderij in →
// schermvullende getekende verhaalscènes met het duo erin → terug naar het museum.
// Opening met een verrassend feit: een geestelijke vond vorken overbodig, want God gaf ons vingers.
// Outfit: toga (het Vraagteken) en zonnehoed (Peertje, op reis naar Italië).
// Bronnen (gelezen zo 20 dec 2026): National Geographic (Lauren Paige Richeson, 1 apr 2025); California Academy of
// Sciences, "Forks" (History of Eating Utensils).
// Niet gezegd: de naam of het jaar van de bruid (we zeggen "in the 1000s"); de naam van de geestelijke; dat Coryate
// "de eerste" vork naar Engeland bracht (we zeggen: hij bracht ze mee).
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, band, pop, zicht, sch, ellD } = DS;
const { lucht, kamer, tafel, kaars, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID, HUID2 } = V;
const NG = 'National Geographic', CAS = 'California Academy of Sciences';
const GOUD = '#E8B83A', GOUDD = '#B8862A', ZEE = '#3F86B8', STEEN = '#E8D8B8', STEEND = '#C9B48A';

// ---------------------------------------------------------------- onderdelen
const vork = (x, y, s = 1, r = 0, { tanden = 2, kleur = GOUD, donker = GOUDD } = {}) => { let t = '';
  const b = tanden === 2 ? [-14, 14] : [-24, -8, 8, 24];
  for (const dx of b) t += `<path d="M ${dx} -70 L ${dx} -150" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M ${dx} -72 L ${dx} -148" stroke="${kleur}" stroke-width="7" stroke-linecap="round"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})">${t}` + cel(`M ${b[0] - 8} -76 Q 0 -40 ${b[b.length - 1] + 8} -76 L 8 -30 L 10 110 Q 0 124 -10 110 L -8 -30 Z`, 0, 20, kleur, donker, 8) + glans('M -3 -20 L -3 90', 4, 0.6) + '</g>'; };
const kip = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -80 0 Q -90 -80 0 -86 Q 90 -80 80 0 Q 0 20 -80 0 Z', 0, -40, '#C9803A', '#9A5A24', 10) + `<path d="M 70 -40 L 120 -70" stroke="${I}" stroke-width="22" stroke-linecap="round"/><path d="M 70 -40 L 120 -70" stroke="${WIT}" stroke-width="12" stroke-linecap="round"/>` + glans('M -50 -60 Q -20 -76 20 -70', 8, 0.5) + '</g>';
const brood = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -70 0 Q -76 -60 0 -64 Q 76 -60 70 0 Z', 0, -30, '#E0A85A', '#B87A34', 10) + `<path d="M -30 -50 L -14 -30 M 4 -56 L 20 -34 M 34 -50 L 46 -30" stroke="#8A5A24" stroke-width="6" stroke-linecap="round"/></g>`;
const druiven = (x, y, s = 1) => { let g = `<g transform="translate(${x} ${y}) scale(${s})">`; [[0, 0], [-20, -24], [20, -24], [-40, -48], [0, -48], [40, -48], [-20, -72], [20, -72]].forEach(([a, b]) => { g += `<circle cx="${a}" cy="${b}" r="18" fill="#7A3E8A" stroke="${I}" stroke-width="5"/>`; }); return g + `<path d="M 0 -86 L 6 -110" stroke="${I}" stroke-width="7"/></g>`; };
const bord2 = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="90" ry="26" fill="${WIT}" stroke="${I}" stroke-width="7"/><ellipse cx="0" cy="-2" rx="62" ry="16" fill="none" stroke="#C9C6BC" stroke-width="4"/></g>`;
// bogen van een paleis
const bogen = (y0, kleur = STEEN, kleurD = STEEND) => { let g = `<rect x="-200" y="${y0}" width="1480" height="${1560 - y0}" fill="${kleur}"/>`;
  for (let k = -1; k < 5; k++) { const x = k * 280 + 80; g += cel(`M ${x} 1400 L ${x} ${y0 + 360} Q ${x + 110} ${y0 + 200} ${x + 220} ${y0 + 360} L ${x + 220} 1400 Z`, x + 110, 1000, '#2E5A7A', '#20435C', 10)
    + `<path d="M ${x + 110} ${y0 + 230} L ${x + 110} 1400" stroke="${kleurD}" stroke-width="6" stroke-opacity="0.5"/>`; }
  for (let x = -40; x < 1200; x += 70) g += `<path d="M ${x} ${y0 + 60} L ${x + 35} ${y0 + 30} L ${x + 70} ${y0 + 60}" fill="none" stroke="${kleurD}" stroke-width="8"/>`;
  return g; };
// Venetië: water met gondel en huizen
const venetie = t => { let g = lucht(t, { boven: '#F2B98C', onder: '#FBE3B4', zon: [820, 760] });
  [[60, 900, '#D98A5A'], [260, 820, '#E8C36A'], [470, 880, '#C96A4E'], [690, 800, '#E0B080'], [900, 860, '#B8806A']].forEach(([x, y, k]) => {
    g += cel(`M ${x - 100} 1300 L ${x - 100} ${y} L ${x + 100} ${y} L ${x + 100} 1300 Z`, x, 1100, k, '#00000033', 10);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) g += `<path d="M ${x - 60 + c * 80} ${y + 120 + r * 120} L ${x - 60 + c * 80} ${y + 80 + r * 120} Q ${x - 40 + c * 80} ${y + 56 + r * 120} ${x - 20 + c * 80} ${y + 80 + r * 120} L ${x - 20 + c * 80} ${y + 120 + r * 120} Z" fill="#2E3A5A" stroke="${I}" stroke-width="4"/>`; });
  let d = 'M -200 2200 L -200 1300'; for (let x = -200; x <= 1280; x += 24) d += ` L ${x} ${f1(1300 + Math.sin(x / 50 + t * 2.4) * 7)}`;
  g += `<path d="${d} L 1280 2200 Z" fill="${ZEE}"/>`;
  const gx = ((t * 60) % 1500) - 200;
  g += `<g transform="translate(${f1(gx)} ${f1(1340 + Math.sin(t * 2) * 6)})"><path d="M -180 0 Q 0 40 180 0 Q 200 -40 220 -70 Q 120 -10 0 -6 Q -120 -10 -200 -60 Q -190 -30 -180 0 Z" fill="#1E1E24" stroke="${I}" stroke-width="6"/></g>`;
  return g; };

// ---------------------------------------------------------------- museumscènes
const bordje = h => `<rect x="140" y="670" width="800" height="330" fill="#EDE3CC"/>` + bord2(540, 930, 2) + vork(380, 900, 1.1, -30 + Math.sin(h.t * 2) * 4) + `<g transform="translate(700 840)">` + cel('M -40 60 L -40 -40 Q -40 -70 -24 -70 Q -10 -70 -10 -40 L -10 60 Z', -25, 0, V.HUID[0], V.HUID[1], 8) + '</g>' + glinster(380, 760, 24, (h.t % 1.5) / 1.5);
const haak = h => sch(540, 835, pop(h, 0, 0.3), bordje(h)) + tag(700, 990, 'FINGERS?', ROOD, zicht(h, h.op('fingers', 1.4), 0.2), 30);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#EDE3CC"/>` + bord2(540, 930, 2) + vork(470, 880, 1.1, -20, { tanden: 4, kleur: '#D9DCE2', donker: '#A9AEB8' }) + vork(610, 880, 1.1, 20) + glinster(760, 760, 26, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · een feestmaal waar iedereen met de vingers eet
const vingers = h => { let g = kamer(h.t, { muur: '#B89A70', muurD: '#9A7E58', vloer: '#6E5A44', raam: [800, 520, 180, 300] });
  for (let k = 0; k < 3; k++) g += `<rect x="${80 + k * 340}" y="440" width="${60}" height="200" fill="${ROOD}" stroke="${I}" stroke-width="6"/><path d="M ${80 + k * 340} 640 L ${110 + k * 340} 600 L ${140 + k * 340} 640" fill="${ROOD}" stroke="${I}" stroke-width="6"/>`;
  g += tafel(540, 1380, 960, { kleed: '#F2E6C8', rand: '#C9B48A' });
  g += kip(420, 1360, 1.1) + brood(640, 1364, 1) + druiven(800, 1366, 0.9) + bord2(250, 1370, 0.9) + kaars(940, 1374, h.t, 0.9);
  [[180, '#7A5CC9', 'kroon', 1], [540, '#3F7A4E', 'muts', -1], [880, '#C96A4E', 'geen', -1]].forEach(([x, k, hd, kij], i) => { const hap = Math.max(0, Math.sin(h.t * 3 + i * 2));
    g += mens(x, 1800, 1.0, { t: h.t + i, hoofd: hd, hoofdKleur: '#7A2E22', romp: k, rompD: '#00000044', armL: 20, armR: 100 + 60 * hap, kijk: kij, uitdr: hap > 0.7 ? 'lach' : ['blij', 'grijns', 'blij'][i], praat: i === 2 && hap < 0.3, haarStijl: i === 2 ? 'krul' : 'kort', baard: i === 1, inHand: i === 0 ? kip(0, 0, 0.35) : brood(0, 0, 0.35) }); });
  return g + tag(540, 760, 'FINGERS!', ROOD, zicht(h, h.op('fingers', 0.6), 0.2), 48); };
// 2 · koninklijke hoven in het Midden-Oosten, 600s: kleine vorkjes aan tafel
const hof = h => { let g = lucht(h.t, { boven: '#F4C98A', onder: '#FBE9C8', zon: [880, 520] }) + bogen(560);
  g += tafel(540, 1440, 820, { kleed: '#2E5A7A', rand: '#20435C' }) + bord2(380, 1430, 0.9) + bord2(700, 1430, 0.9) + druiven(540, 1432, 0.9);
  g += mens(260, 1800, 1.05, { t: h.t, hoofd: 'kroon', romp: '#C9A04A', rompD: '#9A7A2E', cape: '#7A2E22', armL: 20, armR: 110 + 20 * Math.sin(h.t * 3), kijk: 1, baard: '#3A2A1E', huid: HUID2, uitdr: 'trots', inHand: vork(0, 0, 0.35, 160) });
  g += mens(820, 1800, 1.0, { t: h.t + 1, hoofd: 'hoofddoek', romp: '#E8E0CC', rompD: '#C9BEA0', jurk: true, armL: 20, armR: 100 + 20 * Math.sin(h.t * 3 + 1), kijk: -1, huid: HUID2, uitdr: 'grijns', praat: true, inHand: vork(0, 0, 0.35, 160) });
  return g + tag(540, 760, '600s', I, zicht(h, h.op('600s', 0.3), 0.2), 56); };
// 3 · Venetië, 1000s: de Byzantijnse bruid eet met een gouden vorkje; de gasten kijken
const bruid = h => { const v = h.op('golden', 1.6), q = klem((h.t - v) / 0.4);
  let g = venetie(h.t) + `<rect x="-200" y="1360" width="1480" height="700" fill="#B89A70"/>`;
  g += tafel(540, 1460, 860, { kleed: '#F7F2E6', rand: '#C9B48A' }) + bord2(540, 1450, 1) + brood(300, 1448, 0.8) + kaars(820, 1454, h.t, 0.9);
  g += mens(540, 1840, 1.12, { t: h.t, hoofd: 'kroon', romp: '#7A5CC9', rompD: '#5A3F9A', jurk: true, cape: '#C9A04A', armL: 20, armR: 60 + 90 * q, kijk: 1, haarStijl: 'lang', uitdr: q > 0.5 ? 'trots' : 'blij', inHand: vork(0, 0, 0.45 + 0.1 * q, 170) });
  for (let j = 0; j < 4; j++) g += glinster(620 + j * 30, 1340 - j * 20, 24, klem((h.t - v - j * 0.12) / 0.5));
  g += mens(180, 1860, 0.95, { t: h.t + 1, hoofd: 'muts', hoofdKleur: ROOD, romp: '#3F7A4E', rompD: '#2C5A38', armL: 20, armR: 40, kijk: 1, uitdr: q > 0.5 ? 'schrik' : 'denk', gebaar: q > 0.5 ? 'handenzij' : 'denk' });
  return g + tag(540, 780, 'VENICE, 1000s', I, zicht(h, h.op('Venice', 0.6), 0.2), 44); };
// 4 · de geestelijke: "natuurlijke vorken": vingers
const pastoor = h => { const z = Math.sin(h.t * 6), fq = h.op('fingers', 1.2);
  let g = venetie(h.t) + `<rect x="-200" y="1360" width="1480" height="700" fill="#B89A70"/>`;
  g += mens(380, 1840, 1.2, { t: h.t, hoofd: 'muts', hoofdKleur: '#5A2E6A', romp: '#2E2A3A', rompD: '#1E1A28', jurk: true, armL: 30, armR: 140 + 14 * z, kijk: 1, uitdr: h.t > fq ? 'roep' : 'streng', praat: true, kraag: true });
  return g + ballon(700, 900, 'FINGERS!', klem((h.t - fq) / 0.3), [-120, 110]) + tag(700, 1100, '"NATURAL FORKS"', I, zicht(h, h.op('natural', 1.0), 0.2), 36); };
// 5 · Thomas Coryate reist van Italië naar Engeland, met een vork in zijn bagage
const reis = h => { const u = h.zacht(klem((h.t - 0.3) / Math.max(1.4, h.duur - 0.6)));
  let g = lucht(h.t, { boven: '#7DBDE6', onder: '#EAF2D6' }) + `<path d="M -200 1250 Q 300 1180 700 1260 Q 1000 1320 1300 1240 L 1300 2100 L -200 2100 Z" fill="#8DBF7A"/><path d="M -200 1450 Q 500 1380 1300 1470 L 1300 2100 L -200 2100 Z" fill="#74A866"/>` + V.gras(h.t, 1260, 1900, { zaad: 9 });
  g += `<path d="M -100 1620 Q 540 1500 1200 1620" fill="none" stroke="#C9B48A" stroke-width="90" stroke-linecap="round"/>`;
  for (const [x, txt, dir] of [[200, 'ITALY', -1], [880, 'ENGLAND', 1]]) g += `<g transform="translate(${x} 1520)"><path d="M 0 0 L 0 -220" stroke="${I}" stroke-width="16"/><path d="M 0 0 L 0 -220" stroke="${HOUT}" stroke-width="8"/>` + cel(`M ${dir * -100} -230 L ${dir * 90} -230 L ${dir * 120} -195 L ${dir * 90} -160 L ${dir * -100} -160 Z`, 0, -195, HOUTL, HOUTD, 8) + `<text x="${dir * 5}" y="-182" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="34">${txt}</text></g>`;
  g += mens(260 + 560 * u, 1640, 1.0, { t: h.t, lopen: 1, hoofd: 'hogehoed', hoofdKleur: '#3A2A1E', romp: '#5A3A28', rompD: '#3E2618', cape: '#2E2A3A', armL: 30, armR: 110, kijk: 1, uitdr: 'grijns', inHand: vork(0, 0, 0.45, 170) });
  return g + tag(540, 760, '1608', I, zicht(h, h.op('1608', 0.4), 0.2), 56); };
// 6 · Engeland: eerst lachen ze, later eet iedereen met een vork
const engeland = h => { const m = h.op('fashionable', 2.0), q = klem((h.t - m) / 0.5);
  let g = kamer(h.t, { muur: '#C9D3B8', muurD: '#AEBA9A', vloer: '#7A5A3E', raam: [800, 540, 200, 300] }) + tafel(540, 1400, 900, { kleed: '#F7F2E6', rand: '#C9B48A' });
  g += bord2(280, 1390, 0.9) + bord2(540, 1390, 0.9) + bord2(800, 1390, 0.9) + kip(540, 1376, 0.6) + kaars(940, 1394, h.t, 0.9);
  [[200, '#7A2E22', 'pruik'], [540, '#2E4A7A', 'hogehoed'], [880, '#3F7A4E', 'geen']].forEach(([x, k, hd], i) => { const lach = q < 0.5 && Math.sin(h.t * 9 + i) > 0;
    g += mens(x, 1820, 1.0, { t: h.t + i, hoofd: hd, hoofdKleur: '#1E1E24', romp: k, rompD: '#00000044', kraag: true, armL: 20, armR: q > 0.5 ? 100 : 60, kijk: i === 2 ? -1 : 1, uitdr: q < 0.5 ? (lach ? 'lach' : 'grijns') : (i === 1 ? 'grijns' : 'trots'), gebaar: q < 0.5 && i === 0 ? 'wijs' : null, haarStijl: i === 2 ? 'knot' : 'kort', jurk: i === 2, inHand: q > 0.5 ? vork(0, 0, 0.4, 170, { tanden: 4, kleur: '#D9DCE2', donker: '#A9AEB8' }) : '' }); });
  return g + (q < 0.5 ? ballon(540, 880, 'HA HA!', klem((h.t - h.op('laughed', 0.4)) / 0.3), [0, 110]) : bord(540, 880, '1650s', 'FASHIONABLE', q, { g: 100 })); };

const VR = { vork: () => vork(0, 10, 0.55, -20), kip: () => kip(0, 40, 0.55), druiven: () => druiven(0, 60, 0.7), bord: () => bord2(0, 40, 0.6) + vork(10, 20, 0.35, 30, { tanden: 4, kleur: '#D9DCE2', donker: '#A9AEB8' }) };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS80',
  map: '2027-01-07-YS80-vork',
  nummer: 'No. 80',
  onderwerp: 'FORKS',
  pakket: {
    dag: 'donderdag 7 januari 2027', tijd: '20:00',
    gelezen: 'zo 20 dec 2026',
    titel: 'Why do we eat with forks?',
    intro: 'For thousands of years, people ate with their fingers. By the 7th century, royal courts in the Middle East used forks at the table. In the 11th century, a Byzantine bride of a Doge of Venice brought forks to Italy and ate with a two-pronged golden fork, and a Venetian churchman objected that God had given us natural forks: our fingers. Forks only became common in Italy in the 16th century. In 1608 the English traveller Thomas Coryate brought forks home from Italy; the English laughed at them, but by the mid 1600s, eating with forks was fashionable among wealthy Britons.',
    feiten: ['"For millennia, man used his fingers to bring food to his mouth" (National Geographic, 2025)',
      '"By the 7th Century CE, royal courts of the Middle East began to use forks at the table for dining." (California Academy of Sciences)',
      '"in the 11th Century, a Byzantine wife of a Doge of Venice brought forks to Italy" (California Academy of Sciences)',
      '"Maria produced an ornate, two-pronged golden fork and used it to bring food to her lips." (National Geographic)',
      'A Venetian clergyman: "God in his wisdom has provided man with natural forks—his fingers" (National Geographic)',
      '"It was not until the 16th Century that forks were widely adopted in Italy." "An Englishman named Thomas Coryate brought the first forks to England after seeing them in Italy during his travels in 1608." "The English ridiculed forks as being effeminate and unnecessary." "By the mid 1600s, eating with forks was considered fashionable among wealthy British." (California Academy of Sciences)'],
    bronnen: [['National Geographic, Lauren Paige Richeson, "How the simple fork almost tore apart the fabric of society" (April 1, 2025)', 'https://www.nationalgeographic.com/history/article/dinner-fork-history'],
      ['California Academy of Sciences, "Forks" (History of Eating Utensils)', 'https://research.calacademy.org/research/anthropology/utensil/forks.htm']],
    hashtags: '#Shorts #forks #history #food',
    tags: 'fork, forks, eating utensils, cutlery, history of the fork, venice, byzantine, table manners, history, why things are the way they are, everyday history, shorts',
    md: [['National Geographic, L.P. Richeson (1 apr 2025; gelezen via hulpagent zo 20 dec 2026)', 'https://www.nationalgeographic.com/history/article/dinner-fork-history',
      ['"For millennia, man used his fingers to bring food to his mouth". Daarom: "For thousands of years, with their fingers."',
        '"Maria produced an ornate, two-pronged golden fork and used it to bring food to her lips." Daarom: "ate with a little golden fork".',
        '"God in his wisdom has provided man with natural forks—his fingers" (een Venetiaanse geestelijke, zonder naam). Daarom de opening en de geestelijke.']],
      ['California Academy of Sciences, "Forks"', 'https://research.calacademy.org/research/anthropology/utensil/forks.htm',
      ['"By the 7th Century CE, royal courts of the Middle East began to use forks at the table". Daarom: "By the 600s ..."',
        '"in the 11th Century, a Byzantine wife of a Doge of Venice brought forks to Italy". Daarom: "in the 1000s, a Byzantine bride in Venice".',
        '"It was not until the 16th Century that forks were widely adopted in Italy." Daarom: "Even in Italy, it took until the 1500s."',
        '"Thomas Coryate brought the first forks to England after seeing them in Italy during his travels in 1608." Andere bronnen betwisten "the first"; daarom: "brought them home".',
        '"The English ridiculed forks"; "By the mid 1600s, eating with forks was considered fashionable among wealthy British."']]],
    niet: '- Niet gezegd: de naam (de bronnen verschillen) of het jaar van de bruid; de naam van de geestelijke; dat Coryate de eerste vork naar Engeland bracht. Iedereen is een eenvoudige getekende figuur, niet naar een portret. Vorken, eten, Venetië, paleis, figuren en decor zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'People once said: why forks? God already gave you fingers!', stemStart: 0.05, bron: NG, bronStart: 'fingers', camera: { stoot: ['fingers'] }, geluid: [[0.04, 'klap'], ['forks', 'tik', 0.4], ['fingers', 'boem', 0.55]],
      teken: h => haak(h) + h.kin('Forks? Use your *fingers*!', { y: 300, g: 96, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Wait. People ate with their fingers?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('With their *fingers*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'For thousands of years, yes! Straight from the table to the mouth.', bron: NG, bronStart: 'thousands', duoPlek: { x: 540, y: 1920, s: 0.5 }, camera: { zoom: [1.0, 1.07], midden: [540, 1300], pan: [[30, 0], [-30, 0]] }, geluid: [['thousands', 'tik', 0.4], ['mouth', 'pop', 0.45]],
      teken: vingers, tekst: h => h.kin('*Fingers* only', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'By the 600s, royal courts in the Middle East used forks at the table.', in: 'flits', bron: CAS, bronStart: '600s', duoPlek: { x: 540, y: 1920, s: 0.5 }, camera: { zoom: [1.06, 1.0], midden: [540, 1300] }, geluid: [['600s', 'tik', 0.4], ['forks', 'ding', 0.5]],
      teken: hof, tekst: h => h.kin('Royal *forks*', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Then, in the 1000s, a Byzantine bride came to Venice. She ate with a little golden fork!', in: 'zweep', bron: NG, bronStart: 'golden', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.08], midden: [540, 1400], pan: [[0, 20], [0, -20]] }, geluid: [['Venice', 'whoosh', 0.4], ['golden', 'ding', 0.6]],
      teken: bruid, tekst: h => h.kin('A *golden* fork', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'A churchman was shocked. God gave us natural forks, he said. Our fingers!', in: 'flits', bron: NG, bronStart: 'natural', duoPlek: { x: 860, y: 1900, s: 0.52 }, camera: { zoom: [1.0, 1.06], midden: [420, 1300], stoot: ['fingers'] }, geluid: [['shocked', 'boem', 0.45], ['fingers', 'klap', 0.5]],
      teken: pastoor, tekst: h => h.kin('"Use your *fingers*!"', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So did forks catch on?', duoPlek: { x: 860, y: 1900, s: 0.52 }, camera: { zoom: [1.06, 1.1], midden: [700, 1500] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => pastoor({ ...h, op: () => 0.2 }), tekst: h => h.kin('Did they *catch on*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Slowly! Even in Italy, it took until the 1500s. In 1608, Thomas Coryate brought them home to England.', in: 'zweep', bron: CAS, bronStart: '1608', duoPlek: { x: 540, y: 1960, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1350], pan: [[60, 0], [-60, 0]] }, geluid: [['Slowly', 'tik', 0.4], ['1608', 'ding', 0.45], ['England', 'whoosh', 0.4]],
      teken: reis, tekst: h => h.kin('To *England*, 1608', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'The English laughed at him. But by the 1650s, forks were fashionable!', in: 'flits', bron: CAS, bronStart: 'fashionable', duoPlek: { x: 540, y: 1960, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300] }, geluid: [['laughed', 'pop', 0.4], ['fashionable', 'ding', 0.55]],
      teken: engeland, tekst: h => h.kin('From *laughs* to fashion', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'And now?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('And *now*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Now we hardly eat a meal without one. Sorry, fingers!', camera: { zoom: [1.07, 1.0] }, geluid: [['meal', 'tik', 0.4], ['fingers', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Sorry, *fingers*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 9, 10],
  kast: { 0: [VR.vork, VR.kip], 10: [VR.bord, VR.druiven] },
  kleding: { vraag: 'toga', antwoord: 'zonnehoed' },
});
