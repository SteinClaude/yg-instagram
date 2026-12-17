// YS59P2 — PROEFVERSIE 2 van YS59 (Why is Santa red?), na de opmerkingen van Andries bij proef 1 (wo 16 dec 2026, gesproken;
// letterlijk in docs/feedback-duo-kwaliteit.md). Dit is een proef: geen pakket, niets ingepland, geen stijl OK.
// Bovenop proef 1 (YS59P: strakker script, meegroeiende tijdlijn):
//  1. mond: de mond volgt de sterkte van de stem en klapt tussen woorden niet meer dicht (script.mond = 2);
//  2. bronbalk: zelfde vorm en plek, andere kleur (inkt met geel in plaats van rood);
//  3. de twee vitrines in het museum tonen per scène iets nieuws dat bij het onderwerp past;
//  4. het uitlegvlak: de camera schuift langzaam in op het schilderij, zodat het oog bij wat er gezegd wordt blijft;
//  5. en 6. letters en notitieblokje: het gele memoblok (optie B; Andries wo 16 dec 2026 20:18: "b");
//  7. Peertje en het Vraagteken dragen een passend stuk kleding: kerstmuts en sjaal. De poppetjes zelf blijven gelijk.
const P = require('./YS59P.cjs');
const I = '#16161A', ROOD = '#D9432B', GROEN = '#2F7D5B', BLAUW = '#4E8FB8', PAARS = '#7A5CC9', GEEL = '#F2C230', WIT = '#FFFDF7', BRUIN = '#7A4B2A';
const lijn = `stroke="${I}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

// ---------------------------------------------------------------- voorwerpen voor de vitrines (rond 0,0; bodem op y 70)
const DING = {
  boom: () => `<rect x="-10" y="48" width="20" height="22" fill="${BRUIN}" ${lijn}/>`
    + `<path d="M 0 -74 L 50 -6 L 26 -6 L 58 50 L -58 50 L -26 -6 L -50 -6 Z" fill="${GROEN}" ${lijn}/>`
    + `<circle cx="-20" cy="30" r="7" fill="${ROOD}"/><circle cx="22" cy="18" r="7" fill="${GEEL}"/><circle cx="4" cy="-20" r="6" fill="${ROOD}"/>`
    + `<path d="M 0 -92 L 6 -80 L 19 -79 L 9 -70 L 12 -57 L 0 -64 L -12 -57 L -9 -70 L -19 -79 L -6 -80 Z" fill="${GEEL}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`,
  cadeau: () => `<rect x="-46" y="-6" width="92" height="76" rx="6" fill="${ROOD}" ${lijn}/><rect x="-52" y="-28" width="104" height="26" rx="5" fill="${ROOD}" ${lijn}/>`
    + `<rect x="-9" y="-28" width="18" height="98" fill="${GEEL}" stroke="${I}" stroke-width="5"/>`
    + `<path d="M 0 -30 Q -34 -66 -40 -38 Q -40 -26 0 -30 Q 34 -66 40 -38 Q 40 -26 0 -30 Z" fill="${GEEL}" ${lijn}/>`,
  palet: () => `<path d="M -50 40 Q -64 -30 -6 -50 Q 56 -66 58 -10 Q 60 22 30 18 Q 10 16 14 36 Q 18 60 -14 62 Q -42 64 -50 40 Z" fill="#E8C99A" ${lijn}/>`
    + `<circle cx="-24" cy="-18" r="10" fill="${ROOD}"/><circle cx="6" cy="-30" r="10" fill="${GEEL}"/><circle cx="34" cy="-16" r="10" fill="${BLAUW}"/><circle cx="-30" cy="18" r="10" fill="${GROEN}"/>`
    + `<circle cx="-4" cy="40" r="9" fill="#E9DFC9" stroke="${I}" stroke-width="5"/>`,
  penseel: () => `<g transform="rotate(-28)"><rect x="-8" y="-60" width="16" height="96" rx="6" fill="${BRUIN}" ${lijn}/><rect x="-11" y="30" width="22" height="20" fill="#B8BCC6" ${lijn}/>`
    + `<path d="M -11 50 Q -14 74 0 88 Q 14 74 11 50 Z" fill="${ROOD}" ${lijn}/></g>`,
  mijter: () => `<path d="M -40 60 L -44 -10 Q -30 -60 0 -80 Q 30 -60 44 -10 L 40 60 Z" fill="${ROOD}" ${lijn}/>`
    + `<path d="M 0 -78 L 0 60 M -42 20 L 42 20" stroke="${GEEL}" stroke-width="10"/><path d="M -42 20 L 42 20" stroke="${I}" stroke-width="3" stroke-opacity="0.3"/>`
    + `<path d="M -8 -10 L 8 -10 M 0 -18 L 0 2" stroke="${WIT}" stroke-width="6" stroke-linecap="round"/>`,
  inkt: () => `<path d="M -34 70 L -34 30 Q -34 14 -18 10 L -18 -4 L 18 -4 L 18 10 Q 34 14 34 30 L 34 70 Z" fill="#2A3550" ${lijn}/>`
    + `<rect x="-22" y="-14" width="44" height="14" rx="3" fill="${I}"/>`
    + `<path d="M 6 -8 Q 30 -60 52 -92 Q 40 -50 14 -6 Z" fill="${WIT}" ${lijn}/>`,
  pak: kleur => `<path d="M -10 -70 Q 0 -86 10 -70" fill="none" stroke="#9AA0AA" stroke-width="6" stroke-linecap="round"/><path d="M -50 -54 L 50 -54" stroke="#9AA0AA" stroke-width="8" stroke-linecap="round"/>`
    + `<path d="M -44 -52 L -58 30 L -30 32 L -30 70 L 30 70 L 30 32 L 58 30 L 44 -52 Z" fill="${kleur}" ${lijn}/>`
    + `<rect x="-30" y="56" width="60" height="16" fill="${WIT}" ${lijn}/><rect x="-8" y="-52" width="16" height="108" fill="${WIT}" stroke="${I}" stroke-width="4"/>`
    + `<rect x="-30" y="10" width="60" height="12" fill="${I}"/>`,
  muts: () => `<path d="M -50 40 Q -42 -40 10 -56 Q 46 -62 60 -26 Q 40 -30 34 0 Q 30 22 42 40 Z" fill="${ROOD}" ${lijn}/>`
    + `<rect x="-60" y="30" width="112" height="32" rx="16" fill="${WIT}" ${lijn}/><circle cx="62" cy="-26" r="16" fill="${WIT}" ${lijn}/>`,
  laars: () => `<path d="M -30 -60 L 18 -60 L 18 30 Q 56 30 60 56 L 60 70 L -30 70 Z" fill="#2E2E36" ${lijn}/>`
    + `<rect x="-36" y="-66" width="60" height="24" rx="10" fill="${WIT}" ${lijn}/>`,
  lijst: () => `<rect x="-50" y="-66" width="100" height="130" rx="4" fill="${GEEL}" ${lijn}/><rect x="-36" y="-52" width="72" height="102" fill="#FBF3E2" stroke="${I}" stroke-width="4"/>`
    + `<circle cx="0" cy="-10" r="18" fill="#F7CBA8" stroke="${I}" stroke-width="4"/><path d="M -22 -24 Q 0 -54 24 -26 Z" fill="${ROOD}" stroke="${I}" stroke-width="4"/>`
    + `<path d="M -20 2 Q 0 36 20 2 Z" fill="${WIT}" stroke="${I}" stroke-width="4"/><path d="M -30 50 Q 0 18 30 50 Z" fill="${ROOD}" stroke="${I}" stroke-width="4"/>`,
};
// Een vitrine van het museumdecor (glas x−66..x+66, y 1060..1236) opnieuw vullen; het voorwerp springt er zacht in.
const vitrine = (h, x, ding, kleur) => { const q = h.veer(h.klem((h.t - 0.15) / 0.35)), sc = (0.55 + 0.45 * q).toFixed(3);
  return `<rect x="${x - 66}" y="1060" width="132" height="176" fill="#E4EEF0" stroke="${I}" stroke-width="6"/>`
    + `<ellipse cx="${x}" cy="1222" rx="46" ry="8" fill="${I}" fill-opacity="0.14"/>`
    + `<g transform="translate(${x} 1150) scale(${(0.78 * +sc).toFixed(3)})" opacity="${Math.min(1, q * 2).toFixed(3)}">${DING[ding](kleur)}</g>`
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
