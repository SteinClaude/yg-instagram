// YS59P2 — PROEFVERSIE 2 van YS59 (Why is Santa red?), na de opmerkingen van Andries bij proef 1 (wo 16 dec 2026, gesproken;
// letterlijk in docs/feedback-duo-kwaliteit.md). Dit is een proef: geen pakket, niets ingepland, geen stijl OK.
// Bovenop proef 1 (YS59P: strakker script, meegroeiende tijdlijn):
//  1. mond: de mond volgt de sterkte van de stem en klapt tussen woorden niet meer dicht (script.mond = 2);
//  2. bronbalk: zelfde vorm en plek, andere kleur (inkt met geel in plaats van rood);
//  3. de twee vitrines in het museum tonen per scène iets nieuws dat bij het onderwerp past;
//  4. het uitlegvlak: de camera schuift langzaam in op het schilderij, zodat het oog bij wat er gezegd wordt blijft;
//  5. en 6. letters en notitieblokje: het gele memoblok (optie B; Andries wo 16 dec 2026 20:18: "b");
//  7. Peertje en het Vraagteken dragen een passend stuk kleding: kerstmuts en sjaal. De poppetjes zelf blijven gelijk.
//  8. (do 17 dec) de intro opent met "Not Coke!"; 9. hogere kwaliteit van de bewegende voorwerpen: een echte tekenpen die
//     het pak inkleurt, een stempel die neerkomt en indeukt, draaiende glinsters, en vitrinevoorwerpen in de stijl van het duo.
const P = require('./YS59P.cjs');
// hogere kwaliteit van de bewegende voorwerpen in de tekeningen van YS59 (pen, stempel, glinsters); YS59 zelf blijft gelijk
require('./YS59.cjs').OPT.hoog = true;
const I = '#16161A', ROOD = '#D9432B', GROEN = '#2F7D5B', BLAUW = '#4E8FB8', PAARS = '#7A5CC9', GEEL = '#F2C230', WIT = '#FFFDF7', BRUIN = '#7A4B2A';
const lijn = `stroke="${I}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

// ---------------------------------------------------------------- voorwerpen voor de vitrines (rond 0,0; bodem op y 70)
// Proef do 17 dec ("hogere kwaliteit van de objecten die bewegen"): elk voorwerp in de stijl van het duo, met een dikke
// inktrand, een schaduwkant en een glans, zoals Peertje en het Vraagteken.
let nr = 0;
const donker = (c, f = 0.72) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
// cel: vorm (functie die attributen krijgt) met inktrand, schaduw rechtsonder en basiskleur linksboven
const cel = (vorm, basis, diep = donker(basis), dx = 5, dy = 6, rand = 12) => { const id = 'vc' + (++nr);
  return vorm(`fill="${I}" stroke="${I}" stroke-width="${rand}" stroke-linejoin="round"`)
    + `<clipPath id="${id}">${vorm('')}</clipPath><g clip-path="url(#${id})">${vorm(`fill="${diep}"`)}<g transform="translate(${-dx} ${-dy})">${vorm(`fill="${basis}"`)}</g></g>`; };
const R = (x, y, w, h, rx = 0) => a => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${a}/>`;
const C = (cx, cy, r) => a => `<circle cx="${cx}" cy="${cy}" r="${r}" ${a}/>`;
const Pd = d => a => `<path d="${d}" ${a}/>`;
const gl = (d, w = 6, o = 0.75) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w}" stroke-linecap="round" stroke-opacity="${o}"/>`;
const bal = (x, y, r, k) => cel(C(x, y, r), k, donker(k), 2, 2, 8) + `<circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${(r * 0.28).toFixed(1)}" fill="#FFFFFF" fill-opacity="0.85"/>`;
const DING = {
  boom: () => cel(R(-11, 46, 22, 24, 3), BRUIN)
    + cel(Pd('M 0 -74 L 50 -6 L 26 -6 L 58 50 L -58 50 L -26 -6 L -50 -6 Z'), GROEN)
    + `<path d="M -34 8 Q 0 22 30 -2 M -46 40 Q 0 54 46 30" fill="none" stroke="${WIT}" stroke-width="5" stroke-linecap="round" stroke-opacity="0.8"/>`
    + gl('M -12 -50 L -30 -14', 5, 0.5)
    + bal(-20, 30, 8, ROOD) + bal(24, 16, 8, GEEL) + bal(4, -22, 7, ROOD) + bal(-30, 0, 6, BLAUW)
    + cel(Pd('M 0 -94 L 7 -81 L 21 -80 L 10 -70 L 13 -56 L 0 -63 L -13 -56 L -10 -70 L -21 -80 L -7 -81 Z'), GEEL, donker(GEEL), 2, 2, 8),
  cadeau: () => cel(R(-46, -6, 92, 76, 6), ROOD) + cel(R(-52, -28, 104, 26, 5), ROOD)
    + cel(R(-9, -28, 18, 98), GEEL, donker(GEEL), 2, 2, 8)
    + cel(Pd('M 0 -30 Q -36 -68 -42 -38 Q -42 -24 0 -30 Z'), GEEL, donker(GEEL), 3, 3, 9) + cel(Pd('M 0 -30 Q 36 -68 42 -38 Q 42 -24 0 -30 Z'), GEEL, donker(GEEL), 3, 3, 9)
    + gl('M -36 8 L -36 50', 6, 0.5),
  palet: () => cel(Pd('M -50 40 Q -64 -30 -6 -50 Q 56 -66 58 -10 Q 60 22 30 18 Q 10 16 14 36 Q 18 60 -14 62 Q -42 64 -50 40 Z'), '#E8C99A')
    + bal(-24, -18, 10, ROOD) + bal(6, -30, 10, GEEL) + bal(34, -16, 10, BLAUW) + bal(-30, 18, 10, GROEN)
    + `<circle cx="-4" cy="40" r="9" fill="#E9DFC9" stroke="${I}" stroke-width="5"/>` + gl('M -46 10 Q -48 -20 -20 -40', 5, 0.5),
  penseel: () => `<g transform="rotate(-28)">` + cel(R(-8, -62, 16, 96, 7), BRUIN, donker(BRUIN), 3, 3, 10) + gl('M -3 -52 L -3 20', 4, 0.55)
    + cel(R(-11, 30, 22, 20, 2), '#C3C7D0', '#8E94A0', 3, 3, 10)
    + cel(Pd('M -11 50 Q -14 74 0 90 Q 14 74 11 50 Z'), ROOD, donker(ROOD), 3, 3, 10) + `</g>`,
  mijter: () => cel(Pd('M -40 60 L -44 -10 Q -30 -60 0 -80 Q 30 -60 44 -10 L 40 60 Z'), ROOD)
    + `<path d="M 0 -76 L 0 58 M -42 20 L 42 20" stroke="${I}" stroke-width="14"/><path d="M 0 -76 L 0 58 M -42 20 L 42 20" stroke="${GEEL}" stroke-width="8"/>`
    + cel(Pd('M -9 -14 L 9 -14 L 9 -8 L -9 -8 Z M -3 -22 L 3 -22 L 3 0 L -3 0 Z'), WIT, '#D9D6E2', 1, 1, 5) + gl('M -28 -6 Q -22 -40 -6 -60', 5, 0.5),
  inkt: () => cel(Pd('M -34 70 L -34 30 Q -34 14 -18 10 L -18 -4 L 18 -4 L 18 10 Q 34 14 34 30 L 34 70 Z'), '#33406A', '#222B48')
    + cel(R(-22, -14, 44, 14, 3), '#2E2E36', I, 2, 2, 8) + gl('M -24 30 L -24 60', 6, 0.5)
    + cel(Pd('M 6 -8 Q 30 -62 54 -94 Q 42 -50 14 -6 Z'), WIT, '#D9D6E2', 3, 3, 9)
    + `<path d="M 10 -8 Q 32 -54 52 -90" fill="none" stroke="${I}" stroke-width="2.5" stroke-opacity="0.6"/>`,
  pak: kleur => `<path d="M -10 -70 Q 0 -86 10 -70" fill="none" stroke="#9AA0AA" stroke-width="6" stroke-linecap="round"/><path d="M -50 -54 L 50 -54" stroke="#6E747E" stroke-width="10" stroke-linecap="round"/>`
    + cel(Pd('M -44 -52 L -58 30 L -30 32 L -30 70 L 30 70 L 30 32 L 58 30 L 44 -52 Z'), kleur)
    + cel(R(-30, 56, 60, 16, 4), WIT, '#D9D6E2', 2, 2, 8) + cel(R(-8, -52, 16, 108), WIT, '#D9D6E2', 2, 2, 8)
    + `<rect x="-31" y="8" width="62" height="14" fill="${I}"/><rect x="-10" y="6" width="20" height="18" rx="3" fill="none" stroke="${GEEL}" stroke-width="5"/>`
    + gl('M -40 -36 L -48 16', 6, 0.45),
  muts: () => cel(Pd('M -50 40 Q -42 -40 10 -56 Q 46 -62 60 -26 Q 40 -30 34 0 Q 30 22 42 40 Z'), ROOD)
    + cel(R(-60, 30, 112, 32, 16), WIT, '#D9D6E2', 3, 3, 10) + cel(C(62, -26, 16), WIT, '#D9D6E2', 3, 3, 10) + gl('M -34 14 Q -30 -24 0 -40', 6, 0.5),
  laars: () => cel(Pd('M -30 -60 L 18 -60 L 18 30 Q 56 30 60 56 L 60 70 L -30 70 Z'), '#3A3A44', '#1F1F26')
    + cel(R(-36, -66, 60, 24, 10), WIT, '#D9D6E2', 3, 3, 10) + gl('M -20 -34 L -20 50', 6, 0.35),
  lijst: () => cel(R(-50, -66, 100, 130, 4), GEEL, donker(GEEL)) + `<rect x="-36" y="-52" width="72" height="102" fill="#FBF3E2" stroke="${I}" stroke-width="4"/>`
    + cel(C(0, -10, 18), '#F7CBA8', '#E2A784', 2, 2, 7) + cel(Pd('M -22 -24 Q 0 -56 24 -26 Z'), ROOD, donker(ROOD), 2, 2, 7)
    + cel(Pd('M -20 2 Q 0 36 20 2 Z'), WIT, '#D9D6E2', 2, 2, 7) + cel(Pd('M -30 50 Q 0 18 30 50 Z'), ROOD, donker(ROOD), 2, 2, 7),
};
// klein glinstersterretje als het voorwerp binnenkomt
const ster = (x, y, r, q) => { if (q <= 0 || q >= 1) return ''; const k = r * Math.sin(q * Math.PI), f = v => v.toFixed(1);
  return `<path d="M ${f(x)} ${f(y - k)} Q ${f(x + k * 0.18)} ${f(y - k * 0.18)} ${f(x + k)} ${f(y)} Q ${f(x + k * 0.18)} ${f(y + k * 0.18)} ${f(x)} ${f(y + k)} Q ${f(x - k * 0.18)} ${f(y + k * 0.18)} ${f(x - k)} ${f(y)} Q ${f(x - k * 0.18)} ${f(y - k * 0.18)} ${f(x)} ${f(y - k)} Z" fill="${GEEL}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`; };
