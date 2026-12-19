// YS75 — Why do we have leap years?
// Nieuwe duo-stijl (stijl OK Andries za 19 dec 2026 19:47). Weekvoorraad ma 28 dec – zo 3 jan (Andries za 19 dec 2026:
// "Ja, weekvoorraad"). Voor za 2 januari 2027.
// Opening met een verrassend feit: 2000 was een schrikkeljaar, 1900 niet. Het museum is de thuisbasis; het duo reist
// met de tijdmachine naar de zon en de aarde, naar Rome en naar 1582, en terug. Outfit: kikkermuts en stopwatch.
// Bronnen (uitgezocht en nagelezen za 19 dec 2026): Royal Museums Greenwich (schrikkeljaren; Alan Longstaff,
// "Calendars from around the world", 2005); US Naval Observatory ("Leap Years").
// Niet gezegd: dat Caesar het schrikkeljaar uitvond (het kwam uit Egypte, Ptolemaeus III); "elke 4 jaar" zonder
// uitzondering; rellen om de verloren dagen. "Bijna zes uur" is 0,2422 dag gerekend in uren (5,8 uur).
const DS = require('./duostijl.cjs');
const { cel, I, GEEL, f1, klem, tag, label, band, pijl, bonk, pop, zicht, sch, ellD, ster } = DS;
const RMG = 'Royal Museums Greenwich';
const USNO = 'US Naval Observatory';
const ROOD = '#D9432B', BLAUW = '#4E8FB8', GROEN = '#4E9A4A', PAARS = '#7A5CC9', PAPIER = '#FFFDF7';
const STEEN = '#E3D7BE', STEEND = '#C2B08C';

// ---------------------------------------------------------------- onderdelen
const blad = (x, y, s, maand, dag, kleur = ROOD, kruis = 0) => {
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">` + cel('M -110 -120 L 110 -120 L 110 130 L -110 130 Z', 0, 5, PAPIER, '#D9D6E2', 12)
    + `<rect x="-110" y="-120" width="220" height="64" fill="${kleur}" stroke="${I}" stroke-width="6"/>`
    + [-60, 0, 60].map(a => `<rect x="${a - 7}" y="-140" width="14" height="36" rx="7" fill="#8A8F99" stroke="${I}" stroke-width="4"/>`).join('')
    + label(0, -74, maand, PAPIER, 1, 36) + label(0, 80, dag, I, 1, 120);
  if (kruis > 0) g += `<path d="M -80 -30 L ${f1(-80 + 160 * kruis)} ${f1(-30 + 140 * kruis)}" stroke="${ROOD}" stroke-width="16" stroke-linecap="round"/>`
    + (kruis > 0.5 ? `<path d="M 80 -30 L ${f1(80 - 160 * (kruis - 0.5) * 2)} ${f1(-30 + 140 * (kruis - 0.5) * 2)}" stroke="${ROOD}" stroke-width="16" stroke-linecap="round"/>` : '');
  return g + '</g>'; };
// stempel: vinkje (ja) of kruis (nee), springt erin
const stempel = (x, y, ja, q) => { if (q <= 0) return ''; const k = h1 => h1;
  const s = (1.6 - 0.6 * Math.min(1, q)).toFixed(3), o = Math.min(1, q * 2).toFixed(3), kl = ja ? GROEN : ROOD;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-12)" opacity="${o}"><circle r="44" fill="${PAPIER}" stroke="${kl}" stroke-width="9"/>`
    + (ja ? `<path d="M -22 2 L -6 18 L 24 -16" fill="none" stroke="${kl}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke="${kl}" stroke-width="11" stroke-linecap="round"/>`) + `</g>`; };
const jaar = (x, y, tekst, q) => sch(x, y, q, tag(x, y + 14, tekst, I, 1, 64));
const aarde = (x, y, r) => cel(ellD(x, y, r, r), x, y, '#4E8FB8', '#2F6F99', 10)
  + `<path d="M ${f1(x - r * 0.5)} ${f1(y - r * 0.3)} q ${f1(r * 0.3)} ${f1(-r * 0.3)} ${f1(r * 0.6)} 0 q ${f1(r * 0.1)} ${f1(r * 0.4)} ${f1(-r * 0.3)} ${f1(r * 0.5)} Z" fill="${GROEN}"/>`
  + `<path d="M ${f1(x + r * 0.1)} ${f1(y + r * 0.2)} q ${f1(r * 0.3)} 0 ${f1(r * 0.4)} ${f1(r * 0.3)} q ${f1(-r * 0.3)} ${f1(r * 0.2)} ${f1(-r * 0.5)} 0 Z" fill="${GROEN}"/>`;
