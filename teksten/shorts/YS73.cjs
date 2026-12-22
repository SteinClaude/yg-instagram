// YS73 — Why does a ball drop on New Year's Eve?
// Nieuwe duo-stijl (stijl OK Andries za 19 dec 2026 19:47: "stijl OK, Beide OK YS63"). Weekvoorraad ma 28 dec – zo 3 jan
// (Andries za 19 dec 2026: "Ja, weekvoorraad"). Voor do 31 december 2026, oudejaarsavond.
// Opening met een verrassend feit: een vallende bal gaf schepen de tijd, lang voor oud en nieuw. Het museum is de
// thuisbasis; het duo reist naar de haven van Greenwich (1833) en naar een stadsplein (Times Square, 1907), en terug.
// Outfit: feesthoedje (Peertje) en vlinderstrik (het Vraagteken).
// Bronnen (uitgezocht en nagelezen za 19 dec 2026): Royal Museums Greenwich (tijdbal); Times Square Alliance
// (geschiedenis van de bal); Smithsonian Magazine (Eli Wizevich, 31 dec 2024).
// Niet gezegd: 1908 als eerste val (het was oudejaarsavond 1907); dat het vuurwerk "verboden" werd (bronnen verschillen:
// we zeggen "stopped"); waarom Greenwich om 13:00 valt; de maat van de bal van nu.
const DS = require('./duostijl.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, band, pijl, bonk, pop, zicht, sch, ellD, ster } = DS;
const RMG = 'Royal Museums Greenwich';
const TSA = 'Times Square Alliance';
const SMI = 'Smithsonian Magazine';
const ROOD = '#D9432B', BLAUW = '#4E8FB8', GROEN = '#4E9A4A', PAARS = '#7A5CC9', ORANJE = '#E8873A';
const ZEE = '#4E9AC4', ZEEL = '#A8D8EE', HOUT = '#8A5A34', HOUTD = '#6E4627', STEEN = '#D8C8A8', STEEND = '#B8A47E', NACHT = '#26305A';

// ---------------------------------------------------------------- onderdelen
const bal = (x, y, r, kleur = ROOD, gloed = 0) => (gloed > 0 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 1.7)}" fill="${GEEL}" fill-opacity="${(0.35 * gloed).toFixed(3)}"/>` : '')
  + cel(ellD(x, y, r, r), x, y, kleur, kleur === ROOD ? '#A8301E' : '#C99A1C', 10) + `<circle cx="${f1(x - r * 0.35)}" cy="${f1(y - r * 0.35)}" r="${f1(r * 0.22)}" fill="#FFFFFF" fill-opacity="0.7"/>`;
const schip = (x, y, s, t) => { const b = Math.sin(t * 2.4) * 4;
  return `<g transform="translate(${f1(x)} ${f1(y + b)}) scale(${s}) rotate(${(Math.sin(t * 2) * 2).toFixed(2)})">`
    + cel('M -80 0 L 80 0 L 60 34 L -60 34 Z', 0, 17, HOUT, HOUTD, 12)
    + `<path d="M 0 0 L 0 -120" stroke="${I}" stroke-width="8"/>`
    + cel('M 6 -114 L 6 -14 L 70 -14 Z', 30, -50, '#FFFDF7', '#D9D6E2', 10) + cel('M -6 -100 L -6 -14 L -56 -14 Z', -26, -44, '#FFFDF7', '#D9D6E2', 10)
    + `<path d="M 0 -120 L 28 -112 L 0 -104 Z" fill="${ROOD}"/></g>`; };
const klok = (x, y, r, uur, min) => { const a1 = (uur % 12 + min / 60) / 12 * 2 * Math.PI, a2 = min / 60 * 2 * Math.PI;
  return cel(ellD(x, y, r, r), x, y, '#FFFDF7', '#D9D6E2', 10)
    + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i / 12 * 2 * Math.PI; return `<path d="M ${f1(x + Math.sin(a) * r * 0.78)} ${f1(y - Math.cos(a) * r * 0.78)} L ${f1(x + Math.sin(a) * r * 0.9)} ${f1(y - Math.cos(a) * r * 0.9)}" stroke="${I}" stroke-width="4"/>`; }).join('')
    + `<path d="M ${x} ${y} L ${f1(x + Math.sin(a1) * r * 0.5)} ${f1(y - Math.cos(a1) * r * 0.5)}" stroke="${I}" stroke-width="8" stroke-linecap="round"/>`
    + `<path d="M ${x} ${y} L ${f1(x + Math.sin(a2) * r * 0.75)} ${f1(y - Math.cos(a2) * r * 0.75)}" stroke="${ROOD}" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="6" fill="${I}"/>`; };
