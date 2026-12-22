// YS87 — Why is a rugby ball oval?
// Format A "Waarom is dit zo?" (MANON-7): eerste beeld = de rugbybal groot, de vraag erboven.
// Outfit: sjaal (het Vraagteken) en wintermuts (Peertje).
// Bronnen (gelezen di 22 dec 2026 via hulpagent): World Rugby Museum, "The Evolution of the Rugby Ball" (20 mei 2024);
// New Zealand Rugby Museum, "The Early Leather Rugby Balls" (tekst van wijlen James Gilbert).
// Let op: de eerste ballen waren volgens het World Rugby Museum "plum-shaped rather than oval"; het varken maakte de bal
// dus niet ovaal. Het verhaal is: blaas → maat wisselt → rubber → vorm te sturen → eivormig → 1892 vastgelegd.
// Niet gezegd: een jaar voor de rubberen binnenbal (bronnen verschillen); het overlijden van de vrouw van Lindon
// ("possibly"); wie de ovale vorm uitvond; William Webb Ellis.
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const opener = require('./opener-a.cjs');
const { cel, glans, I, f1, klem, tag, pop, zicht, sch, ellD } = DS;
const { lucht, gras, kamer, mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID2, HUID3 } = V;
const WRM = 'World Rugby Museum', NZRM = 'New Zealand Rugby Museum';
const LEER = '#A8642E', LEERD = '#7A4420', BLAAS = '#F2B8A8', BLAASD = '#D98A7A', RUBBER = '#C9A27A';

// ---------------------------------------------------------------- onderdelen
// een leren bal; rek = 1 is een pruim, hoger is een ei
const bal = (x, y, r, rek = 1.5, rot = -20) => `<g transform="translate(${x} ${y}) rotate(${f1(rot)})">` + cel(ellD(0, 0, r * rek, r), 0, 0, LEER, LEERD, 10)
  + `<path d="M ${f1(-r * rek * 0.9)} 0 Q 0 ${f1(-r * 0.35)} ${f1(r * rek * 0.9)} 0" fill="none" stroke="${LEERD}" stroke-width="${f1(r * 0.06)}"/>`
  + [-2, -1, 0, 1, 2].map(k => `<path d="M ${f1(k * r * 0.16 - r * 0.1)} ${f1(-r * 0.28)} l ${f1(r * 0.2)} 0" stroke="${WIT}" stroke-width="${f1(r * 0.07)}" stroke-linecap="round"/>`).join('')
  + `<path d="M ${f1(-r * 0.4)} ${f1(-r * 0.28)} L ${f1(r * 0.4)} ${f1(-r * 0.28)}" stroke="${WIT}" stroke-width="${f1(r * 0.04)}"/>` + glans(`M ${f1(-r * rek * 0.55)} ${f1(-r * 0.55)} Q ${f1(-r * rek * 0.1)} ${f1(-r * 0.8)} ${f1(r * rek * 0.3)} ${f1(-r * 0.7)}`, r * 0.08, 0.5) + '</g>';
const blaas = (x, y, s, q = 1) => `<g transform="translate(${x} ${y}) scale(${f1(s * (0.5 + 0.5 * q))} ${f1(s * (0.6 + 0.4 * q))})">` + cel('M -90 -10 Q -100 -110 0 -120 Q 110 -110 100 -10 Q 90 90 0 100 Q -90 90 -90 -10 Z', 0, -10, BLAAS, BLAASD, 10)
  + `<path d="M -20 100 Q 0 140 -10 170" fill="none" stroke="${BLAASD}" stroke-width="16" stroke-linecap="round"/>` + glans('M -50 -80 Q -20 -100 20 -96', 10, 0.6) + '</g>';
