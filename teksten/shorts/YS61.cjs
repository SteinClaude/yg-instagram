// YS61 — Why do your fingers wrinkle in water?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Onderwerp: Andries do 3 dec 2026 ±20:27 ("Mix, 3 kerst + 4 (Recommended)"; di 15 dec rimpelvingers). Script: scriptakkoord
// voor de hele week 13–19 dec, Andries za 5 dec 2026 ±19:08: "Eh, ik geef op heel de weekvoorraad het scriptakkoord."
// Werkwijze zoals YS54–YS60: animatie per stap, alles in het nieuwe decor badkamer, tekeningen in de stijl van het duo.
// Geen knipmaskers in de tekeningen: een knipmasker buiten beeld liet resvg vastlopen tijdens een zweep (YS60).
// Bronnen (uitgezocht za 5 dec 2026, zinnen nagelezen op de pagina's): Haseleu e.a., PLOS ONE (2014); Davis, PLOS ONE
// (2021); Scientific American (2013); The Conversation (2013); Physics Today (2013).
// Niet gezegd: "de huid zuigt water op en zwelt" als volledige uitleg; dat het bewezen is dat rimpels voor grip zijn;
// details van de proef van 2013 (minuten, aantal mensen); een precies jaartal in de jaren 1930.
const HAS = 'Haseleu 2014';
const DAV = 'Davis 2021';
const SCI = 'Scientific American';
const CON = 'The Conversation';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8';
const VLAK = '#FBF7EC', GRIJS = '#8A8F99';
const HUID = '#F4C7A1', HUIDD = '#DE9F78', RIMPEL = '#A9673F', WATER = '#A8DDEE';
const klem = x => Math.max(0, Math.min(1, x));
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).
const tag = (x, y, tekst, kleur, op = 1, grootte = 30) => { const w = tekst.length * grootte * 0.62 + 28;
  return `<g opacity="${op}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - grootte * 0.95).toFixed(1)}" width="${w.toFixed(1)}" height="${(grootte * 1.35).toFixed(1)}" rx="10" fill="${VLAK}" stroke="${I}" stroke-width="4"/>${label(x, y, tekst, kleur, 1, grootte)}</g>`; };
const pijl = (x1, y1, x2, y2, kleur = I, op = 1, dik = 7) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 22;
  return `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" stroke-opacity="${op}"/>`
    + `<path d="M ${x2} ${y2} L ${(x2 - k * Math.cos(a - 0.5)).toFixed(1)} ${(y2 - k * Math.sin(a - 0.5)).toFixed(1)} L ${(x2 - k * Math.cos(a + 0.5)).toFixed(1)} ${(y2 - k * Math.sin(a + 0.5)).toFixed(1)} Z" fill="${kleur}" fill-opacity="${op}"/>`; };
const f1 = x => (+x).toFixed(1);
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round"/>`;
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
const glinster = (x, y, r, q) => { if (q <= 0) return ''; const k = r * Math.min(1, q), d = `M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z`;
  return `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round" opacity="${Math.min(1, q * 2).toFixed(3)}"/>`; };
// Een staafje met ronde uiteinden van (x1,y1) naar (x2,y2), straal r.
const pil = (x1, y1, x2, y2, r) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * r, ny = (x2 - x1) / L * r;
  return `M ${f1(x1 + nx)} ${f1(y1 + ny)} L ${f1(x2 + nx)} ${f1(y2 + ny)} A ${r} ${r} 0 0 0 ${f1(x2 - nx)} ${f1(y2 - ny)} L ${f1(x1 - nx)} ${f1(y1 - ny)} A ${r} ${r} 0 0 0 ${f1(x1 + nx)} ${f1(y1 + ny)} Z`; };

