// YS54 — Why does Swiss cheese have holes?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Proefversie na "laat voorbeeld eerst zien,De haak" (Andries zo 29 nov 2026 ±16:21): eerst laten zien, sterkere haak.
// Versie 2 van de proef na "de uitleg en weergave moet beter dus betere animaties gebruiken voor de uitleg" (zo 29 nov):
// de uitleg staat op een groot uitlegvlak boven het bord, en elke stap is een animatie van het proces zelf.
// Bronnen (uitgezocht zo 29 nov 2026): Agroscope, "Riddle of Hole Formation in Cheese Solved" (persbericht, 28 mei 2015,
// met aanvulling); Steve Mirsky, "Number and Size of Swiss Cheese Holes Can Be Programmed", Scientific American (1 aug 2015).
// Niet gezegd: "het is hooi en geen bacterie" (Agroscope: het hooi is het beginpunt, het CO2 van de bacteriën blaast de gaten
// op), "Zwitserse kaas heeft vuile melk nodig", "het hooi zijn de gaten", "honderd jaar dacht men alleen aan bacteriën".
const AG = 'Agroscope';
const SA = 'Scientific American';

const I = '#16161A', KRIJT = '#F4F1E6', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#5FA35A', BLAUW = '#4E8FB8', GRIJS = '#6E7179';
const KAAS = '#F3CF5B', KAASD = '#D9A93A', HOOI = '#C9A24A', MELK = '#F7F4EA', VLAK = '#FBF7EC';
const klem = x => Math.max(0, Math.min(1, x));
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).

// Groot uitlegvlak boven het bord (x 70–1010, y 610–1030), met een kop bovenin
const paneel = (kop = '', op = 1) => `<rect x="80" y="622" width="940" height="420" rx="30" fill="#000000" fill-opacity="0.18"/>`
  + `<rect x="70" y="610" width="940" height="420" rx="30" fill="${VLAK}" stroke="${I}" stroke-width="7"/>`
  + (kop ? label(540, 668, kop, GRIJS, op, 30) : '');
// Op de boerderij (Andries zo 29 nov 2026: "ik wil dat het momemnt dat het over het onderwerp gaat de  animatie naar een boederij gaat"):
// geen wit vlak, de tekeningen staan in de wei; teksten krijgen een licht bordje zodat ze leesbaar blijven.
const tag = (x, y, tekst, kleur, op = 1, grootte = 30) => { const w = tekst.length * grootte * 0.62 + 28;
  return `<g opacity="${op}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - grootte * 0.95).toFixed(1)}" width="${w.toFixed(1)}" height="${(grootte * 1.35).toFixed(1)}" rx="10" fill="#FBF7EC" stroke="${I}" stroke-width="4"/>${label(x, y, tekst, kleur, 1, grootte)}</g>`; };
