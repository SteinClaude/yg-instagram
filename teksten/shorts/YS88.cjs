// YS88 — Why do we say AM and PM?
// Format A "Waarom is dit zo?" (MANON-7): eerste beeld = een wekker groot met AM en PM, de vraag erboven.
// Outfit: stopwatch (het Vraagteken) en sterrenhoed (Peertje).
// Bronnen (gelezen di 22 dec 2026 via hulpagent): NIST, "Times of Day FAQs" (bijgewerkt 11 okt 2024); Royal Museums
// Greenwich, "Is noon 12 am or 12 pm?" en "Sundials".
// Niet gezegd: dat de Egyptenaren de 12-urenklok "uitvonden" (de bron zegt alleen: oudste bekende zonnewijzer in Egypte,
// de dag in 12 delen); wat "meridian" betekent; dat 12 PM "fout" is (NIST: dubbelzinnig, niet gebruiken).
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const opener = require('./opener-a.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, pop, zicht, sch, ellD } = DS;
const { lucht, nacht, gras, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID2, HUID3 } = V;
const NIST = 'NIST', RMG = 'Royal Museums Greenwich';
const ZAND = '#E8C98A', ZANDD = '#C9A464', STEEN = '#D9D2C0', STEEND = '#B0A890', BLAUW = '#2E5AA8';

// ---------------------------------------------------------------- onderdelen
const klok = (x, y, r, uur, min, { am = null } = {}) => { const au = (uur % 12 + min / 60) * 30 - 90, am_ = min * 6 - 90, rad = a => a * Math.PI / 180;
  let g = `<g transform="translate(${x} ${y})">` + cel(ellD(0, 0, r, r), 0, 0, '#F7F2E6', '#D9D2C0', r * 0.08);
  for (let k = 0; k < 12; k++) { const a = rad(k * 30 - 90); g += `<path d="M ${f1(Math.cos(a) * r * 0.78)} ${f1(Math.sin(a) * r * 0.78)} L ${f1(Math.cos(a) * r * 0.9)} ${f1(Math.sin(a) * r * 0.9)}" stroke="${I}" stroke-width="${f1(r * (k % 3 ? 0.03 : 0.06))}" stroke-linecap="round"/>`; }
  g += `<text x="0" y="${f1(-r * 0.52)}" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="${f1(r * 0.22)}" fill="${I}">12</text>`;
  if (am) g += `<text x="0" y="${f1(r * 0.5)}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${f1(r * 0.2)}" fill="${am === 'AM' ? BLAUW : ROOD}">${am}</text>`;
  g += `<path d="M 0 0 L ${f1(Math.cos(rad(au)) * r * 0.5)} ${f1(Math.sin(rad(au)) * r * 0.5)}" stroke="${I}" stroke-width="${f1(r * 0.07)}" stroke-linecap="round"/>`
    + `<path d="M 0 0 L ${f1(Math.cos(rad(am_)) * r * 0.74)} ${f1(Math.sin(rad(am_)) * r * 0.74)}" stroke="${ROOD}" stroke-width="${f1(r * 0.04)}" stroke-linecap="round"/><circle r="${f1(r * 0.06)}" fill="${I}"/>`;
  return g + glans(`M ${f1(-r * 0.6)} ${f1(-r * 0.5)} Q ${f1(-r * 0.3)} ${f1(-r * 0.8)} ${f1(r * 0.1)} ${f1(-r * 0.8)}`, r * 0.04, 0.5) + '</g>'; };
const wekker = h => { const tr = Math.sin(h.t * 30) * 3;
  return `<g transform="rotate(${f1(tr)})">` + `<path d="M -180 250 L -240 330 M 180 250 L 240 330" stroke="${I}" stroke-width="26" stroke-linecap="round"/>`
    + cel(ellD(-200, -260, 90, 70), -200, -260, ROOD, '#A8301E', 12) + cel(ellD(200, -260, 90, 70), 200, -260, ROOD, '#A8301E', 12)
    + cel(ellD(0, 0, 330, 330), 0, 0, ROOD, '#A8301E', 16) + klok(0, 0, 270, 10, 10 + h.t * 2) + '</g>'
    + `<g transform="translate(-330 -320)">` + cel('M -80 -50 L 80 -50 L 80 50 L -80 50 Z', 0, 0, BLAUW, '#1E3E7A', 8) + `<text x="0" y="22" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="64" fill="${WIT}">AM</text></g>`
    + `<g transform="translate(330 -320)">` + cel('M -80 -50 L 80 -50 L 80 50 L -80 50 Z', 0, 0, ROOD, '#A8301E', 8) + `<text x="0" y="22" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="64" fill="${WIT}">PM</text></g>`; };
// zon die langs de lucht gaat; p 0..1 van oost naar west, middag bij 0.5
const zonBoog = (p, { lijn = true } = {}) => { const x = 100 + 880 * p, y = 1150 - Math.sin(p * Math.PI) * 600;
  let g = lijn ? `<path d="M 100 1150 Q 540 -50 980 1150" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="20 16" opacity="0.7"/>` : '';
  return g + `<circle cx="${f1(x)}" cy="${f1(y)}" r="80" fill="#FFE08A" fill-opacity="0.5"/>` + cel(ellD(x, y, 56, 56), x, y, '#FFD23A', '#E8A820', 8); };
const zonnewijzer = (x, y, s, schaduwHoek) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -220 0 L 220 0 L 180 80 L -180 80 Z', 0, 40, STEEN, STEEND, 10) + cel(ellD(0, -20, 220, 60), 0, -20, STEEN, STEEND, 10)
  + [...Array(13)].map((_, k) => { const a = Math.PI + k * Math.PI / 12; return `<path d="M ${f1(Math.cos(a) * 150)} ${f1(-20 + Math.sin(a) * 40)} L ${f1(Math.cos(a) * 190)} ${f1(-20 + Math.sin(a) * 50)}" stroke="${I}" stroke-width="5"/>`; }).join('')
  + `<path d="M ${f1(0)} -20 L ${f1(Math.cos(schaduwHoek) * 180)} ${f1(-20 + Math.sin(schaduwHoek) * 46)}" stroke="#5A5040" stroke-width="16" stroke-linecap="round" opacity="0.6"/>`
  + `<path d="M -10 -20 L 0 -160 L 10 -20 Z" fill="#8E7A5A" stroke="${I}" stroke-width="7"/></g>`;
const woestijn = (t, p = 0.3) => lucht(t, { boven: '#7DBDE6', onder: '#FBE6BC', vogels: false, wolken: false, zon: [-999, -999] }) + zonBoog(p, { lijn: false })
  + `<path d="M -200 1200 Q 200 1120 540 1180 Q 880 1240 1280 1160 L 1280 2200 L -200 2200 Z" fill="${ZAND}" stroke="${I}" stroke-width="8"/>`
  + `<path d="M 700 1180 L 860 900 L 1020 1180 Z" fill="${ZANDD}" stroke="${I}" stroke-width="8"/><path d="M 900 1180 L 1000 1000 L 1100 1180 Z" fill="${ZAND}" stroke="${I}" stroke-width="8"/>`;
const Latijn = (x, y, a, b, kleur, q) => q <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * V.veer(q)).toFixed(3)})" opacity="${Math.min(1, q * 3).toFixed(3)}">`
  + `<rect x="-420" y="-110" width="840" height="220" rx="24" fill="#FBF7EC" stroke="${I}" stroke-width="8"/>`
  + `<text x="0" y="-12" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="76" fill="${kleur}">${a}</text>`
  + `<text x="0" y="66" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="44" fill="${I}">${b}</text></g>`;