// de tijdbal van Greenwich: gebouwtje met een mast; hoogte 0 (onder) .. 1 (top)
const mast = (x, yb, hoogte, gloed = 0) => { const yt = yb - 250, yBal = yb - 120 - 104 * hoogte;
  return cel(`M ${x - 110} ${yb} L ${x - 110} ${yb - 70} L ${x + 110} ${yb - 70} L ${x + 110} ${yb} Z`, x, yb - 35, STEEN, STEEND, 12)
    + cel(`M ${x - 46} ${yb - 70} L ${x - 46} ${yb - 110} Q ${x} ${yb - 136} ${x + 46} ${yb - 110} L ${x + 46} ${yb - 70} Z`, x, yb - 96, STEEN, STEEND, 10)
    + `<path d="M ${x} ${yb - 126} L ${x} ${yt}" stroke="${I}" stroke-width="10" stroke-linecap="round"/>`
    + `<path d="M ${x - 20} ${yt + 6} L ${x + 20} ${yt + 6}" stroke="${I}" stroke-width="8" stroke-linecap="round"/>`
    + bal(x, yBal, 26, ROOD, gloed); };
const golfjes = (x0, x1, y, t) => { let d = `M ${x0} 995 L ${x0} ${y}`; for (let x = x0; x <= x1; x += 20) d += ` L ${x} ${f1(y + Math.sin(x / 40 + t * 3) * 6)}`;
  return `<path d="${d} L ${x1} 995 Z" fill="${ZEE}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>` + `<path d="M ${x0 + 30} ${y + 34} q 20 -10 40 0 M ${x0 + 150} ${y + 50} q 20 -10 40 0" fill="none" stroke="${ZEEL}" stroke-width="6" stroke-linecap="round"/>`; };
const vuurpijl = (x, y, r, q, kleur) => { if (q <= 0 || q >= 1) return ''; const k = r * Math.sqrt(q), o = (1 - q).toFixed(3); let g = '';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g += `<path d="M ${f1(x + Math.cos(a) * k * 0.45)} ${f1(y + Math.sin(a) * k * 0.45)} L ${f1(x + Math.cos(a) * k)} ${f1(y + Math.sin(a) * k)}" stroke="${kleur}" stroke-width="7" stroke-linecap="round" stroke-opacity="${o}"/>`; }
  return g; };
const stad = (yb, licht = 1) => { const H = [[150, 110], [230, 170], [330, 130], [420, 210], [700, 150], [790, 230], [880, 120]]; let g = '';
  H.forEach(([x, h], i) => { g += `<rect x="${x}" y="${yb - h}" width="${i === 6 ? 60 : 84}" height="${h}" fill="#3A4470" stroke="${I}" stroke-width="6"/>`;
    for (let r = 0; r < Math.floor(h / 40); r++) for (let c = 0; c < 2; c++) g += `<rect x="${x + 14 + c * 32}" y="${yb - h + 16 + r * 40}" width="16" height="18" fill="${GEEL}" fill-opacity="${(licht * ((r + c + i) % 3 ? 0.9 : 0.35)).toFixed(2)}"/>`; });
  return g; };
const toren = (x, yb) => cel(`M ${x - 70} ${yb} L ${x - 70} ${yb - 210} L ${x - 40} ${yb - 240} L ${x + 40} ${yb - 240} L ${x + 70} ${yb - 210} L ${x + 70} ${yb} Z`, x, yb - 120, '#C9B48A', '#A8925F', 12)
  + [0, 1, 2, 3].map(r => `<rect x="${x - 44}" y="${yb - 196 + r * 46}" width="26" height="26" fill="${GEEL}"/><rect x="${x + 18}" y="${yb - 196 + r * 46}" width="26" height="26" fill="${GEEL}"/>`).join('')
  + `<path d="M ${x} ${yb - 240} L ${x} ${yb - 330}" stroke="${I}" stroke-width="8" stroke-linecap="round"/>`;

