// YS55 — Why do we get goosebumps?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Werkwijze zoals YS54 (Andries zo 29 nov 2026): groot uitlegvlak met een animatie per stap, en het beeld gaat naar een
// plek die bij het onderwerp past (hier het nieuwe decor winter). Plan akkoord: "Goed, maak proefversie" (zo 29 nov ±17:46).
// Bronnen (uitgezocht zo 29 nov 2026): NIH Research Matters, "What goosebumps are for" (28 jul 2020); Harvard Gazette,
// "Getting to the bottom of goosebumps" (20 jul 2020); Scientific American, "Why do humans get 'goosebumps' …" (2003).
// Niet gezegd: "nutteloos" (het onderzoek van 2020 spreekt dat tegen), "adrenaline" (de bronnen van 2020 spreken van
// zenuwen), "kippenvel houdt ons warm", "kippenvel laat ons haar groeien" (alleen bij muizen gezien).
const NIH = 'NIH';
const HG = 'Harvard Gazette';
const SA = 'Scientific American';

const I = '#16161A', KRIJT = '#F4F1E6', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#5FA35A', BLAUW = '#4E8FB8', GRIJS = '#6E7179';
const HUID = '#F2C7A5', HUIDD = '#E2A88A', DERMIS = '#F6D9C6', SPIER = '#C94B3B', VLAK = '#FBF7EC', WARM = '#F08A3C';
const klem = x => Math.max(0, Math.min(1, x));
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).
const paneel = (kop = '', op = 1) => `<rect x="80" y="622" width="940" height="420" rx="30" fill="#000000" fill-opacity="0.18"/>`
  + `<rect x="70" y="610" width="940" height="420" rx="30" fill="${VLAK}" stroke="${I}" stroke-width="7"/>` + (kop ? label(540, 668, kop, GRIJS, op, 30) : '');
const tag = (x, y, tekst, kleur, op = 1, grootte = 30) => { const w = tekst.length * grootte * 0.62 + 28;
  return `<g opacity="${op}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - grootte * 0.95).toFixed(1)}" width="${w.toFixed(1)}" height="${(grootte * 1.35).toFixed(1)}" rx="10" fill="${VLAK}" stroke="${I}" stroke-width="4"/>${label(x, y, tekst, kleur, 1, grootte)}</g>`; };
const pijl = (x1, y1, x2, y2, kleur = I, op = 1) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 22;
  return `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${kleur}" stroke-width="7" stroke-linecap="round" stroke-opacity="${op}"/>`
    + `<path d="M ${x2} ${y2} L ${(x2 - k * Math.cos(a - 0.5)).toFixed(1)} ${(y2 - k * Math.sin(a - 0.5)).toFixed(1)} L ${(x2 - k * Math.cos(a + 0.5)).toFixed(1)} ${(y2 - k * Math.sin(a + 0.5)).toFixed(1)} Z" fill="${kleur}" fill-opacity="${op}"/>`; };

// Doorsnede van de huid met één haar; k 0..1 = hoe ver het spiertje samentrekt (haar rechtop, bultje)
const huid = (x, y, s = 1, k = 0) => { const hoek = -55 + 50 * k, bult = 26 * k, dik = 10 + 8 * k, kort = 1 - 0.25 * k, top = -90 - bult;
  const L = 260 - (s > 0.8 ? 110 : 0) * k;   // groot rechtop iets korter, zodat het haar binnen het uitlegvlak blijft
  const ax = Math.cos((hoek - 90) * Math.PI / 180), ay = Math.sin((hoek - 90) * Math.PI / 180);
  return `<g transform="translate(${x} ${y}) scale(${s})">`
    + `<path d="M -260 -90 L -70 -90 Q 0 ${-90 - 2 * bult} 70 -90 L 260 -90 L 260 120 L -260 120 Z" fill="${DERMIS}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M -260 -90 L -70 -90 Q 0 ${-90 - 2 * bult} 70 -90 L 260 -90 L 260 -60 L 70 -60 Q 0 ${-60 - 2 * bult} -70 -60 L -260 -60 Z" fill="${HUID}" stroke="${I}" stroke-width="4"/>`
    + `<path d="M -22 120 Q -30 40 -12 ${top + 20} L 12 ${top + 20} Q 30 40 22 120 Z" fill="#E8B79A" stroke="${I}" stroke-width="4"/>`
    + `<path d="M 16 70 Q ${70 * kort} ${30 - 10 * k} ${120 * kort} ${-55 - 10 * k}" fill="none" stroke="${SPIER}" stroke-width="${dik.toFixed(1)}" stroke-linecap="round"/>`
    + `<path d="M 0 60 L ${(ax * L).toFixed(1)} ${(ay * L + 40).toFixed(1)}" stroke="#3A2A20" stroke-width="9" stroke-linecap="round"/></g>`; };
