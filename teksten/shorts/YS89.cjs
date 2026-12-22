// YS89 — Why are hockey pucks frozen?
// Format A "Waarom is dit zo?" (MANON-7): eerste beeld = een puck met rijp groot in beeld, de vraag erboven.
// Outfit: halsdoek (het Vraagteken) en wintermuts (Peertje).
// Bronnen (gelezen di 22 dec 2026 via hulpagent): NHL.com, "Professor of the Puck" (Bob Condor, 11 aug 2019);
// Exploratorium, "Science of Hockey: Sticks and Pucks".
// Niet gezegd: "elke 2 minuten" een nieuwe puck; aantallen boven 20; meetcijfers over stuiteren; een regelnummer
// (alleen van fansites of niet nagelezen).
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const opener = require('./opener-a.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, pop, zicht, sch, ellD } = DS;
const { mens, ballon, bord, glinster, ROOD, WIT, HOUT, HOUTD, HOUTL, HUID2, HUID3 } = V;
const NHL = 'NHL.com', EXP = 'Exploratorium';
const IJS = '#E4F2F8', IJSD = '#B8D8E6', RUBBER = '#26262C', BLAUW = '#2E5AA8', RIJP = '#DDEFF8';

// ---------------------------------------------------------------- onderdelen
const puck = (x, y, r, { koud = 0, rot = 0 } = {}) => `<g transform="translate(${x} ${y}) rotate(${f1(rot)})">`
  + `<path d="M ${-r} 0 L ${-r} ${f1(r * 0.42)} A ${r} ${f1(r * 0.3)} 0 0 0 ${r} ${f1(r * 0.42)} L ${r} 0" fill="${I}" stroke="${I}" stroke-width="${f1(r * 0.06)}"/>`
  + `<path d="M ${f1(-r * 0.96)} ${f1(r * 0.08)} L ${f1(-r * 0.96)} ${f1(r * 0.36)} A ${f1(r * 0.96)} ${f1(r * 0.28)} 0 0 0 ${f1(r * 0.96)} ${f1(r * 0.36)} L ${f1(r * 0.96)} ${f1(r * 0.08)}" fill="#3A3A42"/>`
  + `<ellipse cx="0" cy="0" rx="${r}" ry="${f1(r * 0.3)}" fill="${RUBBER}" stroke="${I}" stroke-width="${f1(r * 0.06)}"/>`
  + [...Array(14)].map((_, k) => `<path d="M ${f1(-r + k * r / 7 + r / 14)} ${f1(r * 0.12)} l 0 ${f1(r * 0.22)}" stroke="#55555E" stroke-width="${f1(r * 0.04)}"/>`).join('')
  + glans(`M ${f1(-r * 0.6)} ${f1(-r * 0.1)} Q 0 ${f1(-r * 0.24)} ${f1(r * 0.5)} ${f1(-r * 0.12)}`, r * 0.05, 0.4)
  + (koud > 0 ? `<ellipse cx="0" cy="0" rx="${f1(r * 0.95)}" ry="${f1(r * 0.27)}" fill="${RIJP}" opacity="${(0.55 * koud).toFixed(2)}"/>` + [[-0.5, -0.05], [0.1, 0.08], [0.45, -0.06], [-0.15, -0.12]].map(([a, b]) => `<path d="M ${f1(a * r - r * 0.08)} ${f1(b * r)} l ${f1(r * 0.16)} 0 M ${f1(a * r)} ${f1(b * r - r * 0.06)} l 0 ${f1(r * 0.12)}" stroke="#FFFFFF" stroke-width="${f1(r * 0.025)}" opacity="${koud.toFixed(2)}"/>`).join('') : '')
  + '</g>';
const sneeuwvlok = (x, y, s, t) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(t * 30)}) scale(${s})">` + [0, 60, 120].map(a => `<path d="M 0 -30 L 0 30 M -8 -20 L 0 -12 L 8 -20 M -8 20 L 0 12 L 8 20" transform="rotate(${a})" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none"/>`).join('') + '</g>';
const koudePuck = h => { let g = puck(0, 60, 300, { koud: 1 });
  for (let k = 0; k < 7; k++) { const u = (h.t * 0.35 + k / 7) % 1; g += sneeuwvlok(-380 + k * 120 + Math.sin(u * 6 + k) * 30, -420 + u * 700, 0.9, h.t + k); }
  return g + `<g transform="translate(330 -260)">` + cel('M -24 -150 L 24 -150 L 24 60 L -24 60 Z', 0, -40, '#FBF7EC', '#D9D2C0', 8) + cel(ellD(0, 90, 50, 50), 0, 90, '#2E7AD8', '#1E5AA8', 8) + `<rect x="-10" y="-60" width="20" height="130" fill="#2E7AD8"/></g>`; };
const baan = t => { let g = `<rect x="-200" y="-200" width="1480" height="2400" fill="#2E3A5A"/>`;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 18; c++) g += `<circle cx="${-160 + c * 80 + (r % 2) * 40}" cy="${520 + r * 60}" r="18" fill="${['#C9302C', '#E8D0A8', '#2E5AA8', '#F2C230'][(r * 7 + c * 3) % 4]}" opacity="0.8"/>`;
  g += `<rect x="-200" y="900" width="1480" height="80" fill="${WIT}" stroke="${I}" stroke-width="8"/><rect x="-200" y="960" width="1480" height="20" fill="${ROOD}"/>`;
  g += `<rect x="-200" y="980" width="1480" height="1300" fill="${IJS}"/>`;
  for (let k = 0; k < 8; k++) g += `<path d="M ${-100 + k * 170} 1100 q 60 -10 120 6" stroke="${IJSD}" stroke-width="5" fill="none" opacity="0.6"/>`;
  return g + `<path d="M -200 1380 L 1280 1380" stroke="${ROOD}" stroke-width="14" opacity="0.8"/><circle cx="540" cy="1380" r="140" fill="none" stroke="${BLAUW}" stroke-width="8" opacity="0.7"/>`; };
const speler = (x, y, s, t, kleur, o = {}) => mens(x, y, s, { t, hoofd: 'muts', hoofdKleur: kleur, romp: kleur, been: '#1E1E24', streep: WIT, ...o });
const scheids = (x, y, s, t, o = {}) => mens(x, y, s, { t, hoofd: 'muts', hoofdKleur: '#1E1E24', romp: WIT, streep: '#1E1E24', been: '#1E1E24', ...o });
const stick = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M 0 0 L 0 260 L 70 280" fill="none" stroke="${I}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0 0 L 0 260 L 70 280" fill="none" stroke="#C9A06A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const vriezer = (x, y, s, open, t, n = 9) => { let g = `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -260 -200 L 260 -200 L 260 200 L -260 200 Z', 0, 0, '#E8ECF0', '#C2CAD2', 14);
  g += `<rect x="-220" y="-160" width="440" height="320" fill="#BFE0F2" stroke="${I}" stroke-width="8"/>`;
  for (let k = 0; k < n; k++) g += puck(-150 + (k % 3) * 150, -90 + Math.floor(k / 3) * 100, 48, { koud: 1 });
  g += `<g transform="translate(0 -200) rotate(${f1(-70 * open)} -260 0)">` + cel('M -260 -40 L 260 -40 L 260 0 L -260 0 Z', 0, -20, '#E8ECF0', '#C2CAD2', 10) + '</g>';
  for (let k = 0; k < 4; k++) { const u = (t * 0.5 + k / 4) % 1; g += `<path d="M ${-160 + k * 100} ${f1(-220 - u * 160)} q 20 -30 0 -60" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(open * (1 - u) * 0.8).toFixed(2)}"/>`; }
  return g + '</g>'; };