// ---------------------------------------------------------------- scènes (het vlak: x 140–940, y 670–1000)
// 1 · haak: een bal valt langs een mast, een schip kijkt mee
const haak = h => { const c = (h.t % 2.4) / 2.4, hoogte = c < 0.7 ? c / 0.7 : 1 - Math.pow((c - 0.7) / 0.3, 2);
  let g = golfjes(150, 930, 930, h.t) + mast(420, 930, Math.max(0, hoogte)) + schip(760, 925, 0.8, h.t);
  return sch(540, 860, pop(h, 0, 0.3), g) + tag(760, 720, 'FOR SHIPS', BLAUW, zicht(h, h.op('sailors', 1.2), 0.2), 28); };
// 3 · Greenwich 1833: de bal gaat de mast op
const greenwich = h => { const u = h.zacht(klem((h.t - 0.6) / 2.2));
  return golfjes(600, 930, 930, h.t) + mast(400, 995, u) + schip(790, 925, 0.65, h.t)
    + tag(400, 700, 'GREENWICH', I, zicht(h, h.op('Greenwich', 1.6), 0.2), 26) + tag(780, 720, '1833', ROOD, zicht(h, h.op('1833', 0.6), 0.2), 34); };
// 4 · om precies 13:00 valt hij; de schepen kijken hun klok na
const val = h => { const tv = h.op('dropped', 1.4), u = klem((h.t - tv) / 0.35), hoogte = 1 - u * u;
  return golfjes(600, 930, 930, h.t) + mast(400, 995, hoogte) + bonk(400, 875, klem((h.t - tv - 0.3) / 0.4), 36) + schip(790, 925, 0.65, h.t)
    + klok(780, 760, 56, 12 + klem((h.t - tv + 0.6) / 0.6), 59 * (1 - klem((h.t - tv + 0.6) / 0.6)))
    + tag(400, 700, '1 PM', ROOD, zicht(h, h.op('one', 1.0), 0.2), 32) + ster(870, 700, 22, klem((h.t - tv) / 0.6)); };
// 6 · elke dag, sinds 1833
const elkedag = h => { const n = Math.floor(h.t * 3.2), q = (h.t * 3.2) % 1;
  let g = mast(330, 995, n % 2 ? 1 - q * q : 1);
  const jaren = 1833 + Math.min(193, Math.floor(h.t * 60));
  g += cel('M 560 700 L 900 700 L 900 960 L 560 960 Z', 730, 830, '#FFFDF7', '#D9D6E2', 12) + `<rect x="560" y="700" width="340" height="56" fill="${ROOD}" stroke="${I}" stroke-width="6"/>`
    + DS.label(730, 742, 'EVERY DAY', '#FFFDF7', 1, 30) + DS.label(730, 880, String(Math.min(2026, jaren)), I, 1, 76);
  return g + `<path d="M 560 ${f1(960 - 40 * q)} L 900 ${f1(960 - 40 * q)}" stroke="#D9D6E2" stroke-width="4"/>`; };
// 8 · 1904: feest met vuurwerk op een plein in New York
const vuurwerk = h => { let g = `<rect x="150" y="680" width="780" height="315" fill="${NACHT}"/>` + stad(995) + toren(540, 995);
  [[300, 760, 70, 0.0, ROOD], [720, 740, 80, 0.5, GEEL], [520, 720, 60, 1.0, BLAUW], [860, 800, 50, 1.4, GROEN], [230, 820, 50, 1.8, PAARS]].forEach(([x, y, r, s, k]) => { g += vuurpijl(x, y, r, ((h.t - s) % 2.2) / 1.1, k); });
  return g + tag(250, 720, '1904', ROOD, zicht(h, h.op('1904', 0.6), 0.2), 34); };
// 9 · het vuurwerk stopt; in 1907 zakt er een bal langs een vlaggenmast
const vlaggenmast = h => { const tv = h.op('1907', 2.2), u = h.zacht(klem((h.t - tv + 0.4) / 2.0)), tw = h.op('stopped', 0.8);
  let g = `<rect x="150" y="680" width="780" height="315" fill="${NACHT}"/>` + stad(995, 0.8) + toren(540, 995);
  g += vuurpijl(300, 760, 70, klem((tw - h.t + 0.6) / 0.6) * 0.9, ROOD);
  g += bal(540, 665 + 200 * u, 30, GEEL, 1);
  return g + tag(780, 720, '1907', ROOD, zicht(h, tv, 0.2), 34) + tag(270, 720, 'NO FIREWORKS', I, zicht(h, tw, 0.2), 22); };
