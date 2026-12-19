// YS74 — Why does the new year start on January 1?
// Nieuwe duo-stijl (stijl OK Andries za 19 dec 2026 19:47). Weekvoorraad ma 28 dec – zo 3 jan (Andries za 19 dec 2026:
// "Ja, weekvoorraad"). Voor vr 1 januari 2027, nieuwjaarsdag.
// Opening met een verrassend feit: in Engeland begon het jaar tot 1752 op 25 maart. Het museum is de thuisbasis; het
// duo reist naar Rome en dan met de tijdmachine door de eeuwen, en terug. Outfit: lauwerkrans en toga.
// Bronnen (uitgezocht en nagelezen za 19 dec 2026): National Geographic (Erin Blakemore, 2023); University of Chicago,
// Encyclopaedia Romana; Royal Museums Greenwich (Alan Longstaff, "Calendars from around the world", 2005);
// Loughborough University (25 maart 2026).
// Niet gezegd: dat 1 januari gekozen is "ter ere van Janus" (alleen de naam van de maand komt van Janus); dat Caesar het
// begin van het jaar van maart naar januari verschoof (de consuls begonnen al vanaf 153 v.Chr. op 1 januari).
const DS = require('./duostijl.cjs');
const { cel, I, GEEL, f1, klem, tag, label, band, pijl, bonk, pop, zicht, sch, ellD, ster } = DS;
const NG = 'National Geographic';
const UC = 'Univ. of Chicago';
const RMG = 'Royal Museums Greenwich';
const LBO = 'Loughborough University';
const ROOD = '#D9432B', BLAUW = '#4E8FB8', GROEN = '#4E9A4A', PAARS = '#7A5CC9';
const STEEN = '#E3D7BE', STEEND = '#C2B08C', MARMER = '#F2ECDF', MARMERD = '#D3C8B2', PAPIER = '#FFFDF7';

// ---------------------------------------------------------------- onderdelen
// kalenderblad met maand en dag; kruis 0..1 streept hem door
const blad = (x, y, s, maand, dag, kleur = ROOD, kruis = 0) => {
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">` + cel('M -110 -120 L 110 -120 L 110 130 L -110 130 Z', 0, 5, PAPIER, '#D9D6E2', 12)
    + `<rect x="-110" y="-120" width="220" height="64" fill="${kleur}" stroke="${I}" stroke-width="6"/>`
    + [-60, 0, 60].map(a => `<rect x="${a - 7}" y="-140" width="14" height="36" rx="7" fill="#8A8F99" stroke="${I}" stroke-width="4"/>`).join('')
    + label(0, -74, maand, PAPIER, 1, 36) + label(0, 80, dag, I, 1, 120);
  if (kruis > 0) g += `<path d="M -80 -30 L ${f1(-80 + 160 * kruis)} ${f1(-30 + 140 * kruis)}" stroke="${ROOD}" stroke-width="16" stroke-linecap="round"/>`
    + (kruis > 0.5 ? `<path d="M 80 -30 L ${f1(80 - 160 * (kruis - 0.5) * 2)} ${f1(-30 + 140 * (kruis - 0.5) * 2)}" stroke="${ROOD}" stroke-width="16" stroke-linecap="round"/>` : '');
  return g + '</g>'; };
// stenen tablet met regels tekst
const tablet = (x, y, w, h) => cel(`M ${x - w / 2} ${y - h / 2 + 20} Q ${x - w / 2} ${y - h / 2} ${x - w / 2 + 20} ${y - h / 2} L ${x + w / 2 - 20} ${y - h / 2} Q ${x + w / 2} ${y - h / 2} ${x + w / 2} ${y - h / 2 + 20} L ${x + w / 2} ${y + h / 2} L ${x - w / 2} ${y + h / 2} Z`, x, y, STEEN, STEEND, 12);
// Romein: eenvoudig figuurtje met toga
const romein = (x, y, s, t, kleur = PAPIER) => { const b = Math.sin(t * 5) * 3;
  return `<g transform="translate(${f1(x)} ${f1(y + b)}) scale(${s})">` + cel('M -40 0 L -30 -110 Q 0 -126 30 -110 L 40 0 Z', 0, -55, kleur, '#D3C8B2', 10)
    + `<path d="M -30 -104 Q 10 -80 34 -20" fill="none" stroke="${ROOD}" stroke-width="8"/>`
    + cel(ellD(0, -146, 30, 30), 0, -146, '#F4C7A1', '#DE9F78', 10) + `<circle cx="-9" cy="-150" r="4" fill="${I}"/><circle cx="9" cy="-150" r="4" fill="${I}"/></g>`; };