const thermo = (x, y, s, q) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -40 -300 L 40 -300 L 40 140 L -40 140 Z', 0, -80, '#FBF7EC', '#D9D2C0', 10) + cel(ellD(0, 190, 80, 80), 0, 190, BLAUW, '#1E3E7A', 10)
  + `<rect x="-16" y="${f1(140 - 300 * q)}" width="32" height="${f1(300 * q + 60)}" fill="${BLAUW}"/>` + [0, 1, 2, 3, 4].map(k => `<path d="M 40 ${-260 + k * 80} l 30 0" stroke="${I}" stroke-width="6"/>`).join('') + '</g>';

// ---------------------------------------------------------------- museumscènes
const schilderij = h => `<rect x="140" y="670" width="800" height="330" fill="${IJS}"/>` + puck(360, 880, 80) + puck(720, 880, 80, { koud: 1 }) + sneeuwvlok(720, 760, 0.8, h.t);
const haak = h => sch(540, 835, pop(h, 0, 0.3), schilderij(h)) + tag(360, 740, 'BOING!', ROOD, zicht(h, h.op('bounces', 0.8), 0.2), 34);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="${IJS}"/>` + puck(540, 880, 110, { koud: 1 }) + glinster(700, 760, 28, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · rubber: een van de meest elastische stoffen die we kennen
const elastisch = h => { const u = (h.t * 1.4) % 1, hoog = 520 * 4 * u * (1 - u), plat = u < 0.06 || u > 0.94 ? 0.75 : 1;
  return baan(h.t) + `<ellipse cx="540" cy="1660" rx="${f1(120 - hoog * 0.1)}" ry="20" fill="${I}" opacity="0.18"/>` + `<g transform="translate(540 ${f1(1620 - hoog)}) scale(1 ${plat})">` + puck(0, 0, 110, { rot: u * 200 }) + '</g>'
    + tag(540, 1100, 'NATURAL RUBBER', I, zicht(h, h.op('rubber', 0.4), 0.2), 44) + tag(540, 1190, 'VERY ELASTIC', ROOD, zicht(h, h.op('elastic', 0.8), 0.2), 40); };
// 2 · warm = meer energie = hoger stuiteren
const warm = h => { let g = baan(h.t);
  const u = (h.t * 1.2) % 1, wh = 600 * 4 * u * (1 - u), kh = 180 * 4 * u * (1 - u);
  g += `<g transform="translate(300 ${f1(1560 - wh)})">` + puck(0, 0, 90) + '</g>' + `<g transform="translate(780 ${f1(1560 - kh)})">` + puck(0, 0, 90, { koud: 1 }) + '</g>';
  g += [0, 1, 2].map(k => `<path d="M ${250 + k * 50} ${f1(1700 - wh)} q 10 -30 0 -50" stroke="#E8702A" stroke-width="7" fill="none" opacity="0.7"/>`).join('');
  return g + tag(300, 1120, 'WARM', '#E8702A', 1, 44) + tag(780, 1120, 'FROZEN', BLAUW, 1, 44); };
// 3 · voor de wedstrijd: de vriezer in, 14 tot 20 °F
const vries = h => { const open = h.zacht(klem((h.t - 0.2) / 0.6));
  return baan(h.t) + vriezer(420, 1350, 1.2, open, h.t) + thermo(900, 1300, 1.0, 0.35 + 0.05 * Math.sin(h.t))
    + bord(540, 1000, '14-20°F', 'AT ICE LEVEL', klem((h.t - h.op('14', 0.8)) / 0.3), { g: 96 }); };
// 4 · in de wedstrijd: de scheidsrechter wisselt pucks; 15 tot 20 per wedstrijd
const wissel = h => { let g = baan(h.t);
  g += scheids(340, 1640, 0.95, h.t, { kijk: 1, armL: 20, armR: 140, uitdr: 'streng', gebaar: 'toon' }) + puck(560, 1160, 46, { koud: 1 });
  const u = klem((h.t - 0.6) / 0.8);
  g += `<g transform="translate(${f1(560 + 260 * u)} ${f1(1500 - 260 * u + Math.sin(u * Math.PI) * -120)})" opacity="${(1 - u * 0.6).toFixed(2)}">` + puck(0, 0, 40) + '</g>';
  g += speler(860, 1640, 0.9, h.t + 1, ROOD, { kijk: -1, armL: 40, armR: 40, uitdr: 'grijns' });
  return g + bord(540, 900, '15-20', 'PUCKS A GAME', klem((h.t - h.op('15', 0.8)) / 0.3), { g: 110 }); };
// 5 · een koude puck glijdt beter en blijft op de stick
const glij = h => { let g = baan(h.t); const u = (h.t * 0.5) % 1, x = -100 + 1300 * u;
  g += speler(f1(x - 160), 1640, 0.95, h.t, BLAUW, { lopen: 1, armL: 60, armR: 120, uitdr: 'lach' }) + stick(f1(x - 120), 1380, -30) + puck(f1(x), 1640, 60, { koud: 1 });
  for (let k = 1; k < 5; k++) g += `<path d="M ${f1(x - 70 - k * 50)} ${1640 + k * 4 - 10} l -60 0" stroke="${IJSD}" stroke-width="8" stroke-linecap="round" opacity="${(1 - k / 5).toFixed(2)}"/>`;
  return g + tag(540, 700, 'LESS FRICTION', BLAUW, zicht(h, h.op('friction', 0.5), 0.2), 44) + tag(540, 790, 'EASIER TO CONTROL', ROOD, zicht(h, h.op('stick', 1.2), 0.2), 36); };

const VR = { puck: () => puck(0, 40, 50, { koud: 1 }), vlok: () => sneeuwvlok(0, 20, 1.4, 0), thermo: () => thermo(0, 20, 0.3, 0.4), stick: () => stick(-20, -60, -10) };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS89',
  map: '2027-01-16-YS89-ijshockeypuck',
  nummer: 'No. 89',
  onderwerp: 'FROZEN PUCKS',
  pakket: {
    dag: 'zaterdag 16 januari 2027', tijd: '20:00',
    gelezen: 'di 22 dec 2026',
    titel: 'Why are hockey pucks frozen before the game?',
    intro: 'Hockey pucks are made of rubber, and natural rubber is one of the most elastic substances known: a puck that stores more energy bounces higher. To take some of the bounce out, pucks are frozen before a game. The NHL protocol is to keep pucks frozen between 14 and 20 degrees Fahrenheit in a cooler at ice level, and referees and linesmen swap out pucks during breaks in the action. A typical NHL game uses 15 to 20 pucks. The cold also reduces friction on the ice and makes the puck easier to control.',
    feiten: ['"To take some of the bounce out of a puck for a game, it\'s frozen beforehand, and even kept frozen between periods." (Exploratorium)',
      '"Natural rubber is one of the most elastic substances known." "if the puck is storing more energy, it will bounce higher." (Exploratorium)',
      '"The NHL protocol is to keep pucks frozen between 14 and 20 degrees Fahrenheit in a cooler stored and available ice level." (NHL.com, 2019)',
      '"NHL referees and linesmen will swap out pucks during breaks in the action to keep the puck movement at a maximum." (NHL.com)',
      '"The typical NHL game requires 15 to 20 pucks" (NHL.com)',
      '"The freeze treatment reduces the level of friction the puck encounters on the ice surface"; pucks "easier to keep on the stick or control when receiving a pass." (NHL.com)'],
    bronnen: [['NHL.com, "Professor of the Puck", Bob Condor (August 11, 2019)', 'https://www.nhl.com/kraken/news/professor-of-the-puck-308491498'],
      ['Exploratorium, "Science of Hockey: Sticks and Pucks"', 'https://annex.exploratorium.edu/hockey/gear2.html']],
    hashtags: '#Shorts #hockey #nhl #science',
    tags: 'hockey, hockey puck, frozen puck, nhl, ice hockey, rubber, bounce, friction, freezer, sports science, science, why things are the way they are, everyday history, shorts',
    md: [['NHL.com, "Professor of the Puck", Bob Condor (11 aug 2019; gelezen via hulpagent di 22 dec 2026)', 'https://www.nhl.com/kraken/news/professor-of-the-puck-308491498',
      ['"The NHL protocol is to keep pucks frozen between 14 and 20 degrees Fahrenheit in a cooler stored and available ice level." Daarom "14-20°F, at ice level".',
        '"NHL referees and linesmen will swap out pucks during breaks in the action".',
        '"The typical NHL game requires 15 to 20 pucks". Andere aantallen (25-30, 80) staan alleen op andere sites; die noemen we niet.',
        '"The freeze treatment reduces the level of friction the puck encounters on the ice surface"; "easier to keep on the stick or control when receiving a pass."']],
      ['Exploratorium, "Science of Hockey: Sticks and Pucks"', 'https://annex.exploratorium.edu/hockey/gear2.html',
      ['"To take some of the bounce out of a puck for a game, it\'s frozen beforehand, and even kept frozen between periods." Daarom de haak: een warme puck stuitert.',
        '"Natural rubber is one of the most elastic substances known."; "if the puck is storing more energy, it will bounce higher."']]],
    niet: '- Niet gezegd: hoe vaak de puck precies gewisseld wordt ("elke 2 minuten" staat alleen op fansites); meer dan 20 pucks per wedstrijd; meetcijfers over stuiteren; een regelnummer. De scheidsrechter en spelers zijn eenvoudige getekende figuren, zonder clubnaam of logo. Baan, vriezer en decor zijn eigen tekenwerk.',
  },
  scenes: [
    opener({ vraag: 'Why are hockey pucks *frozen*?', stem: 'Why do NHL pucks go in a freezer before the game?', ding: koudePuck, schaal: 1.0, kleur: ['#DCEFF8', '#C2E2F2'] }),
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Because a warm puck bounces way too much!', stemStart: 0.05, bron: EXP, bronStart: 'bounces', camera: { stoot: ['bounces'] }, geluid: [[0.04, 'klap'], ['warm', 'tik', 0.4], ['bounces', 'boem', 0.5]],
      teken: h => haak(h) + h.kin('Warm pucks *bounce*!', { y: 300, g: 104, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Bounce? It\'s just a lump of rubber!', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => schilderij(h) + h.kin('Just *rubber*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Exactly. Natural rubber is one of the most elastic things we know.', bron: EXP, bronStart: 'rubber', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1350] }, geluid: [['rubber', 'pop', 0.5], ['elastic', 'boem', 0.5]],
      teken: elastisch, tekst: h => h.kin('Super *elastic*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And a warmer puck stores more energy, so it bounces higher.', in: 'flits', bron: EXP, bronStart: 'warmer', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1400] }, geluid: [['warmer', 'tik', 0.4], ['energy', 'whoosh', 0.45], ['higher', 'pop', 0.5]],
      teken: warm, tekst: h => h.kin('Warm = *bouncy*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So before the game, the pucks go into a cooler. NHL rule: frozen between 14 and 20 degrees Fahrenheit.', in: 'zweep', bron: NHL, bronStart: 'cooler', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1250] }, geluid: [['cooler', 'kras', 0.5], ['NHL', 'tik', 0.4], ['14', 'ding', 0.5]],
      teken: vries, tekst: h => h.kin('Into the *freezer*', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And when they warm up during the game?', in: 'flits', duoPlek: { x: 300, y: 1900, s: 0.5 }, camera: { zoom: [1.06, 1.1], midden: [540, 1250] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => vries({ ...h, t: 2, op: () => 0 }), tekst: h => h.kin('And during the *game*?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'The referees swap in fresh cold ones during breaks. A game can use 15 to 20 pucks!', bron: NHL, bronStart: 'swap', duoPlek: { x: 540, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300], stoot: ['15'] }, geluid: [['swap', 'whoosh', 0.5], ['breaks', 'tik', 0.4], ['15', 'boem', 0.55]],
      teken: wissel, tekst: h => h.kin('*Swap* the puck', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And a cold puck has less friction on the ice, and stays on the stick more easily.', in: 'zweep', bron: NHL, bronStart: 'friction', duoPlek: { x: 880, y: 1900, s: 0.5 }, camera: { zoom: [1.0, 1.05], midden: [540, 1400] }, geluid: [['friction', 'whoosh', 0.5], ['stick', 'tik', 0.45]],
      teken: glij, tekst: h => h.kin('Cold = *fast*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'So hockey is played with a giant ice cube!', camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => slot(h) + h.kin('A rubber *ice cube*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Pretty much! Frozen rubber on frozen water. Less bounce, more speed.', camera: { zoom: [1.07, 1.0] }, geluid: [['Frozen', 'tik', 0.4], ['bounce', 'pop', 0.4], ['speed', 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Less bounce, more *speed*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [1, 2, 9, 10],
  kast: { 1: [VR.puck, VR.vlok], 2: [VR.thermo, VR.puck], 9: [VR.vlok, VR.stick], 10: [VR.puck, VR.thermo] },
  kleding: { vraag: 'halsdoek', antwoord: 'wintermuts' },
});