// Een vitrine van het museumdecor (glas x−66..x+66, y 1060..1236) opnieuw vullen; het voorwerp springt er zacht in,
// zweeft daarna heel licht (alsof het op een draaiplateau staat) en krijgt bij binnenkomst een glinster.
const vitrine = (h, x, ding, kleur) => { const q = h.veer(h.klem((h.t - 0.15) / 0.35)), sc = (0.55 + 0.45 * q).toFixed(3);
  const zw = 3 * Math.sin(h.t * 2.2 + x * 0.01), dr = 2.5 * Math.sin(h.t * 1.5 + x * 0.02);
  return `<rect x="${x - 66}" y="1060" width="132" height="176" fill="#E4EEF0" stroke="${I}" stroke-width="6"/>`
    + `<ellipse cx="${x}" cy="1222" rx="${(46 - zw).toFixed(1)}" ry="8" fill="${I}" fill-opacity="0.16"/>`
    + `<g transform="translate(${x} ${(1150 + zw).toFixed(1)}) rotate(${dr.toFixed(2)}) scale(${(0.78 * +sc).toFixed(3)})" opacity="${Math.min(1, q * 2).toFixed(3)}">${DING[ding](kleur)}</g>`
    + ster(x + 40, 1092, 16, h.klem((h.t - 0.3) / 0.5))
    + `<path d="M ${x - 46} 1080 L ${x - 46} 1150" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-opacity="0.7"/>`; };