const veld = t => lucht(t, { boven: '#9CCBE8', onder: '#EAF2E4' }) + `<path d="M -200 1180 L 1280 1180 L 1280 2200 L -200 2200 Z" fill="#6FAE4E"/>` + `<path d="M -200 1180 L 1280 1180" stroke="${I}" stroke-width="8"/>`
  + [0, 1, 2, 3].map(k => `<path d="M ${-200} ${1260 + k * 160} L 1280 ${1260 + k * 160}" stroke="#FFFFFF" stroke-width="6" opacity="0.5"/>`).join('') + gras(t, 1200, 1900, { kleur: '#4E8A36', bloem: false })
  + `<g transform="translate(900 1180)"><path d="M -90 0 L -90 -460 M 90 0 L 90 -460 M -90 -220 L 90 -220" stroke="${I}" stroke-width="22"/><path d="M -90 0 L -90 -460 M 90 0 L 90 -460 M -90 -220 L 90 -220" stroke="${WIT}" stroke-width="12"/></g>`;
const schoolGebouw = t => lucht(t, { boven: '#9CCBE8', onder: '#F2E6CC' }) + cel('M -200 560 L 1280 560 L 1280 1640 L -200 1640 Z', 540, 1100, '#B8805A', '#8E5E3E', 12)
  + [140, 400, 680, 940].map(x => cel(`M ${x - 70} 700 L ${x + 70} 700 L ${x + 70} 960 Q ${x} 900 ${x - 70} 960 Z`, x, 820, '#BFE0F2', '#9CC8E2', 8)).join('')
  + `<path d="M -200 560 L 0 420 L 200 560 M 880 560 L 1080 420 L 1280 560" fill="#8E5E3E" stroke="${I}" stroke-width="10"/>` + `<rect x="-200" y="1640" width="1480" height="600" fill="#9A8A74"/><path d="M -200 1640 L 1280 1640" stroke="${I}" stroke-width="8"/>`;
const winkel = t => kamer(t, { muur: '#E2CCA4', muurD: '#C9B088', vloer: HOUT, vloerY: 1640, raam: [760, 560, 220, 340] }) + cel('M 80 1280 L 1000 1280 L 1000 1360 L 80 1360 Z', 540, 1320, HOUTL, HOUTD, 10)
  + `<path d="M 120 1360 L 120 1640 M 960 1360 L 960 1640" stroke="${I}" stroke-width="22"/>` + [180, 280, 380].map(x => `<g transform="translate(${x} 1240)">` + cel('M -40 0 L -40 -70 Q -40 -90 -10 -90 L 10 -90 L 10 -30 L 50 -20 Q 60 0 40 0 Z', 0, -40, '#5A3A22', '#3A2414', 6) + '</g>').join('');
const maker = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'geen', haar: '#6B6B6B', baard: '#8A8A8A', romp: '#E8E0D0', been: '#3A3A42', schort: '#7A4A2A', ...o });
const scholier = (x, y, s, t, kleur, o = {}) => mens(x, y, s, { t, hoofd: 'pet', hoofdKleur: kleur, romp: WIT, streep: kleur, been: '#E8E0D0', ...o });

// ---------------------------------------------------------------- museumscènes
const schilderij = h => `<rect x="140" y="670" width="800" height="330" fill="#9CCBE8"/><rect x="140" y="880" width="800" height="120" fill="#6FAE4E"/>` + blaas(360, 880, 0.55) + bal(720, 900, 60, 1.5);
const haak = h => sch(540, 835, pop(h, 0, 0.3), schilderij(h)) + tag(360, 720, 'PIG BLADDER', ROOD, zicht(h, h.op('bladder', 0.8), 0.2), 28);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#9CCBE8"/><rect x="140" y="880" width="800" height="120" fill="#6FAE4E"/>` + bal(540, 890, 70, 1.6) + glinster(700, 760, 28, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · Rugby: een schoenmaker naast de school
const rugby = h => schoolGebouw(h.t) + maker(300, 1640, 0.95, h.t, { kijk: 1, armL: 20, armR: 130, uitdr: 'trots', gebaar: 'toon', praat: true }) + bal(700, 1520, 70, 1.15, -10)
  + scholier(880, 1640, 0.8, h.t + 1, '#2E5AA8', { kijk: -1, armL: 120, armR: 20, uitdr: 'grijns' })
  + tag(540, 620, 'RUGBY, ENGLAND', I, zicht(h, h.op('Rugby', 0.3), 0.2), 40) + tag(540, 1130, 'WILLIAM GILBERT, BOOTMAKER', ROOD, zicht(h, h.op('Gilbert', 0.7), 0.2), 30);
