// YS67 — Why do we send Christmas cards? (kerstweek, ma 21 dec 2026)
// Gedeelde instellingen, besluiten en tekenregels: teksten/shorts/_kerst.cjs. Decors bureau en kerstkamer.
// Bronnen (uitgezocht zo 6 dec 2026, zinnen nagelezen op de pagina's): V&A ("The first Christmas card"); AP (2020);
// Library of Congress (2019); The Postal Museum.
// Niet gezegd: "de eerste groet ooit" (wel: de eerste bekende commerciële kerstkaart); een vast aantal bewaarde exemplaren
// (AP: "fewer than 30"; anderen 21); dat het ontwerp van de kaart in beeld komt (eigen tekening, geen afbeelding van het origineel).
const K = require('./_kerst.cjs');
const { I, ROOD, GROEN, BLAUW, GEEL, GOUD, PAPIER, DEN, klem, f1, pop, zicht, sch, label, tag, band, bonk, glinster, kruis, brief, munt, boompje, hart } = K;
const VA = 'V&A', AP = 'AP', LOC = 'Library of Congress', PM = 'The Postal Museum';

// een kerstkaartje: rechthoek met een boompje en een rand
const kaartje = (x, y, s = 1, rot = 0, inhoud = null) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})"><rect x="-74" y="-96" width="148" height="192" rx="8" fill="#000" opacity="0.15" transform="translate(6 8)"/><rect x="-74" y="-96" width="148" height="192" rx="8" fill="${PAPIER}" stroke="${I}" stroke-width="6"/><rect x="-60" y="-82" width="120" height="164" rx="4" fill="none" stroke="${ROOD}" stroke-width="5"/>`
  + (inhoud === null ? `<g transform="translate(0 -60) scale(0.36)">${boompje(0, 0, 1, { ballen: true })}</g><path d="M -36 70 L 36 70" stroke="${GROEN}" stroke-width="6" stroke-linecap="round"/>` : inhoud) + `</g>`;
const stapel = (x, y, n, rot = 6) => Array.from({ length: n }, (_, i) => brief(x + Math.sin(i * 2.3) * 14, y - i * 26, 1, Math.sin(i * 1.7) * rot)).join('');
const glas = (x, y, s = 1) => `<path d="M ${f1(x - 18 * s)} ${f1(y - 40 * s)} L ${f1(x + 18 * s)} ${f1(y - 40 * s)} Q ${f1(x + 20 * s)} ${f1(y - 6 * s)} ${f1(x)} ${f1(y)} Q ${f1(x - 20 * s)} ${f1(y - 6 * s)} ${f1(x - 18 * s)} ${f1(y - 40 * s)} Z" fill="#FFFFFF" fill-opacity="0.7" stroke="${I}" stroke-width="${f1(5 * s)}"/><path d="M ${f1(x - 15 * s)} ${f1(y - 24 * s)} L ${f1(x + 15 * s)} ${f1(y - 24 * s)} Q ${f1(x + 14 * s)} ${f1(y - 6 * s)} ${f1(x)} ${f1(y - 3 * s)} Q ${f1(x - 14 * s)} ${f1(y - 6 * s)} ${f1(x - 15 * s)} ${f1(y - 24 * s)} Z" fill="#8E1B3A"/><path d="M ${f1(x)} ${f1(y)} L ${f1(x)} ${f1(y + 26 * s)} M ${f1(x - 14 * s)} ${f1(y + 26 * s)} L ${f1(x + 14 * s)} ${f1(y + 26 * s)}" stroke="${I}" stroke-width="${f1(5 * s)}" stroke-linecap="round"/>`;
const poppetje = (x, y, s, kleur) => `<circle cx="${f1(x)}" cy="${f1(y - 70 * s)}" r="${f1(22 * s)}" fill="#F2D2B0" stroke="${I}" stroke-width="${f1(5 * s)}"/><path d="M ${f1(x - 30 * s)} ${f1(y)} Q ${f1(x - 30 * s)} ${f1(y - 44 * s)} ${f1(x)} ${f1(y - 46 * s)} Q ${f1(x + 30 * s)} ${f1(y - 44 * s)} ${f1(x + 30 * s)} ${f1(y)} Z" fill="${kleur}" stroke="${I}" stroke-width="${f1(5 * s)}"/>`;

