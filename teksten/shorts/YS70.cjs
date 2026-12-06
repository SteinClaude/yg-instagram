// YS70 — Why do we hang stockings at Christmas? (kerstweek, do 24 dec 2026)
// Gedeelde instellingen, besluiten en tekenregels: teksten/shorts/_kerst.cjs. Decor kerstkamer (open haard met kousen).
// Bronnen (uitgezocht zo 6 dec 2026, zinnen nagelezen op de pagina's): St. Nicholas Center ("Three Impoverished Maidens");
// Library of Congress (Neely Tucker, 2020); het gedicht "A Visit from St. Nicholas" (1823, publiek domein; tekst op Poets.org).
// Niet gezegd: dat de legende waar is; wie het gedicht zeker schreef (Moore of Livingston); dat de kous bij het vuur hing
// (staat niet in de bron). Sint-Nicolaas en de familie staan niet als personen in beeld: alleen huis, raam, zakje en kous.
const K = require('./_kerst.cjs');
const { I, ROOD, GROEN, BLAUW, GEEL, GOUD, PAPIER, WIT, klem, f1, pop, zicht, sch, label, tag, band, bonk, glinster, kous, munt, boek } = K;
const SNC = 'St. Nicholas Center', LOC = 'Library of Congress', POE = 'Poets.org';

const zakje = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M -40 40 Q -54 -6 -18 -26 L 18 -26 Q 54 -6 40 40 Z" fill="#B8891C" stroke="${I}" stroke-width="6" stroke-linejoin="round"/><path d="M -20 -26 Q 0 -44 20 -26" fill="none" stroke="${I}" stroke-width="6"/><path d="M -22 -30 L 22 -30" stroke="${ROOD}" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="10" r="12" fill="${GOUD}" stroke="${I}" stroke-width="4"/></g>`;
const raam = (x, y, w = 170, h = 200) => { const l = x - w / 2, r = x + w / 2, t = y - h / 2, o = y + h / 2, d = w * 0.38;
  return `<rect x="${f1(l)}" y="${f1(t)}" width="${w}" height="${h}" fill="#2E3B6B" stroke="${I}" stroke-width="8"/><circle cx="${f1(x + w * 0.2)}" cy="${f1(t + h * 0.28)}" r="18" fill="#F4EBC8"/>`
    + `<path d="M ${f1(l)} ${f1(t)} L ${f1(l - d)} ${f1(t + 16)} L ${f1(l - d)} ${f1(o - 16)} L ${f1(l)} ${f1(o)} Z" fill="#BFE0F5" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M ${f1(r)} ${f1(t)} L ${f1(r + d)} ${f1(t + 16)} L ${f1(r + d)} ${f1(o - 16)} L ${f1(r)} ${f1(o)} Z" fill="#BFE0F5" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`; };
const huis = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M -150 120 L -150 -40 L 0 -150 L 150 -40 L 150 120 Z" fill="#E9DCC4" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><path d="M -175 -26 L 0 -170 L 175 -26" fill="none" stroke="#8A5A34" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><rect x="-30" y="40" width="60" height="80" fill="#6E4627" stroke="${I}" stroke-width="6"/><rect x="-110" y="-10" width="60" height="56" fill="#FFD45C" stroke="${I}" stroke-width="6"/><rect x="50" y="-10" width="60" height="56" fill="#FFD45C" stroke="${I}" stroke-width="6"/></g>`;
const lijn = (x1, x2, y) => band(`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + 30} ${x2} ${y}`, 6, '#8A5A34');
const boog = (x1, y1, x2, y2, p) => { const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p - Math.sin(p * Math.PI) * 140; return [x, y]; };
const schoen = (x, y, s) => `<path d="M ${f1(x - 70 * s)} ${f1(y + 30 * s)} L ${f1(x - 70 * s)} ${f1(y - 30 * s)} Q ${f1(x - 40 * s)} ${f1(y - 40 * s)} ${f1(x - 20 * s)} ${f1(y - 10 * s)} Q ${f1(x + 50 * s)} ${f1(y - 6 * s)} ${f1(x + 76 * s)} ${f1(y + 20 * s)} L ${f1(x + 76 * s)} ${f1(y + 30 * s)} Z" fill="#6E4627" stroke="${I}" stroke-width="${f1(6 * s)}" stroke-linejoin="round"/><path d="M ${f1(x - 74 * s)} ${f1(y + 30 * s)} L ${f1(x + 80 * s)} ${f1(y + 30 * s)}" stroke="${I}" stroke-width="${f1(10 * s)}" stroke-linecap="round"/>`;

