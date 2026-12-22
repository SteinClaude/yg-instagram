// YS66 — Why do we kiss under mistletoe? (kerstweek, zo 20 dec 2026)
// Gedeelde instellingen, besluiten en tekenregels: teksten/shorts/_kerst.cjs. Decor dorp.
// Bronnen (uitgezocht zo 6 dec 2026, zinnen nagelezen op de pagina's): University of Missouri Extension (2018); TIME (2018,
// historicus Mark Forsyth); English Heritage; Dictionary.com (2020).
// Niet gezegd: dat de kus van de druïden of uit een Noorse mythe komt; dat de naam zeker "mest op een twijg" betekent.
const K = require('./_kerst.cjs');
const { I, ROOD, GROEN, BLAUW, GEEL, HOUT, klem, f1, pop, zicht, sch, label, tag, band, bonk, glinster, kruis, maretak, hart, boek, kalender } = K;
const MU = 'University of Missouri', TIME = 'TIME', EH = 'English Heritage', DIC = 'Dictionary.com';

const tak = (x1, y1, x2, y2, w = 26) => band(`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 - 30} ${x2} ${y2}`, w + 12) + band(`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 - 30} ${x2} ${y2}`, w, '#7E4A2A');
const hartjes = (h, start, n = 2) => [0, 1, 2].slice(0, n).map(i => { const q = klem((h.t - start - i * 0.25) / 0.5), y = 900 - 120 * q;
  return q > 0 ? `<g opacity="${(1 - Math.max(0, q - 0.7) / 0.3).toFixed(3)}">${hart(470 + i * 70 + Math.sin(h.t * 3 + i) * 10, y, 0.7)}</g>` : ''; }).join('');

// 1 · haak: een takje maretak hangt boven, er komen hartjes onder vandaan
const haak = h => sch(540, 760, pop(h, 0, 0.3), band('M 540 676 L 540 700', 6) + maretak(540, 700, 1.6)) + hartjes(h, 0.4, 3) + tag(820, 700, 'MISTLETOE', GROEN, zicht(h, h.op('mistletoe', 0.6), 0.2), 28);
// 2 · in Engeland, in de jaren 1700
const engeland = h => sch(380, 840, pop(h, h.op('England', 0.8), 0.3), kalender(380, 840, 1, 'ENGLAND', '1700s'))
  + sch(700, 790, pop(h, 0.2, 0.3), maretak(700, 720, 1)) + hartjes(h, h.op('1700s', 1.8), 2).replace(/translate/g, 'translate');
// 4 · een parasiet: groeit op bomen en steelt water
const parasiet = h => { const tq = h.op('steals', 1.6); let g = tak(160, 760, 920, 880, 30) + tak(520, 800, 640, 700, 16);
  g += sch(700, 860, pop(h, h.op('grows', 0.6), 0.3), maretak(700, 840, 0.9));
  for (let i = 0; i < 4; i++) { const p = ((h.t - tq) * 0.8 + i * 0.25) % 1; if (h.t > tq) g += `<path d="M ${f1(300 + p * 380)} ${f1(800 + p * 50 - 14)} q 8 12 0 20 q -8 -8 0 -20 Z" fill="${BLAUW}" stroke="${I}" stroke-width="3"/>`; }
  return g + tag(300, 1062, 'WATER', BLAUW, zicht(h, tq, 0.2), 28) + tag(780, 1062, 'PARASITE', ROOD, zicht(h, h.op('steals', 1.6) + 0.4, 0.2), 28); };
// 5 · de naam: misschien "mest op een twijg"
const naam = h => { const t1 = h.op('dung', 1.4), t2 = h.op('twig', 2.0);
  let g = label(540, 760, 'MISTLETOE', I, 1, 64);
  g += sch(370, 880, pop(h, t1, 0.3), `<path d="M 330 920 Q 320 880 350 870 Q 340 846 370 840 Q 372 816 396 826 Q 420 846 406 870 Q 430 880 416 920 Z" fill="#7E4A2A" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>` + label(370, 970, '"MISTEL" = DUNG?', I, 1, 26));
  g += sch(710, 880, pop(h, t2, 0.3), tak(620, 900, 800, 860, 16) + label(710, 970, '"TAN" = TWIG', I, 1, 26));
  return g + tag(540, 1062, 'MAYBE', ROOD, zicht(h, h.op('may', 0.6), 0.2), 28); };