// Arm met kippenvel (n 0..1: hoeveel bultjes)
const arm = (x, y, s = 1, n = 1) => { let b = ''; for (let i = 0; i < 18; i++) { if (i / 18 >= n) break; const bx = -150 + (i % 6) * 60 + (i % 2) * 20, by = -30 + Math.floor(i / 6) * 32; b += `<circle cx="${bx}" cy="${by}" r="7" fill="${HUIDD}" stroke="${I}" stroke-width="2"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-200" y="-70" width="400" height="140" rx="70" fill="${HUID}" stroke="${I}" stroke-width="6"/>${b}</g>`; };
// Geplukte kip
const kip = (x, y, s = 1) => { let b = ''; for (let i = 0; i < 14; i++) { const a = i * 0.9, r = 40 + (i % 3) * 18; b += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r * 0.7).toFixed(1)}" r="6" fill="#E9B99A" stroke="${I}" stroke-width="2"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="110" ry="80" fill="#F6D2B5" stroke="${I}" stroke-width="6"/>`
    + `<path d="M -80 -40 Q -110 -90 -120 -120" stroke="#F6D2B5" stroke-width="30" stroke-linecap="round"/><circle cx="-125" cy="-135" r="34" fill="#F6D2B5" stroke="${I}" stroke-width="5"/><path d="M -150 -165 q 8 -24 18 0 q 8 -24 18 0 q 8 -24 18 0" fill="#D9432B" stroke="${I}" stroke-width="4"/><path d="M -158 -132 L -184 -124 L -158 -116 Z" fill="#F2C230" stroke="${I}" stroke-width="3"/><circle cx="-132" cy="-140" r="5" fill="${I}"/>`
    + `<path d="M -100 20 L -150 60 M 90 30 L 130 80 M 100 25 L 150 70" stroke="#F6D2B5" stroke-width="22" stroke-linecap="round"/><path d="M -100 20 L -150 60 M 90 30 L 130 80 M 100 25 L 150 70" stroke="${I}" stroke-width="4" stroke-opacity="0.6"/>${b}</g>`; };