const veld = (kop = '', op = 1) => kop ? tag(540, 690, kop, GRIJS, op, 30) : '';
// Kaaspunt met gaten (n 0..1: hoeveel gaten zichtbaar), midden op (x, y)
const GATEN = [[-60, 10, 16], [-10, -20, 22], [40, 20, 14], [70, -10, 10], [-40, 50, 12], [20, 55, 18], [-80, -15, 9]];
const kaas = (x, y, s = 1, n = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M -130 80 L 130 80 L 130 -10 L -130 -60 Z" fill="${KAAS}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M -130 -60 L -60 -110 L 160 -40 L 130 -10 Z" fill="#F8DE84" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M 130 -10 L 160 -40 L 160 50 L 130 80 Z" fill="${KAASD}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
  + GATEN.slice(0, Math.round(GATEN.length * n)).map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${(r * 0.85).toFixed(1)}" fill="${KAASD}" stroke="${I}" stroke-width="3"/>`).join('')
  + `</g>`;
// Hooisprietje op (x, y), draai r
const spriet = (x, y, r = 0, l = 40, kleur = HOOI) => `<path d="M ${(x - l / 2).toFixed(1)} ${y.toFixed(1)} L ${(x + l / 2).toFixed(1)} ${y.toFixed(1)}" stroke="${kleur}" stroke-width="10" stroke-linecap="round" transform="rotate(${r.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
// Open melkemmer met melk
const emmer = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M -70 -60 L 70 -60 L 55 70 L -55 70 Z" fill="#B9C3CC" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
  + `<ellipse cx="0" cy="-60" rx="70" ry="16" fill="${MELK}" stroke="${I}" stroke-width="5"/>`
  + `<path d="M -66 -40 Q 0 -120 66 -40" fill="none" stroke="${I}" stroke-width="5"/></g>`;
// Gesloten melkmachine (tank met deksel en slang)
const machine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<rect x="-70" y="-70" width="140" height="140" rx="26" fill="#C9D3DC" stroke="${I}" stroke-width="6"/>`
  + `<rect x="-80" y="-86" width="160" height="22" rx="8" fill="#9AA7B3" stroke="${I}" stroke-width="5"/>`
  + `<path d="M 70 -20 C 120 -20 120 40 160 40" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round"/>`
  + `<path d="M -40 -20 L 40 -20 M -40 10 L 40 10" stroke="${I}" stroke-width="4" stroke-opacity="0.35"/></g>`;
// Koe (kop)
const koe = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<ellipse cx="0" cy="0" rx="70" ry="64" fill="#FFFFFF" stroke="${I}" stroke-width="6"/>`
  + `<path d="M -40 -30 C -30 -60 0 -50 -6 -20 C -16 -6 -36 -8 -40 -30 Z" fill="${I}"/>`
  + `<ellipse cx="0" cy="40" rx="48" ry="30" fill="#F2B8B0" stroke="${I}" stroke-width="5"/>`
  + `<circle cx="-16" cy="40" r="6" fill="${I}"/><circle cx="16" cy="40" r="6" fill="${I}"/>`
  + `<circle cx="-26" cy="-6" r="8" fill="${I}"/><circle cx="26" cy="-6" r="8" fill="${I}"/>`
  + `<path d="M -66 -40 C -100 -60 -110 -40 -90 -26 Z M 66 -40 C 100 -60 110 -40 90 -26 Z" fill="#FFFFFF" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M -40 -60 L -50 -92 M 40 -60 L 50 -92" stroke="#C9B48A" stroke-width="10" stroke-linecap="round"/></g>`;
// Hooibaal
const baal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-45" width="140" height="90" rx="14" fill="#E2C46E" stroke="${I}" stroke-width="6"/>`
  + `<path d="M -40 -45 L -40 45 M 40 -45 L 40 45" stroke="#9C6B2E" stroke-width="6"/>`
  + `<path d="M -60 -20 L -20 -24 M 0 10 L 50 6 M -55 25 L -10 22" stroke="#B48E3C" stroke-width="4" stroke-opacity="0.6"/></g>`;
// Stal
const stal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M -110 90 L -110 -20 L 0 -100 L 110 -20 L 110 90 Z" fill="#C2452F" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`
  + `<rect x="-45" y="10" width="90" height="80" fill="#8E2E20" stroke="${I}" stroke-width="5"/>`
  + `<path d="M -45 10 L 45 90 M 45 10 L -45 90" stroke="#FFFFFF" stroke-width="6"/>`
  + `<path d="M -110 -20 L 0 -100 L 110 -20" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round"/></g>`;
// Vinger die prikt (punt op (x, y))
const vinger = (x, y) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-35)"><rect x="-20" y="-150" width="40" height="150" rx="20" fill="#F2C7A5" stroke="${I}" stroke-width="5"/>`
  + `<path d="M -11 -24 Q 0 -6 11 -24" fill="#FBE3D2" stroke="${I}" stroke-width="3"/></g>`;
// Bacterie (staafje) op (x, y), draai r
const bacterie = (x, y, r) => `<rect x="${(x - 15).toFixed(1)}" y="${(y - 7).toFixed(1)}" width="30" height="14" rx="7" fill="#7FB069" stroke="${I}" stroke-width="3" transform="rotate(${r.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
const pijl = (x1, y1, x2, y2, kleur = I, op = 1) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 22;
  return `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${kleur}" stroke-width="8" stroke-linecap="round" stroke-opacity="${op}"/>`
    + `<path d="M ${x2} ${y2} L ${(x2 - k * Math.cos(a - 0.5)).toFixed(1)} ${(y2 - k * Math.sin(a - 0.5)).toFixed(1)} L ${(x2 - k * Math.cos(a + 0.5)).toFixed(1)} ${(y2 - k * Math.sin(a + 0.5)).toFixed(1)} Z" fill="${kleur}" fill-opacity="${op}"/>`; };