// 7 · ergens tussen 1720 en 1784
const tijdlijn = h => { const u = h.zacht(klem((h.t - 0.3) / 1.2)), tb = h.op('1720', 0.8);
  let g = band('M 200 860 L 880 860', 10) + label(270, 940, '1700', I, 1, 30) + label(810, 940, '1800', I, 1, 30);
  const x1 = 200 + 680 * 0.2, x2 = 200 + 680 * 0.84;
  g += `<rect x="${f1(x1)}" y="830" width="${f1((x2 - x1) * u)}" height="60" rx="12" fill="${GROEN}" fill-opacity="0.75" stroke="${I}" stroke-width="6"/>`;
  g += label(x1, 810, '1720', GROEN, zicht(h, tb, 0.2), 34) + label(x2, 810, '1784', GROEN, zicht(h, h.op('1784', 1.6), 0.2), 34);
  return g + sch(540, 740, pop(h, h.op('England', 2.2), 0.3), label(540, 740, 'ENGLAND', I, 1, 40)); };
// 8 · een komische opera uit 1784: misschien de eerste vermelding
const opera = h => { const q = h.zacht(klem((h.t - 0.2) / 0.8));
  let g = `<rect x="260" y="700" width="560" height="270" fill="#3B2A4A" stroke="${I}" stroke-width="7"/><rect x="260" y="930" width="560" height="40" fill="#8A5A34" stroke="${I}" stroke-width="6"/>`;
  g += maretak(540, 704, 0.7) + hart(500, 880, 0.55) + hart(580, 880, 0.55);
  g += `<path d="M 260 700 L ${f1(260 + 270 * (1 - q))} 700 Q ${f1(250 + 230 * (1 - q))} 830 ${f1(260 + 200 * (1 - q))} 970 L 260 970 Z" fill="${ROOD}" stroke="${I}" stroke-width="6"/>`;
  g += `<path d="M 820 700 L ${f1(820 - 270 * (1 - q))} 700 Q ${f1(830 - 230 * (1 - q))} 830 ${f1(820 - 200 * (1 - q))} 970 L 820 970 Z" fill="${ROOD}" stroke="${I}" stroke-width="6"/>`;
  return g + tag(540, 1062, 'COMIC OPERA · 1784', I, zicht(h, h.op('1784', 1.0), 0.2), 26); };
// 10 · een Noorse mythe heeft maretak, maar geen kus en geen kerst
const mythe = h => { const t1 = h.op('nothing', 1.6);
  let g = sch(330, 850, pop(h, h.op('Norse', 0.4), 0.3), `<path d="M 250 880 Q 250 780 330 780 Q 410 780 410 880 Z" fill="${GRIJS()}" stroke="${I}" stroke-width="7"/><rect x="236" y="870" width="188" height="28" rx="8" fill="#B8891C" stroke="${I}" stroke-width="6"/><path d="M 252 830 Q 196 800 206 740 Q 236 790 262 806 Z M 408 830 Q 464 800 454 740 Q 424 790 398 806 Z" fill="${'#F4F1E6'}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>` + maretak(330, 920, 0.5, 3));
  g += hart(620, 840, 0.8) + kruis(620, 830, 50, klem((h.t - t1) / 0.4));
  g += `<g transform="translate(780 780) scale(0.55)">${require('./_kerst.cjs').boompje(0, 0, 1)}</g>` + kruis(780, 880, 50, klem((h.t - t1 - 0.4) / 0.4));
  return g + tag(330, 1062, 'NORSE MYTH', I, zicht(h, h.op('myth', 0.8), 0.2), 26) + tag(720, 1062, 'NO KISS · NO XMAS', ROOD, zicht(h, t1, 0.2), 22); };