// 1 · haak: drie kousen aan een lijn
const kousen = (h, start = 0) => lijn(220, 860, 720) + [[330, ROOD], [540, GROEN], [750, ROOD]].map(([x, k], i) => { const q = pop(h, start + i * 0.15, 0.35), w = Math.sin(h.t * 2.5 + i) * 4;
  return sch(x, 760, q, `<g transform="rotate(${f1(w)} ${x} 730)">${kous(x, 735, 1.4, k)}</g>`); }).join('');
const haak = h => kousen(h) + tag(860, 1062, 'STOCKINGS?', ROOD, zicht(h, h.op('stockings', 0.8), 0.2), 26);
// 2 · een legende over geheim goud
const goud = h => { let g = lijn(220, 860, 720) + kous(540, 735, 1.6, ROOD);
  for (let i = 0; i < 5; i++) { const p = klem((h.t - h.op('gold', 1.4) - i * 0.18) / 0.5); if (p > 0 && p < 1) g += munt(520 + (i % 2) * 40, 690 + p * 120, 20); }
  return g + glinster(700, 760, 26, klem((h.t - h.op('secret', 1.2)) / 0.3)) + tag(820, 1062, 'SECRET GOLD', '#B8891C', zicht(h, h.op('gold', 1.4), 0.2), 28); };
// 4 · Sint-Nicolaas hoorde over een arme man met drie dochters
const gezin = h => sch(400, 860, pop(h, h.op('poor', 1.2), 0.3), huis(400, 870, 0.75)) + tag(400, 1062, 'A POOR MAN', I, zicht(h, h.op('poor', 1.2), 0.2), 26)
  + [0, 1, 2].map(i => sch(640 + i * 80, 900, pop(h, h.op('three', 2.0) + i * 0.12, 0.3), kous(640 + i * 80, 820, 0.75, [ROOD, GROEN, BLAUW][i]))).join('') + tag(720, 700, '3 DAUGHTERS', ROOD, zicht(h, h.op('daughters', 2.4), 0.2), 26);
// 5 · volgens de legende gooide hij in het geheim goud naar binnen, zodat ze konden trouwen
const gooien = h => { const p = klem((h.t - h.op('tossed', 1.4)) / 0.9), [x, y] = boog(250, 900, 560, 840, p);
  let g = sch(560, 850, pop(h, 0.2, 0.3), huis(620, 870, 0.75));
  if (h.t > h.op('tossed', 1.4)) g += zakje(x, y, 0.9);
  return g + tag(300, 700, 'LEGEND', I, zicht(h, h.op('legend', 0.5), 0.2), 28) + tag(780, 1062, 'SO THEY COULD MARRY', ROOD, zicht(h, h.op('marry', 2.6), 0.2), 22); };
// 6 · door een open raam, en zo in een kous
const raamKous = h => { const p = klem((h.t - h.op('flew', 0.4)) / 1.0), q = klem((h.t - h.op('landed', 1.6)) / 0.6);
  let g = raam(330, 840, 150, 210) + lijn(560, 880, 740) + kous(720, 752, 1.25, ROOD);
  const [x, y] = boog(330, 840, 700, 800 + 60 * q, Math.min(1, p));
  if (q < 1) g += zakje(x, y, 0.8);
  return g + bonk(720, 840, klem((h.t - h.op('landed', 1.6)) / 0.4), 50) + tag(330, 1062, 'OPEN WINDOW', I, zicht(h, h.op('window', 0.9), 0.2), 26) + tag(760, 1062, 'IN A STOCKING!', ROOD, zicht(h, h.op('stocking', 2.2), 0.2), 26); };
// 8 · het is een legende; sommige versies zeggen een schoen
const versies = h => { let g = sch(380, 860, pop(h, 0.2, 0.3), kous(400, 760, 1.3, ROOD));
  g += sch(700, 880, pop(h, h.op('shoe', 2.0), 0.3), schoen(700, 880, 1.4));
  return g + label(540, 880, 'OR', I, zicht(h, h.op('shoe', 2.0), 0.2), 44) + tag(300, 700, 'LEGEND', I, zicht(h, h.op('legend', 0.6), 0.2), 28) + tag(780, 1062, 'A SHOE?', ROOD, zicht(h, h.op('shoe', 2.0), 0.2), 28); };
