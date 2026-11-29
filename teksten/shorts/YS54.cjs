// YS54 — Why does Swiss cheese have holes?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Proefversie na "laat voorbeeld eerst zien,De haak" (Andries zo 29 nov 2026 ±16:21): eerst laten zien, sterkere haak.
// Bronnen (uitgezocht zo 29 nov 2026): Agroscope, "Riddle of Hole Formation in Cheese Solved" (persbericht, 28 mei 2015,
// met aanvulling); Steve Mirsky, "Number and Size of Swiss Cheese Holes Can Be Programmed", Scientific American (1 aug 2015).
// Niet gezegd: "het is hooi en geen bacterie" (Agroscope: het hooi is het beginpunt, het CO2 van de bacteriën blaast de gaten
// op), "Zwitserse kaas heeft vuile melk nodig", "het hooi zijn de gaten", "honderd jaar dacht men alleen aan bacteriën".
const AG = 'Agroscope';
const SA = 'Scientific American';

const I = '#16161A', KRIJT = '#F4F1E6', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#5FA35A', BLAUW = '#4E8FB8', GRIJS = '#6E7179';
const KAAS = '#F3CF5B', KAASD = '#D9A93A', HOOI = '#D8B25A', MELK = '#F7F4EA';
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).

// Kaaspunt met gaten (n 0..1: hoeveel gaten zichtbaar), midden op (x, y)
const kaas = (x, y, s = 1, n = 1) => { const gaten = [[-60, 10, 16], [-10, -20, 22], [40, 20, 14], [70, -10, 10], [-40, 50, 12], [20, 55, 18], [-80, -15, 9]];
  return `<g transform="translate(${x} ${y}) scale(${s})">`
    + `<path d="M -130 80 L 130 80 L 130 -10 L -130 -60 Z" fill="${KAAS}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M -130 -60 L -60 -110 L 160 -40 L 130 -10 Z" fill="#F8DE84" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M 130 -10 L 160 -40 L 160 50 L 130 80 Z" fill="${KAASD}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
    + gaten.slice(0, Math.round(gaten.length * n)).map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${(r * 0.85).toFixed(1)}" fill="${KAASD}" stroke="${I}" stroke-width="3"/>`).join('')
    + `</g>`; };