const zon = (x, y, r, t) => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + t * 0.4; return band(`M ${f1(x + Math.cos(a) * (r + 14))} ${f1(y + Math.sin(a) * (r + 14))} L ${f1(x + Math.cos(a) * (r + 34))} ${f1(y + Math.sin(a) * (r + 34))}`, 9, GEEL); }).join('')
  + `<circle cx="${x}" cy="${y}" r="${r}" fill="${GEEL}" stroke="${I}" stroke-width="7"/>`;
const blok = (x, y, tekst, kleur, q) => sch(x, y, q, cel(`M ${x - 76} ${y - 56} L ${x + 76} ${y - 56} L ${x + 76} ${y + 56} L ${x - 76} ${y + 56} Z`, x, y, kleur, DS.donker(kleur), 10) + label(x, y + 18, tekst, I, 1, 50));

// ---------------------------------------------------------------- scènes (het vlak: x 140–940, y 670–1000)
// 1 · haak: 2000 wel, 1900 niet
const haak = h => { const t1 = h.op('2000', 0.4), t2 = h.op('1900', 1.6);
  return jaar(330, 790, '2000', pop(h, t1 - 0.1, 0.3)) + stempel(330, 910, true, klem((h.t - t1 - 0.2) / 0.3))
    + jaar(750, 790, '1900', pop(h, t2 - 0.1, 0.3)) + stempel(750, 910, false, klem((h.t - t2 - 0.2) / 0.3))
    + tag(540, 700, 'LEAP YEAR?', PAARS, zicht(h, 0.2, 0.2), 28); };
// 3 · de aarde doet 365,2422 dagen over een rondje
const baan = h => { const u = (h.t * 0.35) % 1, a = u * 2 * Math.PI - Math.PI / 2;
  let g = `<ellipse cx="400" cy="835" rx="220" ry="130" fill="none" stroke="#8A8F99" stroke-width="5" stroke-dasharray="14 12"/>` + zon(400, 835, 44, h.t)
    + aarde(400 + Math.cos(a) * 220, 835 + Math.sin(a) * 130, 30);
  const td = h.op('365', 1.0), n = Math.min(365, Math.floor(365 * klem((h.t - td + 0.6) / 1.2)));
  g += tag(760, 800, String(n), I, zicht(h, td - 0.6, 0.2), 60) + tag(760, 880, '.2422', ROOD, zicht(h, h.op('quarter', 2.0), 0.2), 44) + label(760, 950, 'DAYS', I, zicht(h, td, 0.2), 28);
  return g; };
// 4 · zonder schrikkeldag schuift de kalender elk jaar bijna zes uur op
const schuif = h => { const ts = h.op('six', 1.6), u = h.zacht(klem((h.t - 0.4) / 1.8));
  let g = blad(330, 850, 0.82, 'DEC', '31', BLAUW);
  // klok die 6 uur vooruit draait
  const a = u * Math.PI; g += cel(ellD(720, 840, 100, 100), 720, 840, PAPIER, '#D9D6E2', 12);
  g += `<path d="M 720 840 L 720 740 A 100 100 0 0 1 ${f1(720 + Math.sin(a) * 100)} ${f1(840 - Math.cos(a) * 100)} Z" fill="${ROOD}" fill-opacity="0.35"/>`;
  g += `<path d="M 720 840 L ${f1(720 + Math.sin(a) * 70)} ${f1(840 - Math.cos(a) * 70)}" stroke="${I}" stroke-width="9" stroke-linecap="round"/><circle cx="720" cy="840" r="8" fill="${I}"/>`;
  return g + tag(720, 990, '~6 HOURS', ROOD, zicht(h, ts, 0.2), 30) + tag(330, 700, 'EVERY YEAR', I, zicht(h, h.op('every', 0.6), 0.2), 24); };
// 5 · Caesar: drie jaar van 365, dan een van 366
const juliaans = h => { const X = [230, 410, 590, 770];
  let g = '';
  X.forEach((x, i) => { g += blok(x, 840, i < 3 ? '365' : '366', i < 3 ? '#F2ECDF' : GEEL, pop(h, 0.5 + i * 0.35, 0.3)); });
  const t6 = h.op('366', 2.0);
  return g + bonk(770, 760, klem((h.t - t6) / 0.5), 40) + tag(770, 950, 'LEAP!', ROOD, zicht(h, t6, 0.2), 30) + tag(320, 700, 'JULIUS CAESAR', I, zicht(h, h.op('Caesar', 0.4), 0.2), 22); };