// ---------------------------------------------------------------- de hand (vingers omhoog)
// o.rimpel 0..1: rimpels op de vingertoppen; o.zenuw 0..1: de zenuwen lichten op (van de palm naar de toppen);
// o.kapot: de zenuw is beschadigd (grijs, onderbroken, rood kruis).
const VINGERS = [[-80, 165, 23], [-27, 190, 24], [26, 178, 24], [77, 140, 22]];   // x, lengte, straal
function hand(x, y, s, o = {}) {
  const rimpel = o.rimpel || 0, zenuw = o.zenuw || 0;
  const delen = ['M -112 -20 Q -112 -50 -82 -50 L 82 -50 Q 112 -50 112 -20 L 112 100 Q 112 160 52 160 L -52 160 Q -112 160 -112 100 Z'];
  for (const [fx, L, r] of VINGERS) delen.push(pil(fx, -30 - L, fx, -30, r));
  delen.push(pil(-96, 80, -172, -18, 25));
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += delen.map(d => `<path d="${d}" fill="${I}" stroke="${I}" stroke-width="18" stroke-linejoin="round"/>`).join('');
  g += delen.map(d => `<path d="${d}" fill="${HUID}"/>`).join('');
  // schaduw rechts op elke vinger en op de palm
  for (const [fx, L, r] of VINGERS) g += `<path d="${pil(fx + r * 0.45, -26 - L, fx + r * 0.45, -36, r * 0.32)}" fill="${HUIDD}"/>`;
  g += `<path d="${pil(86, -14, 86, 104, 13)}" fill="${HUIDD}"/>`;
  g += `<path d="M -40 40 Q 0 70 40 40" fill="none" stroke="${HUIDD}" stroke-width="7" stroke-linecap="round"/>`;
  // rimpels op de toppen
  if (rimpel > 0) for (const [fx, L, r] of VINGERS) { const top = -30 - L;
    for (const dy of [-12, 2, 16, 30]) { const hw = r * 0.68;
      g += `<path d="M ${f1(fx - hw)} ${top + dy} Q ${f1(fx - hw / 2)} ${top + dy - 6 * rimpel} ${fx} ${top + dy} Q ${f1(fx + hw / 2)} ${top + dy + 6 * rimpel} ${f1(fx + hw)} ${top + dy}" fill="none" stroke="${RIMPEL}" stroke-width="4.5" stroke-linecap="round" stroke-opacity="${(0.9 * rimpel).toFixed(3)}"/>`; } }
  // zenuwen: van de pols naar elke vingertop
  if (zenuw > 0 || o.kapot) for (const [fx, L] of VINGERS) {
    const top = -30 - L + 14, len = Math.hypot(fx, 140 + 20) + (-20 - top), d = `M 0 140 L ${fx} -20 L ${fx} ${top}`;
    if (o.kapot) { g += `<path d="${d}" fill="none" stroke="${GRIJS}" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 12"/>`; continue; }
    const streep = `stroke-dasharray="${f1(len)} ${f1(len)}" stroke-dashoffset="${f1(len * (1 - zenuw))}"`;
    g += `<path d="${d}" fill="none" stroke="${GEEL}" stroke-width="16" stroke-opacity="0.3" stroke-linecap="round" stroke-linejoin="round" ${streep}/>`
      + `<path d="${d}" fill="none" stroke="${I}" stroke-width="8" stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round" ${streep}/>`
      + `<path d="${d}" fill="none" stroke="${GEEL}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" ${streep}/>`;
  }
  if (o.kapot) g += band('M -26 44 L 26 96', 12, ROOD) + band('M 26 44 L -26 96', 12, ROOD);
  return g + `</g>`;
}