// ---------------------------------------------------------------- museumscènes
const schilderij = h => `<rect x="140" y="670" width="800" height="330" fill="#9CCDEA"/>` + `<g transform="translate(540 835) scale(0.42) translate(-540 -835)">` + zonBoog(0.5) + '</g>' + klok(540, 860, 110, 12, 0);
const haak = h => sch(540, 835, pop(h, 0, 0.3), schilderij(h)) + tag(540, 720, 'NEITHER!', ROOD, zicht(h, h.op('neither', 0.8), 0.2), 34);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#9CCDEA"/>` + klok(330, 860, 100, 10, 0, { am: 'AM' }) + klok(750, 860, 100, 3, 0, { am: 'PM' }) + glinster(540, 760, 28, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · Latijn: ante meridiem en post meridiem
const latijn = h => { const p = 0.2 + 0.6 * klem(h.t / 3);
  return lucht(h.t, { zon: [-999, -999] }) + zonBoog(p) + `<path d="M 540 1150 L 540 1300" stroke="${I}" stroke-width="8" stroke-dasharray="16 12"/>`
    + `<path d="M -200 1150 L 1280 1150 L 1280 2200 L -200 2200 Z" fill="#8ABF6A" stroke="${I}" stroke-width="8"/>` + gras(h.t, 1170, 1900, { kleur: '#5E9454' })
    + Latijn(540, 1250, 'ante meridiem', '= BEFORE MIDDAY', BLAUW, klem((h.t - h.op('ante', 0.4)) / 0.3))
    + Latijn(540, 1500, 'post meridiem', '= AFTER MIDDAY', ROOD, klem((h.t - h.op('post', 1.2)) / 0.3)); };