// Scène 1 (kamer): een vinger prikt de gaten er één voor één in
const vraag1 = h => { const q = pop(h, 0, 0.35), X = 540, Y = 860, S = 1.5, n = klem((h.t - 0.25) / 1.7), k = Math.min(GATEN.length - 1, Math.floor(n * GATEN.length));
  const [gx, gy] = GATEN[k], tik = (n * GATEN.length) % 1, dip = 14 * Math.sin(Math.PI * tik);
  return paneel() + sch(X, Y, q, kaas(X, Y, S, Math.max(0.01, n)))
    + (n > 0 && n < 1 ? vinger(X + gx * S + 6, Y + gy * S - 6 + dip) : ''); };
// Scène 2 (atelier): loep op één gat: in het midden zit een hooisprietje
const loep = h => { const q = pop(h, 0, 0.35), m = h.zacht(klem((h.t - 0.5) / 0.6)), hz = pop(h, h.op('hay', 1.6)), gx = 290 + (-10) * 1.1, gy = 860 + (-20) * 1.1;
  const R = 150 * m, cx = 720, cy = 830;
  return veld() + sch(290, 860, q, kaas(290, 860, 1.1, 1))
    + (m > 0.02 ? `<path d="M ${gx} ${gy} L ${cx - R * 0.7} ${cy + R * 0.7}" stroke="${I}" stroke-width="5" stroke-opacity="${m.toFixed(3)}" stroke-dasharray="10 10"/>`
      + `<circle cx="${cx}" cy="${cy}" r="${R.toFixed(1)}" fill="${KAAS}" stroke="${I}" stroke-width="8"/>`
      + `<circle cx="${cx}" cy="${cy}" r="${(95 * m).toFixed(1)}" fill="${KAASD}" stroke="${I}" stroke-width="4"/>`
      + `<path d="M ${cx + R * 0.7} ${cy + R * 0.7} L ${cx + R * 0.7 + 50 * m} ${cy + R * 0.7 + 50 * m}" stroke="${I}" stroke-width="16" stroke-linecap="round"/>` : '')
    + (hz > 0 ? spriet(cx, cy, -20, 100 * Math.min(1.2, hz), '#8A6A22') + tag(935, 720, 'HAY!', '#8A6A22', Math.min(1, hz).toFixed(3), 40) : ''); };
// Scène 3 (atelier): hooi dwarrelt van de koe en de baal in de open emmer
const emmers = h => { const q = pop(h, 0, 0.35), t0 = h.op('hay', 2.2), S = [[0, -60, 30], [0.25, 20, -40], [0.5, -20, 70], [0.75, 40, 10], [1.0, -40, -60]];
  let s = veld('THEN: OPEN BUCKETS', zicht(h, h.op('open', 1.2))) + sch(230, 820, q, koe(230, 820, 1.25)) + sch(430, 955, q, baal(430, 955, 1.0))
    + sch(770, 900, pop(h, h.op('open', 1.2)), emmer(770, 900, 1.4));
  for (const [d, dx, r] of S) { const u = klem((h.t - t0 - d * 0.8) / 1.0); if (u <= 0) continue;
    const x = 470 + (300 + dx * 0.6) * u, y = 880 - 64 * u - 130 * Math.sin(Math.PI * u);
    if (u < 1) s += spriet(x, y, r + 200 * u);
    else s += `<circle cx="${770 + dx * 0.6}" cy="816" r="${(10 + 30 * klem((h.t - t0 - d * 0.8 - 1.0) / 0.4)).toFixed(1)}" fill="none" stroke="${BLAUW}" stroke-width="4" stroke-opacity="${(1 - klem((h.t - t0 - d * 0.8 - 1.0) / 0.4)).toFixed(3)}"/>` + spriet(770 + dx * 0.6, 818, r, 26); }
  return s; };