// ---------------------------------------------------------------- doorsnede van een vingertop
// Water boven, huid eronder, vier bloedvaatjes. smal 0..1: de vaatjes vernauwen; dal 0..1: de huid zakt erboven in.
const VAT = [300, 460, 620, 780], X0 = 170, X1 = 910, Y0 = 800, YB = 990, YV = 910;
function doorsnede(h, smal, dal, pijlen = 0) {
  const bult = x => VAT.reduce((s, vx) => s + Math.exp(-((x - vx) ** 2) / (2 * 40 * 40)), 0);
  const pts = []; for (let x = X0; x <= X1; x += 10) pts.push([x, Y0 + dal * 48 * bult(x)]);
  const lijn = (dy = 0) => pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${f1(y + dy)}`).join(' ');
  let g = `<path d="M ${X0} 690 L ${X1} 690 L ${pts.slice().reverse().map(([x, y]) => `${x} ${f1(y)}`).join(' L ')} Z" fill="${WATER}" fill-opacity="0.75"/>`;
  for (const wy of [722, 760]) { let d = `M ${X0 + 30} ${wy}`; for (let x = X0 + 30; x < X1 - 60; x += 60) d += ` Q ${x + 15} ${wy - 8 + Math.sin(h.t * 3 + x) * 3} ${x + 30} ${wy} T ${x + 60} ${wy}`;
    g += `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-opacity="0.7" stroke-linecap="round"/>`; }
  g += `<path d="${lijn()} L ${X1} ${YB} L ${X0} ${YB} Z" fill="${HUID}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>`;
  g += `<path d="${lijn(36)}" fill="none" stroke="${HUIDD}" stroke-width="6" stroke-dasharray="16 10"/>`;
  for (const vx of VAT) { const r = 30 * (1 - 0.55 * smal);
    g += `<ellipse cx="${vx + 4}" cy="${YV + 6}" rx="${f1(r + 6)}" ry="${f1(r + 6)}" fill="${I}" fill-opacity="0.18"/>`
      + `<circle cx="${vx}" cy="${YV}" r="${f1(r)}" fill="${ROOD}" stroke="${I}" stroke-width="6"/>`
      + `<circle cx="${f1(vx - r * 0.35)}" cy="${f1(YV - r * 0.35)}" r="${f1(r * 0.25)}" fill="#FFFFFF" fill-opacity="0.7"/>`;
    if (smal > 0.05 && smal < 0.98) { const op = Math.sin(smal * Math.PI).toFixed(3);
      g += pijl(vx - 66, YV, vx - r - 12, YV, I, op, 5) + pijl(vx + 66, YV, vx + r + 12, YV, I, op, 5); }
    if (pijlen > 0) g += pijl(vx, 706, vx, f1(752 + 26 * pijlen), I, Math.min(1, pijlen * 2).toFixed(3), 6);
  }
  return g;
}

// ---------------------------------------------------------------- knikkers, staven, zeep
const kom = (x, y) => `<path d="M ${x - 80} ${y - 8} Q ${x - 80} ${y + 52} ${x} ${y + 52} Q ${x + 80} ${y + 52} ${x + 80} ${y - 8} Z" fill="#E6EEF2" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M ${x - 56} ${y + 14} Q ${x - 50} ${y + 34} ${x - 26} ${y + 40}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>`;
const KLEUR = [BLAUW, ROOD, GEEL, GROEN, '#7A5CC9', '#E8962E'];
const knikker = (x, y, k) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="15" fill="${KLEUR[k % 6]}" stroke="${I}" stroke-width="5"/><circle cx="${f1(x - 5)}" cy="${f1(y - 5)}" r="4.5" fill="#FFFFFF" fill-opacity="0.8"/>`;
const IN_KOM = [[-30, 30], [0, 32], [30, 30], [-15, 8], [15, 8], [0, -14]];
const staaf = (x, yb, w, H, kleur) => H <= 1 ? '' : `<rect x="${x - w / 2}" y="${f1(yb - H)}" width="${w}" height="${f1(H)}" rx="12" fill="${kleur}" stroke="${I}" stroke-width="6"/>`
  + `<path d="M ${x - w / 2 + 16} ${f1(yb - H + 18)} L ${x - w / 2 + 16} ${f1(Math.max(yb - H + 18, yb - 18))}" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-opacity="0.45"/>`;
const zeep = (x, y, t) => `<rect x="${x - 50}" y="${y - 30}" width="100" height="60" rx="26" fill="#F7B6C8" stroke="${I}" stroke-width="6"/>`
  + `<path d="M ${x - 30} ${y - 12} Q ${x - 10} ${y - 20} ${x + 14} ${y - 14}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-opacity="0.8"/>`
  + [[-38, 44], [6, 52], [40, 40]].map(([dx, dy], i) => { const v = (t * 0.9 + i * 0.33) % 1;
    return `<path d="M ${x + dx} ${f1(y + dy + 30 * v - 12)} q 8 12 0 18 q -8 -6 0 -18 Z" fill="${WATER}" stroke="${I}" stroke-width="3" opacity="${(1 - v).toFixed(3)}"/>`; }).join('');