// welk voorwerp in welke vitrine, per scène (index in YS59; de vervallen scènes 3 en 9 staan er niet in)
const KAST = {
  2: [['palet'], ['boom']],
  4: [['mijter'], ['penseel']],
  5: [['inkt'], ['pak', ROOD]],
  6: [['cadeau'], ['boom']],
  7: [['pak', GROEN], ['pak', BLAUW]],
  8: [['muts'], ['laars']],
  10: [['pak', ROOD], ['lijst']],
  11: [['penseel'], ['cadeau']],
};
const OUD = [0, 1, 2, 4, 5, 6, 7, 8, 10, 11, 12, 13];   // volgorde van de scènes in proef 1
// Intro (Andries wo 16 dec 2026 ±20:45: "intro beter maken, em moet beginnen met not coke"): de stem opent met "Not Coke!",
// gelijk met de tekst in beeld; het einde ("Not Coke. Santa was red first!") sluit daarop aan.
const INTRO = [
  { stem: 'Not Coke! Santa was red long before their ads.', stemStart: 0.05, bronStart: 'long', camera: { zoom: [1, 1.06], stoot: ['Not', 'red'] },
    geluid: [[0.04, 'klap'], ['Not', 'boem', 0.75], ['red', 'ding', 0.5]],
    // de stempel MYTH! viel op "didn't"; dat woord is weg, dus hij valt nu op "Not"
    tekenOm: oud => h => { const h2 = Object.create(h); h2.op = (w, f) => h.op(w === 'didn' ? 'Not' : w, f); return oud(h2); } },
  { stem: 'What? Everyone says Coke did it!' },
];
const scenes = P.scenes.map((s0, i) => {
  const { tekenOm, ...nieuw } = INTRO[i] || {};
  const s = { ...s0, ...nieuw, ...(tekenOm ? { teken: tekenOm(s0.teken) } : {}) };
  const oud = OUD[i], k = KAST[oud], uitleg = s.decor === 'museum' && s.shot !== 'dichtbij';
  const teken = s.teken;
  return { ...s, kaartStijl: 'memo', bronKleur: 'inkt',
    // camera schuift langzaam in op het schilderij (het uitlegvlak) terwijl Peertje uitlegt
    ...(uitleg ? { camera: { ...(s.camera || {}), zoom: [1.0, 1.07], midden: [540, 840] } } : {}),
    teken: h => (k ? vitrine(h, 190, k[0][0], k[0][1]) + vitrine(h, 890, k[1][0], k[1][1]) : '') + teken(h) };
});
module.exports = { ...P, code: 'YS59P2', map: '2026-12-16-YS59P2-santa-proef-2', mond: 2,
  duo: { ...P.duo, vraag: { ...P.duo.vraag, kleding: 'sjaal' }, antwoord: { ...P.duo.antwoord, kleding: 'kerstmuts' } }, scenes };