// Kat; dik 0..1 = haren overeind
const kat = (x, y, s = 1, dik = 0) => { const r = 70 + 26 * dik; let haren = '';
  for (let i = 0; i < 26; i++) { const a = Math.PI + i * Math.PI / 25, l = 6 + 26 * dik; haren += `<path d="M ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * 0.75).toFixed(1)} L ${(Math.cos(a) * (r + l)).toFixed(1)} ${(Math.sin(a) * (r + l) * 0.75).toFixed(1)}" stroke="#3A3A44" stroke-width="7" stroke-linecap="round"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})">${haren}<ellipse cx="0" cy="0" rx="${r}" ry="${(r * 0.75).toFixed(1)}" fill="#4A4A55" stroke="${I}" stroke-width="6"/>`
    + `<circle cx="${r * 0.9}" cy="${-r * 0.55}" r="46" fill="#4A4A55" stroke="${I}" stroke-width="6"/><path d="M ${r * 0.9 - 36} ${-r * 0.55 - 30} L ${r * 0.9 - 26} ${-r * 0.55 - 70} L ${r * 0.9 - 4} ${-r * 0.55 - 40} Z M ${r * 0.9 + 4} ${-r * 0.55 - 40} L ${r * 0.9 + 26} ${-r * 0.55 - 70} L ${r * 0.9 + 36} ${-r * 0.55 - 30} Z" fill="#4A4A55" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
    + `<circle cx="${r * 0.9 - 16}" cy="${-r * 0.55 - 6}" r="8" fill="#F2D27A"/><circle cx="${r * 0.9 + 16}" cy="${-r * 0.55 - 6}" r="8" fill="#F2D27A"/>`
    + `<path d="M ${-r} 0 Q ${-r - 60} ${-40 - 30 * dik} ${-r - 30} ${-90 - 30 * dik}" fill="none" stroke="#4A4A55" stroke-width="${18 + 14 * dik}" stroke-linecap="round"/></g>`; };
// Muis met haarstamcellen (gloed 0..1) en nieuwe haartjes (g 0..1)
const muis = (x, y, s = 1, gloed = 0, g = 0) => { let haren = '';
  if (g > 0.02) for (let i = 0; i < 16; i++) { const a = Math.PI + i * Math.PI / 15, l = 4 + 22 * g; haren += `<path d="M ${(Math.cos(a) * 90).toFixed(1)} ${(Math.sin(a) * 56).toFixed(1)} L ${(Math.cos(a) * (90 + l)).toFixed(1)} ${(Math.sin(a) * (56 + l)).toFixed(1)}" stroke="#8A8A96" stroke-width="6" stroke-linecap="round"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})">${haren}<ellipse cx="0" cy="0" rx="90" ry="56" fill="#C9C9D2" stroke="${I}" stroke-width="6"/>`
    + `<circle cx="84" cy="-30" r="30" fill="#C9C9D2" stroke="${I}" stroke-width="5"/><circle cx="96" cy="-34" r="5" fill="${I}"/><circle cx="116" cy="-24" r="6" fill="#E89BA6"/>`
    + `<path d="M -90 10 Q -150 30 -170 -10" fill="none" stroke="#E89BA6" stroke-width="7" stroke-linecap="round"/>`
    + [-40, 0, 40].map(a => `<circle cx="${a}" cy="10" r="${(8 + 10 * gloed).toFixed(1)}" fill="#F2C230" fill-opacity="${(0.25 + 0.75 * gloed).toFixed(3)}" stroke="${I}" stroke-width="3"/>`).join('') + `</g>`; };
// Thermometer (lvl 0..1)
const thermo = (x, y, lvl) => `<g transform="translate(${x} ${y})"><rect x="-18" y="-150" width="36" height="170" rx="18" fill="#FFFFFF" stroke="${I}" stroke-width="5"/><circle cx="0" cy="40" r="32" fill="${BLAUW}" stroke="${I}" stroke-width="5"/>`
  + `<rect x="-8" y="${(10 - 150 * lvl).toFixed(1)}" width="16" height="${(150 * lvl + 20).toFixed(1)}" fill="${BLAUW}"/></g>`;
// Zenuwsignaal: flits langs een lijn (u 0..1)
const flits = (x1, y1, x2, y2, u) => { const x = x1 + (x2 - x1) * u, y = y1 + (y2 - y1) * u;
  return `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="#7A5CC9" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>`
    + `<path d="M ${(x - 14).toFixed(1)} ${(y - 18).toFixed(1)} L ${(x + 4).toFixed(1)} ${(y - 2).toFixed(1)} L ${(x - 6).toFixed(1)} ${(y + 2).toFixed(1)} L ${(x + 14).toFixed(1)} ${(y + 20).toFixed(1)}" fill="none" stroke="${GEEL}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`; };

// Scène 1 (kamer): de arm krijgt kippenvel, en daar is de kip
const vraag1 = h => { const n = klem((h.t - 0.2) / 1.0), c = pop(h, h.op('chicken', 1.4));
  return paneel() + sch(330, 840, pop(h, 0, 0.3), arm(330, 840, 1.05, Math.max(0.01, n))) + (c > 0 ? sch(800, 860, c, kip(800, 860, 1.05)) : ''); };
// Scène 2 (winter): het wordt koud, het kippenvel komt op
const koud = h => { const lvl = 0.85 - 0.65 * h.zacht(klem((h.t - 0.2) / 1.4)), n = klem((h.t - h.op('cold', 0.6)) / 1.0);
  return sch(250, 860, pop(h, 0, 0.3), thermo(250, 860, lvl)) + sch(660, 860, pop(h, 0, 0.3), arm(660, 860, 1.0, Math.max(0.01, n)))
    + tag(660, 740, 'COLD!', BLAUW, zicht(h, h.op('cold', 0.6)), 32); };