// ---------------------------------------------------------------- scènes
const HX = 584, HY = 870;   // de hand staat zo in het midden van de spiegel
// 1 · haak: de toppen rimpelen; "soggy" wordt doorgestreept; de zenuwen lichten op
const haak = h => { const r = h.zacht(klem((h.t - 0.05) / 0.6)), ts = h.op('soggy', 1.2), tn = h.op('nerves', 2.2), z = h.zacht(klem((h.t - tn) / 0.6)), k = klem((h.t - ts - 0.15) / 0.3);
  return sch(HX, HY, pop(h, 0, 0.3), hand(HX, HY, 0.85, { rimpel: r, zenuw: z }))
    + tag(215, 700, 'SOGGY?', I, zicht(h, ts - 0.2, 0.15), 30) + (k > 0 ? band(`M 140 690 L ${f1(140 + 150 * k)} ${f1(690 - 10 * k)}`, 10, ROOD) : '')
    + tag(880, 700, 'NERVES', ROOD, zicht(h, tn, 0.2), 32); };
// 3 · in water vernauwen de bloedvaatjes in de vingertop
const vaten = h => { const s = h.zacht(klem((h.t - h.op('narrow', 2.6)) / 0.7));
  return doorsnede(h, s, s * 0.25) + tag(235, 700, 'WATER', BLAUW, zicht(h, h.op('water', 0.2), 0.2), 26) + tag(258, 862, 'SKIN', I, zicht(h, 0.5, 0.2), 24)
    + tag(820, 700, 'BLOOD VESSELS', ROOD, zicht(h, h.op('blood', 1.6), 0.2), 26); };
// 4 · dat trekt de huid naar binnen: dalen, rimpels
const dalen = h => { const d = h.zacht(klem((h.t - h.op('pulls', 0.3)) / 1.0)), tw = h.op('Wrinkles', 2.0);
  return doorsnede(h, 1, 0.25 + 0.75 * d, d) + tag(840, 1062, 'VALLEYS', ROOD, zicht(h, h.op('valleys', 1.2), 0.2), 30) + bonk(540, 760, klem((h.t - tw) / 0.5), 40); };
// 5 · hoe weten we dat? de hand met de zenuwen, een vraag erbij
const bewijs = h => hand(HX, HY, 0.82, { rimpel: 1, zenuw: 1 }) + tag(880, 700, 'PROOF?', ROOD, zicht(h, h.op('know', 0.6), 0.2), 32);
// 6 · sinds de jaren 1930: vingers met beschadigde zenuwen rimpelen niet
const zenuwen = h => { const t1 = h.op('damaged', 2.0), r = h.zacht(klem((h.t - 0.3) / 0.8));
  return hand(300, 880, 0.72, { rimpel: r, zenuw: 1 }) + sch(740, 880, pop(h, t1 - 0.2, 0.3), hand(740, 880, 0.72, { kapot: true }))
    + tag(540, 700, '1930s', I, zicht(h, h.op('1930s', 0.3), 0.2), 30) + tag(300, 1062, 'NERVE OK', GROEN, zicht(h, 0.6, 0.2), 26)
    + tag(740, 1062, 'NERVE DAMAGED', ROOD, zicht(h, t1, 0.2), 26) + tag(740, 700, 'NO WRINKLES', ROOD, zicht(h, h.op('wrinkle', 3.0), 0.2), 24); };
// 8 · 2013: natte knikkers verplaatsen; met gerimpelde vingers 12% sneller
const knikkers = h => { let g = '';
  for (const [i, ly, naam, P] of [[0, 800, 'SMOOTH', 0.9], [1, 950, 'WRINKLY', 0.9 / 1.12]]) {
    g += kom(430, ly) + kom(830, ly) + tag(232, ly + 12, naam, i ? GROEN : I, 1, 24);
    const tt = Math.max(0, h.t - 0.35), n = Math.min(6, Math.floor(tt / P)), f = (tt % P) / P;
    for (let k = n + (n < 6 ? 1 : 0); k < 6; k++) g += knikker(430 + IN_KOM[k][0], ly + IN_KOM[k][1] - 4, k + i);
    for (let k = 0; k < n; k++) g += knikker(830 + IN_KOM[k][0], ly + IN_KOM[k][1] - 4, k + i);
    if (n < 6) g += knikker(430 + 400 * f, ly - 10 - 90 * Math.sin(Math.PI * f), n + i);
  }
  return g + tag(200, 700, '2013', I, zicht(h, h.op('2013', 0.8), 0.2), 30) + tag(860, 700, '12% FASTER', ROOD, zicht(h, h.op('twelve', 3.0), 0.2), 28); };