// 1 · haak: kaartjes vliegen het bord op
const haak = h => [0, 1, 2].map(i => { const q = pop(h, 0.05 + i * 0.18, 0.35); return sch(380 + i * 160, 840, q, kaartje(380 + i * 160, 840 - 10 * Math.sin(h.t * 2 + i), 0.95, -8 + i * 8)); }).join('') + tag(820, 700, 'CARDS?', ROOD, zicht(h, h.op('cards', 0.8), 0.2), 28);
// 2 · één drukke man met te veel post
const veelPost = h => { const n = Math.min(8, Math.floor(klem((h.t - 0.2) / 1.6) * 9)); return stapel(400, 960, n) + stapel(640, 960, Math.max(0, n - 2), 9) + bonk(760, 760, klem((h.t - h.op('much', 1.4)) / 0.4), 50) + tag(820, 700, 'TOO MUCH MAIL', ROOD, zicht(h, h.op('much', 1.4), 0.2), 26); };
// 4 · 1843: stapels onbeantwoorde brieven
const stapels = h => { const q = klem((h.t - 0.2) / 1.2);
  let g = `<rect x="200" y="930" width="680" height="30" rx="6" fill="#8A5A34" stroke="${I}" stroke-width="6"/>`;
  g += stapel(320, 900, Math.round(2 + 5 * q)) + stapel(520, 900, Math.round(1 + 6 * q)) + stapel(720, 900, Math.round(2 + 4 * q));
  return g + tag(300, 700, '1843', I, zicht(h, h.op('1843', 0.3), 0.2), 30) + tag(780, 700, 'UNANSWERED', ROOD, zicht(h, h.op('answered', 2.0), 0.2), 26); };
// 5 · een vriend tekent één kaart, die duizend keer gedrukt wordt
const duizend = h => { const tk = h.op('print', 1.8), u = klem((h.t - tk) / 0.8);
  let g = '';
  for (let i = 5; i >= 1; i--) g += u > i / 6 ? kaartje(420 + i * 70 * u, 840 + i * 6 * u, 0.85, i * 5 * u) : '';
  g += sch(420, 840, pop(h, h.op('drew', 0.8), 0.3), kaartje(420, 840, 0.85, 0));
  return g + tag(300, 700, 'ARTIST FRIEND', I, zicht(h, h.op('artist', 0.6), 0.2), 24) + tag(780, 700, 'x 1,000', ROOD, zicht(h, h.op('thousand', 2.4), 0.2), 32); };
// 7 · op de kaart drinken ook kinderen wijn
const wijn = h => { const tw = h.op('wine', 2.0);
  let g = `<rect x="260" y="700" width="560" height="280" rx="10" fill="${PAPIER}" stroke="${I}" stroke-width="7"/><rect x="276" y="716" width="528" height="248" rx="6" fill="none" stroke="${ROOD}" stroke-width="5"/>`;
  g += `<rect x="300" y="900" width="480" height="20" rx="6" fill="#8A5A34" stroke="${I}" stroke-width="5"/>`;
  g += poppetje(380, 900, 1, BLAUW) + poppetje(700, 900, 1, GROEN) + poppetje(540, 900, 0.7, ROOD);
  g += glas(430, 850, 0.8) + glas(650, 850, 0.8) + sch(580, 860, pop(h, tw, 0.3), glas(580, 862, 0.6));
  return g + bonk(600, 800, klem((h.t - tw) / 0.4), 40) + tag(820, 1062, 'CHILDREN + WINE', ROOD, zicht(h, tw, 0.2), 24); };
// 8 · niet iedereen was blij
const boos = h => { const q = pop(h, 0.2, 0.3);
  let g = `<g transform="translate(540 840) scale(0.8) translate(-540 -840)">${wijn({ ...h, t: 9, op: () => 0 }).replace(/<g opacity="[^"]*"><rect[^]*$/, '')}</g>`;
  g += sch(540, 840, q, `<rect x="370" y="780" width="340" height="120" rx="14" fill="#FFFFFF" fill-opacity="0.92" stroke="${ROOD}" stroke-width="12" transform="rotate(-8 540 840)"/>` + `<text x="540" y="870" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="64" fill="${ROOD}" transform="rotate(-8 540 840)">NOT OK!</text>`);
  return g + tag(540, 1062, 'TEMPERANCE SOCIETY', I, zicht(h, h.op('happy', 1.0), 0.2), 24); };
// 10 · post was net goedkoop: een penny per brief sinds 1840
const penny = h => { const tp = h.op('penny', 2.4);
  let g = sch(380, 840, pop(h, h.op('Mail', 0.2), 0.3), brief(380, 840, 1.8, -4));
  g += sch(700, 840, pop(h, tp, 0.3), munt(700, 840, 70) + label(700, 862, '1d', I, 1, 56));
  return g + tag(270, 1062, 'SINCE 1840', I, zicht(h, h.op('1840', 1.4), 0.2), 28) + tag(820, 1062, 'ONE PENNY', '#B8891C', zicht(h, tp, 0.2), 28); };
