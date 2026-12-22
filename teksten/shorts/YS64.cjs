// YS64 — Why do we write "Xmas"?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Onderwerp: Andries do 3 dec 2026 ±20:27 ("Mix, 3 kerst + 4 (Recommended)"; vr 18 dec Xmas). Script: scriptakkoord
// voor de hele week 13–19 dec, Andries za 5 dec 2026 ±19:08: "Eh, ik geef op heel de weekvoorraad het scriptakkoord."
// Decor klas: alles in krijt op het schoolbord; een oude kroniek als perkament. Geen knipmaskers in de tekeningen (YS60).
// Bronnen (uitgezocht za 5 dec 2026, zinnen nagelezen op de pagina's): Cambridge Dictionary blog (2011); Grammarphobia
// (2006, bijgewerkt 2023); Wordorigins.org (2023); Dictionary.com (2018).
// Niet gezegd: een jaartal voor het eerste "Xmas" (de bronnen verschillen: 1721, 1755, midden 1500); "de X is het kruis";
// dat chi op onze X lijkt (staat in geen van de bronnen; we laten het zien, niet zeggen). Griekse letters in beeld als
// krijtstrepen (het lettertype heeft ze niet nodig): de chi is een getekende X, "Christos" in Latijnse letters.
const CAM = 'Cambridge Dictionary';
const GP = 'Grammarphobia';
const WO = 'Wordorigins';
const DC = 'Dictionary.com';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8';
const VLAK = '#FBF7EC', KRIJT = '#F4F1E6', KRIJTG = '#F5D76E', KRIJTR = '#F08A7A', KRIJTB = '#9FD3E6', PERK = '#EAD9B0', PERKD = '#C9B07A';
const klem = x => Math.max(0, Math.min(1, x));
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40, ls = 2) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="${ls}" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).
const tag = (x, y, tekst, kleur, op = 1, grootte = 30) => { const w = tekst.length * grootte * 0.62 + 28;
  return `<g opacity="${op}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - grootte * 0.95).toFixed(1)}" width="${w.toFixed(1)}" height="${(grootte * 1.35).toFixed(1)}" rx="10" fill="${VLAK}" stroke="${I}" stroke-width="4"/>${label(x, y, tekst, kleur, 1, grootte)}</g>`; };
const f1 = x => (+x).toFixed(1);
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const glinster = (x, y, r, q) => { if (q <= 0) return ''; const k = r * Math.min(1, q), d = `M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z`;
  return `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round" opacity="${Math.min(1, q * 2).toFixed(3)}"/>`; };
const stempel = (x, y, tekst, q, hoek = -9, gr = 48) => { if (q <= 0) return ''; const sc = 1 + 0.7 * (1 - klem(q)), w = tekst.length * gr * 0.62 + 54;
  return `<g transform="translate(${x} ${y}) rotate(${hoek}) scale(${sc.toFixed(3)})" opacity="${Math.min(1, q * 2.5).toFixed(3)}">`
    + `<rect x="${f1(-w / 2)}" y="${f1(-gr - 0)}" width="${f1(w)}" height="${f1(gr * 1.8)}" rx="10" fill="${VLAK}" fill-opacity="0.94" stroke="${ROOD}" stroke-width="9"/>`
    + label(0, f1(gr * 0.3), tekst, ROOD, 1, gr) + `</g>`; };

// ---------------------------------------------------------------- krijt
// Krijttekst die letter voor letter verschijnt (q 0..1)
const krijt = (x, y, tekst, q, kleur = KRIJT, gr = 80, ls = 6) => { const n = Math.round(tekst.length * klem(q)); if (n <= 0) return '';
  return label(x, y, tekst.slice(0, n).padEnd(tekst.length, ' ').replace(/ /g, ' '), kleur, 0.94, gr, ls); };