// Scène 3 (klas, uitlegvlak): onder elk haar zit een spiertje; de zenuwen laten het samenknijpen
const spier = h => { const m = h.op('muscle', 1.2), z = h.op('nerves', 2.6), k = h.zacht(klem((h.t - z - 0.5) / 0.5)), u = klem((h.t - z) / 0.5);
  let s = paneel(k > 0 ? 'THE MUSCLE SQUEEZES' : 'UNDER EVERY HAIR', 1) + huid(540, 826, 1.25, k);
  s += label(170, 700, 'HAIR', '#3A2A20', zicht(h, 0.3), 30);
  s += `<g opacity="${zicht(h, m)}">${pijl(830, 975, 650, 870, SPIER)}${label(870, 1012, 'TINY MUSCLE', SPIER, '1', 28)}</g>`;
  if (h.t > z && k < 1) s += flits(925, 755, 690, 850, u) + label(850, 728, 'NERVE SIGNAL', '#7A5CC9', zicht(h, z), 26);
  return s; };
// Scène 4 (klas, uitlegvlak): drie haren gaan rechtop, de huid bolt op
const bult = h => { const k = h.zacht(klem((h.t - 0.2) / 0.8)), b = pop(h, h.op('bump', 1.8));
  return paneel('HAIR UP, SKIN UP') + [300, 540, 780].map(x => huid(x, 860, 0.5, k)).join('')
    + (b > 0 ? [300, 540, 780].map(x => pijl(x, 1000, x, 940, ROOD, Math.min(1, b).toFixed(3))).join('') + label(540, 1010, 'BUMP!', ROOD, Math.min(1, b).toFixed(3), 32) : ''); };
// Scène 6 (winter): een vacht houdt warme lucht vast, en een bange kat lijkt groter
const vacht = h => { const w = h.zacht(klem((h.t - h.op('traps', 1.2)) / 0.8)), b = h.zacht(klem((h.t - h.op('scared', 2.6)) / 0.5));
  const dik = Math.min(1, 0.5 * w + 0.5 * b + 0.2), halo = w * (1 - b);
  return (halo > 0.02 ? `<ellipse cx="540" cy="880" rx="${(170 + 20 * halo).toFixed(1)}" ry="${(130 + 16 * halo).toFixed(1)}" fill="${WARM}" fill-opacity="${(0.25 * halo).toFixed(3)}" stroke="${WARM}" stroke-width="5" stroke-dasharray="14 10" stroke-opacity="${halo.toFixed(3)}"/>` : '')
    + sch(520, 900, pop(h, 0, 0.3), kat(520, 900, 1.25 + 0.25 * b, dik))
    + tag(540, 690, b > 0.5 ? 'LOOKS BIGGER!' : 'WARM AIR', b > 0.5 ? ROOD : WARM, zicht(h, h.op('traps', 1.2)), 32); };
// Scène 8 (kamer, uitlegvlak): vroeger een vacht, nu vooral een overblijfsel
const rest = h => { const q = pop(h, 0, 0.3), r = pop(h, h.op('leftover', 2.2));
  let vacht = ''; for (let i = 0; i < 40; i++) { const x = 250 + (i % 8) * 22 - 77, y = 790 + Math.floor(i / 8) * 34; vacht += `<path d="M ${x} ${y} q 8 18 0 30" fill="none" stroke="#7A4E2E" stroke-width="7" stroke-linecap="round"/>`; }
  return paneel('THEN: FUR. NOW: LITTLE HAIR') + sch(250, 860, q, `<rect x="110" y="770" width="280" height="190" rx="40" fill="#A8743F" stroke="${I}" stroke-width="6"/>${vacht}`)
    + pijl(420, 870, 590, 870, I, zicht(h, h.op('lost', 0.6))) + sch(790, 870, q, arm(790, 870, 0.8, 1))
    + (r > 0 ? label(790, 1000, 'MOSTLY A LEFTOVER', ROOD, Math.min(1, r).toFixed(3), 28) : ''); };