// 7 · dat is iets te veel: 3/4 dag per eeuw
const teveel = h => { const u = h.zacht(klem((h.t - 0.5) / 1.6)), tc = h.op('century', 1.8);
  let g = label(270, 790, 'SUN', I, 1, 30) + `<rect x="340" y="760" width="440" height="40" rx="10" fill="${GEEL}" stroke="${I}" stroke-width="6"/>`;
  g += label(270, 880, 'CALENDAR', I, 1, 24) + `<rect x="340" y="850" width="${f1(440 + 70 * u)}" height="40" rx="10" fill="${BLAUW}" stroke="${I}" stroke-width="6"/>`;
  g += `<path d="M 780 740 L 780 920" stroke="${ROOD}" stroke-width="5" stroke-dasharray="10 8"/>`;
  return g + tag(620, 970, '+3/4 DAY PER CENTURY', ROOD, zicht(h, tc, 0.2), 24) + tag(800, 700, 'TOO MUCH', ROOD, zicht(h, h.op('much', 1.0), 0.2), 24); };
// 8 · 1582: de nieuwe regel
const regel = h => { const R = [['÷ 4', 'LEAP', GROEN, h.op('century', 1.0) - 0.8], ['÷ 100', 'NO', ROOD, h.op('century', 1.0)], ['÷ 400', 'LEAP', GROEN, h.op('400', 2.6)]];
  let g = '';
  R.forEach(([a, b, k, t], i) => { const y = 735 + i * 92, q = pop(h, t, 0.3); g += sch(540, y, q, tag(380, y + 10, a, I, 1, 46) + `<path d="M 480 ${y} L 560 ${y}" stroke="${I}" stroke-width="7"/>` + tag(680, y + 10, b, k, 1, 44)); });
  return g + tag(860, 700, '1582', ROOD, zicht(h, h.op('1582', 0.4), 0.2), 30); };
// 9 · 1900 viel weg, 2000 niet
const jaren = h => { const t1 = h.op('1900', 0.6), t2 = h.op('2000', 1.8);
  return jaar(330, 780, '1900', 1) + label(330, 880, '÷100', I, 1, 30) + stempel(330, 940, false, klem((h.t - t1) / 0.3))
    + jaar(750, 780, '2000', 1) + label(750, 880, '÷400', I, 1, 30) + stempel(750, 940, true, klem((h.t - t2) / 0.3)); };
// 11 · tien dagen werden geschrapt
const tien = h => { const tr = h.op('removed', 1.4);
  let g = '';
  for (let i = 0; i < 10; i++) { const x = 200 + (i % 5) * 150, y = 760 + Math.floor(i / 5) * 140, w = klem((h.t - tr - i * 0.08) / 0.3);
    g += `<g transform="translate(${x} ${y}) scale(${f1(1 - w * 0.9)}) rotate(${f1(w * 40)})" opacity="${(1 - w).toFixed(3)}">${cel('M -56 -56 L 56 -56 L 56 56 L -56 56 Z', 0, 0, PAPIER, '#D9D6E2', 8)}${label(0, 16, String(i + 5), I, 1, 46)}</g>`; }
  return g + tag(540, 840, '10 DAYS GONE', ROOD, zicht(h, tr + 0.8, 0.2), 32); };
// 12 · slot: 2100 wordt geen schrikkeljaar
const slot = h => { const tw = h.op('2100', 1.6);
  return blad(330, 850, 0.82, 'FEB', '29', PAARS, 0) + jaar(740, 800, '2100', pop(h, tw - 0.2, 0.3)) + stempel(740, 920, false, klem((h.t - tw - 0.3) / 0.3))
    + tag(540, 700, 'NOT EVERY 4!', ROOD, zicht(h, h.op('four', 1.0), 0.2), 28); };