// Scène 5 (klas): drie stappen in de kaas: luchtbel, bacteriën maken gas, gat
const bellen = h => { const a = h.zacht(klem((h.t - h.op('air', 1.0)) / 0.5)), b = klem((h.t - h.op('bacteria', 2.0)) / 1.8), g = h.zacht(klem((h.t - h.op('hole', 3.4)) / 0.7));
  const P = [[300, 860], [540, 830], [780, 870]];
  const stap = g > 0 ? '3  A HOLE!' : b > 0 ? '2  BACTERIA MAKE GAS (CO2)' : a > 0 ? '1  A TINY AIR BUBBLE' : 'INSIDE THE CHEESE';
  let s = paneel(stap, 1) + `<rect x="140" y="705" width="800" height="300" rx="20" fill="${KAAS}" stroke="${I}" stroke-width="6"/>`;
  P.forEach(([x, y], k) => { const r = 6 + 10 * a + 22 * b + 40 * g;
    s += `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${g > 0.5 ? KAASD : '#FFFFFF'}" fill-opacity="${g > 0.5 ? 1 : 0.75}" stroke="${I}" stroke-width="4"/>` + spriet(x, y, -15 + 30 * k, 22, '#8A6A22'); });
  if (b > 0 && g < 1) { for (let k = 0; k < 9; k++) { const [px, py] = P[k % 3], bx = px + [-120, 110, -90, 120, -110, 95, -130, 100, -100][k], by = py + [-70, 60, 80, -60, 50, -80, 20, 90, -40][k];
      s += bacterie(bx + 4 * Math.sin(h.t * 6 + k), by + 4 * Math.cos(h.t * 5 + k), k * 40 + 20 * Math.sin(h.t * 3 + k));
      for (let j = 0; j < 2; j++) { const u = (h.t * 0.9 + k * 0.13 + j * 0.5) % 1; s += `<circle cx="${(bx + (px - bx) * u).toFixed(1)}" cy="${(by + (py - by) * u).toFixed(1)}" r="6" fill="#FFFFFF" stroke="${BLAUW}" stroke-width="3"/>`; } } }
  return s; };
// Scène 7 (green): toen (open emmer, veel gaten) en nu (gesloten machine, weinig gaten)
const toenNu = h => { const q = pop(h, 0, 0.35), c = pop(h, h.op('closed', 1.0)), f = pop(h, h.op('fewer', 2.4)), u = (h.t * 0.8) % 1;
  let s = `<path d="M 540 650 L 540 1010" stroke="${I}" stroke-width="5" stroke-opacity="0.45" stroke-dasharray="14 12"/>`
    + tag(305, 690, 'THEN', GRIJS, '1', 32) + tag(775, 690, 'NOW', GRIJS, zicht(h, h.op('closed', 1.0)), 32)
    + sch(215, 880, q, emmer(215, 880, 1.0)) + spriet(215, 700 + 110 * u, 40 + 300 * u) + sch(405, 900, q, kaas(405, 900, 0.75, 1));
  if (c > 0) { const v = (h.t * 0.8 + 0.3) % 1, yb = v < 0.6 ? 700 + 80 * v / 0.6 : 780 - 120 * (v - 0.6) / 0.4;
    s += sch(670, 880, c, machine(670, 880, 0.9)) + spriet(670 + (v < 0.6 ? 0 : 90 * (v - 0.6) / 0.4), yb - 10, 40 + 300 * v); }
  if (f > 0) s += sch(875, 900, f, kaas(875, 900, 0.75, 0.28)) + tag(775, 1010, 'FEWER HOLES', ROOD, Math.min(1, f).toFixed(3), 28);
  return s; };