// 10 · honderd lampjes en 700 pond
const lampen = h => { const tl = h.op('hundred', 0.8), tw = h.op('700', 2.0), n = Math.floor(100 * klem((h.t - tl + 0.2) / 1.2));
  let g = `<circle cx="400" cy="830" r="140" fill="${GEEL}" fill-opacity="0.25"/>` + cel(ellD(400, 830, 120, 120), 400, 830, '#6A5A50', '#4A3E36', 12);
  for (let i = 0; i < 100; i++) { const a = i * 2.39996, r = 108 * Math.sqrt((i + 0.5) / 100), x = 400 + Math.cos(a) * r, y = 830 + Math.sin(a) * r;
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="${i < n ? GEEL : '#8A8F99'}" stroke="${I}" stroke-width="2"/>`; }
  // weegschaal
  const w = klem((h.t - tw + 0.2) / 0.5);
  g += cel('M 640 990 L 900 990 L 880 940 L 660 940 Z', 770, 965, '#C9CED6', '#9AA0AA', 10) + `<path d="M 770 940 L 770 ${f1(900 + 10 * w)}" stroke="${I}" stroke-width="10"/>`
    + cel(`M 690 ${f1(900 + 10 * w)} L 850 ${f1(900 + 10 * w)} L 840 ${f1(880 + 10 * w)} L 700 ${f1(880 + 10 * w)} Z`, 770, 890, '#C9CED6', '#9AA0AA', 10);
  return g + tag(400, 700, '100 BULBS', I, zicht(h, tl, 0.2), 26) + tag(770, 790, '700 LB', ROOD, zicht(h, tw, 0.2), 40); };
// 12 · slot: van tijdsein voor schepen naar het feest
const slot = h => { const tf = h.op('party', 2.4), q = klem((h.t - tf) / 0.5), c = (h.t % 2.0) / 2.0;
  let g = golfjes(150, 470, 930, h.t) + mast(320, 930, c < 0.7 ? c / 0.7 : 1 - Math.pow((c - 0.7) / 0.3, 2)) + pijl(480, 820, 600, 820, I, zicht(h, 0.8, 0.2), 8);
  g += bal(760, 820, 64, GEEL, 1);
  for (let i = 0; i < 14; i++) { const v = (h.t * 0.7 + i / 14) % 1, x = 640 + (i * 53) % 260; g += `<rect x="${f1(x)}" y="${f1(690 + v * 290)}" width="12" height="20" rx="3" fill="${[ROOD, GEEL, BLAUW, GROEN, PAARS][i % 5]}" transform="rotate(${f1(v * 360 + i * 30)} ${f1(x + 6)} ${f1(700 + v * 290)})" opacity="${(q * (1 - v * 0.3)).toFixed(3)}"/>`; }
  return g + tag(760, 720, 'HAPPY 2027!', ROOD, zicht(h, tf, 0.2), 28); };

// ---------------------------------------------------------------- vitrines in het museum (rond 0,0; bodem op y 70)
const VR = {
  tijdbal: () => `<path d="M 0 70 L 0 -70" stroke="${I}" stroke-width="10" stroke-linecap="round"/>` + cel('M -50 70 L 50 70 L 40 40 L -40 40 Z', 0, 55, STEEN, STEEND, 10) + bal(0, -30, 28),
  schip: () => schip(0, 30, 0.75, 0),
  zakhorloge: () => `<circle cx="0" cy="-58" r="12" fill="none" stroke="#C9962E" stroke-width="8"/>` + cel(ellD(0, 10, 58, 58), 0, 10, '#C9962E', '#9A7020', 12) + klok(0, 10, 44, 1, 0),
  feesttoeter: () => cel('M -60 40 L 30 -20 L 46 6 L -50 60 Z', -10, 20, PAARS, '#5A3F9A', 10) + cel('M 30 -20 Q 60 -40 70 -20 Q 66 0 46 6 Z', 50, -10, GEEL, '#C99A1C', 8)
    + [[-50, -40, ROOD], [-10, -60, BLAUW], [20, -70, GROEN], [-30, 0, GEEL]].map(([x, y, k], i) => `<rect x="${x}" y="${y}" width="12" height="20" rx="3" fill="${k}" transform="rotate(${i * 40} ${x} ${y})"/>`).join(''),
};

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS73',
  map: '2026-12-31-YS73-bal-oud-en-nieuw',
  nummer: 'No. 73',
  onderwerp: 'NEW YEAR BALL',
  pakket: {
    dag: 'donderdag 31 december 2026', tijd: '20:00',
    gelezen: 'za 19 dec 2026',
    titel: "Why does a ball drop on New Year's Eve?",
    intro: "Long before New Year's Eve, dropping balls told sailors the time. From 1833, a time ball at the Royal Observatory in Greenwich rose up its mast every day and fell at exactly 1 p.m., one of the world's earliest public time signals for ships on the Thames. It still drops today. In New York, people celebrated New Year's Eve in Times Square with fireworks from 1904. When the fireworks ended, a ball made its first descent from the flagpole of One Times Square on New Year's Eve 1907: iron and wood, one hundred 25-watt light bulbs, 5 feet wide and 700 pounds.",
    feiten: ['"It was first used in 1833 and still operates today." (Royal Museums Greenwich, on the Greenwich time ball)',
      'The time ball "is one of the world\'s earliest public time signals, distributing time to ships on the Thames and many Londoners." (Royal Museums Greenwich)',
      '"At 1pm exactly, the ball falls, and so provides a signal to anyone who happens to be looking." (Royal Museums Greenwich)',
      '"Revelers began celebrating New Year\'s Eve in Times Square as early as 1904" (Times Square Alliance)',
      '"it was in 1907 that the New Year\'s Eve Ball made its maiden descent from the flagpole atop One Times Square." (Times Square Alliance)',
      '"The first New Year\'s Eve Ball, made of iron and wood and adorned with one hundred 25-watt light bulbs, was 5 feet in diameter and weighed 700 pounds." (Times Square Alliance)',
      '"The fireworks only lasted two more years." (Smithsonian Magazine, Eli Wizevich, 2024)'],
    bronnen: [['Royal Museums Greenwich, "The Greenwich Time Ball and one time for all"', 'https://www.rmg.co.uk/stories/time/greenwich-time-ball-one-time-all'],
      ['Times Square Alliance, "History of New Year\'s Eve & the Times Square Ball"', 'https://www.timessquarenyc.org/nye/nye-history-times-square-ball'],
      ['Smithsonian Magazine, Eli Wizevich, "The First-Ever Times Square Ball Drop Was Held Atop the New York Times Headquarters in 1907, Starting a Cherished Tradition" (December 31, 2024)', 'https://www.smithsonianmag.com/smart-news/the-first-ever-times-square-ball-drop-was-held-atop-the-new-york-times-headquarters-on-this-day-in-1907-starting-a-cherished-tradition-180985753/']],
    hashtags: '#Shorts #newyear #newyearseve #history',
    tags: "new year's eve, ball drop, times square, new year, time ball, greenwich, history, ships, why things are the way they are, everyday history, shorts",
    md: [['Royal Museums Greenwich, "The Greenwich Time Ball and one time for all" (gelezen za 19 dec 2026)', 'https://www.rmg.co.uk/stories/time/greenwich-time-ball-one-time-all',
      ['"It was first used in 1833 and still operates today." Daarom: "In 1833 ... a ball went up a mast at Greenwich" en "every single day, since 1833".',
        'De tijdbal "is one of the world\'s earliest public time signals, distributing time to ships on the Thames and many Londoners." Daarom: "dropping balls told sailors the time" en "Ships on the Thames could check their clocks".',
        '"Each day, at 12.55pm, the time ball rises half way up its mast." "At 12.58pm it rises all the way to the top." "At 1pm exactly, the ball falls". Daarom: "At exactly one o\'clock, it dropped."']],
      ['Times Square Alliance, "History of New Year\'s Eve & the Times Square Ball" (gelezen za 19 dec 2026)', 'https://www.timessquarenyc.org/nye/nye-history-times-square-ball',
      ['"Revelers began celebrating New Year\'s Eve in Times Square as early as 1904". Daarom: "In 1904, people partied in Times Square with fireworks."',
        '"Two years later, the city banned the fireworks display". Smithsonian zegt alleen dat het vuurwerk nog twee jaar duurde; daarom zeggen we "the fireworks stopped".',
        '"it was in 1907 that the New Year\'s Eve Ball made its maiden descent from the flagpole atop One Times Square." Daarom: "in 1907, a ball came down a flagpole".',
        '"The first New Year\'s Eve Ball, made of iron and wood and adorned with one hundred 25-watt light bulbs, was 5 feet in diameter and weighed 700 pounds." Daarom: "a hundred light bulbs" en "700 pounds".',
        '"The first "time-ball" was installed atop England\'s Royal Observatory at Greenwich in 1833." De pagina over de bal van Times Square noemt zelf de tijdbal als voorloper; daarop rust de koppeling in het slot.']],
      ['Smithsonian Magazine, Eli Wizevich (31 dec 2024; gelezen za 19 dec 2026)', 'https://www.smithsonianmag.com/smart-news/the-first-ever-times-square-ball-drop-was-held-atop-the-new-york-times-headquarters-on-this-day-in-1907-starting-a-cherished-tradition-180985753/',
      ['Over Robert Wauchope (1818), die een tijdsein voor schepen bedacht: "At first he tried flags, but settled on a ball that descended a pole at a given time of day." Ondersteunt: tijdballen waren een sein voor schepen.',
        '"The fireworks only lasted two more years."']]],
    niet: '- Niet gezegd: dat de eerste bal in 1908 viel (het was oudejaarsavond 1907, op weg naar 1908); dat het vuurwerk verboden werd (de bronnen verschillen; we zeggen "stopped"); waarom de bal in Greenwich om 13:00 valt; de maat of het gewicht van de bal van nu; dat de bal van Times Square rechtstreeks naar Greenwich is gemaakt (we zeggen dat het idee van een tijdsein voor schepen komt). Mast, schip, klok, stad, vuurwerk, bal, weegschaal, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: "Long before New Year's Eve, dropping balls told sailors the time!", stemStart: 0.05, bron: RMG, bronStart: 'sailors', camera: { stoot: ['sailors'] }, geluid: [[0.04, 'klap'], ['dropping', 'whoosh', 0.45], ['time', 'boem', 0.6]],
      teken: h => haak(h) + h.kin('Balls for *sailors*!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.0, stem: 'A ball told sailors the time? How?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('A *ball*? How?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'haven', duur: 1.0, stem: 'Come see! In 1833, a ball went up a mast at Greenwich, in London.', bron: RMG, bronStart: '1833', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['1833', 'tik', 0.45], ['mast', 'stijg', 0.45]],
      teken: h => greenwich(h) + h.kin('Greenwich, *1833*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'haven', duur: 1.0, stem: 'At exactly one o\'clock, it dropped. Ships on the Thames could check their clocks.', bron: RMG, bronStart: 'exactly', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['dropped'] }, geluid: [['dropped', 'boem', 0.6], ['clocks', 'ding', 0.45]],
      teken: h => val(h) + h.kin('Drop at *one*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'haven', shot: 'dichtbij', duur: 1.0, stem: 'Does it still drop today?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Still* today?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'haven', duur: 1.0, stem: 'Yes! Every single day, since 1833.', in: 'zweep', bron: RMG, bronStart: 'Every', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'klap', 0.45], ['day', 'tik', 0.45], ['1833', 'ding', 0.5]],
      teken: h => elkedag(h) + h.kin('*Every* day!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'haven', shot: 'dichtbij', duur: 1.0, stem: 'Then how did it get to New York?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*New York*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'plein', duur: 1.0, stem: 'In 1904, people partied in Times Square with fireworks.', in: 'masker', bron: TSA, bronStart: '1904', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['1904', 'tik', 0.45], ['fireworks', 'boem', 0.55]],
      teken: h => vuurwerk(h) + h.kin('*Fireworks*, 1904!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'plein', duur: 1.0, stem: 'Then the fireworks stopped. So in 1907, a ball came down a flagpole instead!', bron: TSA, bronStart: '1907', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['1907'] }, geluid: [['stopped', 'klap', 0.4], ['1907', 'stijg', 0.5], ['instead', 'ding', 0.5]],
      teken: h => vlaggenmast(h) + h.kin('A ball, *1907*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'plein', duur: 1.0, stem: 'It had a hundred light bulbs and weighed 700 pounds!', pose: { antwoord: 'verbaasd' }, bron: TSA, bronStart: 'hundred', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['700'] }, geluid: [['hundred', 'pop', 0.45], ['700', 'boem', 0.55]],
      teken: h => lampen(h) + h.kin('*700* pounds!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: "So that New Year's ball? It's a time signal for ships, turned into a party!", bron: TSA, bronStart: 'signal', camera: { zoom: [1.07, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['ships', 'tik', 0.4], ['party', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('From ships to a *party*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 10],
  kast: { 0: [VR.schip, VR.tijdbal], 10: [VR.zakhorloge, VR.feesttoeter] },
  kleding: { vraag: 'strik', antwoord: 'feesthoed' },
});