// 10 · een kerstgedicht uit 1823 maakte ze beroemd
const gedicht = h => sch(540, 850, pop(h, h.op('poem', 0.8), 0.3), boek(540, 870, 1.25, '1823', ROOD)) + glinster(760, 760, 26, klem((h.t - h.op('famous', 2.0)) / 0.3)) + tag(800, 1062, 'A POEM', ROOD, zicht(h, h.op('poem', 0.8), 0.2), 28);
// 11 · "the stockings were hung by the chimney with care"
const schoorsteen = h => { let g = `<rect x="330" y="760" width="420" height="230" fill="#C46A4A" stroke="${I}" stroke-width="7"/><path d="M 420 990 L 420 880 Q 540 810 660 880 L 660 990 Z" fill="#2B1C17" stroke="${I}" stroke-width="6"/><rect x="300" y="736" width="480" height="30" rx="6" fill="#7E4A2A" stroke="${I}" stroke-width="6"/>`;
  g += [[400, ROOD], [540, GROEN], [680, ROOD]].map(([x, k], i) => sch(x, 800, pop(h, h.op('hung', 1.0) + i * 0.15, 0.3), kous(x, 766, 0.85, k))).join('');
  g += K.vuur(540, 990, 0.7, h.t);
  return g + tag(540, 700, '"BY THE CHIMNEY WITH CARE"', I, zicht(h, h.op('chimney', 1.6), 0.2), 20); };
// 12 · slot
const slot = h => kousen(h, 0.1) + [0, 1, 2].map(i => { const p = klem((h.t - 1.4 - i * 0.2) / 0.5); return p > 0 && p < 1 ? munt(330 + i * 210, 680 + p * 110, 18) : ''; }).join('') + glinster(860, 760, 24, klem((h.t - h.op('gold', 2.6)) / 0.3));