// Scène 9 (winter): bij muizen maken dezelfde zenuwen haarstamcellen wakker
const muizen = h => { const gl = h.zacht(klem((h.t - h.op('stem', 1.6)) / 0.6)), g = h.zacht(klem((h.t - h.op('grows', 2.8)) / 0.8));
  return sch(300, 870, pop(h, 0, 0.3), thermo(300, 870, 0.2)) + sch(640, 880, pop(h, 0, 0.3), muis(640, 880, 1.6, gl, g))
    + tag(300, 690, 'IN MICE', I, zicht(h, h.op('mice', 0.2)), 30)
    + tag(710, 690, g > 0.3 ? 'NEW FUR!' : 'STEM CELLS WAKE UP', g > 0.3 ? GROEN : '#B8860B', zicht(h, h.op('stem', 1.6)), 28); };
// Scène 10 (kamer): slot: arm en kip, kippenvel
const slot = h => { const q = pop(h, 0, 0.3);
  return paneel() + sch(330, 840, q, arm(330, 840, 1.0, 1)) + sch(800, 860, q, kip(800, 860, 1.0)) + label(540, 1000, 'CHICKEN SKIN!', ROOD, zicht(h, h.op('chicken', 1.6)), 34); };

module.exports = {
  code: 'YS55',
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
  map: '2026-12-07-YS55-kippenvel',
  nummer: 'No. 55',
  onderwerp: 'GOOSEBUMPS',
  pakket: {
    dag: 'maandag 7 december 2026', tijd: '20:00',
    gelezen: 'zo 29 nov 2026',
    titel: 'Why do we get goosebumps?',
    intro: 'Under every hair sits a tiny muscle. When you are cold or scared, your nerves make it squeeze: the hair stands up and the skin around it bumps up. For furry animals that traps warm air; for us it is mostly a leftover. But in mice, the same nerves help grow new fur.',
    feiten: ['"Goosebumps occur when tiny muscles in our skin\'s hair follicles, called arrector pili muscles, pull hair upright." (NIH, 2020)',
      'Cold makes the sympathetic nerves signal the muscle to contract, and the hair stands on end. (Harvard Gazette, 2020)',
      '"For animals with thick fur, this response helps keep them warm. But it doesn\'t do so for people." (NIH) A frightened cat raises its hair to look bigger. (Scientific American)',
      '"Even though humans have evolved to have relatively little body hair, we still produce goosebumps when cold." (NIH)',
      'In mice, "the muscle and nerve cells involved in this response to cold trigger new hair growth by activating stem cells." (NIH)'],
    bronnen: [['Sharon Reynolds, "What goosebumps are for", NIH Research Matters (July 28, 2020)', 'https://www.nih.gov/news-events/nih-research-matters/what-goosebumps-are'],
      ['Jessica Lau, "Getting to the bottom of goosebumps", Harvard Gazette (July 20, 2020)', 'https://news.harvard.edu/gazette/story/2020/07/the-hair-raising-reason-for-goosebumps-is-revealed/'],
      ['"Why do humans get \'goosebumps\' when they are cold, or under other circumstances?", Scientific American (September 1, 2003)', 'https://www.scientificamerican.com/article/why-do-humans-get-goosebu/']],
    hashtags: '#Shorts #goosebumps #science #everydaythings',
    tags: 'goosebumps, why do we get goosebumps, goose bumps, arrector pili, cold, fear, cat fur, human body, biology, everyday science, why things are the way they are, shorts',
    md: [['Sharon Reynolds, "What goosebumps are for", NIH Research Matters (28 jul 2020), publiek domein', 'https://www.nih.gov/news-events/nih-research-matters/what-goosebumps-are',
      ['"Goosebumps occur when tiny muscles in our skin\'s hair follicles, called arrector pili muscles, pull hair upright."',
        '"For animals with thick fur, this response helps keep them warm. But it doesn\'t do so for people."',
        '"Even though humans have evolved to have relatively little body hair, we still produce goosebumps when cold."',
        '"the muscle and nerve cells involved in this response to cold trigger new hair growth by activating stem cells." (bij muizen)',
        '"Mice exposed to the cold started to produce new hairs from their stem cells in less than two weeks."']],
      ['Jessica Lau, "Getting to the bottom of goosebumps", Harvard Gazette (20 jul 2020)', 'https://news.harvard.edu/gazette/story/2020/07/the-hair-raising-reason-for-goosebumps-is-revealed/',
      ['Kou laat de sympathische zenuwen het spiertje aanspannen, het haar gaat rechtop.', 'Bij langdurige kou maakt dezelfde zenuw de haarstamcellen actief (onderzoek Ya-Chieh Hsu, Cell 2020).']],
      ['George A. Bubenik (University of Guelph), Scientific American (1 sep 2003)', 'https://www.scientificamerican.com/article/why-do-humans-get-goosebu/',
      ['Elk spiertje maakt bij het samentrekken een kuiltje, waardoor de huid rond het haar opbolt.', 'Bij dieren met een dikke vacht wordt de laag isolerende lucht dikker; een kat zet zijn haren op om groter te lijken. Kou, angst en andere emoties geven kippenvel.']]],
    niet: '- Niet gezegd: "kippenvel is nutteloos" (het onderzoek van 2020 spreekt dat tegen), "adrenaline" (de bronnen van 2020 spreken van zenuwen), "kippenvel houdt ons warm" (NIH: niet bij mensen), "kippenvel laat je haar groeien" (alleen bij muizen gezien; daarom "in mice"). Arm, kip, huid, kat, muis, thermometer, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'kamer', duur: 2.6, stem: 'Why does my skin look like a plucked chicken?', stemStart: 0.05, camera: { zoom: [1, 1.05], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.7], ['chicken', 'pop', 0.5]],
      teken: h => vraag1(h) + h.kin('Why do I look like a *chicken*?', { y: 300, g: 96, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 2.8, stem: 'Blame the cold, and your furry ancestors!', in: 'zweep', bron: NIH, bronStart: 'cold', camera: { zoom: [1, 1.05] }, geluid: [['cold', 'whoosh', 0.4], ['furry', 'pop', 0.5]],
      teken: h => koud(h) + h.kin('Blame the *cold*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 4.6, stem: 'Under every hair sits a tiny muscle. When you\'re cold or scared, your nerves tell it to squeeze.', in: 'zweep', bron: NIH, bronStart: 'muscle', camera: { zoom: [1, 1.04] }, geluid: [['muscle', 'tik', 0.5], ['nerves', 'whoosh', 0.4], ['squeeze', 'pop', 0.5]],
      teken: h => spier(h) + h.kin('A tiny *muscle*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 3.4, stem: 'The hair stands up, and the skin around it pops into a little bump.', bron: SA, bronStart: 'bump', camera: { zoom: [1.02, 1.05] }, geluid: [['stands', 'stijg', 0.4], ['bump', 'pop', 0.6]],
      teken: h => bult(h) + h.kin('Hair *up*, skin *up*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'klas', shot: 'dichtbij', duur: 1.6, stem: 'But why do we have that?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('But *why*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 4.0, stem: 'For furry animals, standing hair traps warm air. And a scared cat looks bigger!', in: 'zweep', bron: SA, bronStart: 'furry', camera: { zoom: [1, 1.05] }, geluid: [['warm', 'stijg', 0.4], ['scared', 'klap', 0.5], ['bigger', 'pop', 0.6]],
      teken: h => vacht(h) + h.kin('Fur *stands up*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.4, stem: 'And for us?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('And for *us*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kamer', duur: 3.4, stem: 'We lost most of our fur, so for us it\'s mostly a leftover.', in: 'zweep', bron: NIH, bronStart: 'lost', camera: { zoom: [1.02, 1.05] }, geluid: [['lost', 'whoosh', 0.4], ['leftover', 'pop', 0.5]],
      teken: h => rest(h) + h.kin('Mostly a *leftover*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 4.2, stem: 'But in mice, the same nerves wake up hair stem cells, and new fur grows!', in: 'zweep', bron: HG, bronStart: 'mice', camera: { zoom: [1, 1.05] }, geluid: [['mice', 'tik', 0.5], ['stem', 'stijg', 0.4], ['grows', 'pop', 0.6]],
      teken: h => muizen(h) + h.kin('New *fur* grows!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kamer', duur: 2.6, stem: 'Not bad for a little chicken skin!', pose: { antwoord: 'verbaasd' }, bron: NIH, bronStart: 'chicken', camera: { zoom: [1.03, 1.0] }, geluid: [['chicken', 'stijg', 0.4], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Not bad, *chicken skin*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
  ],
};