// 2 · binnenin: een varkensblaas, opgeblazen met de mond
const blazen = h => { const q = 0.35 + 0.65 * klem((h.t - 0.3) / 1.6) + 0.04 * Math.sin(h.t * 6);
  return winkel(h.t) + maker(380, 1640, 1.0, h.t, { kijk: 1, armL: 120, armR: 140, uitdr: 'streng' }) + blaas(620, 1130, 1.3, q)
    + [0, 1, 2].map(k => { const u = (h.t * 1.4 + k * 0.33) % 1; return `<path d="M ${f1(470 + u * 60)} ${f1(1060 - k * 10)} l 30 0" stroke="${WIT}" stroke-width="8" stroke-linecap="round" opacity="${(1 - u).toFixed(2)}"/>`; }).join('')
    + tag(620, 900, 'LUNG POWER', ROOD, zicht(h, h.op('mouth', 0.8), 0.2), 36); };
// 3 · dus was elke bal anders: het hing af van het varken
const anders = h => { let g = winkel(h.t);
  [[260, 0.7, 1.0], [540, 1.1, 1.1], [820, 0.85, 1.25]].forEach(([x, s, rek], k) => { const q = pop(h, 0.2 + k * 0.3, 0.3); g += sch(x, 1180, q, bal(x, 1180, 100 * s, rek, -10 + k * 12)); });
  return g + maker(540, 1640, 0.62, h.t, { armL: 40, armR: 40, uitdr: 'verbaasd', gebaar: 'schouders' }) + tag(540, 900, 'NO FIXED SIZE', ROOD, zicht(h, h.op('different', 0.6), 0.2), 40); };
// 4 · Richard Lindon: een rubberen binnenbal
const rubber = h => { const q = pop(h, h.op('rubber', 0.6), 0.35);
  return winkel(h.t) + maker(300, 1640, 1.0, h.t, { haar: '#3A2A1E', baard: '#3A2A1E', kijk: 1, armL: 20, armR: 140, uitdr: 'idee', gebaar: 'wijs', praat: true })
    + sch(720, 1150, q, `<g transform="translate(720 1150)">` + cel(ellD(0, 0, 170, 120), 0, 0, RUBBER, '#A8805A', 12) + glans('M -110 -60 Q -40 -110 40 -100', 12, 0.5) + '</g>')
    + tag(540, 820, 'RICHARD LINDON', I, zicht(h, h.op('Lindon', 0.4), 0.2), 40) + tag(720, 1340, 'INDIA RUBBER', ROOD, zicht(h, h.op('rubber', 0.8), 0.2), 36); };
// 5 · met rubber is de vorm te sturen: de bal wordt meer een ei
const ei = h => { const u = h.zacht(klem((h.t - 0.3) / 1.6));
  return veld(h.t) + bal(540, 1000, 150, 1.05 + 0.6 * u, -15)
    + scholier(200, 1640, 0.85, h.t, '#C9302C', { lopen: 1, armL: 60, armR: 160, uitdr: 'lach' }) + scholier(880, 1640, 0.85, h.t + 1, '#2E5AA8', { kijk: -1, lopen: 1, armL: 160, armR: 60, uitdr: 'grijns' })
    + tag(540, 1260, 'MORE EGG-SHAPED', ROOD, zicht(h, h.op('egg', 0.8), 0.2), 40); };
// 6 · 1892: de regels leggen het vast: een ovale bal
const regels = h => veld(h.t) + bal(320, 1500, 90, 1.6, -15) + bord(560, 900, '1892', 'AN OVAL BALL', klem((h.t - h.op('1892', 0.3)) / 0.3), { g: 120 })
  + `<g transform="translate(560 1250) rotate(-6)" opacity="${zicht(h, h.op('oval', 0.9), 0.15)}"><rect x="-170" y="-50" width="340" height="100" rx="12" fill="none" stroke="${ROOD}" stroke-width="10"/><text x="0" y="20" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="54" fill="${ROOD}">THE RULES</text></g>`;