function GRIJS() { return '#A7AEB8'; }
// 11 · een besje per kus; geen besjes meer, geen kussen meer
const besjes = h => { const tb = h.op('berry', 1.0), tr = h.op('ran', 2.6), n = Math.max(0, 5 - Math.floor(klem((h.t - tb) / (tr - tb + 0.4)) * 5.99));
  let g = sch(330, 840, pop(h, h.op('book', 0.4), 0.3), boek(330, 850, 1, '1820'));
  g += band('M 680 676 L 680 700', 6) + maretak(680, 700, 1.15, n);
  g += [0, 1, 2, 3, 4].map(i => i < 5 - n ? hart(600 + i * 40, 950, 0.38) : '').join('');
  return g + tag(680, 1062, n === 0 ? 'NO MORE KISSES' : `${n} BERRIES LEFT`, n === 0 ? ROOD : GROEN, zicht(h, tb, 0.2), 24); };
// 12 · slot
const slot = h => sch(540, 760, pop(h, 0.1, 0.3), band('M 540 676 L 540 700', 6) + maretak(540, 700, 1.6)) + hartjes(h, 0.5, 3) + glinster(820, 780, 24, klem((h.t - h.op('1700s', 2.4)) / 0.3)) + tag(540, 1062, 'ENGLAND · 1700s', GROEN, zicht(h, h.op('England', 2.0), 0.2), 28);