// 11 · de eerste kaart is zeldzaam: minder dan dertig over
const zeldzaam = h => { const tf = h.op('thirty', 2.0);
  let g = `<rect x="390" y="700" width="300" height="280" rx="10" fill="#DDEFF5" fill-opacity="0.7" stroke="${I}" stroke-width="7"/><path d="M 420 730 L 480 700 M 420 790 L 540 720" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`;
  g += kaartje(540, 850, 0.9, 0) + `<rect x="370" y="970" width="340" height="24" rx="6" fill="#8A5A34" stroke="${I}" stroke-width="6"/>`;
  return g + glinster(720, 760, 26, klem((h.t - 0.6) / 0.3)) + glinster(360, 800, 18, klem((h.t - 0.9) / 0.3)) + tag(830, 1062, 'FEWER THAN 30 LEFT', ROOD, zicht(h, tf, 0.2), 24); };
// 12 · slot
const slot = h => [0, 1, 2, 3].map(i => { const q = pop(h, 0.1 + i * 0.12, 0.35); return sch(300 + i * 160, 840, q, kaartje(300 + i * 160, 840 - 8 * Math.sin(h.t * 2 + i), 0.85, -10 + i * 7)); }).join('') + glinster(860, 760, 24, klem((h.t - h.op('mail', 2.4)) / 0.3));