// Een krijtlijn die getekend wordt (q 0..1) langs punten
const krijtlijn = (pts, q, kleur = KRIJT, w = 12) => { if (q <= 0) return ''; let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return `<path d="M ${pts.map(p => `${f1(p[0])} ${f1(p[1])}`).join(' L ')}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.92" stroke-dasharray="${f1(L)} ${f1(L)}" stroke-dashoffset="${f1(L * (1 - klem(q)))}"/>`; };
// De chi: een grote X van twee krijtstrepen (de rechte streep iets gebogen, zoals met de hand)
const chi = (x, y, r, q, kleur = KRIJTG, w = 18) => krijtlijn([[x - r, y - r], [x + r, y + r]], q * 2, kleur, w) + krijtlijn([[x + r, y - r], [x - r, y + r]], q * 2 - 1, kleur, w);
const omcirkel = (x, y, rx, ry, q, kleur = KRIJTG) => { if (q <= 0) return ''; const L = Math.PI * (rx + ry);
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${kleur}" stroke-width="8" stroke-opacity="0.92" stroke-dasharray="${f1(L)} ${f1(L)}" stroke-dashoffset="${f1(L * (1 - klem(q)))}" transform="rotate(-4 ${x} ${y})"/>`; };
const krijtpijl = (x1, y1, x2, y2, q, kleur = KRIJT) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 26;
  return krijtlijn([[x1, y1], [x2, y2]], q * 1.3, kleur, 9) + krijtlijn([[x2 - k * Math.cos(a - 0.5), y2 - k * Math.sin(a - 0.5)], [x2, y2], [x2 - k * Math.cos(a + 0.5), y2 - k * Math.sin(a + 0.5)]], q * 1.3 - 0.3, kleur, 9); };

// ---------------------------------------------------------------- scènes (het bord: x 140–940, y 670–1000)
// 1 · haak: XMAS op het bord; "takes Christ out?" wordt doorgestreept
const haak = h => { const tn = h.op('doesn', 0.4), tc = h.op('Christmas', 1.6);
  return krijt(540, 860, 'XMAS', klem(h.t / 0.5), KRIJT, 150, 14) + omcirkel(372, 812, 82, 78, klem((h.t - tc) / 0.5))
    + krijt(540, 935, 'CROSSED OUT?', klem((h.t - 0.4) / 0.6), KRIJTR, 40, 4) + krijtlijn([[380, 923], [700, 923]], (h.t - tn - 0.3) / 0.3, KRIJTR, 8)
    + stempel(840, 720, 'NO!', klem((h.t - tn) / 0.3), 8, 44); };
// 3 · het is de Griekse letter chi
const letter = h => { const tc = h.op('chi', 1.0);
  return chi(400, 840, 110, klem((h.t - 0.1) / 0.7)) + krijt(720, 830, 'CHI', klem((h.t - tc) / 0.3), KRIJTG, 110, 10) + krijt(720, 930, 'GREEK LETTER', klem((h.t - h.op('Greek', 0.6)) / 0.5), KRIJT, 36, 3); };
// 4 · chi is de eerste letter van Christos
const christos = h => { const tc = h.op('Christos', 2.4), tf = h.op('first', 0.6);
  return chi(250, 800, 60, klem((h.t - 0.1) / 0.4)) + krijtpijl(330, 820, 420, 860, klem((h.t - tf) / 0.4))
    + krijt(640, 885, 'CHRISTOS', klem((h.t - tf - 0.2) / 0.8), KRIJT, 84, 6) + omcirkel(475, 860, 70, 56, klem((h.t - tf - 0.6) / 0.5))
    + krijt(640, 945, '= CHRIST', klem((h.t - tc) / 0.4), KRIJTG, 40, 4); };
// 6 · al ongeveer duizend jaar: een tijdlijn met X'jes
const tijdlijn = h => { const u = klem((h.t - 0.3) / 2.2), tt = h.op('thousand', 2.6);
  let g = krijtlijn([[200, 880], [880, 880]], u * 1.2, KRIJT, 10) + krijtpijl(820, 880, 890, 880, u);
  for (let i = 0; i < 6; i++) { const q = klem(u * 6 - i); if (q > 0) g += chi(240 + i * 120, 820, 22, q, KRIJTG, 9); }
  g += krijt(250, 938, 'ABOUT 1000', klem((h.t - 0.3) / 0.6), KRIJT, 30, 2) + krijt(830, 938, 'TODAY', klem((h.t - 1.4) / 0.4), KRIJT, 30, 2);
  return g + krijt(540, 760, '~1,000 YEARS', klem((h.t - tt) / 0.4), KRIJTG, 54, 5); };