// Hooisprietjes (vallend), t 0..1
const hooi = (x, y, s = 1, t = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + [[-30, -40, 30], [10, -80, -20], [40, -20, 60], [-10, 0, -50], [25, 30, 15]].map(([a, b, r]) =>
  `<path d="M ${a - 14} ${(b + 120 * t).toFixed(1)} L ${a + 14} ${(b + 120 * t).toFixed(1)}" stroke="${HOOI}" stroke-width="6" stroke-linecap="round" transform="rotate(${(r + 40 * t).toFixed(1)} ${a} ${(b + 120 * t).toFixed(1)})"/>`).join('') + `</g>`;
// Open melkemmer met melk
const emmer = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M -70 -60 L 70 -60 L 55 70 L -55 70 Z" fill="#B9C3CC" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
  + `<ellipse cx="0" cy="-60" rx="70" ry="16" fill="${MELK}" stroke="${I}" stroke-width="5"/>`
  + `<path d="M -66 -40 Q 0 -120 66 -40" fill="none" stroke="${I}" stroke-width="5"/></g>`;
// Gesloten melkmachine (tank met slang)
const machine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<rect x="-70" y="-70" width="140" height="140" rx="26" fill="#C9D3DC" stroke="${I}" stroke-width="6"/>`
  + `<rect x="-36" y="-92" width="72" height="26" rx="8" fill="#9AA7B3" stroke="${I}" stroke-width="5"/>`
  + `<path d="M 70 -20 C 120 -20 120 40 160 40" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round"/>`
  + `<path d="M -40 -20 L 40 -20 M -40 10 L 40 10" stroke="${I}" stroke-width="4" stroke-opacity="0.35"/></g>`;
// Gasbel rond een hooispikkel (g 0..1 groei)
const bel = (x, y, g = 1) => `<circle cx="${x}" cy="${y}" r="${(10 + 58 * g).toFixed(1)}" fill="#FFFFFF" fill-opacity="0.55" stroke="${KRIJT}" stroke-width="4"/>`
  + `<path d="M ${x - 7} ${y} L ${x + 7} ${y}" stroke="${HOOI}" stroke-width="5" stroke-linecap="round"/>`;
// Koe (kop)
const koe = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<ellipse cx="0" cy="0" rx="70" ry="64" fill="#FFFFFF" stroke="${I}" stroke-width="6"/>`
  + `<path d="M -40 -30 C -30 -60 0 -50 -6 -20 C -16 -6 -36 -8 -40 -30 Z" fill="${I}"/>`
  + `<ellipse cx="0" cy="40" rx="48" ry="30" fill="#F2B8B0" stroke="${I}" stroke-width="5"/>`
  + `<circle cx="-16" cy="40" r="6" fill="${I}"/><circle cx="16" cy="40" r="6" fill="${I}"/>`
  + `<circle cx="-26" cy="-6" r="8" fill="${I}"/><circle cx="26" cy="-6" r="8" fill="${I}"/>`
  + `<path d="M -66 -40 C -100 -60 -110 -40 -90 -26 Z M 66 -40 C 100 -60 110 -40 90 -26 Z" fill="#FFFFFF" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M -40 -60 L -50 -92 M 40 -60 L 50 -92" stroke="#C9B48A" stroke-width="10" stroke-linecap="round"/></g>`;
const vink = (x, y, op = 1) => `<path d="M ${x - 30} ${y} L ${x - 8} ${y + 22} L ${x + 32} ${y - 26}" fill="none" stroke="${GROEN}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="${op}"/>`;

// Scène 1 (kamer): de kaas vol gaten
const vraag1 = h => sch(540, 890, pop(h, 0, 0.35), kaas(540, 890, 1.15, 1));
// Scène 2 (atelier): het begint bij hooi
const begin = h => { const q = pop(h, 0, 0.35), t = h.zacht(h.klem((h.t - h.op('hay', 1.4)) / 0.9));
  return sch(360, 900, q, kaas(360, 900, 0.85, 1)) + (t > 0 ? hooi(760, 740, 1.7, t) : '') + label(760, 790, 'HAY', KAASD, zicht(h, h.op('hay', 1.4)), 40); };
// Scène 3 (atelier): open emmers, hooi valt in de melk
const emmers = h => { const q = pop(h, 0, 0.35), t = h.zacht(h.klem((h.t - h.op('hay', 2.2)) / 1.0));
  return sch(300, 880, q, koe(300, 880, 1.0)) + sch(720, 940, pop(h, h.op('open', 1.2)), emmer(720, 940, 1.0))
    + (t > 0 ? hooi(720, 760, 0.9, t) : '') + label(720, 790, 'OPEN BUCKET', I, zicht(h, h.op('open', 1.2)), 30); };
// Scène 5 (klas, donker bord): luchtbelletje + gas van bacteriën
const bellen = h => { const a = h.op('air', 1.0), g = h.zacht(h.klem((h.t - h.op('gas', 2.4)) / 1.2));
  return [300, 540, 780].map((x, k) => bel(x, 870, Math.min(1, 0.05 + g * (0.8 + 0.1 * k)))).join('')
    + label(540, 790, 'TINY AIR BUBBLES', KRIJT, zicht(h, a), 32) + label(540, 990, 'BACTERIA GAS (CO2)', '#8CC4E8', zicht(h, h.op('gas', 2.4)), 30); };
// Scène 7 (green): gesloten melkmachine, minder gaten
const machineScene = h => { const q = pop(h, 0, 0.35), k = pop(h, h.op('fewer', 2.4));
  return sch(300, 900, q, machine(300, 900, 0.95)) + label(300, 790, 'CLOSED', I, zicht(h, h.op('closed', 1.2)), 32) + vink(430, 820, zicht(h, h.op('closed', 1.2)))
    + (k > 0 ? sch(760, 900, k, kaas(760, 900, 0.8, 0.28)) + label(760, 978, 'FEWER HOLES', ROOD, Math.min(1, k).toFixed(3), 30) : ''); };
// Scène 8 (green): een snufje hooistof brengt de gaten terug
const snufje = h => { const t = h.zacht(h.klem((h.t - h.op('pinch', 1.0)) / 0.8)), n = h.zacht(h.klem((h.t - h.op('back', 2.4)) / 0.8));
  return hooi(330, 780, 0.8, t) + sch(330, 920, pop(h, 0, 0.35), emmer(330, 920, 0.85)) + sch(760, 900, pop(h, 0, 0.35), kaas(760, 900, 0.85, 0.28 + 0.72 * n))
    + label(540, 978, '5-10 MG PER 1,000 KG OF MILK', I, zicht(h, h.op('back', 2.4)), 24); };
// Scène 9 (kamer): slot: de gaten beginnen in de stal
const slot = h => { const q = pop(h, 0, 0.35), b = pop(h, h.op('barn', 1.6));
  return sch(330, 880, q, kaas(330, 880, 0.95, 1)) + (b > 0 ? sch(760, 880, b, koe(760, 880, 1.0)) + label(760, 985, 'THE BARN!', GROEN, Math.min(1, b).toFixed(3), 36) : ''); };

module.exports = {
  code: 'YS54',
  versie: 2,
  vorm: 3,
  lus: 0.5,
  stijl: 3,   // stijl OK: Andries za 14 nov 2026 ±20:43, "stijl OK stijl 3"
  watermerk: true,   // Andries zo 15 nov 2026 ±12:50 en ±13:26: "A, onder het kaartje"
  stemPlafond: 1500,   // ElevenLabs staat sinds 25 nov op Creator (ruim tegoed)
  stem: { stem: 'am_fenrir', tempo: 1.1 },
  // Stemmen van ElevenLabs, gekozen door Andries (za 14 nov 2026 ±20:02: "vraag tegen laura, peertje liam")
  stemmen: { vraag: { dienst: 'elevenlabs', stem: 'FGY2WhTYpPnrIDTdsKH5', naam: 'Laura', tempo: 1.12 }, antwoord: { dienst: 'elevenlabs', stem: 'TX3LPaxmHKxFdv7VOQHJ', naam: 'Liam', tempo: 1.12 } },
  duo: { vloer: 1590, vraag: { code: 'A', x: 285, spiegel: false, fase: 0.4 }, antwoord: { code: 'D', x: 785, spiegel: true, fase: 1.9 } },
  map: '2026-12-06-YS54-kaas',
  nummer: 'No. 54',
  onderwerp: 'CHEESE',
  pakket: {
    dag: 'zondag 6 december 2026', tijd: '20:00',
    gelezen: 'zo 29 nov 2026',
    titel: 'Why does Swiss cheese have holes?',
    intro: 'It starts with tiny bits of hay. Microscopic hay particles in the milk carry tiny air bubbles, and the carbon dioxide made by bacteria blows them up into holes. Cleaner milking meant fewer holes.',
    feiten: ['"Tiny hay particles form \'eye starting points\' in cheese". "The microscopic hay particles contain tiny air bubbles." (Agroscope, 2015)',
      'These air bubbles "are enlarged by the carbon dioxide (CO2) created by the bacteria". (Agroscope)',
      '"milking in barns with open pails has been replaced by modern closed milking systems", so "fewer \'eye starting points\' are present in the cheese". (Agroscope)',
      '"better hygienic conditions have been limiting contamination by plant particulates". (Scientific American)',
      'With added hay particles, "the number of eyes in the cheeses could be controlled almost at will"; as little as about 5-10 milligrams of hay particles per 1000 kilograms of milk is enough. (Agroscope)'],
    bronnen: [['Agroscope, "Riddle of Hole Formation in Cheese Solved" (press release, May 28, 2015)', 'https://www.newsd.admin.ch/newsd/message/attachments/39613.pdf'],
      ['Steve Mirsky, "Number and Size of Swiss Cheese Holes Can Be Programmed", Scientific American (August 1, 2015)', 'https://www.scientificamerican.com/article/number-and-size-of-swiss-cheese-holes-can-be-programmed/']],
    hashtags: '#Shorts #cheese #science #everydaythings',
    tags: 'swiss cheese, why does swiss cheese have holes, cheese holes, emmental, hay, bacteria, carbon dioxide, food science, kitchen science, everyday science, why things are the way they are, shorts',
    md: [['Agroscope, "Riddle of Hole Formation in Cheese Solved", persbericht met aanvulling (28 mei 2015); onderzoek: Guggisberg e.a., International Dairy Journal 47 (2015)', 'https://www.newsd.admin.ch/newsd/message/attachments/39613.pdf',
      ['"Tiny hay particles form \'eye starting points\' in cheese"; "The microscopic hay particles contain tiny air bubbles."',
        'De belletjes worden "enlarged by the carbon dioxide (CO2) created by the bacteria" (bijv. propionzuur- of melkzuurbacteriën).',
        '"milking in barns with open pails has been replaced by modern closed milking systems"; daardoor "fewer \'eye starting points\'".',
        '"The number of eyes in the cheeses could be controlled almost at will"; "approx. 5-10 milligrams of hay particles per 1000 kilograms of milk".',
        'Aanvulling: berichten dat hooi "exclusively responsible" is, zijn onjuist; zonder hooideeltjes "hardly any holes are formed".']],
      ['Steve Mirsky, "Number and Size of Swiss Cheese Holes Can Be Programmed", Scientific American (1 aug 2015)', 'https://www.scientificamerican.com/article/number-and-size-of-swiss-cheese-holes-can-be-programmed/',
      ['"better hygienic conditions have been limiting contamination by plant particulates".', 'Bacteriën maken CO2 dat de gaten oprekt; aantal en grootte waren te sturen met de hoeveelheid hooi.']]],
    niet: '- Niet gezegd: "het is hooi en geen bacterie" (Agroscope zegt in de aanvulling dat dat onjuist is: het hooi is het beginpunt, het CO2 van de bacteriën blaast de gaten op), "het hooi zijn de gaten", "Zwitserse kaas heeft vuile melk nodig" (Agroscope: het werd misleidend "vuil" genoemd; topkaas vraagt schone melk), en "honderd jaar dacht men alleen aan bacteriën". "Nobody! It all starts with tiny bits of hay" volgt "Tiny hay particles form \'eye starting points\'". Kaas, koe, emmer, melkmachine, hooi, bellen, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'kamer', duur: 2.4, stem: 'Who poked all these holes in the cheese?', stemStart: 0.05, camera: { zoom: [1, 1.05], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.7], ['holes', 'pop', 0.5]],
      teken: h => vraag1(h) + h.kin('Who made these *holes*?', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'atelier', duur: 3.0, stem: 'Nobody! It all starts with tiny bits of hay.', in: 'zweep', bron: AG, bronStart: 'starts', camera: { zoom: [1, 1.05] }, geluid: [['Nobody', 'klap', 0.4], ['hay', 'pop', 0.5]],
      teken: h => begin(h) + h.kin('It starts with *hay*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'atelier', duur: 3.8, stem: 'Cows used to be milked into open buckets, and tiny bits of hay got into the milk.', bron: AG, bronStart: 'open', camera: { zoom: [1.02, 1.06] }, geluid: [['open', 'tik', 0.5], ['hay', 'whoosh', 0.4]],
      teken: h => emmers(h) + h.kin('*Open* buckets.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'atelier', shot: 'dichtbij', duur: 1.6, stem: 'Hay? In my cheese?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Hay*? In my cheese?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 4.2, stem: 'Each speck carries a tiny air bubble. Then bacteria make gas that blows the bubble up into a hole.', in: 'zweep', bron: AG, bronStart: 'air', camera: { zoom: [1, 1.05] }, geluid: [['air', 'pop', 0.5], ['gas', 'stijg', 0.4], ['hole', 'pop', 0.5]],
      teken: h => bellen(h) + h.kin('Gas blows them *up*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'klas', shot: 'dichtbij', duur: 1.8, stem: 'So why do some cheeses have fewer holes?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why *fewer* holes?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 3.6, stem: 'Modern milking machines are closed. Less hay gets in, so fewer holes form.', in: 'zweep', bron: AG, bronStart: 'closed', camera: { zoom: [1.02, 1.06] }, geluid: [['closed', 'klap', 0.4], ['fewer', 'pop', 0.5]],
      teken: h => machineScene(h) + h.kin('Too *clean* for holes!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 3.4, stem: 'Scientists showed that a pinch of hay dust brings the holes back.', bron: AG, bronStart: 'pinch', camera: { zoom: [1, 1.05] }, geluid: [['pinch', 'tik', 0.5], ['back', 'pop', 0.5]],
      teken: h => snufje(h) + h.kin('A *pinch* of hay.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kamer', duur: 3.0, stem: 'So the holes in your cheese start in the barn!', pose: { antwoord: 'verbaasd' }, bron: AG, bronStart: 'holes', camera: { zoom: [1.03, 1.0] }, geluid: [['barn', 'stijg', 0.4], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('It starts in the *barn*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
  ],
};