// ---------------------------------------------------------------- vitrines in het museum (rond 0,0; bodem op y 70)
const VR = {
  feb29: () => blad(0, -10, 0.52, 'FEB', '29', PAARS),
  zandloper: () => cel('M -40 -66 L 40 -66 L 6 0 L 40 66 L -40 66 L -6 0 Z', 0, 0, '#E4F1F6', '#B8CFD8', 10) + `<path d="M -24 -40 L 24 -40 L 4 -6 L -4 -6 Z M -26 56 L 26 56 L 0 30 Z" fill="#E2B33C"/>`
    + cel('M -50 -80 L 50 -80 L 50 -66 L -50 -66 Z', 0, -73, '#8A5A34', '#6E4627', 8) + cel('M -50 66 L 50 66 L 50 80 L -50 80 Z', 0, 73, '#8A5A34', '#6E4627', 8),
  aarde: () => aarde(0, 0, 58),
  kikker: () => cel('M -60 60 Q -66 0 -30 -10 Q -40 -50 -16 -52 Q 0 -54 0 -30 Q 0 -54 16 -52 Q 40 -50 30 -10 Q 66 0 60 60 Z', 0, 10, '#5FAE5A', '#3F7F3B', 12)
    + [-20, 20].map(x => `<circle cx="${x}" cy="-36" r="10" fill="${PAPIER}" stroke="${I}" stroke-width="4"/><circle cx="${x + 2}" cy="-34" r="5" fill="${I}"/>`).join('')
    + `<path d="M -24 14 Q 0 32 24 14" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`,
};

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS75',
  map: '2027-01-02-YS75-schrikkeljaar',
  nummer: 'No. 75',
  onderwerp: 'LEAP YEARS',
  pakket: {
    dag: 'zaterdag 2 januari 2027', tijd: '20:00',
    gelezen: 'za 19 dec 2026',
    titel: 'Why do we have leap years?',
    intro: "The year 2000 was a leap year, but 1900 was not. The reason: a year of seasons lasts about 365.2422 days, which no calendar of whole days can match. Julius Caesar's calendar solved most of it with three years of 365 days and one of 366. But that is a little too much: over a century the difference adds up to a little over three quarters of a day. So in 1582 the Gregorian calendar added a rule: years divisible by 4 are leap years, except century years that are not divisible by 400. Ten days were removed from the calendar to catch up.",
    feiten: ['"This means that the year 2000 was a leap year, although 1900 was not." (Royal Museums Greenwich)',
      '"The Solar year is 365.2422 days long, a length which no calendar year can accommodate." (Royal Museums Greenwich)',
      '"This was achieved by having three years containing 365 days and one year containing 366 days." (Royal Museums Greenwich, on the Julian calendar)',
      '"Over a century this difference accumulates to a little over three quarters of a day." (US Naval Observatory)',
      '"years evenly divisible by 4 are leap years, with the exception of centurial years that are not evenly divisible by 400." (US Naval Observatory)',
      '"Finally, ten days were removed from the calendar to return the vernal equinox to March 21" (Royal Museums Greenwich, Alan Longstaff, 2005)'],
    bronnen: [['Royal Museums Greenwich, "Which years are leap years and can you have leap seconds?"', 'https://www.rmg.co.uk/stories/time/which-years-are-leap-years-can-you-have-leap-seconds'],
      ['US Naval Observatory, "Leap Years"', 'https://aa.usno.navy.mil/faq/leap_years'],
      ['Royal Museums Greenwich, Alan Longstaff, "Calendars from around the world" (National Maritime Museum, 2005)', 'https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf']],
    hashtags: '#Shorts #leapyear #calendar #science',
    tags: 'leap year, why do we have leap years, february 29, calendar, gregorian calendar, julian calendar, 1900, 2000, 2100, astronomy, why things are the way they are, shorts',
    md: [['Royal Museums Greenwich, schrikkeljaren (gelezen za 19 dec 2026)', 'https://www.rmg.co.uk/stories/time/which-years-are-leap-years-can-you-have-leap-seconds',
      ['"This means that the year 2000 was a leap year, although 1900 was not." Daarom de opening en "1900 skipped it, but 2000 kept it!"',
        '"The Solar year is 365.2422 days long, a length which no calendar year can accommodate." Daarom: "about 365 and a quarter days. Not a round number!" en het getal 365.2422 in beeld.',
        '"This was achieved by having three years containing 365 days and one year containing 366 days." Daarom: "three years of 365 days, then one of 366".']],
      ['US Naval Observatory, "Leap Years" (gelezen za 19 dec 2026)', 'https://aa.usno.navy.mil/faq/leap_years',
      ['"However, the cycle of the seasons, technically known as the tropical year, is approximately 365.2422 days."',
        '"Over a century this difference accumulates to a little over three quarters of a day." Daarom: "Over a century, it adds up to three quarters of a day."',
        '"years evenly divisible by 4 are leap years, with the exception of centurial years that are not evenly divisible by 400." Daarom de regel in beeld en "2100 won\'t be one" (2100 is niet deelbaar door 400).']],
      ['Royal Museums Greenwich, Alan Longstaff, "Calendars from around the world" (2005; gelezen za 19 dec 2026)', 'https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf',
      ['"Finally, ten days were removed from the calendar to return the vernal equinox to March 21, its supposed date at the council of Nicea in 325 CE." Daarom: "Ten days were simply removed from the calendar!"',
        'Het schrikkeljaar zelf kwam uit Egypte (Ptolemaeus III, 238 v.Chr.); daarom zeggen we "Julius Caesar\'s calendar fixed it" en niet dat Caesar het uitvond.']]],
    niet: '- Niet gezegd: dat Caesar het schrikkeljaar uitvond; "elke vier jaar" zonder uitzondering; rellen om de verloren dagen; dat de Gregoriaanse kalender perfect is (hij is 26,78 seconden per jaar te lang). "Bijna zes uur" is 0,2422 dag in uren (5,8 uur). Zon, aarde, kalenderbladen, stempels, kikker, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: "2000 was a leap year. But 1900 wasn't!", stemStart: 0.05, bron: RMG, bronStart: '1900', camera: { stoot: ['1900'] }, geluid: [[0.04, 'klap'], ['2000', 'ding', 0.45], ['1900', 'boem', 0.6]],
      teken: h => haak(h) + h.kin("1900? *Nope*!", { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.0, stem: "Wait, aren't leap years every four years?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Every *four*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'Come see! A year is about 365 and a quarter days. Not a round number!', bron: RMG, bronStart: '365', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['365', 'tik', 0.45], ['round', 'pop', 0.45]],
      teken: h => baan(h) + h.kin('*365.2422* days', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'So every year, the calendar slips almost six hours.', bron: RMG, bronStart: 'six', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['six'] }, geluid: [['slips', 'whoosh', 0.4], ['six', 'boem', 0.5]],
      teken: h => schuif(h) + h.kin('Almost *6 hours*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: "Julius Caesar's calendar fixed it: three years of 365 days, then one of 366!", in: 'masker', bron: RMG, bronStart: 'three', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['three', 'tik', 0.4], ['366', 'ding', 0.5]],
      teken: h => juliaans(h) + h.kin('One *leap* day.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'rome', shot: 'dichtbij', duur: 1.0, stem: 'Problem solved?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Solved*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: "Almost! That's a bit too much. Over a century, it adds up to three quarters of a day.", in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: USNO, bronStart: 'century', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'klap', 0.45], ['much', 'pop', 0.45], ['quarters', 'boem', 0.5]],
      teken: h => teveel(h) + h.kin('A bit *too much*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'So in 1582, a new rule: century years skip the leap day, unless they divide by 400.', in: 'masker', bron: USNO, bronStart: 'century', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['1582', 'tik', 0.45], ['400', 'ding', 0.5]],
      teken: h => regel(h) + h.kin('The *1582* rule', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: "That's why 1900 skipped it, but 2000 kept it!", bron: RMG, bronStart: '1900', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['2000'] }, geluid: [['1900', 'klap', 0.4], ['2000', 'ding', 0.5]],
      teken: h => jaren(h) + h.kin('1900 *no*, 2000 *yes*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'tijdmachine', shot: 'dichtbij', duur: 1.0, stem: "And the time we'd already lost?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('The *lost* time?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'Ten days were simply removed from the calendar!', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: RMG, bronStart: 'removed', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['removed'] }, geluid: [[0.05, 'klap', 0.45], ['removed', 'whoosh', 0.5], ['calendar', 'boem', 0.45]],
      teken: h => tien(h) + h.kin('*10 days* gone!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: "So leap years aren't every four years. 2100 won't be one!", bron: USNO, bronStart: '2100', camera: { zoom: [1.07, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['four', 'tik', 0.4], ['2100', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('2100: *no* leap!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 11],
  kast: { 0: [VR.feb29, VR.zandloper], 11: [VR.aarde, VR.kikker] },
  kleding: { vraag: 'stopwatch', antwoord: 'kikkermuts' },
});