module.exports = {
  kerstDecor: true,   // Andries za 19 dec 2026: kerstversiering in de achtergrond tot en met 2e kerstdag
  ...K.basis('YS67', '2026-12-21-YS67-kerstkaarten', 'No. 67', 'CHRISTMAS CARDS'),
  pakket: {
    dag: 'maandag 21 december 2026', tijd: '20:00',
    gelezen: 'zo 6 dec 2026',
    titel: 'Why do we send Christmas cards?',
    intro: 'In 1843, Henry Cole had a pile of unanswered mail. His solution: his friend, the artist John Callcott Horsley, illustrated one Christmas card, and a thousand copies were printed, to be personalised with a handwritten greeting. Not everyone liked it: the picture showed children drinking wine with the adults, and the temperance movement was not pleased. Sending mail had become easy and cheap with the penny post of 1840. Today, fewer than 30 of those first cards are believed to survive.',
    feiten: ['"with unanswered mail piling up, a timesaving solution was needed" (V&A)',
      '"Our founding director, Henry Cole, sent the first Christmas card in 1843." and "Henry turned to his friend, artist John Callcott Horsley to illustrate his idea." (V&A)',
      '"printing a thousand copies that could be personalised with a hand-written greeting." (V&A)',
      'The picture: "they had children toasting with a glass of wine along with the adults." "That didn\'t sit well at the time with the puritanical Temperance Society" (AP)',
      '"With the adoption of the universal penny post system in 1840 this custom became easier to do by post." (The Postal Museum)',
      '"Only 1,000 copies were printed and sold for a shilling apiece" and "experts believe fewer than 30 have survived" (AP)'],
    bronnen: [['V&A, "The first Christmas card"', 'https://www.vam.ac.uk/articles/the-first-christmas-card'],
      ['AP, William J. Kole, "Cheers, or not: Scandalous 1st Christmas card up for sale" (December 3, 2020)', 'https://www.news4jax.com/news/weird-news/2020/12/03/cheers-or-not-scandalous-1st-christmas-card-up-for-sale/'],
      ['Library of Congress, Neely Tucker, "Dear Whoever You Are: Here\'s the First Christmas Card" (December 17, 2019)', 'https://blogs.loc.gov/loc/2019/12/dear-whoever-you-are-heres-the-first-christmas-card/'],
      ['The Postal Museum, "Christmas through the Post" (Google Arts & Culture)', 'https://artsandculture.google.com/story/vwWRgRRsWhIA8A']],
    hashtags: '#Shorts #christmas #christmascards #history',
    tags: 'why do we send christmas cards, christmas cards, first christmas card, henry cole, 1843, penny post, christmas history, christmas traditions, why things are the way they are, shorts',
    md: [['V&A, "The first Christmas card" (gelezen 6 dec 2026)', 'https://www.vam.ac.uk/articles/the-first-christmas-card',
      ['"with unanswered mail piling up, a timesaving solution was needed" en "Henry Cole, sent the first Christmas card in 1843." Daarom: "In 1843, Henry Cole had piles of letters he hadn\'t answered."',
        '"Henry turned to his friend, artist John Callcott Horsley to illustrate his idea." en "printing a thousand copies". Daarom: "his artist friend drew one card he could print a thousand times".']],
      ['AP, William J. Kole (3 dec 2020; gelezen 6 dec 2026)', 'https://www.news4jax.com/news/weird-news/2020/12/03/cheers-or-not-scandalous-1st-christmas-card-up-for-sale/',
      ['"they had children toasting with a glass of wine along with the adults." en "That didn\'t sit well at the time with the puritanical Temperance Society". Daarom: "It showed children drinking wine with the adults." / "Some people were not happy about that!"',
        '"experts believe fewer than 30 have survived". Daarom: "fewer than thirty are left".']],
      ['Library of Congress, Neely Tucker (17 dec 2019; gelezen 6 dec 2026)', 'https://blogs.loc.gov/loc/2019/12/dear-whoever-you-are-heres-the-first-christmas-card/',
      ['"Henry Cole, the British civil servant and patron of the arts who, in 1843, created the commercial Christmas card." Daarom geen "eerste groet ooit".']],
      ['The Postal Museum, "Christmas through the Post" (gelezen 6 dec 2026)', 'https://artsandculture.google.com/story/vwWRgRRsWhIA8A',
      ['"With the adoption of the universal penny post system in 1840 this custom became easier to do by post." Daarom: "Since 1840, a letter cost only a penny!" (de uniforme penny post).']]],
    niet: '- Niet gezegd: dat dit de eerste groet ooit was; een vast aantal bewaarde exemplaren (AP: "fewer than 30"; andere berichten: 21). De kaart in beeld is een eigen tekening, geen afbeelding van het origineel. Brieven, kaartjes, glazen, poppetjes, munt, vitrine, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'kerstkamer', duur: 1.0, stem: 'Why do we send Christmas cards?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['cards', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('Why Christmas *cards*?', { y: 300, g: 104, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'Because one busy man had too much mail!', in: 'zweep', bron: VA, bronStart: 'busy', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['much'] }, geluid: [[0.1, 'whoosh', 0.35], ['busy', 'pop', 0.45], ['much', 'boem', 0.55]],
      teken: h => veelPost(h) + h.kin('Too much *mail*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'bureau', shot: 'dichtbij', duur: 1.0, stem: 'Too much mail?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Too much *mail*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: "In 1843, Henry Cole had piles of letters he hadn't answered.", in: 'zweep', bron: VA, bronStart: '1843', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['1843', 'tik', 0.45], ['piles', 'pop', 0.5]],
      teken: h => stapels(h) + h.kin('*Piles* of letters.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'So his artist friend drew one card he could print a thousand times!', bron: VA, bronStart: 'artist', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['thousand'] }, geluid: [['drew', 'pop', 0.45], ['print', 'whoosh', 0.4], ['thousand', 'boem', 0.55]],
      teken: h => duizend(h) + h.kin('One card, *1,000* times!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'bureau', shot: 'dichtbij', duur: 1.0, stem: 'Did everyone love it?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Everyone *loved* it?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'Not everyone! It showed children drinking wine with the adults.', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: AP, bronStart: 'children', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['wine'] }, geluid: [[0.2, 'whoosh', 0.4], ['children', 'tik', 0.45], ['wine', 'boem', 0.55]],
      teken: h => wijn(h) + h.kin('Children with *wine*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'Some people were not happy about that!', bron: AP, bronStart: 'happy', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['not', 'boem', 0.5]],
      teken: h => boos(h) + h.kin('*Not* happy!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'bureau', shot: 'dichtbij', duur: 1.0, stem: 'So why did it catch on?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why did it *catch on*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'Mail had just become cheap. Since 1840, a letter cost only a penny!', in: 'zweep', bron: PM, bronStart: 'Mail', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['penny'] }, geluid: [[0.2, 'whoosh', 0.4], ['1840', 'tik', 0.45], ['penny', 'ding', 0.55]],
      teken: h => penny(h) + h.kin('Just one *penny*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'Today that first card is so rare, fewer than thirty are left!', pose: { antwoord: 'verbaasd' }, bron: AP, bronStart: 'rare', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['thirty'] }, geluid: [['rare', 'pop', 0.45], ['thirty', 'boem', 0.55]],
      teken: h => zeldzaam(h) + h.kin('Fewer than *30* left!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'So we send cards because one busy man had too much mail!', in: 'zweep', bron: VA, bronStart: 'busy', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['mail', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Too much *mail*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
};