// 7 · een oude kroniek: Kerstmis geschreven met een X en een P
const kroniek = h => { const tx = h.op('X', 2.4), tp = h.op('P', 2.8);
  let g = `<path d="M 230 700 Q 540 680 850 700 L 840 990 Q 540 975 240 990 Z" fill="${PERK}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>`;
  g += `<path d="M 230 700 Q 200 720 214 744 Q 228 760 246 744 M 850 700 Q 880 720 866 744 Q 852 760 834 744" fill="${PERKD}" stroke="${I}" stroke-width="6"/>`;
  for (let i = 0; i < 4; i++) g += `<path d="M 290 ${760 + i * 26} L ${f1(770 - (i % 2) * 90)} ${760 + i * 26}" stroke="${PERKD}" stroke-width="7" stroke-linecap="round"/>`;
  g += `<text x="540" y="930" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="76" fill="#5A3A1E" letter-spacing="4">Xpes mæsse</text>`;
  g += omcirkel(326, 906, 34, 40, klem((h.t - tx) / 0.3), ROOD) + omcirkel(372, 914, 30, 42, klem((h.t - tp) / 0.3), ROOD);
  return sch(540, 840, pop(h, 0, 0.35), g) + tag(200, 1062, '1021', I, zicht(h, h.op('1021', 1.0), 0.2), 30) + tag(800, 1062, "CHRIST'S MASS", ROOD, zicht(h, tp + 0.3, 0.2), 24); };
// 8 · ook "Xtian" voor Christian
const xtian = h => { const tc = h.op('Christian', 1.4);
  return krijt(540, 830, 'XTIAN', klem((h.t - 0.1) / 0.6), KRIJT, 120, 12) + chi(330, 790, 46, klem((h.t - 0.1) / 0.3), KRIJTG, 12)
    + krijt(540, 935, '= CHRISTIAN', klem((h.t - tc) / 0.6), KRIJTG, 54, 5); };
// 10 · ze denken dat de X Christus doorstreept: een misverstand
const misverstand = h => { const tm = h.op('misunderstanding', 2.0);
  return krijt(540, 860, 'CHRIST', klem((h.t - 0.05) / 0.5), KRIJT, 120, 12) + krijtlijn([[300, 760], [780, 900]], (h.t - h.op('crosses', 0.6)) / 0.3, KRIJTR, 14)
    + krijtlijn([[780, 760], [300, 900]], (h.t - h.op('crosses', 0.6) - 0.2) / 0.3, KRIJTR, 14)
    + stempel(560, 940, 'MISUNDERSTANDING', klem((h.t - tm) / 0.3), -6, 40); };
// 12 · slot: XMAS = CHRIST·MAS, de X licht op
const slot = h => { const tg = h.op('Greek', 2.4), q = klem((h.t - tg) / 0.4);
  return krijt(540, 820, 'XMAS', 1, KRIJT, 130, 12) + omcirkel(390, 776, 70, 66, klem((h.t - 0.2) / 0.5))
    + krijt(540, 935, 'X = CHRIST, IN GREEK', klem((h.t - 0.6) / 1.0), KRIJTG, 40, 3) + glinster(300, 720, 26, q) + glinster(800, 720, 20, q); };