// 2 · Egypte: de oudste bekende zonnewijzer, ruim 3500 jaar oud
const egypte = h => woestijn(h.t, 0.35) + zonnewijzer(540, 1450, 1.4, Math.PI + 0.35 * Math.PI + Math.sin(h.t * 0.6) * 0.2)
  + bord(540, 900, '3,500', 'YEARS AGO', klem((h.t - h.op('3,500', 0.8)) / 0.3), { g: 110 }) + tag(540, 680, 'EGYPT', I, zicht(h, h.op('Egypt', 0.4), 0.2), 48);
// 3 · de dag in 12 delen: langer in de zomer, korter in de winter
const twaalf = h => { const q = klem(h.t / 1.6); let g = woestijn(h.t, 0.5);
  g += `<g transform="translate(540 1420)">` + cel('M -460 -40 L 460 -40 L 460 40 L -460 40 Z', 0, 0, '#FBF7EC', '#E2DBC8', 8);
  for (let k = 0; k < 12; k++) { const u = klem(q * 12 - k); g += `<rect x="${-440 + k * 73.3}" y="-30" width="${f1(70 * u)}" height="60" fill="${k % 2 ? GEEL : '#F2A65A'}"/>`; }
  g += `<text x="0" y="120" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="56" fill="${I}">12 PARTS</text></g>`;
  const zomer = klem((h.t - h.op('summer', 0.9)) / 0.3), winter = klem((h.t - h.op('winter', 1.4)) / 0.3);
  g += tag(300, 1580, 'SUMMER: LONGER', '#C9302C', zomer.toFixed(3), 34) + tag(780, 1580, 'WINTER: SHORTER', BLAUW, winter.toFixed(3), 34);
  return g; };
// 4 · twaalf uur 's middags: niet voor, niet na de middag
const middag = h => { let g = lucht(h.t, { zon: [-999, -999] }) + zonBoog(0.5);
  g += `<path d="M -200 1150 L 1280 1150 L 1280 2200 L -200 2200 Z" fill="#8ABF6A" stroke="${I}" stroke-width="8"/>` + klok(540, 1420, 230, 12, 0);
  const q = klem((h.t - h.op('neither', 0.8)) / 0.3);
  g += tag(250, 1260, 'AM?', BLAUW, (1).toFixed(3), 56) + tag(830, 1260, 'PM?', ROOD, (1).toFixed(3), 56);
  if (q > 0) g += `<path d="M 180 1200 L 320 1300 M 320 1200 L 180 1300 M 760 1200 L 900 1300 M 900 1200 L 760 1300" stroke="${I}" stroke-width="14" stroke-linecap="round" opacity="${q.toFixed(3)}"/>`;
  return g + bord(540, 1000, 'NOON', '', q, { g: 100 }); };
// 5 · middernacht: twaalf uur voor én na de middag; experts zeggen: schrijf geen 12 AM of 12 PM
const middernacht = h => { let g = nacht(h.t) + `<path d="M -200 1150 L 1280 1150 L 1280 2200 L -200 2200 Z" fill="#2E3E3A" stroke="${I}" stroke-width="8"/>` + klok(540, 1250, 190, 12, 0);
  g += `<path d="M 320 1250 Q 180 1060 340 940" fill="none" stroke="#9CCDEA" stroke-width="10"/><path d="M 760 1250 Q 900 1060 740 940" fill="none" stroke="#F2A65A" stroke-width="10"/>`;
  g += tag(240, 900, '12 H BEFORE', '#9CCDEA', 1, 30) + tag(840, 900, '12 H AFTER', '#E8702A', 1, 30);
  const q = klem((h.t - h.op('experts', 0.9)) / 0.3);
  if (q > 0) g += `<g transform="translate(540 1560) rotate(-5)" opacity="${q.toFixed(3)}"><rect x="-360" y="-70" width="720" height="140" rx="16" fill="#FBF7EC" stroke="${ROOD}" stroke-width="10"/><text x="0" y="22" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="52" fill="${ROOD}">12 AM? 12 PM? NO.</text></g>`;
  return g; };