// Scène 8 (green): een snufje hooistof in de melk, en de gaten ploppen terug
const snufje = h => { const p = klem((h.t - h.op('pinch', 1.0)) / 1.4), n = h.zacht(klem((h.t - h.op('back', 2.4)) / 0.9));
  let s = veld('A PINCH OF HAY DUST', zicht(h, h.op('pinch', 1.0))) + sch(300, 920, pop(h, 0, 0.35), emmer(300, 920, 1.0))
    + `<g transform="translate(300 ${(720 + 10 * Math.sin(h.t * 8)).toFixed(1)})"><ellipse cx="-16" cy="0" rx="18" ry="30" fill="#F2C7A5" stroke="${I}" stroke-width="4" transform="rotate(20 -16 0)"/><ellipse cx="16" cy="0" rx="18" ry="30" fill="#F2C7A5" stroke="${I}" stroke-width="4" transform="rotate(-20 16 0)"/></g>`;
  if (p > 0) for (let k = 0; k < 10; k++) { const u = (p * 2 + k * 0.1) % 1; s += `<circle cx="${(290 + 30 * Math.sin(k * 2.3)).toFixed(1)}" cy="${(750 + 100 * u).toFixed(1)}" r="4" fill="#8A6A22"/>`; }
  s += sch(760, 880, pop(h, 0, 0.35), kaas(760, 880, 0.95, Math.max(0.01, 0.15 + 0.85 * n)));
  if (n > 0) s += pijl(430, 880, 590, 880, I, Math.min(1, n * 2).toFixed(3)) + tag(540, 1015, '5-10 MG PER 1,000 KG OF MILK', I, zicht(h, h.op('back', 2.4)), 24);
  return s; };
// Scène 9 (kamer): slot: van de stal naar de kaas
const slot = h => { const q = pop(h, 0, 0.35), b = pop(h, h.op('barn', 1.6));
  return sch(720, 880, q, kaas(720, 880, 1.15, 1))
    + pijl(300, 900, 520, 890, I, zicht(h, h.op('start', 0.8))) + tag(150, 760, 'THE BARN!', GROEN, Math.min(1, b).toFixed(3), 34); };