module.exports = {
  kerstDecor: true,   // Andries za 19 dec 2026: kerstversiering in de achtergrond tot en met 2e kerstdag
  code: 'YS64',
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
  map: '2026-12-18-YS64-xmas',
  nummer: 'No. 64',
  onderwerp: 'XMAS',
  pakket: {
    dag: 'vrijdag 18 december 2026', tijd: '20:00',
    gelezen: 'za 5 dec 2026',
    titel: 'Why do we write "Xmas"?',
    intro: 'The X in Xmas does not cross Christ out. It is the Greek letter chi, the first letter of Christ\'s name in Greek, Christos. In English, X and XP have been used as abbreviations for Christ for about a thousand years: an Old English chronicle entry for the year 1021 writes Christmas as "Xpes mæsse", Christ\'s mass. People also wrote "Xtian" for Christian. The idea that Xmas takes Christ out of Christmas is a misunderstanding.',
    feiten: ['"The X in Xmas stands for the Greek chi, the first letter of Christ\'s name when spelled in Greek" (Cambridge Dictionary blog, 2011)',
      '"X represents the Greek letter chi, the initial letter in the word Χριστός (Chrīstos)" (Dictionary.com, 2018)',
      '"X and XP have been used as abbreviations for "Christ" for about a thousand years" (Cambridge Dictionary blog, 2011)',
      '"Christmas" is written as Xpes mæsse (Christ\'s mass) in an Old English entry for the year 1021. (Grammarphobia)',
      'Cambridge lists "Xtian, Christian"; Dictionary.com: "the dignified terms Xpian and Xtian have been used in place of the word Christian"',
      '"The abbreviation Xmas is not an attempt to remove the Christ from Christmas." (Wordorigins.org, 2023)'],
    bronnen: [['Cambridge Dictionary blog, Hugh Rawson, "Merry Xmas" (December 19, 2011)', 'https://dictionaryblog.cambridge.org/2011/12/19/merry-xmas/'],
      ['Grammarphobia, "Who put the \'X\' in \'Xmas\'?" (2006, updated 2023)', 'https://www.grammarphobia.com/blog/2006/12/xmas.html'],
      ['Wordorigins.org, David Wilton, "Christmas / Xmas" (December 18, 2023)', 'https://www.wordorigins.org/big-list-entries/christmas-xmas'],
      ['Dictionary.com, on Xmas and the christogram (December 16, 2018)', 'https://www.dictionary.com/articles/xmas-christogram']],
    hashtags: '#Shorts #Xmas #Christmas #words',
    tags: 'xmas, why do we write xmas, christmas, chi, greek letter, christos, word history, etymology, christmas facts, language, why things are the way they are, shorts',
    md: [['Cambridge Dictionary blog, Hugh Rawson, "Merry Xmas" (19 dec 2011; gelezen 5 dec 2026)', 'https://dictionaryblog.cambridge.org/2011/12/19/merry-xmas/',
      ['"The X in Xmas stands for the Greek chi, the first letter of Christ\'s name when spelled in Greek". Daarom: "It\'s the Greek letter chi" en "the first letter of Christ\'s name in Greek".',
        '"X and XP have been used as abbreviations for "Christ" for about a thousand years". Daarom: "for about a thousand years".',
        'Noemt "Xtian, Christian".',
        '"But this is a misapprehension, the result of not knowing the origin of the abbreviation." (over het idee dat Christus eruit gehaald wordt)',
        'Geeft voor "Xmas" zelf 1755 (OED); andere bronnen noemen andere jaren, daarom geen jaartal voor "Xmas".']],
      ['Grammarphobia, "Who put the \'X\' in \'Xmas\'?" (26 dec 2006, bijgewerkt 9 mrt 2023; gelezen 5 dec 2026)', 'https://www.grammarphobia.com/blog/2006/12/xmas.html',
      ['"“Christmas” is written as Xpes mæsse (Christ\'s mass) in an Old English entry for the year 1021". Daarom: "An old chronicle entry for 1021 spells Christmas with an X and a P."',
        'Zegt ook "for ten centuries".']],
      ['Wordorigins.org, David Wilton (18 dec 2023; gelezen 5 dec 2026)', 'https://www.wordorigins.org/big-list-entries/christmas-xmas',
      ['"The abbreviation Xmas is not an attempt to remove the Christ from Christmas." Daarom: "That\'s a misunderstanding!"',
        'Noemt het jaar 1101, "to xpes mæssan", en een citaat voor Xmas uit 1721 (niet in de video).']],
      ['Dictionary.com (16 dec 2018; gelezen 5 dec 2026)', 'https://www.dictionary.com/articles/xmas-christogram',
      ['"X represents the Greek letter chi, the initial letter in the word Χριστός (Chrīstos)". Daarom: "Christos".',
        '"the dignified terms Xpian and Xtian have been used in place of the word Christian". Daarom: "People also wrote X-tian for Christian."']]],
    niet: '- Niet gezegd: een jaartal voor het eerste "Xmas" (de bronnen verschillen: 1721, 1755, midden 1500); dat de X het kruis is; dat chi op onze X "lijkt" (geen bron; het beeld laat de chi als getekende X zien). "Christos" staat in Latijnse letters op het bord. Bord, krijt, kroniek, decor en figuren zijn eigen tekenwerk; de kroniek is geen afbeelding van het echte handschrift.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'klas', duur: 1.0, stem: "Xmas doesn't take Christ out of Christmas!", stemStart: 0.05, bron: WO, bronStart: 'Christ', bronY: 1128, camera: { zoom: [1, 1.06], stoot: [0.15, 'doesn'] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['doesn', 'klap', 0.45], ['Christmas', 'tik', 0.4]],
      teken: h => haak(h) + h.kin('Not crossed *out*!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'klas', shot: 'dichtbij', duur: 1.0, stem: "Then what's the X?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin("What's the *X*?", { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 1.0, stem: "It's the Greek letter chi.", in: 'zweep', bron: CAM, bronStart: 'Greek', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['chi'] }, geluid: [[0.2, 'whoosh', 0.4], ['chi', 'ding', 0.55]],
      teken: h => letter(h) + h.kin('The Greek *chi*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 1.0, stem: "Chi is the first letter of Christ's name in Greek: Christos.", bron: DC, bronStart: 'first', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['first', 'tik', 0.45], ['Christos', 'pop', 0.5]],
      teken: h => christos(h) + h.kin('*Christos*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'klas', shot: 'dichtbij', duur: 1.0, stem: 'So X means Christ?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('X means *Christ*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 1.0, stem: 'Yes! In English, X has stood for Christ for about a thousand years.', in: 'zweep', bron: CAM, bronStart: 'thousand', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['English', 'tik', 0.4], ['thousand', 'boem', 0.55]],
      teken: h => tijdlijn(h) + h.kin('For *1,000* years!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 1.0, stem: 'An old chronicle entry for 1021 spells Christmas with an X and a P!', bron: GP, bronStart: 'chronicle', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [[0.1, 'whoosh', 0.35], ['X', 'pop', 0.5], ['P', 'pop', 0.5]],
      teken: h => kroniek(h) + h.kin('With an *X* and a *P*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 1.0, stem: 'People also wrote X-tian for Christian.', bron: DC, bronStart: 'Christian', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.1, 'tik', 0.4], ['Christian', 'ding', 0.5]],
      teken: h => xtian(h) + h.kin('*Xtian*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'klas', shot: 'dichtbij', duur: 1.0, stem: 'Then why do people get upset?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why *upset*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 1.0, stem: "They think the X crosses Christ out. That's a misunderstanding!", in: 'zweep', bron: CAM, bronStart: 'misunderstanding', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['misunderstanding'] }, geluid: [[0.2, 'whoosh', 0.4], ['crosses', 'klap', 0.45], ['misunderstanding', 'boem', 0.55]],
      teken: h => misverstand(h) + h.kin('A *misunderstanding*!', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'klas', shot: 'dichtbij', duur: 1.0, stem: 'So Xmas is fine?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Xmas is *fine*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 1.0, stem: 'Totally! Xmas still has Christ in it. Just in Greek!', in: 'zweep', bron: CAM, bronStart: 'Greek', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['Greek', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Christ, in *Greek*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
};
