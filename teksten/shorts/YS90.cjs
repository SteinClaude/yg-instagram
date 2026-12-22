// YS90 — Why are pool tables green?
// Format A "Waarom is dit zo?" (MANON-7): eerste beeld = een groene pooltafel groot, de vraag erboven.
// Outfit: verrekijker (het Vraagteken) en feesthoed (Peertje).
// Bronnen (gelezen di 22 dec 2026 via hulpagent): Billiard and Snooker Heritage Collection (Norman Clare, "Origins of
// Billiards", juni 1982; en "Billiard Cloth"); 1911 Encyclopaedia Britannica, "Billiards" (via Wikisource);
// "History Of Billiards" naar Mike Shamos (The Billiard Shop).
// Voorzichtig: groen = gras is de gangbare verklaring, geen vastgesteld feit ("Billiard Cloth" noemt ook de groene
// mantels van koetsiers). Daarom "the usual answer" en "not everyone agrees".
// Niet gezegd: land of eeuw van ontstaan, kruisvaarders, Ierland; hoepels (niet letterlijk nagelezen).
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const opener = require('./opener-a.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, pop, zicht, sch, ellD } = DS;
const { lucht, gras, kamer, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID2, HUID3 } = V;
const BSHC = 'Billiard & Snooker Heritage Coll.', EB = 'Encyclopaedia Britannica 1911';
const LAKEN = '#2E8A4E', LAKEND = '#1E6A38', GRAS = '#6FAE4E', GRASD = '#4E8A36';

// ---------------------------------------------------------------- onderdelen
const bal = (x, y, r, kleur, nr = null) => cel(ellD(x, y, r, r), x, y, kleur, DS.donker(kleur), Math.max(4, r * 0.12))
  + (nr != null ? `<circle cx="${f1(x - r * 0.1)}" cy="${f1(y - r * 0.1)}" r="${f1(r * 0.42)}" fill="${WIT}"/><text x="${f1(x - r * 0.1)}" y="${f1(y + r * 0.08)}" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="${f1(r * 0.5)}" fill="${I}">${nr}</text>` : '')
  + glans(`M ${f1(x - r * 0.55)} ${f1(y - r * 0.3)} Q ${f1(x - r * 0.4)} ${f1(y - r * 0.65)} ${f1(x)} ${f1(y - r * 0.7)}`, r * 0.12, 0.6);
const tafel = (x, y, w, d, t, { laken = LAKEN, ballen = true } = {}) => { let g = `<g transform="translate(${x} ${y})">`;
  g += `<path d="M ${f1(-w * 0.42)} ${f1(d * 0.5)} L ${f1(-w * 0.42)} ${f1(d * 0.5 + 180)} M ${f1(w * 0.42)} ${f1(d * 0.5)} L ${f1(w * 0.42)} ${f1(d * 0.5 + 180)}" stroke="${I}" stroke-width="44"/><path d="M ${f1(-w * 0.42)} ${f1(d * 0.5)} L ${f1(-w * 0.42)} ${f1(d * 0.5 + 180)} M ${f1(w * 0.42)} ${f1(d * 0.5)} L ${f1(w * 0.42)} ${f1(d * 0.5 + 180)}" stroke="${HOUTD}" stroke-width="30"/>`;
  g += cel(`M ${f1(-w / 2 - 40)} ${f1(-d / 2 - 40)} L ${f1(w / 2 + 40)} ${f1(-d / 2 - 40)} L ${f1(w / 2 + 40)} ${f1(d / 2 + 60)} L ${f1(-w / 2 - 40)} ${f1(d / 2 + 60)} Z`, 0, 10, '#8E5A2E', '#5E3A1A', 14);
  g += `<rect x="${f1(-w / 2)}" y="${f1(-d / 2)}" width="${w}" height="${d}" fill="${laken}" stroke="${I}" stroke-width="8"/>` + `<rect x="${f1(-w / 2 + 20)}" y="${f1(-d / 2 + 14)}" width="${w - 40}" height="${d - 28}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.12"/>`;
  for (const [px, py] of [[-1, -1], [0, -1], [1, -1], [-1, 1], [0, 1], [1, 1]]) g += `<circle cx="${f1(px * w / 2)}" cy="${f1(py * d / 2)}" r="${f1(Math.min(w, d) * 0.06)}" fill="${I}"/>`;
  if (ballen) { const r = Math.min(w, d) * 0.075; const kl = ['#F2C230', '#2E5AA8', ROOD, '#7A3AA8', '#E8702A', '#2E8A4E']; let k = 0;
    for (let rij = 0; rij < 3; rij++) for (let j = 0; j <= rij; j++) { g += bal(f1(w * 0.18 + rij * r * 1.75), f1((j - rij / 2) * r * 2.05), r, kl[k % 6], k + 1); k++; }
    g += bal(f1(-w * 0.25 + Math.sin(t * 2) * 6), 0, r, '#FBF7EC'); }
  return g + '</g>'; };
const keu = (x1, y1, x2, y2) => `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${I}" stroke-width="22" stroke-linecap="round"/><path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${HOUTL}" stroke-width="12" stroke-linecap="round"/>`;
const stok = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M 0 -200 L 0 40" stroke="${I}" stroke-width="20" stroke-linecap="round"/><path d="M 0 -200 L 0 40" stroke="${HOUTL}" stroke-width="10" stroke-linecap="round"/>` + cel('M -40 30 L 40 30 L 40 70 L -40 70 Z', 0, 50, HOUT, HOUTD, 8) + '</g>';
const gazon = t => lucht(t, { boven: '#8EC5E8', onder: '#F4ECD0' }) + `<path d="M -200 1100 Q 300 1040 700 1090 Q 1000 1120 1280 1080 L 1280 2200 L -200 2200 Z" fill="${GRAS}" stroke="${I}" stroke-width="8"/>`
  + gras(t, 1120, 1900, { kleur: GRASD }) + `<g transform="translate(980 1060)">` + cel('M -80 0 Q -120 -200 0 -280 Q 120 -200 80 0 Z', 0, -140, '#5E9454', '#3E7438', 10) + `<path d="M 0 0 L 0 60" stroke="${HOUTD}" stroke-width="24"/></g>`;
const speler = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'hogehoed', hoofdKleur: '#2A2A34', romp: '#5A3A6A', rompD: '#3E2848', knopen: true, kraag: true, been: '#E8E0D0', ...o });
const dame = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'geen', haarStijl: 'knot', haar: '#6B4226', jurk: true, romp: '#3A7A8A', rompD: '#28565F', wimpers: true, ...o });
const salon = t => kamer(t, { muur: '#6E3A3A', muurD: '#522A2A', vloer: HOUT, vloerY: 1640, raam: [800, 520, 200, 340], lucht: '#2E3A5A' })
  + `<g transform="translate(540 560)"><path d="M 0 -200 L 0 -20" stroke="${I}" stroke-width="6"/>` + cel('M -120 -20 L 120 -20 L 80 40 L -80 40 Z', 0, 10, GEEL, '#C99A20', 8) + `<ellipse cx="0" cy="200" rx="320" ry="160" fill="#FFE08A" opacity="0.18"/></g>`;