const VR = { bal: () => bal(0, 30, 40, 1.5), blaas: () => blaas(0, 30, 0.4), schoen: () => `<g transform="translate(0 60)">` + cel('M -50 0 L -50 -80 Q -50 -100 -20 -100 L 10 -100 L 10 -40 L 60 -26 Q 72 0 50 0 Z', 0, -50, '#5A3A22', '#3A2414', 8) + '</g>', pruim: () => bal(0, 30, 44, 1.08, 0) };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS87',
  map: '2027-01-14-YS87-rugbybal',
  nummer: 'No. 87',
  onderwerp: 'RUGBY BALLS',
  pakket: {
    dag: 'donderdag 14 januari 2027', tijd: '20:00',
    gelezen: 'di 22 dec 2026',
    titel: 'Why is a rugby ball oval?',
    intro: 'Early rugby balls were made in Rugby, England. William Gilbert ran a boot and shoemakers\' shop near Rugby School, and the balls had a pig\'s bladder inside, inflated by lung power. There was no fixed size: it depended on the size of the bladder, and the first balls were plum-shaped rather than oval. Richard Lindon pioneered the India rubber bladder, which made it possible to regulate the size and shape of the ball for the first time. Rugby balls became more egg-shaped in response to the needs of the schoolboys, and in 1892 standard dimensions for an oval ball were fixed in the rules.',
    feiten: ['"William Gilbert (1799-1877) ran a boot and shoemakers\' shop in the High Street near Rugby School" (World Rugby Museum, 2024)',
      '"Pigs\' bladders were inflated by lungpower while still in their green state" (World Rugby Museum)',
      'There was "no specific size or weight prescribed for a rugby ball - its size depended on the size of the bladder" (World Rugby Museum)',
      '"Lindon pioneered the India rubber bladder as an alternative." "Rubber bladders made it possible to regulate the size and shape of the ball for the first time" (World Rugby Museum)',
      '"Rugby footballs became more egg-shaped in response to the needs of the schoolboys" (World Rugby Museum)',
      '"standard dimensions were fixed in 1892, which then appeared in the Rules of the Game." (New Zealand Rugby Museum)'],
    bronnen: [['World Rugby Museum, "The Evolution of the Rugby Ball" (May 20, 2024)', 'https://worldrugbymuseum.com/from-the-vaults/evolution-of-rugby/the-evolution-of-the-rugby-ball'],
      ['New Zealand Rugby Museum, "The Early Leather Rugby Balls" (text by the late James Gilbert)', 'https://www.rugbymuseum.co.nz/stories/history-of-nz-rugby/the-early-leather-rugby-balls']],
    hashtags: '#Shorts #rugby #history #sports',
    tags: 'rugby, rugby ball, oval ball, pig bladder, william gilbert, richard lindon, rugby school, india rubber, 1892, sports history, history, why things are the way they are, everyday history, shorts',
    md: [['World Rugby Museum, "The Evolution of the Rugby Ball" (20 mei 2024; gelezen via hulpagent di 22 dec 2026)', 'https://worldrugbymuseum.com/from-the-vaults/evolution-of-rugby/the-evolution-of-the-rugby-ball',
      ['"William Gilbert (1799-1877) ran a boot and shoemakers\' shop in the High Street near Rugby School". Daarom: "a bootmaker next to Rugby School".',
        '"Pigs\' bladders were inflated by lungpower while still in their green state". Daarom: "blown up by mouth".',
        '"no specific size or weight prescribed for a rugby ball - its size depended on the size of the bladder"; de eerste ballen waren "plum-shaped rather than oval". Daarom zeggen we niet dat het varken de bal ovaal maakte.',
        '"Lindon pioneered the India rubber bladder as an alternative."; "Rubber bladders made it possible to regulate the size and shape of the ball for the first time".',
        '"Rugby footballs became more egg-shaped in response to the needs of the schoolboys".']],
      ['New Zealand Rugby Museum, "The Early Leather Rugby Balls"', 'https://www.rugbymuseum.co.nz/stories/history-of-nz-rugby/the-early-leather-rugby-balls',
      ['"standard dimensions were fixed in 1892, which then appeared in the Rules of the Game." Het World Rugby Museum citeert de regel van 1892: "an oval ball".']]],
    niet: '- Niet gezegd: dat de varkensblaas de bal ovaal maakte (de eerste ballen waren "plum-shaped"); een jaar voor de rubberen binnenbal (bronnen verschillen); het verhaal over de vrouw van Lindon (alleen "possibly"); wie de ovale vorm uitvond; William Webb Ellis. Gilbert, Lindon en de scholieren zijn eenvoudige getekende figuren, niet naar een portret. Winkel, school, veld en decor zijn eigen tekenwerk.',
  },
  scenes: [
    opener({ vraag: 'Why is a rugby ball *oval*?', stem: 'Why is a rugby ball shaped like an egg?', ding: h => bal(0, 0, 220, 1.6, -20 + 6 * Math.sin(h.t * 2)), schaal: 1.0, kleur: ['#D8EFC8', '#BFE3A8'] }),
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'It all started with a pig bladder!', stemStart: 0.05, bron: WRM, bronStart: 'bladder', camera: { stoot: ['bladder'] }, geluid: [[0.04, 'klap'], ['pig', 'pop', 0.4], ['bladder', 'boem', 0.5]],
      teken: h => haak(h) + h.kin('A pig *bladder*!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Ew! A pig bladder? Inside a ball?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => schilderij(h) + h.kin('*Inside* a ball?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Yes! In the town of Rugby, William Gilbert had a bootmaker\'s shop, right next to Rugby School.', bron: WRM, bronStart: 'Rugby', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1200] }, geluid: [['Rugby', 'tik', 0.4], ['Gilbert', 'pop', 0.4], ['School', 'ding', 0.5]],
      teken: rugby, tekst: h => h.kin('Rugby *School*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Inside each ball: a pig\'s bladder, blown up by mouth.', in: 'flits', bron: WRM, bronStart: 'bladder', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.07], midden: [560, 1150] }, geluid: [['bladder', 'pop', 0.5], ['mouth', 'whoosh', 0.5]],
      teken: blazen, tekst: h => h.kin('Blown up by *mouth*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So every ball was different. Its size depended on the pig. And the first ones were more like a plum!', in: 'zweep', bron: WRM, bronStart: 'different', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1200], stoot: ['plum'] }, geluid: [['different', 'pop', 0.4], ['pig', 'tik', 0.4], ['plum', 'boem', 0.5]],
      teken: anders, tekst: h => h.kin('Every ball *different*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Then Richard Lindon used a rubber bladder instead.', in: 'flits', bron: WRM, bronStart: 'Lindon', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1150] }, geluid: [['Lindon', 'tik', 0.4], ['rubber', 'ding', 0.55]],
      teken: rubber, tekst: h => h.kin('*Rubber*!', { y: 300, g: 120, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And then the shape could change?', in: 'flits', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [540, 1150] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => rubber({ ...h, t: 3, op: () => 0 }), tekst: h => h.kin('The *shape* could change?', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Exactly! With rubber, the shape could be controlled. And for the schoolboys, the balls became more egg-shaped.', bron: WRM, bronStart: 'rubber', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1100] }, geluid: [['controlled', 'tik', 0.4], ['egg', 'boem', 0.55]],
      teken: ei, tekst: h => h.kin('More *egg-shaped*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And in 1892, the rules made it official: an oval ball.', in: 'zweep', bron: NZRM, bronStart: '1892', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1100], stoot: ['oval'] }, geluid: [['1892', 'tik', 0.4], ['official', 'stempel', 0.6], ['oval', 'ding', 0.55]],
      teken: regels, tekst: h => h.kin('*Official*: oval', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So the egg shape came later!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('The egg came *later*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'First a pig, then rubber, then the rules. That\'s your oval ball!', camera: { zoom: [1.07, 1.0] }, geluid: [['pig', 'pop', 0.4], ['rubber', 'tik', 0.4], ['rules', 'klap', 0.4], ['ball', 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Pig, rubber, *rules*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [1, 2, 10, 11],
  kast: { 1: [VR.blaas, VR.bal], 2: [VR.schoen, VR.blaas], 10: [VR.pruim, VR.bal], 11: [VR.bal, VR.schoen] },
  kleding: { vraag: 'sjaal', antwoord: 'wintermuts' },
});
