// YS72 — Why is it called Boxing Day? (kerstweek, za 26 dec 2026)
// Gedeelde instellingen, besluiten en tekenregels: teksten/shorts/_kerst.cjs. Decors dorp en werkplaats.
// Bronnen (uitgezocht en zinnen nagelezen zo 6 dec 2026): National Geographic (Erin Blakemore); OUPblog (26 dec 2011,
// uit het Oxford Dictionary of English Folklore).
// Niet gezegd: één oorsprong als zeker; een jaartal voor de naam "Boxing Day"; Pepys (citaat niet zelf nagelezen).
// Geen echte personen in beeld: alleen dozen, bussen, munten, handschoenen en een kerkje.
const K = require('./_kerst.cjs');
const { I, ROOD, GROEN, BLAUW, GEEL, GOUD, PAPIER, klem, f1, pop, zicht, sch, label, tag, band, bonk, glinster, kruis, vinkje, munt, cadeau, kerkje } = K;
const NG = 'National Geographic', OUP = 'OUPblog';
const kalender = (...a) => K.kalender(...a).replace('font-size="88"', String(a[4]).length === 3 ? 'font-size="66"' : 'font-size="88"').replace('font-size="52"', 'font-size="44"');

const handschoen = (x, y, s, kleur = ROOD, spiegel = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * spiegel)} ${f1(s)})"><path d="M -40 40 L -42 0 Q -60 -78 8 -76 Q 72 -72 56 4 L 46 40 Z" fill="${kleur}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/><path d="M -40 10 Q -78 4 -72 -30 Q -64 -52 -40 -36" fill="${kleur}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/><rect x="-46" y="38" width="98" height="30" rx="6" fill="${PAPIER}" stroke="${I}" stroke-width="6"/><path d="M -14 44 L 14 62 M 14 44 L -14 62" stroke="${I}" stroke-width="4" stroke-linecap="round"/><path d="M 30 -40 Q 40 -20 34 0" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-opacity="0.5"/></g>`;
const bus = (x, y, s, open = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-70" y="-50" width="140" height="110" rx="10" fill="#8A5A34" stroke="${I}" stroke-width="7"/><rect x="-80" y="${f1(-74 - open * 40)}" width="160" height="28" rx="6" fill="#6E4627" stroke="${I}" stroke-width="7" transform="rotate(${f1(-open * 20)} -80 -50)"/><rect x="-30" y="-64" width="60" height="10" rx="4" fill="${I}" opacity="${f1(1 - open)}"/><circle cx="0" cy="10" r="14" fill="${GOUD}" stroke="${I}" stroke-width="5"/></g>`;
const zakjeGeld = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M -40 40 Q -54 -6 -18 -26 L 18 -26 Q 54 -6 40 40 Z" fill="#B8891C" stroke="${I}" stroke-width="6" stroke-linejoin="round"/><path d="M -22 -30 L 22 -30" stroke="${ROOD}" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="10" r="14" fill="${GOUD}" stroke="${I}" stroke-width="5"/></g>`;
const regen = (h, x0, x1, start, n = 5, y0 = 690, d = 130) => { let g = ''; for (let i = 0; i < n; i++) { const p = klem((h.t - start - i * 0.15) / 0.5); if (p > 0 && p < 1) g += munt(x0 + ((x1 - x0) / Math.max(1, n - 1)) * i, y0 + p * d, 18); } return g; };

// 1 · haak: bokshandschoenen
const haak = h => sch(420, 850, pop(h, 0.1, 0.35), handschoen(420, 850, 1.5, ROOD, 1)) + sch(660, 850, pop(h, 0.25, 0.35), handschoen(660, 850, 1.5, ROOD, -1)) + tag(540, 1062, 'BOXING?', ROOD, zicht(h, h.op('Boxing', 0.8), 0.2), 28);
// 2 · niets met boksen te maken
const geenBoksen = h => sch(400, 850, pop(h, 0.1, 0.3), handschoen(400, 850, 1.3, ROOD, 1)) + kruis(400, 850, 80, klem((h.t - h.op('nothing', 0.6)) / 0.35))
  + sch(700, 860, pop(h, h.op('boxing', 1.4), 0.3), cadeau(630, 800, 140, 120, GROEN)) + tag(400, 700, 'NOT THIS', ROOD, zicht(h, h.op('nothing', 0.6), 0.2), 28);
// 4 · op 26 december haalden werkende mensen hun kerstdoos op: een fooi
const fooi = h => sch(330, 840, pop(h, h.op('December', 0.4), 0.3), kalender(330, 840, 0.95, 'DEC', '26')) + sch(640, 860, pop(h, h.op('boxes', 2.2), 0.3), cadeau(570, 800, 140, 120, ROOD))
  + regen(h, 600, 680, h.op('tips', 3.2), 3, 690, 100) + tag(640, 700, 'CHRISTMAS BOX', ROOD, zicht(h, h.op('boxes', 2.2), 0.2), 24) + tag(640, 1062, '= TIPS', '#B8891C', zicht(h, h.op('tips', 3.2), 0.2), 28);
// 5 · de oudste vermeldingen, jaren 1620: leerlingen en bedienden kregen geldgeschenken
const oudste = h => sch(330, 840, pop(h, h.op('1620s', 1.2), 0.3), kalender(330, 840, 0.95, 'FROM', '1620s')) + sch(640, 860, pop(h, h.op('money', 3.4), 0.3), zakjeGeld(640, 860, 1.6))
  + tag(330, 700, 'OLDEST RECORDS', I, zicht(h, h.op('oldest', 0.4), 0.2), 24) + tag(640, 1062, 'MONEY GIFTS', '#B8891C', zicht(h, h.op('gifts', 3.8), 0.2), 26) + glinster(780, 760, 24, klem((h.t - h.op('gifts', 3.8)) / 0.3));
// 7 · eerst was de "box" de geldbus zelf; later het cadeau
const woord = h => { const q = klem((h.t - h.op('Later', 2.4)) / 0.4);
  return sch(330, 850, pop(h, h.op('money', 1.2), 0.3), bus(330, 850, 1.1)) + tag(330, 1062, 'FIRST: MONEY BOX', I, zicht(h, h.op('money', 1.2), 0.2), 22)
    + band(`M 450 850 L ${f1(450 + 120 * q)} 850`, 12, I) + (q >= 1 ? band('M 548 830 L 570 850 L 548 870', 12, I) : '')
    + sch(720, 860, pop(h, h.op('gift', 2.9), 0.3), cadeau(650, 800, 140, 120, GROEN)) + tag(720, 700, 'LATER: GIFT', GROEN, zicht(h, h.op('gift', 2.9), 0.2), 24); };
// 8 · kerken openden hun bussen en gaven het geld aan de armen
const kerk = h => { const o = klem((h.t - h.op('opened', 1.0)) / 0.4);
  return sch(330, 900, pop(h, 0.1, 0.3), kerkje(330, 930, 1.0)) + sch(650, 880, pop(h, 0.3, 0.3), bus(650, 880, 1.1, o)) + regen(h, 600, 700, h.op('poor', 2.4), 4, 760, 160)
    + tag(650, 700, 'FOR THE POOR', ROOD, zicht(h, h.op('poor', 2.4), 0.2), 26); };
// 10 · historici zijn het niet eens
const oneens = h => sch(380, 850, pop(h, 0.1, 0.3), cadeau(310, 790, 140, 120, ROOD)) + label(540, 870, 'OR', I, zicht(h, 0.3, 0.2), 44) + sch(700, 860, pop(h, 0.4, 0.3), bus(700, 860, 1.0))
  + tag(540, 1062, 'HISTORIANS DISAGREE', I, zicht(h, h.op('disagree', 0.8), 0.2), 22) + label(540, 760, '?', ROOD, zicht(h, h.op('disagree', 0.8), 0.2), 70);
// 11 · slot
const slot = h => sch(380, 850, pop(h, 0.1, 0.3), handschoen(380, 850, 1.2, ROOD, 1)) + kruis(380, 850, 70, klem((h.t - h.op('not', 2.4)) / 0.35))
  + sch(700, 860, pop(h, 0.3, 0.3), bus(700, 860, 1.0, 1)) + regen(h, 650, 750, h.op('money', 1.2), 4, 690, 130) + glinster(840, 740, 24, klem((h.t - h.op('gloves', 3.0)) / 0.3));

module.exports = {
  ...K.basis('YS72', '2026-12-26-YS72-boxing-day', 'No. 72', 'BOXING DAY'),
  pakket: {
    dag: 'zaterdag 26 december 2026', tijd: '20:00',
    gelezen: 'zo 6 dec 2026',
    titel: 'Why is it called Boxing Day?',
    intro: 'Boxing Day has nothing to do with the sport of boxing. In Britain, working people spent December 26 collecting their Christmas "boxes", or tips, from the people they had served all year. The earliest references, from the 1620s to 1640s, are about apprentices and servants receiving money gifts from their employers. At first the "box" was the container the money went into; later the word came to mean the gift itself. Churches also opened their alms boxes after Christmas and gave the money to the poor. Historians disagree on the exact origin.',
    feiten: ['"its name has nothing to do with the sport of boxing" (National Geographic)',
      '"Working-class people would spend December 26 seeking out Christmas \'boxes,\' or tips" (National Geographic)',
      '"The earliest references, in the 1620s to 1640s refer to apprentices and servants" receiving money gifts (OUPblog, Oxford Dictionary of English Folklore)',
      '"The \'box\' was originally the receptacle into which the money was placed" and later meant the gift itself (OUPblog)',
      '"The day after Christmas, the boxes were opened and the money distributed to the poor." (National Geographic)',
      '"historians disagree on the exact origin" (National Geographic)'],
    bronnen: [['National Geographic, Erin Blakemore, "Boxing Day: history and traditions"', 'https://www.nationalgeographic.com/history/reference/holidays/boxing-day-history-traditions/'],
      ['OUPblog, "Boxing Day" (December 26, 2011), from the Oxford Dictionary of English Folklore', 'https://blog.oup.com/?p=20387']],
    hashtags: '#Shorts #boxingday #christmas #history',
    tags: 'why is it called boxing day, boxing day, boxing day history, christmas box, december 26, christmas traditions, british traditions, why things are the way they are, shorts',
    md: [['National Geographic, Erin Blakemore (gelezen 6 dec 2026)', 'https://www.nationalgeographic.com/history/reference/holidays/boxing-day-history-traditions/',
      ['"its name has nothing to do with the sport of boxing" Daarom de haak.',
        '"Working-class people would spend December 26 seeking out Christmas \'boxes,\' or tips" Daarom: "workers went to collect their Christmas boxes, or tips".',
        '"The day after Christmas, the boxes were opened and the money distributed to the poor." Daarom de kerkbussen.',
        '"historians disagree on the exact origin" Daarom: "Historians disagree!"']],
      ['OUPblog (26 dec 2011; gelezen 6 dec 2026)', 'https://blog.oup.com/?p=20387',
      ['"The earliest references, in the 1620s to 1640s refer to apprentices and servants as recipients of money gifts from their employers" Daarom de 1620s.',
        '"The \'box\' was originally the receptacle into which the money was placed, but it gradually came to refer to the gift itself." Daarom: "At first, the box was the money box itself. Later it meant the gift."']]],
    niet: '- Niet gezegd: één oorsprong als zeker; een jaartal voor de naam "Boxing Day"; dat het een feestdag in een bepaald land is. Geen personen in beeld. Handschoenen, cadeaus, bussen, munten, zakje, kerkje, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'dorp', duur: 1.0, stem: 'Why is it called Boxing Day?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['Boxing', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('Why *Boxing* Day?', { y: 300, g: 104, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'It has nothing to do with boxing!', bron: NG, bronStart: 'nothing', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['nothing'] }, geluid: [[0.1, 'whoosh', 0.35], ['nothing', 'boem', 0.55]],
      teken: h => geenBoksen(h) + h.kin('*Nothing* to do with it!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'dorp', shot: 'dichtbij', duur: 1.0, stem: 'Then what box?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Then what *box*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'On December 26, workers went to collect their Christmas boxes, or tips.', in: 'zweep', bron: NG, bronStart: 'December', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['boxes', 'pop', 0.45], ['tips', 'ding', 0.5]],
      teken: h => fooi(h) + h.kin('Christmas *boxes*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: 'The oldest records, from the 1620s, talk about apprentices and servants getting money gifts.', bron: OUP, bronStart: 'oldest', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['1620s', 'tik', 0.45], ['money', 'ding', 0.5]],
      teken: h => oudste(h) + h.kin('*Money* gifts.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'werkplaats', shot: 'dichtbij', duur: 1.0, stem: 'So the box was a present?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('A *present*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'werkplaats', duur: 1.0, stem: 'At first, the box was the money box itself. Later, it meant the gift.', in: 'zweep', bron: OUP, bronStart: 'box', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['money', 'tik', 0.45], ['gift', 'ding', 0.5]],
      teken: h => woord(h) + h.kin('First the *money box*.', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'Churches also opened their boxes and gave the money to the poor.', bron: NG, bronStart: 'Churches', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['opened', 'pop', 0.45], ['poor', 'ding', 0.5]],
      teken: h => kerk(h) + h.kin('Boxes for the *poor*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'dorp', shot: 'dichtbij', duur: 1.0, stem: 'So which one came first?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Which came *first*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'Historians disagree!', in: 'zweep', bron: NG, bronStart: 'Historians', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['disagree'] }, geluid: [[0.2, 'whoosh', 0.4], ['disagree', 'boem', 0.5]],
      teken: h => oneens(h) + h.kin('Historians *disagree*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: "So Boxing Day is about boxes of money, not boxing gloves!", in: 'zweep', bron: OUP, bronStart: 'Boxing', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['money', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Boxes of *money*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
};