// 9 · 2014: een ander team vond geen voordeel (twee gelijke staven)
const gelijk = h => { const u = h.zacht(klem((h.t - 0.2) / 1.0)), H = 190 * u;
  return staaf(400, 950, 120, H, GRIJS) + staaf(680, 950, 120, H, GROEN) + label(540, f1(950 - H / 2 + 22), '=', I, zicht(h, 0.9, 0.2), 80)
    + tag(400, 992, 'SMOOTH', I, 1, 22) + tag(680, 992, 'WRINKLY', GROEN, 1, 22)
    + tag(200, 700, '2014', I, zicht(h, h.op('2014', 0.3), 0.2), 30) + tag(860, 700, 'NO ADVANTAGE', ROOD, zicht(h, h.op('advantage', 1.6), 0.2), 28); };
// 10 · 2021: met gerimpelde vingers minder kracht nodig om iets nats vast te houden
const kracht = h => { const u = h.zacht(klem((h.t - 0.3) / 1.0)), v = h.zacht(klem((h.t - h.op('less', 1.4)) / 0.8));
  return staaf(400, 950, 120, 200 * u, ROOD) + staaf(680, 950, 120, 200 * u - 80 * v, GROEN) + zeep(540, 780, h.t)
    + tag(400, 992, 'SMOOTH', I, 1, 22) + tag(680, 992, 'WRINKLY', GROEN, 1, 22)
    + tag(200, 700, '2021', I, zicht(h, h.op('2021', 0.3), 0.2), 30) + tag(860, 700, 'LESS FORCE', GROEN, zicht(h, h.op('force', 1.8), 0.2), 28); };
// 12 · slot: niemand weet het nog; maar het zijn je zenuwen
const slot = h => { const tn = h.op('nerves', 2.0), z = h.zacht(klem((h.t - tn + 0.2) / 0.6));
  return hand(HX, HY, 0.85, { rimpel: 1, zenuw: z }) + glinster(470, 700, 22, klem((h.t - tn) / 0.3))
    + tag(225, 700, 'WHY? UNKNOWN', I, zicht(h, h.op('Nobody', 0.1), 0.2), 26) + tag(880, 700, 'NERVES', ROOD, zicht(h, tn, 0.2), 32); };

