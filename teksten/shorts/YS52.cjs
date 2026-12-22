// YS52 — Why is the Statue of Liberty green?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Gemaakt na "Ja, nu al" (Andries wo 25 nov 2026 ±19:53) en "de automaat is klaar plan in met de voorraad" (za 28 nov ±15:56).
// Bronnen (uitgezocht za 28 nov 2026, docs/bronnen-voorraad.md): National Park Service, "Frequently Asked Questions –
// Statue Of Liberty National Monument" (bijgewerkt 26 mrt 2026) en "Statue Statistics" (bijgewerkt 30 dec 2024);
// PBS Digital Studios / American Chemical Society, "Why is the Statue of Liberty Green?", Reactions (29 jun 2017).
// Niet gezegd: het jaar en het bedrag van het verfplan, "binnen 20 jaar", "glanzend als een nieuwe cent", het gewicht.
const NPS = 'National Park Service';
const PBS = 'PBS Reactions (ACS)';

const I = '#16161A', KRIJT = '#F4F1E6', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#5FA35A', GRIJS = '#6E7179';
const KOPER = '#B0683A', PATINA = '#79BFA6';
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).
const meng = (a, b, u) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * u).toString(16).padStart(2, '0')).join(''); };

// Het beeld (eigen, eenvoudige tekening), voet van de sokkel op (x, y), hoogte ±340 bij s = 1
const beeld = (x, y, s, kleur) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M -74 0 L 74 0 L 62 -42 L -62 -42 Z" fill="#CDBE9E" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M -48 -42 L 48 -42 L 34 -192 Q 0 -208 -30 -192 Z" fill="${kleur}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M -20 -50 L -12 -182 M 10 -50 L 8 -184" fill="none" stroke="${I}" stroke-width="3" stroke-opacity="0.35"/>`
  + `<path d="M 20 -182 L 42 -262 L 60 -258 L 40 -178 Z" fill="${kleur}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
  + `<rect x="40" y="-294" width="24" height="36" rx="4" fill="${kleur}" stroke="${I}" stroke-width="5"/>`
  + `<path d="M 52 -338 C 72 -318 68 -300 52 -296 C 36 -300 32 -318 52 -338 Z" fill="#F2B233" stroke="${I}" stroke-width="5"/>`
  + [-64, -32, 0, 32, 64].map(a => `<path d="M -5 -232 L 0 -270 L 5 -232 Z" fill="${kleur}" stroke="${I}" stroke-width="3" stroke-linejoin="round" transform="rotate(${a} 0 -214)"/>`).join('')
  + `<circle cx="0" cy="-214" r="23" fill="${kleur}" stroke="${I}" stroke-width="5"/>`
  + `<rect x="-62" y="-152" width="32" height="52" rx="4" fill="${kleur}" stroke="${I}" stroke-width="5" transform="rotate(-12 -46 -126)"/></g>`;
// Cent (van voren)
const cent = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="54" fill="${KOPER}" stroke="${I}" stroke-width="5"/>`
  + `<circle r="42" fill="none" stroke="#7A4524" stroke-width="3"/><text x="0" y="16" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="46" fill="#5A3018">¢</text></g>`;