module.exports = {
  ...K.basis('YS66', '2026-12-20-YS66-maretak', 'No. 66', 'MISTLETOE'),
  pakket: {
    dag: 'zondag 20 december 2026', tijd: '20:00',
    gelezen: 'zo 6 dec 2026',
    titel: 'Why do we kiss under mistletoe?',
    intro: 'Mistletoe is a strange plant: it grows on trees and steals water, minerals and nutrients from its host. Its name may come from old words for "dung" and "twig", although the origin is not certain. The kissing tradition began in England, somewhere between 1720 and 1784; a comic opera from 1784 may be its first record. A Norse myth does feature mistletoe, but it has nothing to do with kissing or Christmas. In an 1820 book, young men plucked a berry for every kiss.',
    feiten: ['Mistletoe "steals water, minerals and other nutrients from its host." (University of Missouri Extension)',
      'The name: "\'mistel,\' which means dung, and \'tan,\' which means twig" (University of Missouri Extension); Dictionary.com calls the origin uncertain.',
      'The kissing tradition "began between 1720 and 1784, in England." (TIME, historian Mark Forsyth)',
      '"the tradition of kissing under the mistletoe is thought to have been first recorded in the comic-opera Two to One", 1784 (English Heritage)',
      '"Baldur\'s death involves mistletoe, but it\'s got nothing to do with kissing or Christmas" (Mark Forsyth in TIME)',
      'Washington Irving (1820): the young men kiss the girls under it, "plucking each time a berry from the bush." (quoted in TIME)'],
    bronnen: [['University of Missouri Extension, "Tiptoe through the history of mistletoe" (April 12, 2018)', 'https://extension.missouri.edu/news/tiptoe-through-the-history-of-mistletoe'],
      ['TIME, Kat Moon, "Here\'s Why People Kiss Under the Mistletoe at Christmastime" (December 13, 2018)', 'https://time.com/5471873/mistletoe-kiss-christmas/'],
      ['English Heritage, "A Short History of Christmas Greenery"', 'https://www.english-heritage.org.uk/learn/histories/christmas-greenery-history'],
      ['Dictionary.com, "What Is \'Mistletoe\' And Why Do We Kiss Under It?" (December 23, 2020)', 'https://www.dictionary.com/e/mistletoe/']],
    hashtags: '#Shorts #christmas #mistletoe #history',
    tags: 'why do we kiss under mistletoe, mistletoe, christmas traditions, christmas history, kissing, england, parasite plant, washington irving, why things are the way they are, shorts',
    md: [['University of Missouri Extension (12 apr 2018; gelezen 6 dec 2026)', 'https://extension.missouri.edu/news/tiptoe-through-the-history-of-mistletoe',
      ['"it produces its own chlorophyll but steals water, minerals and other nutrients from its host." Daarom: "It grows on trees and steals water from them!"',
        '"\'mistel,\' which means dung, and \'tan,\' which means twig". Dictionary.com noemt de oorsprong van "mistel" onzeker; daarom zeggen we "may even mean".']],
      ['TIME, Kat Moon (13 dec 2018; gelezen 6 dec 2026)', 'https://time.com/5471873/mistletoe-kiss-christmas/',
      ['"the tradition began between 1720 and 1784, in England." Daarom: "Somewhere between 1720 and 1784, in England."',
        'Mark Forsyth: "Baldur\'s death involves mistletoe, but it\'s got nothing to do with kissing or Christmas". Daarom de Noorse mythe zonder kus.',
        'Washington Irving: "the young men have the privilege of kissing the girls under it, plucking each time a berry from the bush." Het vervolg bij Irving: als de besjes op zijn, is het voorrecht voorbij. Daarom: "When the berries ran out, so did the kisses!"']],
      ['English Heritage (gelezen 6 dec 2026)', 'https://www.english-heritage.org.uk/learn/histories/christmas-greenery-history',
      ['"the tradition of kissing under the mistletoe is thought to have been first recorded in the comic-opera Two to One", geschreven in 1784. Daarom: "may be the first record of it" (niet: zeker de eerste).']],
      ['Dictionary.com (23 dec 2020; gelezen 6 dec 2026)', 'https://www.dictionary.com/e/mistletoe/',
      ['Noemt de oorsprong van "mistel" "obscure" en het verband met mest "possible"; noemt het boek van Washington Irving (1820) een van de eerste beschrijvingen.']]],
    niet: '- Niet gezegd: dat de kus van de druïden of uit de Noorse mythe van Baldur komt; dat de naam zeker "mest op een twijg" betekent; een exact eerste jaar. Takje, boom, hartjes, toneel, helm, boek, decor en figuren zijn eigen tekenwerk; de tijdbalk is geen meting.',
  },
  scenes: [
    { wie: 'vraag', decor: 'dorp', duur: 1.0, stem: 'Why do we kiss under mistletoe?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['mistletoe', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('Why kiss under *mistletoe*?', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'Because people in England started doing it in the 1700s!', bron: TIME, bronStart: 'England', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['1700s'] }, geluid: [[0.1, 'whoosh', 0.35], ['England', 'pop', 0.5], ['1700s', 'boem', 0.55]],
      teken: h => engeland(h) + h.kin('England, *1700s*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'dorp', shot: 'dichtbij', duur: 1.0, stem: 'But why mistletoe?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why *mistletoe*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: "It's a strange plant. It grows on trees and steals water from them!", in: 'zweep', bron: MU, bronStart: 'grows', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['grows', 'pop', 0.45], ['steals', 'tik', 0.5]],
      teken: h => parasiet(h) + h.kin('It *steals* water!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: "Its name may even mean 'dung on a twig'!", pose: { antwoord: 'verbaasd' }, bron: MU, bronStart: 'name', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['dung'] }, geluid: [['dung', 'boem', 0.5], ['twig', 'pop', 0.45]],
      teken: h => naam(h) + h.kin('*Dung* on a twig?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'dorp', shot: 'dichtbij', duur: 1.0, stem: 'Gross! So when did the kissing start?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Gross!* When?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'Somewhere between 1720 and 1784, in England.', in: 'zweep', bron: TIME, bronStart: '1720', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['1720', 'tik', 0.45], ['1784', 'tik', 0.45]],
      teken: h => tijdlijn(h) + h.kin('*1720* to *1784*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'A comic opera from 1784 may be the first record of it!', bron: EH, bronStart: 'opera', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['opera', 'whoosh', 0.4], ['record', 'ding', 0.5]],
      teken: h => opera(h) + h.kin('A comic *opera*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'dorp', shot: 'dichtbij', duur: 1.0, stem: 'What about the Vikings?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('The *Vikings*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'A Norse myth has mistletoe, but nothing about kissing or Christmas!', in: 'zweep', bron: TIME, bronStart: 'Norse', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['nothing', 'boem', 0.5], ['Christmas', 'pop', 0.45]],
      teken: h => mythe(h) + h.kin('*No* kissing!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'In an old book, young men picked a berry for every kiss. When the berries ran out, so did the kisses!', pose: { antwoord: 'verbaasd' }, bron: TIME, bronStart: 'berry', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['ran'] }, geluid: [['book', 'pop', 0.4], ['berry', 'tik', 0.45], ['ran', 'boem', 0.5]],
      teken: h => besjes(h) + h.kin('One berry, one *kiss*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'dorp', duur: 1.0, stem: 'So we kiss under mistletoe because the English started it in the 1700s!', in: 'zweep', bron: TIME, bronStart: 'English', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['1700s', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('England, *1700s*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
};
