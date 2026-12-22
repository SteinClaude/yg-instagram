// YS71 — Why is Christmas on December 25? (kerstweek, vr 25 dec 2026)
// Gedeelde instellingen, besluiten en tekenregels: teksten/shorts/_kerst.cjs. Decors kerstkamer en rome.
// Bronnen (uitgezocht en zinnen nagelezen zo 6 dec 2026): Biblical Archaeology Society (Andrew McGowan); University of Liverpool
// (Robin Whelan, 2023); National Geographic (Moss en Foa, 2025).
// Niet gezegd: dat Kerstmis Saturnalia verving (die eindigde op 23 december); dat de kerk het zonnefeest met opzet overnam;
// een zekere geboortedatum. Geen Jezus of keizer als persoon in beeld: alleen boek, kalender, rol, zon en kruisje.
const K = require('./_kerst.cjs');
const { I, ROOD, GROEN, BLAUW, GEEL, ORANJE, GOUD, PAPIER, klem, f1, pop, zicht, sch, label, tag, band, bonk, glinster, kruis, vinkje, zon, boek, kerkje } = K;
const BAS = 'Biblical Archaeology Society', LIV = 'University of Liverpool', NG = 'National Geographic';

const rol = (x, y, s, tekst) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-120" y="-80" width="240" height="160" fill="#F1E2BC" stroke="${I}" stroke-width="7"/><rect x="-140" y="-96" width="28" height="192" rx="14" fill="#D8BF86" stroke="${I}" stroke-width="7"/><rect x="112" y="-96" width="28" height="192" rx="14" fill="#D8BF86" stroke="${I}" stroke-width="7"/>`
  + [-46, -20, 6].map(yy => `<path d="M -90 ${yy} L 90 ${yy}" stroke="#9C8A62" stroke-width="6" stroke-linecap="round"/>`).join('')
  + `<text x="0" y="60" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="52" fill="${ROOD}">${tekst}</text></g>`;