// Twee centen op elkaar (van opzij) naast een koperen plaat even dik
const centenStapel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + [0, 1].map(i => `<ellipse cx="0" cy="${-i * 16}" rx="70" ry="18" fill="${KOPER}" stroke="${I}" stroke-width="5"/>`).join('') + `</g>`;
const plaat = (x, y, s = 1, kleur = KOPER) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="-26" width="300" height="32" rx="4" fill="${kleur}" stroke="${I}" stroke-width="5"/></g>`;
const pijl = (x1, y, x2, kleur = I, op = 1) => `<path d="M ${x1} ${y} L ${x2 - 18} ${y}" stroke="${kleur}" stroke-width="8" stroke-linecap="round" stroke-opacity="${op}"/><path d="M ${x2} ${y} l -26 -16 l 0 32 Z" fill="${kleur}" fill-opacity="${op}"/>`;
// Doorsnede van de huid: koper onder, patina erop (dik 0..1)
const lagen = (x, y, dik) => `<g transform="translate(${x} ${y})">`
  + `<rect x="-220" y="-10" width="440" height="56" rx="6" fill="${KOPER}" stroke="${I}" stroke-width="5"/>`
  + (dik > 0.02 ? `<rect x="-220" y="${(-10 - 56 * dik).toFixed(1)}" width="440" height="${(56 * dik).toFixed(1)}" rx="6" fill="${PATINA}" stroke="${I}" stroke-width="5"/>` : '') + `</g>`;
// Schild
const schild = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 -60 L 50 -42 L 46 10 C 40 40 18 56 0 64 C -18 56 -40 40 -46 10 L -50 -42 Z" fill="${PATINA}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M -18 2 L -4 16 L 22 -14" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
// Verfpot met kwast
const verfpot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M -50 -40 L 50 -40 L 42 40 L -42 40 Z" fill="#D8D8D8" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="0" cy="-40" rx="50" ry="12" fill="${KOPER}" stroke="${I}" stroke-width="5"/>`
  + `<rect x="30" y="-120" width="16" height="70" rx="5" fill="#8A5A3A" stroke="${I}" stroke-width="4" transform="rotate(20 38 -50)"/><path d="M -10 -14 Q -4 4 -12 16" fill="none" stroke="${KOPER}" stroke-width="8" stroke-linecap="round"/></g>`;
const kruis = (x, y, op = 1) => `<path d="M ${x - 40} ${y - 40} L ${x + 40} ${y + 40} M ${x + 40} ${y - 40} L ${x - 40} ${y + 40}" stroke="${ROOD}" stroke-width="14" stroke-linecap="round" stroke-opacity="${op}"/>`;

// Scène 1: het groene beeld
const vraag1 = h => sch(540, 1040, pop(h, 0, 0.35), beeld(540, 1040, 0.95, PATINA));
// Scène 2: eerst bruin, als een cent
const bruin = h => { const q = pop(h, 0, 0.35), u = h.zacht(h.klem((h.t - h.op('brown', 1.8)) / 0.5)), c = pop(h, h.op('penny', 2.6));
  return sch(420, 1000, q, beeld(420, 1000, 0.78, meng(PATINA, KOPER, u))) + label(220, 800, 'BROWN', KOPER, zicht(h, h.op('brown', 1.8)), 36)
    + (c > 0 ? sch(760, 880, c, cent(760, 880, 1.3)) : ''); };
// Scène 3: koper, zo dik als twee centen
const dikte = h => { const a = pop(h, h.op('copper', 0.6)), b = pop(h, h.op('two', 2.0));
  return (a > 0 ? sch(330, 900, a, plaat(330, 900, 0.75)) + label(330, 820, 'COPPER', KOPER, Math.min(1, a).toFixed(3), 36) : '')
    + (b > 0 ? sch(760, 900, b, centenStapel(760, 900, 1.0)) + label(760, 820, '2 PENNIES', I, Math.min(1, b).toFixed(3), 34) + label(540, 990, '= SAME THICKNESS', GRIJS, Math.min(1, b).toFixed(3), 28) : ''); };
// Scène 5 (klas, donker bord): koper reageert met de lucht, een groene laag groeit erop
const laag = h => { const u = h.zacht(h.klem((h.t - h.op('green', 1.8)) / 1.4));
  return sch(540, 900, pop(h, 0, 0.35), lagen(540, 900, u)) + label(540, 990, 'COPPER', '#E8A070', zicht(h, h.op('Copper', 0.2)), 30)
    + label(540, 800, 'PATINA', PATINA, zicht(h, h.op('patina', 2.6)), 36); };
// Scène 6 (klas): ongeveer dertig jaar, van bruin naar groen
const dertig = h => { const u = h.zacht(h.klem((h.t - h.op('thirty', 0.6)) / 1.6));
  return beeld(250, 990, 0.6, KOPER) + label(250, 785, '1886', KRIJT, '1', 32)
    + pijl(390, 900, 690, KRIJT, zicht(h, h.op('thirty', 0.6))) + label(540, 875, '~30 YEARS', GEEL, zicht(h, h.op('thirty', 0.6)), 30)
    + beeld(830, 990, 0.6, meng(KOPER, PATINA, u)); };