const VR = { klok: () => klok(0, 20, 60, 10, 10), am: () => `<g transform="translate(0 30)">` + cel('M -50 -34 L 50 -34 L 50 34 L -50 34 Z', 0, 0, BLAUW, '#1E3E7A', 6) + `<text x="0" y="16" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="40" fill="${WIT}">AM</text></g>`,
  pm: () => `<g transform="translate(0 30)">` + cel('M -50 -34 L 50 -34 L 50 34 L -50 34 Z', 0, 0, ROOD, '#A8301E', 6) + `<text x="0" y="16" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="40" fill="${WIT}">PM</text></g>`,
  wijzer: () => zonnewijzer(0, 60, 0.28, Math.PI * 1.3) };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS88',
  map: '2027-01-15-YS88-am-pm',
  nummer: 'No. 88',
  onderwerp: 'AM AND PM',
  pakket: {
    dag: 'vrijdag 15 januari 2027', tijd: '20:00',
    gelezen: 'di 22 dec 2026',
    titel: 'Why do we say AM and PM?',
    intro: 'A.M. and P.M. are abbreviations for the Latin "ante meridiem" and "post meridiem": before noon and after noon. The idea of splitting the day is old: the earliest known sundial was found in Egypt, from about 3,500 years ago, and the day was divided into 12 parts or "temporary hours" that were longest in summer and shortest in winter. That leaves a puzzle: noon is neither before nor after noon, and midnight is both twelve hours before and twelve hours after noon. That is why NIST says 12 a.m. and 12 p.m. are ambiguous and should not be used. Royal Museums Greenwich suggests saying 12 noon or 12 midnight instead.',
    feiten: ['"\'a.m.\' and \'p.m.\' are abbreviations for \'ante meridiem\' and \'post meridiem,\' which mean \'before noon\' and \'after noon,\' respectively." (NIST)',
      '"the earliest known sundial, found in Egypt, dates from that time" (Royal Museums Greenwich, about 3,500 years ago)',
      '"The day was then subdivided into 12 parts or \'temporary hours\'." "longest in summer and shortest in winter" (Royal Museums Greenwich)',
      '"Noon is therefore neither \'ante\' (am) nor \'post\' (pm) meridiem. Midnight is also neither am nor pm." (Royal Museums Greenwich)',
      '"Also, midnight is both twelve hours before noon and twelve hours after noon." (NIST)',
      '"12 a.m. and 12 p.m. are ambiguous and should not be used." (NIST)'],
    bronnen: [['NIST, Time and Frequency Division, "Times of Day FAQs" (updated October 11, 2024)', 'https://www.nist.gov/pml/time-and-frequency-division/times-day-faqs-0'],
      ['Royal Museums Greenwich, "Is noon 12 am or 12 pm?"', 'https://www.rmg.co.uk/stories/time/noon-12-am-or-12-pm'],
      ['Royal Museums Greenwich, "Sundials"', 'https://www.rmg.co.uk/stories/time/sundials']],
    hashtags: '#Shorts #time #history #latin',
    tags: 'am, pm, am and pm, ante meridiem, post meridiem, latin, noon, midnight, 12 am, 12 pm, sundial, egypt, time, history, why things are the way they are, everyday history, shorts',
    md: [['NIST, "Times of Day FAQs" (bijgewerkt 11 okt 2024; gelezen via hulpagent di 22 dec 2026)', 'https://www.nist.gov/pml/time-and-frequency-division/times-day-faqs-0',
      ['"\'a.m.\' and \'p.m.\' are abbreviations for \'ante meridiem\' and \'post meridiem,\' which mean \'before noon\' and \'after noon,\' respectively."',
        '"Since noon is neither before noon nor after noon, a designation of either a.m. or p.m. is incorrect."',
        '"Also, midnight is both twelve hours before noon and twelve hours after noon."',
        '"12 a.m. and 12 p.m. are ambiguous and should not be used." Daarom het slot: "experts say: don\'t write 12 AM or 12 PM".']],
      ['Royal Museums Greenwich, "Is noon 12 am or 12 pm?"', 'https://www.rmg.co.uk/stories/time/noon-12-am-or-12-pm',
      ['"pm stands for post meridiem or \'after midday.\'" Daarom "midday" in beeld.',
        '"Noon is therefore neither \'ante\' (am) nor \'post\' (pm) meridiem. Midnight is also neither am nor pm." Daarom de haak: "noon is neither AM nor PM".',
        '"it might be best to say 12 noon or 12 midnight instead."']],
      ['Royal Museums Greenwich, "Sundials"', 'https://www.rmg.co.uk/stories/time/sundials',
      ['"the earliest known sundial, found in Egypt, dates from that time" (de pagina noemt minstens 3500 jaar geleden). Daarom: "about 3,500 years ago".',
        '"The day was then subdivided into 12 parts or \'temporary hours\'."; "longest in summer and shortest in winter". Niet gezegd wie de dag zo verdeelde.']]],
    niet: '- Niet gezegd: dat de Egyptenaren de 12-urenklok uitvonden (de bron zegt alleen waar de oudste zonnewijzer lag en dat de dag in 12 delen ging); wat "meridian" betekent; dat 12 PM "fout" is als je de middag bedoelt (veel mensen bedoelen dat; NIST noemt het dubbelzinnig). Woestijn, zonnewijzer, klokken en decor zijn eigen tekenwerk.',
  },
  scenes: [
    opener({ vraag: 'Why do clocks say *AM* and *PM*?', stem: 'Why do we say AM and PM?', ding: wekker, schaal: 0.95, kleur: ['#DCE8F6', '#C6D8F0'] }),
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Here\'s the twist: twelve noon is neither AM nor PM!', stemStart: 0.05, bron: RMG, bronStart: 'neither', camera: { stoot: ['neither'] }, geluid: [[0.04, 'klap'], ['twist', 'whoosh', 0.4], ['neither', 'boem', 0.5]],
      teken: h => haak(h) + h.kin('Noon is *neither*!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Neither? Then what do AM and PM even mean?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => schilderij(h) + h.kin('What do they *mean*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'It\'s Latin! AM is ante meridiem: before midday. PM is post meridiem: after midday.', bron: NIST, bronStart: 'ante', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1300] }, geluid: [['Latin', 'tik', 0.4], ['ante', 'pop', 0.5], ['post', 'pop', 0.5]],
      teken: latijn, tekst: h => h.kin('It\'s *Latin*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Splitting the day is old. The earliest known sundial was found in Egypt, about 3,500 years ago.', in: 'flits', bron: RMG, bronStart: 'sundial', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300] }, geluid: [['sundial', 'ding', 0.5], ['Egypt', 'tik', 0.4], ['3,500', 'boem', 0.5]],
      teken: egypte, tekst: h => h.kin('The oldest *sundial*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'The day was split into 12 parts. Longer in summer, shorter in winter!', in: 'flits', bron: RMG, bronStart: '12', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1400] }, geluid: [['12', 'pop', 0.5], ['summer', 'tik', 0.4], ['winter', 'tik', 0.4]],
      teken: twaalf, tekst: h => h.kin('*12* parts', { y: 300, g: 120, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So what about twelve o\'clock?', in: 'flits', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [540, 1300] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => middag({ ...h, t: 0, op: () => 9 }), tekst: h => h.kin('What about *12*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Noon is not before midday, and not after it. So it\'s neither!', bron: RMG, bronStart: 'Noon', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1350], stoot: ['neither'] }, geluid: [['before', 'tik', 0.4], ['after', 'tik', 0.4], ['neither', 'boem', 0.55]],
      teken: middag, tekst: h => h.kin('*Neither*!', { y: 300, g: 120, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And midnight is twelve hours before noon and twelve hours after. That\'s why experts say: don\'t write 12 AM or 12 PM.', in: 'flits', bron: NIST, bronStart: 'midnight', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1300] }, geluid: [['midnight', 'ding', 0.5], ['experts', 'tik', 0.4], ['PM', 'stempel', 0.6]],
      teken: middernacht, tekst: h => h.kin('Don\'t write *12 AM*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So just say noon or midnight!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('Say *noon*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Exactly! Before midday, after midday, and noon right in the middle.', camera: { zoom: [1.07, 1.0] }, geluid: [['Before', 'tik', 0.4], ['after', 'tik', 0.4], ['middle', 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Noon in the *middle*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [1, 2, 9, 10],
  kast: { 1: [VR.klok, VR.wijzer], 2: [VR.am, VR.pm], 9: [VR.am, VR.pm], 10: [VR.wijzer, VR.klok] },
  kleding: { vraag: 'stopwatch', antwoord: 'sterrenhoed' },
});