// ---------------------------------------------------------------- museumscènes
const schilderij = h => `<rect x="140" y="670" width="800" height="330" fill="#8EC5E8"/><rect x="140" y="860" width="800" height="140" fill="${GRAS}"/>` + bal(380, 900, 26, '#FBF7EC') + bal(470, 910, 26, ROOD) + stok(300, 920, -40);
const haak = h => sch(540, 835, pop(h, 0, 0.3), schilderij(h)) + tag(560, 730, 'ON THE GRASS', ROOD, zicht(h, h.op('grass', 0.8), 0.2), 30);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#6E3A3A"/>` + `<g transform="translate(540 870) scale(0.42) translate(-540 -870)">` + tafel(540, 870, 900, 420, h.t) + '</g>' + glinster(800, 740, 28, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · lang geleden: een spel op het gras, een beetje als croquet
const buiten = h => { const u = (h.t * 0.45) % 1;
  let g = gazon(h.t) + bal(f1(380 + 460 * h.zacht(u)), 1520, 36, ROOD) + bal(260, 1560, 36, '#FBF7EC') + bal(820, 1480, 36, '#2E5AA8');
  g += speler(220, 1700, 0.85, h.t, { kijk: 1, armL: 120, armR: 150, uitdr: 'denk' }) + stok(330, 1500, -30 + Math.sin(h.t * 3) * 8);
  g += dame(880, 1700, 0.85, h.t + 1, { kijk: -1, armL: 30, armR: 130, uitdr: 'lach', gebaar: 'klap' });
  return g + tag(540, 1260, 'A LAWN GAME', I, zicht(h, h.op('lawn', 0.4), 0.2), 44) + tag(540, 1350, 'LIKE CROQUET', ROOD, zicht(h, h.op('croquet', 0.6), 0.2), 36); };