const vraagteken = (x, y, s, op = 1) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="${f1(120 * s)}" fill="${ROOD}" stroke="${I}" stroke-width="5" opacity="${op}">?</text>`;
const kalender = (...a) => K.kalender(...a).replace("font-size=\"88\"", String(a[4]).length === 3 ? "font-size=\"66\"" : "font-size=\"88\"");
const nietGelijk = (x, y, q) => q <= 0 ? "" : band(`M ${x - 34} ${y - 14} L ${x + 34} ${y - 14} M ${x - 34} ${y + 14} L ${x + 34} ${y + 14}`, 12, ROOD) + band(`M ${x + 20} ${y - 40} L ${x - 20} ${y + 40}`, 12, ROOD);
const pijl = (x1, x2, y, q) => q <= 0 ? '' : band(`M ${x1} ${y} L ${f1(x1 + (x2 - x1) * q)} ${y}`, 12, I) + (q >= 1 ? band(`M ${x2 - 22} ${y - 20} L ${x2} ${y} L ${x2 - 22} ${y + 20}`, 12, I) : '');

// 1 · haak: kalenderblad 25 december
const haak = h => sch(540, 840, pop(h, 0.1, 0.35), kalender(540, 840, 1.3, 'DEC', '25')) + vraagteken(760, 830, 1, zicht(h, h.op('25', 1.2), 0.2)) + tag(330, 1062, 'WHY THIS DAY?', ROOD, zicht(h, h.op('December', 0.9), 0.2), 26);
// 2 · niemand weet het zeker; de Bijbel geeft geen datum
const geenDatum = h => sch(420, 850, pop(h, h.op('Bible', 1.2), 0.3), boek(420, 850, 1.15, '', ROOD)) + sch(720, 840, pop(h, h.op('date', 2.2), 0.3), kalender(720, 840, 0.9, 'DATE', '?'))
  + kruis(720, 850, 70, klem((h.t - h.op('date', 2.2) - 0.2) / 0.35)) + tag(400, 700, 'NO DATE', ROOD, zicht(h, h.op('date', 2.2), 0.2), 28);
// 4 · zelfs niet het seizoen
const seizoenen = h => [['WINTER', BLAUW], ['SPRING', GROEN], ['SUMMER', GEEL], ['AUTUMN', ORANJE]].map(([w, k], i) => { const x = 250 + i * 195;
  return sch(x, 850, pop(h, 0.15 + i * 0.12, 0.3), `<rect x="${x - 82}" y="790" width="164" height="110" rx="14" fill="${k}" stroke="${I}" stroke-width="6"/>` + label(x, 858, w, I, 1, 30)) + kruis(x + 58, 800, 24, klem((h.t - h.op('year', 1.2) - i * 0.12) / 0.3)); }).join('')
  + tag(540, 1062, 'NOT EVEN THE SEASON', ROOD, zicht(h, h.op('year', 1.2), 0.2), 24);
// 5 · de oudste vermelding: een Romeinse kalender van rond 336
const oudste = h => sch(450, 850, pop(h, h.op('Roman', 1.6), 0.3), rol(450, 850, 1.05, '25 DEC')) + sch(760, 840, pop(h, h.op('336', 2.6), 0.3), kalender(760, 840, 0.85, 'YEAR', '336'))
  + glinster(860, 740, 24, klem((h.t - h.op('oldest', 0.4)) / 0.3)) + tag(450, 700, 'OLDEST RECORD', I, zicht(h, h.op('oldest', 0.4), 0.2), 26);
// 7 · theorie 1: in 274 begon een Romeinse keizer een zonnefeest op 25 december
const zonnefeest = h => sch(420, 840, pop(h, h.op('sun', 2.0), 0.3), zon(420, 840, 78, h.t)) + sch(740, 840, pop(h, h.op('274', 1.0), 0.3), kalender(740, 840, 0.85, 'YEAR', '274'))
  + tag(300, 700, 'THEORY 1', BLAUW, zicht(h, 0.1, 0.2), 28) + tag(420, 1062, 'SUN FESTIVAL', '#B8891C', zicht(h, h.op('festival', 2.4), 0.2), 26) + tag(760, 1062, 'DEC 25', ROOD, zicht(h, h.op('December', 2.9), 0.2), 26);
// 8 · theorie 2: 25 maart plus negen maanden
const rekensom = h => sch(330, 840, pop(h, h.op('March', 2.2), 0.3), kalender(330, 840, 0.95, 'MAR', '25', GROEN)) + pijl(450, 620, 840, klem((h.t - h.op('March', 2.2) - 0.3) / 0.5))
  + label(535, 800, '+9 MONTHS', I, zicht(h, h.op('March', 2.2) + 0.4, 0.2), 30) + sch(750, 840, pop(h, h.op('March', 2.2) + 0.8, 0.3), kalender(750, 840, 0.95, 'DEC', '25'))
  + tag(300, 700, 'THEORY 2', BLAUW, zicht(h, 0.1, 0.2), 28) + tag(540, 1062, 'SAME DAY', ROOD, zicht(h, h.op('same', 1.6), 0.2), 26);
// 10 · Saturnalia eindigde op 23 december
const saturnalia = h => sch(420, 840, pop(h, 0.1, 0.3), kalender(420, 840, 1.0, 'ENDS', '23', BLAUW)) + sch(720, 840, pop(h, 0.3, 0.3), kalender(720, 840, 1.0, 'DEC', '25'))
  + nietGelijk(570, 840, klem((h.t - h.op('23', 1.0) - 0.2) / 0.2)) + tag(420, 1062, 'SATURNALIA', BLAUW, zicht(h, 0.2, 0.2), 26) + tag(720, 700, 'NOT THE SAME', ROOD, zicht(h, h.op('23', 1.0) + 0.3, 0.2), 26);
// 11 · slot
const slot = h => sch(540, 840, pop(h, 0.1, 0.35), kalender(540, 840, 1.3, 'DEC', '25')) + vraagteken(330, 830, 0.9, zicht(h, h.op('Nobody', 0.4), 0.2)) + vraagteken(760, 830, 0.9, zicht(h, h.op('Nobody', 0.4) + 0.15, 0.2))
  + tag(540, 1062, '1,700 YEARS OLD', ROOD, zicht(h, h.op('1,700', 2.4), 0.2), 26) + glinster(820, 740, 24, klem((h.t - h.op('old', 3.0)) / 0.3));

module.exports = {
  kerstDecor: true,   // Andries za 19 dec 2026: kerstversiering in de achtergrond tot en met 2e kerstdag
  ...K.basis('YS71', '2026-12-25-YS71-25-december', 'No. 71', 'DECEMBER 25'),
  pakket: {
    dag: 'vrijdag 25 december 2026', tijd: '20:00',
    gelezen: 'zo 6 dec 2026',
    titel: 'Why is Christmas on December 25?',
    intro: 'Nobody knows for sure. The Gospels give no date for the birth of Jesus, not even the time of year. The oldest surviving record of December 25 as his birthday is in a Roman calendar list that historians think was first made in 336. There are two main theories: in 274 the Roman emperor Aurelian set up a feast of the Unconquered Sun on December 25; or early Christians believed Jesus was conceived and crucified on the same day of the year, March 25, and nine months later is December 25. And it was not simply taken from Saturnalia: that festival ended on December 23.',
    feiten: ['"the date is not given, not even the time of year." (Biblical Archaeology Society, Andrew McGowan)',
      '"It\'s generally thought that this calendar was first produced in 336" (University of Liverpool, Robin Whelan)',
      '"The earliest surviving reference to December 25 as Jesus\' birthday appears in the Chronography of 354" (National Geographic)',
      '"in 274 C.E., the Roman emperor Aurelian established a feast of the birth of Sol Invictus" on December 25 (Biblical Archaeology Society)',
      '"Jesus was believed to have been conceived and crucified on the same day of the year." (Biblical Archaeology Society)',
      'Saturnalia "ended on December 23." (National Geographic)'],
    bronnen: [['Biblical Archaeology Society, Andrew McGowan, "How December 25 Became Christmas"', 'https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/jesus-historical-jesus/how-december-25-became-christmas/'],
      ['University of Liverpool, Robin Whelan, "The first Noel?" (2023)', 'http://www.liverpool.ac.uk/redbrick/history/blog/2023/first-noel/'],
      ['National Geographic, Moss and Foa, on December 25, Saturnalia and Sol Invictus (2025)', 'https://www.nationalgeographic.com/history/article/christmas-jesus-birthday-ancient-rome-saturnalia-sol-invictus']],
    hashtags: '#Shorts #christmas #history #december25',
    tags: 'why is christmas on december 25, december 25, christmas date, sol invictus, saturnalia, chronography of 354, history of christmas, christmas traditions, why things are the way they are, shorts',
    md: [['Biblical Archaeology Society, Andrew McGowan (gelezen 6 dec 2026)', 'https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/jesus-historical-jesus/how-december-25-became-christmas/',
      ['"the date is not given, not even the time of year." Daarom: "The Bible doesn\'t give a date" en "Not even the time of year!"',
        '"in 274 C.E., the Roman emperor Aurelian established a feast of the birth of Sol Invictus (the Unconquered Sun), on December 25." Daarom theorie 1; als theorie gebracht, niet als zeker.',
        '"Thus, Jesus was believed to have been conceived and crucified on the same day of the year." Het artikel gebruikt 25 maart; plus negen maanden is 25 december. Daarom theorie 2.']],
      ['University of Liverpool, Robin Whelan (2023; gelezen 6 dec 2026)', 'http://www.liverpool.ac.uk/redbrick/history/blog/2023/first-noel/',
      ['"It\'s generally thought that this calendar was first produced in 336" Daarom: "a Roman calendar from around the year 336". 336 tot 2026 is 1.690 jaar; daarom "almost 1,700 years old".']],
      ['National Geographic, Moss en Foa (2025; gelezen 6 dec 2026)', 'https://www.nationalgeographic.com/history/article/christmas-jesus-birthday-ancient-rome-saturnalia-sol-invictus',
      ['"The earliest surviving reference to December 25 as Jesus\' birthday appears in the Chronography of 354" (steun voor de oudste vermelding).',
        '"Saturnalia did not fall on December 25; even in its longest form, it ended on December 23." Daarom: "That ended on December 23!"']]],
    niet: '- Niet gezegd: dat Kerstmis Saturnalia verving; dat de kerk het zonnefeest met opzet overnam; een zekere geboortedatum; de naam van de keizer (alleen "a Roman emperor"). Geen personen in beeld. Kalenders, boek, rol, zon, seizoenen, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'kerstkamer', duur: 1.0, stem: 'Why is Christmas on December 25?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['25', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('Why *December 25*?', { y: 300, g: 104, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: "Nobody knows for sure! The Bible doesn't give a date.", bron: BAS, bronStart: 'Bible', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['date'] }, geluid: [[0.1, 'whoosh', 0.35], ['Bible', 'pop', 0.45], ['date', 'boem', 0.55]],
      teken: h => geenDatum(h) + h.kin('*Nobody* knows!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'kerstkamer', shot: 'dichtbij', duur: 1.0, stem: 'Not even a hint?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Not even a *hint*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'Not even the time of year!', in: 'zweep', bron: BAS, bronStart: 'time', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['year', 'boem', 0.5]],
      teken: h => seizoenen(h) + h.kin('Not even the *season*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: 'The oldest record of December 25 is a Roman calendar from around the year 336.', in: 'zweep', bron: LIV, bronStart: 'Roman', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['oldest', 'tik', 0.45], ['336', 'ding', 0.5]],
      teken: h => oudste(h) + h.kin('A Roman calendar, *336*.', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'rome', shot: 'dichtbij', duur: 1.0, stem: 'So why that day?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why *that* day?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: 'One theory: in 274, a Roman emperor started a sun festival on December 25.', in: 'zweep', bron: BAS, bronStart: '274', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['sun', 'ding', 0.5]],
      teken: h => zonnefeest(h) + h.kin('A *sun* festival.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: 'Another theory: people believed Jesus was conceived and died on the same day, March 25. Add nine months, and you get December 25!', bron: BAS, bronStart: 'believed', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['nine'] }, geluid: [['same', 'tik', 0.45], ['nine', 'pop', 0.5], [-0.9, 'ding', 0.5]],
      teken: h => rekensom(h) + h.kin('March 25 *+ 9 months*.', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'rome', shot: 'dichtbij', duur: 1.0, stem: 'What about the Roman party, Saturnalia?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('What about *Saturnalia*?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: 'That ended on December 23!', in: 'zweep', bron: NG, bronStart: 'ended', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['23'] }, geluid: [[0.2, 'whoosh', 0.4], ['23', 'boem', 0.5]],
      teken: h => saturnalia(h) + h.kin('It ended on the *23rd*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'So nobody knows for sure, but the date is almost 1,700 years old!', in: 'zweep', bron: LIV, bronStart: 'date', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['old', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Almost *1,700* years!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
};