// Scène 8 (museum): de groene laag beschermt, even dik als het koper
const bescherm = h => { const a = pop(h, h.op('protects', 1.0)), b = h.op('thick', 2.6);
  return sch(400, 905, pop(h, 0, 0.35), lagen(400, 905, 1)) + label(400, 800, 'AS THICK AS', I, zicht(h, b), 28) + label(400, 990, 'THE COPPER', I, zicht(h, b), 28)
    + (a > 0 ? sch(800, 880, a, schild(800, 880, 1.4)) : ''); };
// Scène 10 (plein): het verfplan, afgeblazen
const verf = h => { const q = pop(h, 0, 0.35), x = pop(h, h.op('outcry', 2.4), 0.25);
  return sch(330, 930, q, verfpot(330, 930, 1.1)) + label(330, 765, 'PAINT HER?', I, zicht(h, h.op('painting', 1.2)), 30)
    + (x > 0 ? kruis(330, 915, Math.min(1, x).toFixed(3)) : '')
    + sch(780, 995, pop(h, h.op('left', 3.2)), beeld(780, 995, 0.55, PATINA)) + label(780, 770, 'LEFT GREEN', GROEN, zicht(h, h.op('left', 3.2)), 30); };
// Scène 11 (haven): geen schade, maar een harnas
const slot = h => { const q = pop(h, 0, 0.35), s = pop(h, h.op('armor', 1.4));
  return sch(400, 1040, q, beeld(400, 1040, 0.95, PATINA)) + (s > 0 ? sch(770, 890, s, schild(770, 890, 1.8)) + label(770, 1030, 'ARMOR', GROEN, Math.min(1, s).toFixed(3), 40) : ''); };