// Janus: stenen kop met twee gezichten
const janus = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">`
  + cel('M -60 70 L 60 70 L 50 40 L -50 40 Z', 0, 55, MARMER, MARMERD, 10)
  + cel('M -10 -90 Q -70 -90 -76 -30 L -96 -14 L -74 -4 Q -78 30 -40 40 L 40 40 Q 78 30 74 -4 L 96 -14 L 76 -30 Q 70 -90 10 -90 Z', 0, -20, MARMER, MARMERD, 12)
  + `<circle cx="-52" cy="-36" r="6" fill="${I}"/><circle cx="52" cy="-36" r="6" fill="${I}"/>`
  + `<path d="M -66 10 Q -54 18 -44 10 M 66 10 Q 54 18 44 10" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`
  + `<path d="M 0 -88 L 0 36" stroke="${MARMERD}" stroke-width="5"/></g>`;

// ---------------------------------------------------------------- scènes (het vlak: x 140–940, y 670–1000)
// 1 · haak: 25 maart als nieuwjaar
const haak = h => { const q = pop(h, 0.1, 0.4);
  return sch(400, 840, q, blad(400, 845, 1.05, 'MARCH', '25')) + ster(560, 720, 30, klem((h.t - h.op('March', 1.6)) / 0.8))
    + tag(740, 780, 'NEW YEAR!', ROOD, zicht(h, h.op('new', 1.0), 0.2), 30) + tag(740, 860, 'ENGLAND', I, zicht(h, h.op('England', 0.6), 0.2), 24)
    + tag(740, 930, 'UNTIL 1752', BLAUW, zicht(h, h.op('1752', 0.4), 0.2), 24); };