// 2 · naar binnen, op tafelhoogte
const binnen = h => { const u = h.zacht(klem((h.t - 0.3) / 1.4));
  let g = salon(h.t) + `<g transform="translate(540 ${f1(1640 - 400 * u)}) scale(${(0.6 + 0.4 * u).toFixed(3)}) translate(-540 -1250)">` + tafel(540, 1250, 860, 400, h.t) + '</g>';
  g += `<path d="M 980 1600 L 980 ${f1(1600 - 360 * u)}" stroke="${GEEL}" stroke-width="12"/><path d="M 950 ${f1(1620 - 360 * u)} L 980 ${f1(1590 - 360 * u)} L 1010 ${f1(1620 - 360 * u)}" fill="none" stroke="${GEEL}" stroke-width="12"/>`;
  return g + tag(540, 840, 'INDOORS', I, zicht(h, h.op('indoors', 0.4), 0.2), 48) + tag(540, 930, 'TABLE HEIGHT', ROOD, zicht(h, h.op('table', 0.6), 0.2), 40); };
// 3 · de gangbare verklaring: het laken is groen, zoals het gras dat het verving
const laken = h => { const q = h.zacht(klem((h.t - 0.3) / 1.4));
  let g = salon(h.t) + tafel(540, 1300, 860, 400, h.t, { laken: q < 0.5 ? GRAS : LAKEN, ballen: true });
  // het gras schuift over de tafel en wordt laken
  g += `<g opacity="${(1 - q).toFixed(3)}"><rect x="110" y="1100" width="860" height="400" fill="${GRAS}"/>` + gras(h.t, 1110, 1490, { kleur: GRASD, n: 18, bloem: false }) + '</g>';
  g += speler(110, 1720, 0.7, h.t, { kijk: 1, armL: 20, armR: 150, uitdr: 'trots', gebaar: 'toon', praat: true });
  return g + tag(540, 880, 'GREEN LIKE GRASS', LAKEND, zicht(h, h.op('grass', 0.6), 0.2), 44); };
// 4 · niet iedereen is het eens; maar gras is het klassieke antwoord
const twijfel = h => salon(h.t) + tafel(540, 1300, 860, 400, h.t)
  + speler(110, 1720, 0.7, h.t, { kijk: 1, armL: 40, armR: 40, uitdr: 'denk', gebaar: 'schouders' }) + dame(980, 1720, 0.7, h.t + 1, { kijk: -1, armL: 20, armR: 140, uitdr: 'grijns', gebaar: 'wijs', praat: true })
  + ballon(260, 950, 'HMM...', klem((h.t - h.op('agree', 0.5)) / 0.3), [-40, 110]) + ballon(820, 950, 'GRASS!', klem((h.t - h.op('classic', 0.8)) / 0.3), [40, 110], LAKEND);