module.exports = {
  code: 'YS61',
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
  map: '2026-12-15-YS61-rimpelvingers',
  nummer: 'No. 61',
  onderwerp: 'WRINKLY FINGERS',
  pakket: {
    dag: 'dinsdag 29 december 2026', tijd: '20:00',
    gelezen: 'za 5 dec 2026',
    titel: 'Why do your fingers wrinkle in water?',
    intro: 'Wrinkly bath fingers are not just soggy skin. Finger wrinkling depends on your nervous system: in water, the small blood vessels in your fingertips narrow, and that pulls the skin into little valleys. Doctors have known since the 1930s that fingers with damaged nerves do not wrinkle. Why we wrinkle is still open: in 2013, people with wrinkly fingers moved wet marbles 12% faster; in 2014, another team found no advantage; and in 2021, wrinkly fingers needed less grip force to hold a wet object.',
    feiten: ['"Wrinkling is a sympathetic nervous system-dependent process" (Haseleu et al., PLOS ONE, 2014)',
      '"The small blood vessels of the fingertip constrict, which creates valleys in the skin surface" (Davis, PLOS ONE, 2021)',
      'It has been "known since the 1930s that the effect does not occur when there is nerve damage". (Scientific American, 2013)',
      'In a 2013 study at Newcastle University, people with wrinkly fingers moved wet marbles "12% faster". (The Conversation, 2013)',
      '"We found that skin wrinkling did not improve dexterity in handling wet objects" (Haseleu et al., 2014; 40 people did the dexterity test)',
      '"wrinkly fingers reduce the grip force needed to grip a wet object" (Davis, 2021; data of 516 people analysed)'],
    bronnen: [['Haseleu et al., "Water-Induced Finger Wrinkles Do Not Affect Touch Acuity or Dexterity in Handling Wet Objects", PLOS ONE (2014)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0084949'],
      ['Nick J. Davis, "Water-immersion finger-wrinkling improves grip efficiency in handling wet objects", PLOS ONE (2021)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0253185'],
      ['Scientific American, "Why Do Our Fingers and Toes Wrinkle during a Bath?" (January 9, 2013)', 'https://www.scientificamerican.com/article/why-do-our-fingers-and-toes-wrinkle-during-a-bath/'],
      ['The Conversation, "How finger wrinkles help us handle slippery stuff" (January 9, 2013)', 'https://theconversation.com/how-finger-wrinkles-help-us-handle-slippery-stuff-11495'],
      ['Physics Today, "Wrinkles on fingers appear beneficial for gripping wet objects" (January 9, 2013)', 'https://physicstoday.aip.org/news/wrinkles-on-fingers-appear-beneficial-for-gripping-wet-objects']],
    hashtags: '#Shorts #wrinkles #fingers #science',
    tags: 'wrinkly fingers, why do fingers wrinkle in water, pruney fingers, bath, nerves, blood vessels, grip, everyday science, human body, biology, why things are the way they are, shorts',
    md: [['Haseleu e.a., PLOS ONE 9(1): e84949 (8 jan 2014; gelezen 5 dec 2026)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0084949',
      ['"Wrinkling is a sympathetic nervous system-dependent process" (samenvatting). Daarom in de video: "Your nerves do it!"',
        '"Forty participants (mostly undergraduate and graduate students) performed the manual dexterity test"',
        '"We found that skin wrinkling did not improve dexterity in handling wet objects" (samenvatting). Daarom: "another team found no advantage".',
        'Let op: in een van de twee groepen waren de mensen met gerimpelde vingers zelfs trager. Dat zeggen we niet; "no advantage" is wat de samenvatting zegt.']],
      ['Nick J. Davis, PLOS ONE 16(7): e0253185 (21 jul 2021; gelezen 5 dec 2026)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0253185',
      ['"The small blood vessels of the fingertip constrict, which creates valleys in the skin surface" (inleiding). Daarom: "tiny blood vessels in your fingertips narrow" en "little valleys".',
        '"wrinkly fingers reduce the grip force needed to grip a wet object" (samenvatting). Daarom: "needed less force to hold wet things".',
        '"After automatic analysis of the force traces, 516 participants\' data were analysed."']],
      ['Scientific American (Nature, Becky Summers), "Why Do Our Fingers and Toes Wrinkle during a Bath?" (9 jan 2013; gelezen 5 dec 2026)', 'https://www.scientificamerican.com/article/why-do-our-fingers-and-toes-wrinkle-during-a-bath/',
      ['Het is "known since the 1930s that the effect does not occur when there is nerve damage". Daarom: "Since the 1930s, doctors have known: fingers with damaged nerves don\'t wrinkle."']],
      ['The Conversation, "How finger wrinkles help us handle slippery stuff" (9 jan 2013; gelezen 5 dec 2026)', 'https://theconversation.com/how-finger-wrinkles-help-us-handle-slippery-stuff-11495',
      ['De proef in Newcastle (2013): met gerimpelde vingers gingen natte knikkers "12% faster" over. Daarom: "wrinkly fingers moved wet marbles twelve percent faster".']],
      ['Physics Today, "Wrinkles on fingers appear beneficial for gripping wet objects" (9 jan 2013; gelezen 5 dec 2026)', 'https://physicstoday.aip.org/news/wrinkles-on-fingers-appear-beneficial-for-gripping-wet-objects',
      ['Samengevat (geen citaat): het artikel over de proef van 2013 zegt dat nog niet vaststaat of de rimpels voor grip zijn ontstaan. Samen met de tegenstrijdige uitkomsten van 2014 en 2021 is dat de grond voor "Nobody knows yet".']]],
    niet: '- Niet gezegd: "de huid zuigt water op en zwelt" als volledige uitleg; dat het bewezen is dat rimpels voor grip zijn; details van de proef van 2013 (minuten, aantal mensen); een precies jaartal in de jaren 1930; de regenprofielen uit 2011. De doorsnede van de vingertop en de staven zijn vereenvoudigde tekeningen, geen meetwaarden (alleen "12% faster" is een getal uit de bron). Hand, knikkers, zeep, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'badkamer', duur: 1.0, stem: "Wrinkly bath fingers aren't soggy skin. Your nerves do it!", stemStart: 0.05, bron: HAS, bronStart: 'nerves', bronY: 1128, camera: { zoom: [1, 1.06], stoot: [0.15, 'nerves'] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['soggy', 'tik', 0.45], ['nerves', 'ding', 0.55]],
      teken: h => haak(h) + h.kin('Your *nerves*!', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'badkamer', shot: 'dichtbij', duur: 1.0, stem: 'My nerves? How?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('My *nerves*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'badkamer', duur: 1.0, stem: 'In water, your nerves make tiny blood vessels in your fingertips narrow.', in: 'zweep', bron: DAV, bronStart: 'blood', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['blood', 'pop', 0.45], ['narrow', 'tik', 0.5]],
      teken: h => vaten(h) + h.kin('Vessels *narrow*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'badkamer', duur: 1.0, stem: 'That pulls the skin into little valleys. Wrinkles!', bron: DAV, bronStart: 'valleys', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['Wrinkles'] }, geluid: [['pulls', 'stijg', 0.45], ['valleys', 'tik', 0.45], ['Wrinkles', 'boem', 0.6]],
      teken: h => dalen(h) + h.kin('*Wrinkles*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'badkamer', duur: 1.0, stem: "How do we know it's the nerves?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'klap', 0.4], ['know', 'pop', 0.45]],
      teken: h => bewijs(h) + h.kin('How do we *know*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'badkamer', duur: 1.0, stem: "Since the 1930s, doctors have known: fingers with damaged nerves don't wrinkle.", in: 'zweep', bron: SCI, bronStart: '1930s', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['damaged', 'klap', 0.5], ['wrinkle', 'tik', 0.45]],
      teken: h => zenuwen(h) + h.kin('Damaged nerves: *no* wrinkles.', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'badkamer', shot: 'dichtbij', duur: 1.0, stem: 'But why would we need wrinkles?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Why* wrinkles?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'badkamer', duur: 1.0, stem: 'Maybe for grip! In 2013, wrinkly fingers moved wet marbles twelve percent faster.', in: 'zweep', bron: CON, bronStart: '2013', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['marbles', 'pop', 0.45], ['twelve', 'ding', 0.55]],
      teken: h => knikkers(h) + h.kin('*12%* faster!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'badkamer', duur: 1.0, stem: 'But in 2014, another team found no advantage.', pose: { antwoord: 'verbaasd' }, bron: HAS, bronStart: '2014', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [[0.05, 'klap', 0.45], ['advantage', 'tik', 0.5]],
      teken: h => gelijk(h) + h.kin('*No* advantage.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'badkamer', duur: 1.0, stem: 'In 2021, wrinkly fingers needed less force to hold wet things.', bron: DAV, bronStart: '2021', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.1, 'whoosh', 0.35], ['less', 'stijg', 0.45], ['force', 'pop', 0.5]],
      teken: h => kracht(h) + h.kin('Less *force*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'badkamer', shot: 'dichtbij', duur: 1.0, stem: "So who's right?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin("Who's *right*?", { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'badkamer', duur: 1.0, stem: "Nobody knows yet. But it's your nerves, not soggy skin!", in: 'zweep', bron: HAS, bronStart: 'nerves', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [['Nobody', 'klap', 0.4], ['nerves', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Your *nerves*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
};

// Nieuwe duo-stijl (stijl OK Andries za 19 dec 2026 19:47). Opening blijft het verrassende feit; het museum is de
// thuisbasis, het duo reist naar de badkamer voor de uitleg en komt terug voor het slot. Outfit: douchemuts en handdoek.
{
  const DS = require('./duostijl.cjs'), V = require('./vitrine-dingen.cjs');
  module.exports = DS.zetOm(module.exports, {
    thuis: [0, 1, 11],
    kast: { 0: [V.badeend, V.zeep], 11: [V.knikkers, V.handdoekje] },
    kleding: { vraag: 'handdoek', antwoord: 'douchemuts' },
  });
}