// 3 · de eerste kalender van Rome begon in maart
const MAANDEN = ['MARTIUS', 'APRILIS', 'MAIUS', 'IUNIUS', 'QUINTILIS', 'SEXTILIS', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
const maart = h => { let g = tablet(400, 835, 440, 310);
  MAANDEN.forEach((m, i) => { const q = klem((h.t - 0.4 - i * 0.12) / 0.2), x = i < 5 ? 300 : 500, y = 735 + (i % 5) * 52;
    g += `<g opacity="${q.toFixed(3)}">${label(x, y, m, i === 0 ? ROOD : '#6E5A3A', 1, i === 0 ? 30 : 24)}</g>`; });
  const tm = h.op('March', 1.0);
  g += `<rect x="208" y="700" width="184" height="48" rx="10" fill="none" stroke="${ROOD}" stroke-width="6" stroke-opacity="${zicht(h, tm, 0.2)}"/>`;
  return g + tag(790, 760, 'MONTH 1', ROOD, zicht(h, tm, 0.2), 30) + tag(790, 840, 'MARS', I, zicht(h, tm + 0.3, 0.2), 28); };
// 4 · september betekent zeven
const zeven = h => { const R = [['SEPTEM', '7', 'SEPTEMBER'], ['OCTO', '8', 'OCTOBER'], ['NOVEM', '9', 'NOVEMBER'], ['DECEM', '10', 'DECEMBER']];
  let g = '';
  R.forEach(([lat, n, m], i) => { const q = pop(h, 0.5 + i * 0.35, 0.3), y = 735 + i * 70;
    g += sch(540, y, q, tag(290, y, lat, I, 1, 30) + `<path d="M 400 ${y - 10} L 450 ${y - 10}" stroke="${I}" stroke-width="6"/>` + tag(500, y, n, ROOD, 1, 36) + tag(740, y, m, BLAUW, 1, 26)); });
  return g + ster(880, 720, 26, klem((h.t - h.op('seven', 1.0)) / 0.8)); };
// 6 · de consuls begonnen vanaf 153 v.Chr. op 1 januari
const consuls = h => { const tj = h.op('January', 1.6), u = h.zacht(klem((h.t - 0.3) / 1.6));
  let g = cel('M 150 995 L 150 960 L 930 960 L 930 995 Z', 540, 978, STEEN, STEEND, 8) + cel('M 300 960 L 300 930 L 780 930 L 780 960 Z', 540, 945, STEEN, STEEND, 8);
  g += romein(220 + 140 * u, 960, 0.9, h.t) + romein(150 + 140 * u, 960, 0.9, h.t + 0.4, '#EADFCB');
  g += sch(700, 800, pop(h, tj - 0.2, 0.4), blad(700, 800, 0.8, 'IANUARIUS', '1', GROEN));
  return g + tag(300, 720, '153 BC', ROOD, zicht(h, h.op('153', 0.8), 0.2), 32) + tag(300, 780, 'CONSULS', I, zicht(h, h.op('consuls', 0.4), 0.2), 24); };
// 7 · januari is genoemd naar Janus
const janusScene = h => { const tj = h.op('Janus', 0.8), dr = Math.sin(h.t * 2.4) * 4;
  let g = `<path d="M 300 995 L 300 760 Q 400 680 500 760 L 500 995" fill="none" stroke="${STEEND}" stroke-width="22"/>`;
  g += `<g transform="rotate(${dr.toFixed(2)} 400 900)">${janus(400, 900, 1.15)}</g>`;
  g += pijl(330, 760, 250, 760, BLAUW, zicht(h, tj + 0.4, 0.2)) + pijl(470, 760, 550, 760, ROOD, zicht(h, tj + 0.4, 0.2));
  return g + tag(250, 720, 'BACK', BLAUW, zicht(h, tj + 0.5, 0.2), 24) + tag(560, 720, 'AHEAD', ROOD, zicht(h, tj + 0.5, 0.2), 24)
    + tag(780, 840, 'JANUS', I, zicht(h, tj, 0.2), 34) + tag(780, 910, 'BEGINNINGS', GROEN, zicht(h, h.op('beginnings', 2.0), 0.2), 22); };
// 8 · de kalender van Caesar begon ook op 1 januari
const caesar = h => { const tj = h.op('January', 1.8);
  let g = tablet(380, 835, 380, 300) + label(380, 740, 'IULIUS', '#6E5A3A', 1, 30) + label(380, 790, 'CAESAR', '#6E5A3A', 1, 30)
    + `<path d="M 280 860 Q 380 820 480 860" fill="none" stroke="#7FA344" stroke-width="10" stroke-linecap="round"/>`;
  g += sch(720, 830, pop(h, tj - 0.2, 0.4), blad(720, 830, 0.85, 'IANUARIUS', '1', GROEN));
  return g + tag(380, 940, '46 BC', ROOD, zicht(h, h.op('46', 0.6), 0.2), 32) + ster(830, 720, 24, klem((h.t - tj) / 0.8)); };
// 10 · later: feestdagen, en Engeland koos 25 maart
const feest = h => { const D = [['DEC', '25', BLAUW, 260], ['MARCH', '25', ROOD, 540], ['EASTER', '?', PAARS, 820]];
  let g = '';
  D.forEach(([m, d, k, x], i) => { const q = pop(h, 0.4 + i * 0.3, 0.3); g += sch(x, 840, q, blad(x, 850, 0.72, m, d, k)); });
  const te = h.op('England', 2.0);
  g += `<rect x="440" y="740" width="200" height="220" rx="18" fill="none" stroke="${GEEL}" stroke-width="10" stroke-opacity="${zicht(h, te, 0.2)}"/>`;
  return g + tag(540, 720, 'ENGLAND', ROOD, zicht(h, te, 0.2), 28) + tag(300, 720, 'FEAST DAYS', I, zicht(h, h.op('feast', 1.0), 0.2), 22); };
// 11 · pas in 1752 ging Engeland over op 1 januari
const wissel = h => { const ts = h.op('1752', 1.2), u = klem((h.t - ts + 0.2) / 0.6);
  let g = blad(380, 850, 0.9, 'MARCH', '25', ROOD, klem((h.t - ts) / 0.4));
  g += pijl(510, 850, 600, 850, I, zicht(h, ts, 0.2), 9);
  g += sch(730, 850, pop(h, ts + 0.2, 0.4), blad(730, 850, 0.9, 'JANUARY', '1', GROEN));
  return g + tag(540, 720, '1752', ROOD, zicht(h, ts, 0.2), 36) + bonk(730, 760, klem((h.t - ts - 0.3) / 0.5), 40); };
// 12 · slot: 25 maart verliest, 1 januari van de Romeinen wint
const slot = h => { const tw = h.op('won', 2.2);
  let g = blad(330, 860, 0.8, 'MARCH', '25', ROOD, klem((h.t - 0.6) / 0.5));
  g += sch(720, 840, pop(h, tw - 0.4, 0.4), blad(720, 840, 0.95, 'JANUARY', '1', GROEN)) + `<path d="M 620 730 Q 720 680 820 730" fill="none" stroke="#7FA344" stroke-width="12" stroke-linecap="round" stroke-opacity="${zicht(h, tw, 0.3)}"/>`;
  return g + ster(850, 760, 28, klem((h.t - tw) / 0.8)) + tag(720, 990, 'WINNER', GROEN, zicht(h, tw, 0.2), 26); };

// ---------------------------------------------------------------- vitrines in het museum (rond 0,0; bodem op y 70)
const VR = {
  maart: () => blad(0, -10, 0.52, 'MARCH', '25'),
  januari: () => blad(0, -10, 0.52, 'JAN', '1', GROEN),
  janus: () => janus(0, 0, 0.62),
  munt: () => cel(ellD(0, 10, 56, 56), 0, 10, '#E2B33C', '#B5862A', 12) + `<circle cx="0" cy="10" r="40" fill="none" stroke="#B5862A" stroke-width="5"/>` + label(0, 26, 'SPQR', '#8A6418', 1, 26),
};

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS74',
  map: '2027-01-01-YS74-nieuwjaar-1-januari',
  nummer: 'No. 74',
  onderwerp: 'JANUARY 1',
  pakket: {
    dag: 'vrijdag 1 januari 2027', tijd: '20:00',
    gelezen: 'za 19 dec 2026',
    titel: 'Why does the new year start on January 1?',
    intro: "In England and Wales, for about 600 years until 1752, the new year began on 25 March. Rome's earliest calendar began in March too, named after the god Mars, which is why September, October, November and December carry the Latin numbers seven to ten. From 153 BC, Rome's consuls took office on January 1, the month named after Janus, the god of beginnings. Julius Caesar's calendar of 46 BC started the year on January 1 as well. Later, Christians celebrated the new year on various feast days, and England only switched back to January 1 in 1752.",
    feiten: ['"for 600 years between 1155 until 1752 in England and Wales the new year began on 25 March" (Loughborough University, 2026)',
      '"The 304-day calendar year began in March (Martius), named after the Roman god Mars." (National Geographic, Erin Blakemore)',
      'The last six months "were consecutively numbered in Latin, giving rise to month names such as September" (National Geographic)',
      '"In 153 BC, however, consuls began to assume power on January 1 (the Kalends of January)" (University of Chicago, Encyclopaedia Romana)',
      '"Named after Janus, the god of time, transitions, and beginnings, January was an invention of the ancient Romans." (National Geographic)',
      '"The Julian calendar was instituted by Julius Caesar in 46 BCE" and with it "the beginning of the year moved from 1 March to 1 January" (Royal Museums Greenwich, Alan Longstaff, 2005)',
      '"Instead, Christians celebrated the new year on various feast days." (National Geographic)'],
    bronnen: [['Loughborough University, "Lady Day: March 25 was the start of the year in England and Wales until 1752" (25 March 2026)', 'https://www.lboro.ac.uk/news-events/news/2026/march/lady-day-march-25-was-start-of-year-until-1752/'],
      ['National Geographic, Erin Blakemore, "The new year once started in March—here\'s why" (updated March 1, 2023)', 'https://www.nationalgeographic.com/history/article/the-new-year-once-started-in-march-heres-why'],
      ['University of Chicago, Encyclopaedia Romana, "Ab urbe condita"', 'https://penelope.uchicago.edu/encyclopaedia_Romana/calendar/consuls.html'],
      ['Royal Museums Greenwich, Alan Longstaff, "Calendars from around the world" (National Maritime Museum, 2005)', 'https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf']],
    hashtags: '#Shorts #newyear #history #calendar',
    tags: 'new year, january 1, why does the year start in january, calendar, roman calendar, janus, julius caesar, history, why things are the way they are, everyday history, shorts',
    md: [['Loughborough University, Lady Day (25 mrt 2026, met Dr Sara Read; gelezen za 19 dec 2026)', 'https://www.lboro.ac.uk/news-events/news/2026/march/lady-day-march-25-was-start-of-year-until-1752/',
      ['"for 600 years between 1155 until 1752 in England and Wales the new year began on 25 March". Daarom: "Until 1752, England started the new year on March 25!" en "England only switched to January 1 in 1752."']],
      ['National Geographic, Erin Blakemore (bijgewerkt 1 mrt 2023; gelezen za 19 dec 2026)', 'https://www.nationalgeographic.com/history/article/the-new-year-once-started-in-march-heres-why',
      ['"The 304-day calendar year began in March (Martius), named after the Roman god Mars." Daarom: "Rome\'s first calendar began in March."',
        'De laatste zes maanden "were consecutively numbered in Latin, giving rise to month names such as September". Daarom: "September has seven in its name".',
        '"Named after Janus, the god of time, transitions, and beginnings, January was an invention of the ancient Romans." Daarom: "January was named after Janus, the god of beginnings."',
        '"Instead, Christians celebrated the new year on various feast days." Daarom: "Christians celebrated New Year on feast days."']],
      ['University of Chicago, Encyclopaedia Romana, "Ab urbe condita" (gelezen za 19 dec 2026)', 'https://penelope.uchicago.edu/encyclopaedia_Romana/calendar/consuls.html',
      ['"From 222 BC they assumed office on March 15 (the Ides of March)". "In 153 BC, however, consuls began to assume power on January 1 (the Kalends of January)". Daarom: "From 153 BC, they took office on January 1."']],
      ['Royal Museums Greenwich, Alan Longstaff, "Calendars from around the world" (2005; gelezen za 19 dec 2026)', 'https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf',
      ['"The Julian calendar was instituted by Julius Caesar in 46 BCE"; met die kalender "the beginning of the year moved from 1 March to 1 January". Daarom: "In 46 BC, Caesar\'s new calendar started the year on January 1 too."']]],
    niet: '- Niet gezegd: dat 1 januari gekozen is ter ere van Janus (alleen de naam van de maand); dat Caesar het jaarbegin verschoof (de consuls begonnen al vanaf 153 v.Chr. op 1 januari; we zeggen dat zijn kalender ook op 1 januari begon); waarom Engeland juist 25 maart koos; dat de hele wereld in 1582 overging. Kalenderbladen, tablet, Romeinen, Janus, munt, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Until 1752, England started the new year on March 25!', stemStart: 0.05, bron: LBO, bronStart: '1752', camera: { stoot: ['March'] }, geluid: [[0.04, 'klap'], ['1752', 'tik', 0.45], ['March', 'boem', 0.6]],
      teken: h => haak(h) + h.kin('New Year: *March 25*!', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.0, stem: 'March? So why do we start on January 1?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why *January*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: "Come see! Rome's first calendar began in March too, named after Mars.", bron: NG, bronStart: 'March', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['March', 'tik', 0.45], ['Mars', 'boem', 0.5]],
      teken: h => maart(h) + h.kin('Rome: *March* first.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: "That's why September has seven in its name. Septem means seven!", bron: NG, bronStart: 'September', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['seven'] }, geluid: [['September', 'pop', 0.45], ['seven', 'ding', 0.5]],
      teken: h => zeven(h) + h.kin('Septem = *7*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'rome', shot: 'dichtbij', duur: 1.0, stem: 'So who moved it to January?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Who *moved* it?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: "Rome's consuls! From 153 BC, they took office on January 1.", in: 'zweep', bron: UC, bronStart: '153', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'klap', 0.45], ['153', 'tik', 0.45], ['January', 'boem', 0.55]],
      teken: h => consuls(h) + h.kin('*Consuls*: January 1', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: 'And January was named after Janus, the god of beginnings.', bron: NG, bronStart: 'Janus', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['Janus', 'pop', 0.45], ['beginnings', 'ding', 0.5]],
      teken: h => janusScene(h) + h.kin('*Janus*, two faces.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: "In 46 BC, Julius Caesar's new calendar started the year on January 1 too.", in: 'masker', bron: RMG, bronStart: '46', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['Caesar', 'tik', 0.45], ['January', 'ding', 0.5]],
      teken: h => caesar(h) + h.kin('*Caesar* kept it.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'tijdmachine', shot: 'dichtbij', duur: 1.0, stem: 'Then why did England use March?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why *March*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'Later, Christians celebrated New Year on different feast days. England picked March 25!', in: 'zweep', bron: NG, bronStart: 'feast', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'klap', 0.45], ['feast', 'pop', 0.45], ['England', 'boem', 0.5]],
      teken: h => feest(h) + h.kin('*Feast* days.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'England only switched to January 1 in 1752.', bron: LBO, bronStart: 'switched', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['1752'] }, geluid: [['switched', 'whoosh', 0.45], ['1752', 'boem', 0.55]],
      teken: h => wissel(h) + h.kin('Switch: *1752*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: "So March 25 lost, and Rome's January 1 won!", bron: UC, bronStart: 'January', camera: { zoom: [1.07, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['lost', 'klap', 0.4], ['won', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('*January 1* won!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 11],
  kast: { 0: [VR.maart, VR.munt], 11: [VR.janus, VR.januari] },
  kleding: { vraag: 'toga', antwoord: 'lauwerkrans' },
});