const VR = { acht: () => bal(0, 30, 44, '#24242A', 8), wit: () => bal(0, 30, 44, '#FBF7EC'), stok: () => stok(0, 40, -20), keu: () => `<g transform="translate(0 30)">` + keu(-60, 50, 60, -60) + '</g>' };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS90',
  map: '2027-01-17-YS90-pooltafel',
  nummer: 'No. 90',
  onderwerp: 'POOL TABLES',
  pakket: {
    dag: 'zondag 17 januari 2027', tijd: '20:00',
    gelezen: 'di 22 dec 2026',
    titel: 'Why are pool tables green?',
    intro: 'Billiards was originally played on the ground outdoors, and it is related to the game of croquet. From the lawn it was brought indoors and, for convenience, raised to table height. The usual explanation for the green cloth: it was the same colour as the grass it replaced. Not everyone agrees; the Billiard and Snooker Heritage Collection also mentions another theory. But grass is the classic answer.',
    feiten: ['"It is accepted that the game was originally played on the ground outdoors and it is related to the game of croquet." (Norman Clare, Billiard and Snooker Heritage Collection, 1982)',
      '"The game was at one time played on a lawn, like modern croquet." (Encyclopaedia Britannica, 1911)',
      '"from the lawn it was brought indoors and for convenience raised to table height." (Norman Clare, Billiard and Snooker Heritage Collection)',
      '"when the game was brought indoors on to a table the cloth covering the table was the same colour as the \'grass\'" (Billiard and Snooker Heritage Collection, "Billiard Cloth")',
      '"Play moved indoors to a wooden table with green cloth to simulate grass" (History of Billiards, after Mike Shamos)'],
    bronnen: [['Billiard and Snooker Heritage Collection, "Origins of Billiards (Days of Old No. 1)", Norman Clare (June 1982)', 'https://snookerheritage.co.uk/normans-articles/days-of-old/origins-of-billiards/'],
      ['Billiard and Snooker Heritage Collection, "Billiard Cloth"', 'https://snookerheritage.co.uk/articles/billiard-cloth/'],
      ['Encyclopaedia Britannica (1911), "Billiards", via Wikisource', 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Billiards']],
    hashtags: '#Shorts #pool #billiards #history',
    tags: 'pool table, billiards, green cloth, pool, snooker, croquet, lawn game, billiard table, history, why things are the way they are, everyday history, shorts',
    md: [['Billiard and Snooker Heritage Collection, "Origins of Billiards", Norman Clare (juni 1982; gelezen via hulpagent di 22 dec 2026)', 'https://snookerheritage.co.uk/normans-articles/days-of-old/origins-of-billiards/',
      ['"It is accepted that the game was originally played on the ground outdoors and it is related to the game of croquet." Daarom: "a lawn game, a bit like croquet".',
        '"from the lawn it was brought indoors and for convenience raised to table height."']],
      ['Billiard and Snooker Heritage Collection, "Billiard Cloth"', 'https://snookerheritage.co.uk/articles/billiard-cloth/',
      ['"when the game was brought indoors on to a table the cloth covering the table was the same colour as the \'grass\'". De pagina noemt dit "the other theory" en geeft ook een andere (groene mantels van koetsiers). Daarom: "the usual answer" en "not everyone agrees".']],
      ['Encyclopaedia Britannica (1911), "Billiards"', 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Billiards',
      ['"The game was at one time played on a lawn, like modern croquet."']],
      ['The Billiard Shop, "History Of Billiards (or Pool)", naar Mike Shamos (winkelsite; alleen ter ondersteuning)', 'https://www.thebilliardshop.com/history-of-pool-and-billiards',
      ['"Play moved indoors to a wooden table with green cloth to simulate grass". Niet in de beschrijving als hoofdbron, omdat het een winkelsite is.']]],
    niet: '- Niet gezegd: dat groen zeker voor het gras gekozen is (gangbare verklaring; er is ook een andere theorie); land of eeuw van ontstaan; kruisvaarders of Ierland; hoepels. De spelers zijn eenvoudige getekende figuren, niet naar een portret. Gazon, salon, tafel en decor zijn eigen tekenwerk.',
  },
  scenes: [
    opener({ vraag: 'Why are pool tables *green*?', stem: 'Why are pool tables green?', ding: h => tafel(0, -40, 820, 380, h.t), schaal: 1.0, kleur: ['#D8EFC8', '#BFE3A8'] }),
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Because billiards was once played on the grass!', stemStart: 0.05, bron: BSHC, bronStart: 'grass', camera: { stoot: ['grass'] }, geluid: [[0.04, 'klap'], ['billiards', 'tik', 0.4], ['grass', 'boem', 0.5]],
      teken: h => haak(h) + h.kin('Played on *grass*!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'On the grass? Outside?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => schilderij(h) + h.kin('*Outside*?', { y: 300, g: 120, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Yes! Long ago it was a game on the lawn, related to croquet.', bron: BSHC, bronStart: 'lawn', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1400] }, geluid: [['lawn', 'tik', 0.4], ['croquet', 'pop', 0.5]],
      teken: buiten, tekst: h => h.kin('A *lawn* game', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Then it was brought indoors, and raised to table height.', in: 'zweep', bron: BSHC, bronStart: 'indoors', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1250] }, geluid: [['indoors', 'whoosh', 0.5], ['table', 'stijg', 0.5]],
      teken: binnen, tekst: h => h.kin('*Indoors*!', { y: 300, g: 120, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'But why keep it green?', in: 'flits', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [540, 1250] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => binnen({ ...h, t: 3, op: () => 0 }), tekst: h => h.kin('Why keep it *green*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'The usual answer: the cloth was green, just like the grass it replaced.', bron: BSHC, bronStart: 'cloth', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300], stoot: ['grass'] }, geluid: [['cloth', 'tik', 0.4], ['green', 'pop', 0.5], ['grass', 'ding', 0.55]],
      teken: laken, tekst: h => h.kin('Green like *grass*', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Not everyone agrees, and there are other theories. But grass is the classic answer.', in: 'flits', bron: BSHC, bronStart: 'agrees', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1300] }, geluid: [['agrees', 'tik', 0.4], ['classic', 'ding', 0.5]],
      teken: twijfel, tekst: h => h.kin('The *classic* answer', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So a pool table is a tiny lawn!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('A tiny *lawn*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'A lawn, brought indoors and lifted up. That\'s why the table is green!', camera: { zoom: [1.07, 1.0] }, geluid: [['lawn', 'tik', 0.4], ['indoors', 'whoosh', 0.4], ['green', 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('A lawn *indoors*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [1, 2, 8, 9],
  kast: { 1: [VR.stok, VR.wit], 2: [VR.acht, VR.stok], 8: [VR.keu, VR.acht], 9: [VR.wit, VR.keu] },
  kleding: { vraag: 'verrekijker', antwoord: 'feesthoed' },
});