module.exports = {
  ...K.basis('YS70', '2026-12-24-YS70-kousen', 'No. 70', 'STOCKINGS'),
  pakket: {
    dag: 'donderdag 24 december 2026', tijd: '20:00',
    gelezen: 'zo 6 dec 2026',
    titel: 'Why do we hang stockings at Christmas?',
    intro: 'A legend tells how Saint Nicholas secretly helped a poor man with three daughters by tossing gold into the house so they could marry. In the story, the gold sailed in through an open window and landed in a stocking; the St. Nicholas Center calls this the origin of hanging a stocking for Santa Claus. It is a legend, and some versions say a shoe. The famous Christmas poem of 1823, "A Visit from St. Nicholas", first published anonymously in the Troy Sentinel, made the stockings "hung by the chimney with care" part of Christmas.',
    feiten: ['The gold "sailed in through an open window, landing in a stocking" (St. Nicholas Center, "Three Impoverished Maidens")',
      '"This is the origin of the custom of hanging a stocking for Santa Claus." (St. Nicholas Center)',
      'Some versions of the story have a shoe instead of a stocking.',
      '"The poem was first published anonymously in the Troy (New York) Sentinel newspaper on Dec. 23, 1823." (Library of Congress)',
      'The poem: "The stockings were hung by the chimney with care," ("A Visit from St. Nicholas", 1823, public domain)'],
    bronnen: [['St. Nicholas Center, "Three Impoverished Maidens"', 'https://www.stnicholascenter.org/who-is-st-nicholas/stories-legends/traditional-stories/life-of-nicholas/three-impoverished-maidens'],
      ['Library of Congress, Neely Tucker, "A Visit from Santa…Who You Might Not Recognize" (December 23, 2020)', 'https://blogs.loc.gov/loc/2020/12/a-visit-from-santa-who-you-might-not-recognize/'],
      ['Poets.org, "A Visit from St. Nicholas" (poem text, public domain)', 'https://poets.org/poem/visit-st-nicholas']],
    hashtags: '#Shorts #christmas #christmasstockings #history',
    tags: 'why do we hang stockings at christmas, christmas stockings, saint nicholas, st nicholas legend, a visit from st nicholas, night before christmas, 1823, christmas traditions, why things are the way they are, shorts',
    md: [['St. Nicholas Center, "Three Impoverished Maidens" (gelezen 6 dec 2026)', 'https://www.stnicholascenter.org/who-is-st-nicholas/stories-legends/traditional-stories/life-of-nicholas/three-impoverished-maidens',
      ['"It sailed in through an open window, landing in a stocking" Daarom: "It flew through an open window and landed in a stocking!"',
        '"This is the origin of the custom of hanging a stocking for Santa Claus." Een legende, geen geschiedenis; daarom: "The legend says". Andere versies hebben een schoen.']],
      ['Library of Congress, Neely Tucker (23 dec 2020; gelezen 6 dec 2026)', 'https://blogs.loc.gov/loc/2020/12/a-visit-from-santa-who-you-might-not-recognize/',
      ['"The poem was first published anonymously in the Troy (New York) Sentinel newspaper on Dec. 23, 1823." Daarom: "A Christmas poem from 1823 made them famous!" Wie het schreef laten we open (de bron noemt ook Henry Livingston).']],
      ['Poets.org, "A Visit from St. Nicholas" (gelezen 6 dec 2026)', 'https://poets.org/poem/visit-st-nicholas',
      ['"The stockings were hung by the chimney with care," (gedicht uit 1823, publiek domein). Daarom de regel in de video.']]],
    niet: '- Niet gezegd: dat de legende waar is; wie het gedicht zeker schreef; dat de kous bij het vuur hing. Sint-Nicolaas en de dochters staan niet als personen in beeld. Kousen, munten, zakje, huis, raam, schoen, boek, schoorsteen, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'kerstkamer', duur: 1.0, stem: 'Why do we hang stockings at Christmas?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['stockings', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('Why hang *stockings*?', { y: 300, g: 104, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'Because of a legend about secret gold!', bron: SNC, bronStart: 'legend', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['gold'] }, geluid: [[0.1, 'whoosh', 0.35], ['legend', 'pop', 0.45], ['gold', 'ding', 0.55]],
      teken: h => goud(h) + h.kin('Secret *gold*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'kerstkamer', shot: 'dichtbij', duur: 1.0, stem: 'Secret gold?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Secret *gold*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'Saint Nicholas heard about a poor man with three daughters.', in: 'zweep', bron: SNC, bronStart: 'Nicholas', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['poor', 'tik', 0.45], ['three', 'pop', 0.5]],
      teken: h => gezin(h) + h.kin('*Three* daughters.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'The legend says he secretly tossed in gold, so they could marry.', bron: SNC, bronStart: 'legend', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['tossed', 'whoosh', 0.45], ['marry', 'ding', 0.5]],
      teken: h => gooien(h) + h.kin('He *tossed* in gold.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'It flew through an open window and landed in a stocking!', pose: { antwoord: 'verbaasd' }, bron: SNC, bronStart: 'window', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['stocking'] }, geluid: [['flew', 'whoosh', 0.45], ['landed', 'boem', 0.55]],
      teken: h => raamKous(h) + h.kin('Into a *stocking*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'kerstkamer', shot: 'dichtbij', duur: 1.0, stem: 'So is that true?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Is that *true*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: "It's a legend. Some versions even say a shoe!", in: 'zweep', bron: SNC, bronStart: 'legend', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['shoe'] }, geluid: [[0.2, 'whoosh', 0.4], ['shoe', 'boem', 0.5]],
      teken: h => versies(h) + h.kin('Or a *shoe*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'kerstkamer', shot: 'dichtbij', duur: 1.0, stem: 'Then how did stockings get so famous?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('So *famous*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'A Christmas poem from 1823 made them famous!', in: 'zweep', bron: LOC, bronStart: 'poem', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['1823', 'tik', 0.45], ['famous', 'ding', 0.5]],
      teken: h => gedicht(h) + h.kin('A poem from *1823*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'It says the stockings were hung by the chimney with care.', bron: POE, bronStart: 'stockings', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['hung', 'pop', 0.45], ['care', 'ding', 0.5]],
      teken: h => schoorsteen(h) + h.kin('By the *chimney*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'So we hang stockings because of a legend about secret gold!', in: 'zweep', bron: SNC, bronStart: 'legend', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['gold', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Secret *gold*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
};