module.exports = {
  code: 'YS54',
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
  map: '2026-12-06-YS54-kaas',
  nummer: 'No. 54',
  onderwerp: 'CHEESE',
  pakket: {
    dag: 'zondag 6 december 2026', tijd: '20:00',
    gelezen: 'zo 29 nov 2026',
    titel: 'Why does Swiss cheese have holes?',
    intro: 'It starts with tiny bits of hay. Microscopic hay particles in the milk carry tiny air bubbles, and the carbon dioxide made by bacteria blows them up into holes. Cleaner milking meant fewer holes.',
    feiten: ['"Tiny hay particles form \'eye starting points\' in cheese". "The microscopic hay particles contain tiny air bubbles." (Agroscope, 2015)',
      'These air bubbles "are enlarged by the carbon dioxide (CO2) created by the bacteria". (Agroscope)',
      '"milking in barns with open pails has been replaced by modern closed milking systems", so "fewer \'eye starting points\' are present in the cheese". (Agroscope)',
      '"better hygienic conditions have been limiting contamination by plant particulates". (Scientific American)',
      'With added hay particles, "the number of eyes in the cheeses could be controlled almost at will"; as little as about 5-10 milligrams of hay particles per 1000 kilograms of milk is enough. (Agroscope)'],
    bronnen: [['Agroscope, "Riddle of Hole Formation in Cheese Solved" (press release, May 28, 2015)', 'https://www.newsd.admin.ch/newsd/message/attachments/39613.pdf'],
      ['Steve Mirsky, "Number and Size of Swiss Cheese Holes Can Be Programmed", Scientific American (August 1, 2015)', 'https://www.scientificamerican.com/article/number-and-size-of-swiss-cheese-holes-can-be-programmed/']],
    hashtags: '#Shorts #cheese #science #everydaythings',
    tags: 'swiss cheese, why does swiss cheese have holes, cheese holes, emmental, hay, bacteria, carbon dioxide, food science, kitchen science, everyday science, why things are the way they are, shorts',
    md: [['Agroscope, "Riddle of Hole Formation in Cheese Solved", persbericht met aanvulling (28 mei 2015); onderzoek: Guggisberg e.a., International Dairy Journal 47 (2015)', 'https://www.newsd.admin.ch/newsd/message/attachments/39613.pdf',
      ['"Tiny hay particles form \'eye starting points\' in cheese"; "The microscopic hay particles contain tiny air bubbles."',
        'De belletjes worden "enlarged by the carbon dioxide (CO2) created by the bacteria" (bijv. propionzuur- of melkzuurbacteriën).',
        '"milking in barns with open pails has been replaced by modern closed milking systems"; daardoor "fewer \'eye starting points\'".',
        '"The number of eyes in the cheeses could be controlled almost at will"; "approx. 5-10 milligrams of hay particles per 1000 kilograms of milk".',
        'Aanvulling: berichten dat hooi "exclusively responsible" is, zijn onjuist; zonder hooideeltjes "hardly any holes are formed".']],
      ['Steve Mirsky, "Number and Size of Swiss Cheese Holes Can Be Programmed", Scientific American (1 aug 2015)', 'https://www.scientificamerican.com/article/number-and-size-of-swiss-cheese-holes-can-be-programmed/',
      ['"better hygienic conditions have been limiting contamination by plant particulates".', 'Bacteriën maken CO2 dat de gaten oprekt; aantal en grootte waren te sturen met de hoeveelheid hooi.']]],
    niet: '- Niet gezegd: "het is hooi en geen bacterie" (Agroscope zegt in de aanvulling dat dat onjuist is: het hooi is het beginpunt, het CO2 van de bacteriën blaast de gaten op), "het hooi zijn de gaten", "Zwitserse kaas heeft vuile melk nodig" (Agroscope: het werd misleidend "vuil" genoemd; topkaas vraagt schone melk), en "honderd jaar dacht men alleen aan bacteriën". "Nobody! It all starts with tiny bits of hay" volgt "Tiny hay particles form \'eye starting points\'". Kaas, koe, stal, emmer, melkmachine, hooi, bacteriën, gasbellen, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'kamer', duur: 2.4, stem: 'Who poked all these holes in the cheese?', stemStart: 0.05, camera: { zoom: [1, 1.05], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.7], ['holes', 'pop', 0.5]],
      teken: h => vraag1(h) + h.kin('Who made these *holes*?', { y: 300, g: 100, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'boerderij', duur: 3.0, stem: 'Nobody! It all starts with tiny bits of hay.', in: 'zweep', bron: AG, bronStart: 'starts', camera: { zoom: [1, 1.05] }, geluid: [['Nobody', 'klap', 0.4], ['hay', 'pop', 0.5]],
      teken: h => loep(h) + h.kin('It starts with *hay*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'boerderij', duur: 3.8, stem: 'Cows used to be milked into open buckets, and tiny bits of hay got into the milk.', bron: AG, bronStart: 'open', camera: { zoom: [1.02, 1.06] }, geluid: [['open', 'tik', 0.5], ['hay', 'whoosh', 0.4]],
      teken: h => emmers(h) + h.kin('*Open* buckets.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'boerderij', shot: 'dichtbij', duur: 1.6, stem: 'Hay? In my cheese?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Hay*? In my cheese?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'klas', duur: 4.2, stem: 'Each speck carries a tiny air bubble. Then bacteria make gas that blows the bubble up into a hole.', in: 'zweep', bron: AG, bronStart: 'air', camera: { zoom: [1, 1.05] }, geluid: [['air', 'pop', 0.5], ['gas', 'stijg', 0.4], ['hole', 'pop', 0.5]],
      teken: h => bellen(h) + h.kin('Gas blows them *up*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'klas', shot: 'dichtbij', duur: 1.8, stem: 'So why do some cheeses have fewer holes?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why *fewer* holes?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'boerderij', duur: 3.6, stem: 'Modern milking machines are closed. Less hay gets in, so fewer holes form.', in: 'zweep', bron: AG, bronStart: 'closed', camera: { zoom: [1.02, 1.06] }, geluid: [['closed', 'klap', 0.4], ['fewer', 'pop', 0.5]],
      teken: h => toenNu(h) + h.kin('Too *clean* for holes!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'boerderij', duur: 3.4, stem: 'Scientists showed that a pinch of hay dust brings the holes back.', bron: AG, bronStart: 'pinch', camera: { zoom: [1, 1.05] }, geluid: [['pinch', 'tik', 0.5], ['back', 'pop', 0.5]],
      teken: h => snufje(h) + h.kin('A *pinch* of hay.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'boerderij', duur: 3.0, stem: 'So the holes in your cheese start in the barn!', pose: { antwoord: 'verbaasd' }, bron: AG, bronStart: 'holes', camera: { zoom: [1.03, 1.0] }, geluid: [['barn', 'stijg', 0.4], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('It starts in the *barn*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
  ],
};