module.exports = {
  code: 'YS52',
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
  map: '2026-12-03-YS52-vrijheidsbeeld',
  nummer: 'No. 52',
  onderwerp: 'LIBERTY',
  pakket: {
    dag: 'donderdag 3 december 2026', tijd: '20:00',
    gelezen: 'za 28 nov 2026',
    titel: 'Why is the Statue of Liberty green?',
    intro: 'She wasn\'t green at first. In 1886 the Statue of Liberty was brown, like a penny. Her copper skin slowly formed a green patina, and that green coat now protects her.',
    feiten: ['Upon completion in 1886, the statue "was more of a traditional brown color like an American penny." (National Park Service)',
      'The copper skin is "3/32 of an inch, the thickness of two pennies placed together." (National Park Service)',
      '"The Statue\'s copper has naturally oxidized to form the outer patina or green coating." (National Park Service)',
      '"It took about thirty years for the Statue of Liberty to fully oxidize and form a patina." (National Park Service)',
      '"This patina is as thick, in many places, as the copper behind it and protects the copper from naturally wearing away." (National Park Service)',
      '"Officials suggested trying to restore her to the original color, or painting her." After public outcry, they left it. (PBS Reactions, American Chemical Society)'],
    bronnen: [['National Park Service, "Frequently Asked Questions – Statue Of Liberty National Monument" (last updated March 26, 2026)', 'https://www.nps.gov/stli/faqs.htm'],
      ['National Park Service, "Statue Statistics" (last updated December 30, 2024)', 'https://www.nps.gov/stli/learn/historyculture/statue-statistics.htm'],
      ['PBS Digital Studios and the American Chemical Society, "Why is the Statue of Liberty Green?", Reactions (June 29, 2017)', 'https://www.pbs.org/video/why-is-the-statue-of-liberty-green-k31x0j']],
    hashtags: '#Shorts #statueofliberty #history #everydaythings',
    tags: 'statue of liberty, why is the statue of liberty green, copper, patina, oxidation, chemistry, new york, history facts, everyday science, why things are the way they are, shorts',
    md: [['National Park Service, "Frequently Asked Questions – Statue Of Liberty National Monument" (bijgewerkt 26 mrt 2026)', 'https://www.nps.gov/stli/faqs.htm',
      ['"Upon completion in 1886, the Statue of Liberty was more of a traditional brown color like an American penny."',
        '"The Statue\'s copper has naturally oxidized to form the outer patina or green coating."',
        '"It took about thirty years for the Statue of Liberty to fully oxidize and form a patina."',
        '"This patina is as thick, in many places, as the copper behind it and protects the copper from naturally wearing away."']],
      ['National Park Service, "Statue Statistics" (bijgewerkt 30 dec 2024)', 'https://www.nps.gov/stli/learn/historyculture/statue-statistics.htm',
      ['"3/32 of an inch, the thickness of two pennies placed together."']],
      ['PBS Digital Studios / American Chemical Society, "Why is the Statue of Liberty Green?", Reactions (29 jun 2017)', 'https://www.pbs.org/video/why-is-the-statue-of-liberty-green-k31x0j',
      ['"Officials suggested trying to restore her to the original color, or painting her."', '"But after public outcry, they decided to just leave it the way it is."']]],
    niet: '- Niet gezegd: het jaar en het bedrag van het verfplan (niet te bevestigen), "groen binnen 20 jaar" (NPS: ongeveer dertig), "glanzend als een nieuwe cent" (NPS: bruin), het gewicht van het koper (bronnen spreken elkaar tegen) en "verdigris". "Armor" in de slotzin volgt "protects the copper from naturally wearing away" (NPS). Het beeld is een eigen, eenvoudige tekening (geen foto, geen persoon); cent, koperplaat, lagen, schild, verfpot, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'haven', duur: 2.2, stem: 'Why is the Statue of Liberty green?', stemStart: 0.05, camera: { zoom: [1, 1.05], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.7], ['green', 'pop', 0.5]],
      teken: h => vraag1(h) + h.kin('Why is Liberty *green*?', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 3.6, stem: 'Here\'s the twist: she wasn\'t green at first. She was brown, like a penny!', in: 'zweep', bron: NPS, bronStart: 'brown', camera: { zoom: [1, 1.05] }, geluid: [['twist', 'klap', 0.4], ['brown', 'ding', 0.5], ['penny', 'pop', 0.5]],
      teken: h => bruin(h) + h.kin('She started *brown*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'atelier', duur: 3.2, stem: 'Her skin is copper, only as thick as two pennies.', bron: NPS, bronStart: 'copper', camera: { zoom: [1.02, 1.06] }, geluid: [['copper', 'tik', 0.5], ['two', 'pop', 0.5]],
      teken: h => dikte(h) + h.kin('Two *pennies* thick.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'atelier', shot: 'dichtbij', duur: 1.4, stem: 'So what happened?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('So what *happened*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 3.8, stem: 'Copper slowly reacts with the air, and a green coat called a patina forms on top.', in: 'zweep', bron: NPS, bronStart: 'reacts', camera: { zoom: [1, 1.05] }, geluid: [['reacts', 'whoosh', 0.4], ['green', 'stijg', 0.4], ['patina', 'pop', 0.5]],
      teken: h => laag(h) + h.kin('A green *coat*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 3.0, stem: 'It took about thirty years for her to turn fully green.', bron: NPS, bronStart: 'thirty', camera: { zoom: [1.02, 1.06] }, geluid: [['thirty', 'tik', 0.5], ['green', 'ding', 0.5]],
      teken: h => dertig(h) + h.kin('About *30 years*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.6, stem: 'Why don\'t they clean it off?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why not *clean* it?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 4.0, stem: 'Because the green protects the copper. In many places, it\'s as thick as the copper itself!', in: 'zweep', bron: NPS, bronStart: 'protects', camera: { zoom: [1.02, 1.06] }, geluid: [['protects', 'ding', 0.5], ['thick', 'pop', 0.5]],
      teken: h => bescherm(h) + h.kin('The green *protects*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'plein', shot: 'dichtbij', duur: 1.6, stem: 'Did anyone want to paint her?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Paint* her?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'plein', duur: 4.2, stem: 'Yes! Officials once suggested painting her. But after a public outcry, they left her green.', in: 'zweep', bron: PBS, bronStart: 'Officials', camera: { zoom: [1, 1.05] }, geluid: [['painting', 'tik', 0.5], ['outcry', 'klap', 0.5], ['left', 'pop', 0.5]],
      teken: h => verf(h) + h.kin('A public *outcry*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'haven', duur: 3.0, stem: 'So that green isn\'t damage. It\'s her armor!', pose: { antwoord: 'verbaasd' }, bron: NPS, bronStart: 'green', camera: { zoom: [1.03, 1.0] }, geluid: [['armor', 'stijg', 0.4], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Not damage. *Armor*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
  ],
};
