// YS63 — Why is the sea salty?
// VERSIE 3 (za 19 dec 2026): het eerste echte pakket in de nieuwe duo-stijl (Andries za 19 dec 2026 18:11: "Stil, eerst
// nieuwe stijl"). Alle punten van Andries bij de proeven (letterlijk in docs/feedback-duo-kwaliteit.md):
//  - het museum is de vaste thuisbasis, en het duo reist naar de plek van het verhaal: hier de haven, en terug;
//  - de opening is een verrassend feit ("Most of the salt in the sea comes from rocks!"), het einde koppelt daarop terug;
//  - mond volgt de stem (mond 2), bronbalk in inkt met geel, memoblok B, camera schuift in op het uitlegvlak;
//  - de vitrines in het museum tonen per scène iets dat bij het onderwerp past, getekend in de stijl van het duo;
//  - outfit voor deze video: kapiteinspet (Peertje) en matrozenhalsdoek (het Vraagteken).
// Geen kerstversiering: dit pakket komt na de kerst. Versie 2 (haven, scriptakkoord za 5 dec) staat in de git-geschiedenis.
// Nieuwe zin bij de bron, nagelezen za 19 dec 2026: NOAA "Rocks on land are the major source of salts dissolved in seawater."
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Onderwerp: Andries do 3 dec 2026 ±20:27 ("Mix, 3 kerst + 4 (Recommended)"; do 17 dec de zee). Script: scriptakkoord
// voor de hele week 13–19 dec, Andries za 5 dec 2026 ±19:08: "Eh, ik geef op heel de weekvoorraad het scriptakkoord."
// Decor haven; alles getekend in de stijl van het duo. Geen knipmaskers in de tekeningen (YS60).
// Bronnen (uitgezocht za 5 dec 2026, zinnen nagelezen op de pagina's): NOAA National Ocean Service (twee pagina's);
// USGS (FAQ); Stedmon en Visser, Frontiers for Young Minds (2023).
// Niet gezegd: een percentage natrium en chloride; "de zee wordt elk jaar zouter"; verdamping als bron van zout.
const NOAA = 'NOAA Ocean Service';
const USGS = 'USGS';
const FYM = 'Frontiers for Young Minds';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8';
const VLAK = '#FBF7EC', GRIJS = '#8A8F99', PAPIER = '#FFFDF5';
const ZEE = '#4E9AC4', ZEED = '#2F6F99', ZEEL = '#A8D8EE', ROTS = '#9A928A', ROTSD = '#77706A', WOLK = '#E9EEF3', WOLKD = '#C3CCD6';
const AARDE = '#B98B57', AARDED = '#8E6738', ZOUT = '#FFFFFF';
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
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ellD = (cx, cy, rx, ry) => `M ${f1(cx - rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
const glinster = (x, y, r, q) => { if (q <= 0) return ''; const k = r * Math.min(1, q), d = `M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z`;
  return `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round" opacity="${Math.min(1, q * 2).toFixed(3)}"/>`; };
// Tekenstijl zonder knipmasker: rand, schaduwkleur, daarop de basiskleur iets kleiner en naar linksboven.
const cel = (d, cx, cy, basis, diep, rand = 16) => `<path d="${d}" fill="${I}" stroke="${I}" stroke-width="${rand}" stroke-linejoin="round"/><path d="${d}" fill="${diep}"/>`
  + `<path d="${d}" fill="${basis}" transform="translate(${f1(cx - 5)} ${f1(cy - 6)}) scale(0.9) translate(${f1(-cx)} ${f1(-cy)})"/>`;

// ---------------------------------------------------------------- onderdelen
// zoutkorrel: een klein wit blokje
const korrel = (x, y, r = 11, op = 1, rot = 0) => `<rect x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" rx="3" fill="${ZOUT}" stroke="${I}" stroke-width="4" transform="rotate(${f1(rot)} ${f1(x)} ${f1(y)})" opacity="${(+op).toFixed(3)}"/>`;
// wolk; o.regen 0..1 laat het regenen tot y = o.tot
function wolk(x, y, s, t, o = {}) {
  let g = '';
  if (o.regen > 0) for (let i = 0; i < 9; i++) { const rx = x + (i - 4) * 30 * s, v = ((t * 1.6 + i * 0.37) % 1), ry = y + 40 * s + v * ((o.tot || y + 260) - y - 40 * s);
    g += `<path d="M ${f1(rx)} ${f1(ry)} L ${f1(rx - 6)} ${f1(ry + 26)}" stroke="${BLAUW}" stroke-width="7" stroke-linecap="round" stroke-opacity="${(o.regen * (1 - v * 0.4)).toFixed(3)}"/>`; }
  const d = `M ${f1(x - 120 * s)} ${f1(y + 30 * s)} Q ${f1(x - 150 * s)} ${f1(y - 20 * s)} ${f1(x - 90 * s)} ${f1(y - 26 * s)} Q ${f1(x - 70 * s)} ${f1(y - 80 * s)} ${f1(x - 10 * s)} ${f1(y - 66 * s)} Q ${f1(x + 30 * s)} ${f1(y - 100 * s)} ${f1(x + 80 * s)} ${f1(y - 50 * s)} Q ${f1(x + 140 * s)} ${f1(y - 50 * s)} ${f1(x + 124 * s)} ${f1(y + 30 * s)} Z`;
  return g + cel(d, x, y - 20 * s, WOLK, WOLKD, 14);
}
// rots met een barst (0..1)
function rots(x, y, s, barst = 0) {
  const d = `M ${f1(x - 130 * s)} ${f1(y)} L ${f1(x - 100 * s)} ${f1(y - 70 * s)} L ${f1(x - 40 * s)} ${f1(y - 110 * s)} L ${f1(x + 50 * s)} ${f1(y - 100 * s)} L ${f1(x + 120 * s)} ${f1(y - 50 * s)} L ${f1(x + 140 * s)} ${f1(y)} Z`;
  let g = cel(d, x, y - 50 * s, ROTS, ROTSD, 14);
  g += `<path d="M ${f1(x - 70 * s)} ${f1(y - 70 * s)} L ${f1(x - 30 * s)} ${f1(y - 90 * s)}" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-opacity="0.5"/>`;
  if (barst > 0) { const p = [[x - 10 * s, y - 104 * s], [x + 6 * s, y - 70 * s], [x - 14 * s, y - 44 * s], [x + 10 * s, y - 14 * s]], n = 1 + Math.floor(barst * 3), d2 = 'M ' + p.slice(0, n + 1).map(([a, b]) => `${f1(a)} ${f1(b)}`).join(' L ');
    g += `<path d="${d2}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`; }
  return g;
}
// zee: golvend water van x0 tot x1, oppervlak op y, tot de bodem yb
function zee(x0, x1, y, yb, t) {
  let d = `M ${x0} ${yb} L ${x0} ${y}`; for (let x = x0; x <= x1; x += 20) d += ` L ${x} ${f1(y + Math.sin(x / 40 + t * 3) * 8)}`; d += ` L ${x1} ${yb} Z`;
  let g = `<path d="${d}" fill="${ZEE}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`;
  for (let k = 0; k < 2; k++) { let w = ''; for (let x = x0 + 40; x < x1 - 60; x += 80) w += `M ${x} ${f1(y + 40 + k * 46)} q 20 -12 40 0 `;
    g += `<path d="${w}" fill="none" stroke="${ZEEL}" stroke-width="6" stroke-linecap="round" stroke-opacity="0.8" transform="translate(${f1(Math.sin(t * 2 + k) * 10)} 0)"/>`; }
  return g;
}
// zoutvaatje
const vaatje = (x, y, rot) => `<g transform="rotate(${f1(rot)} ${x} ${y})">` + cel(`M ${x - 46} ${y - 30} L ${x + 46} ${y - 30} L ${x + 38} ${y + 80} L ${x - 38} ${y + 80} Z`, x, y + 25, '#EAF4F8', '#BFD3DC', 14)
  + cel(`M ${x - 50} ${y - 30} Q ${x - 50} ${y - 80} ${x} ${y - 80} Q ${x + 50} ${y - 80} ${x + 50} ${y - 30} Z`, x, y - 50, '#C9CED6', '#9AA0AA', 14)
  + [[-18, -56], [0, -62], [18, -56]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="5" fill="${I}"/>`).join('') + label(x, y + 40, 'S', I, 1, 44) + `</g>`;
// zon
const zon = (x, y, r, t) => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + t * 0.4; return band(`M ${f1(x + Math.cos(a) * (r + 14))} ${f1(y + Math.sin(a) * (r + 14))} L ${f1(x + Math.cos(a) * (r + 36))} ${f1(y + Math.sin(a) * (r + 36))}`, 9, GEEL); }).join('')
  + `<circle cx="${x}" cy="${y}" r="${r}" fill="${GEEL}" stroke="${I}" stroke-width="7"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${f1(r * 0.25)}" fill="#FFFFFF" fill-opacity="0.6"/>`;

// ---------------------------------------------------------------- scènes (het vlak: x 140–940, y 670–1000)
// 1 · haak: een zoutvaatje strooit boven de zee
const haak = h => { const sch1 = Math.sin(h.t * 14) * 10;
  let g = zee(150, 930, 880, 995, h.t) + `<g transform="translate(540 720) scale(1.3) translate(-540 -720)">${vaatje(540, 720, 160 + sch1)}</g>`;
  for (let i = 0; i < 8; i++) { const v = (h.t * 1.4 + i * 0.13) % 1; g += korrel(540 + (i - 4) * 10 + Math.sin(i * 3) * 30 * v, 822 + v * 90, 8, 1 - v * 0.5, i * 20); }
  return sch(540, 860, pop(h, 0, 0.3), g) + tag(860, 700, 'SALTY!', ROOD, zicht(h, h.op('salt', 0.7), 0.2), 30); };
// 2 · regen breekt gesteente af
const regenRots = h => { const tb = h.op('breaks', 1.0), b = klem((h.t - tb) / 0.6);
  return rots(560, 990, 1.3, b) + wolk(560, 740, 1.0, h.t, { regen: 1, tot: 900 }) + bonk(560, 900, klem((h.t - tb) / 0.5), 40); };
// 4 · licht zure regen slijt het gesteente; er komen kleine zoutdeeltjes vrij
const zuur = h => { const tz = h.op('frees', 2.4), q = klem((h.t - tz) / 1.0);
  let g = rots(520, 990, 1.25, 1) + wolk(520, 740, 0.95, h.t, { regen: 1, tot: 900 });
  for (let i = 0; i < 5; i++) { const u = klem(q * 1.4 - i * 0.12); if (u > 0) g += korrel(600 + i * 50 + 60 * u, 960 - 80 * Math.sin(u * Math.PI) - i * 6, 12, Math.min(1, u * 3), i * 25); }
  return g + tag(250, 700, 'SLIGHTLY ACIDIC', BLAUW, zicht(h, h.op('acidic', 1.0), 0.2), 22) + tag(860, 700, 'SALT', ROOD, zicht(h, tz, 0.2), 30); };
// 5 · rivieren brengen het zout naar zee: 4 miljard ton per jaar
const rivier = h => { const tb = h.op('billion', 3.0);
  let g = `<path d="M 150 990 L 150 820 L 230 720 L 300 790 L 360 700 L 450 820 L 450 990 Z" fill="${ROTS}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/><path d="M 340 724 L 360 700 L 382 730" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>`;
  g += zee(700, 930, 860, 995, h.t);
  const rd = 'M 330 800 Q 360 880 470 890 Q 590 900 610 940 Q 640 980 720 960';
  g += band(rd, 46) + band(rd, 32, ZEE) + band(rd, 10, ZEEL);
  const pts = [[330, 800], [400, 880], [520, 893], [610, 940], [720, 960]];
  for (let i = 0; i < 6; i++) { const v = (h.t * 0.5 + i / 6) % 1, k = Math.min(3, Math.floor(v * 4)), f = v * 4 - k, [x1, y1] = pts[k], [x2, y2] = pts[k + 1];
    g += korrel(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, 9, 1, i * 30); }
  return g + tag(780, 760, '4 BILLION', ROOD, zicht(h, tb, 0.2), 30) + tag(780, 806, 'TONS A YEAR', I, zicht(h, tb + 0.2, 0.2), 22); };
// 7 · rivieren zijn niet zout: heel weinig zout, en de regen vult ze steeds aan
const verdund = h => { const tr = h.op('rain', 2.2), q = klem((h.t - tr) / 0.4);
  const rd = 'M 150 930 Q 360 880 540 930 Q 720 980 930 930';
  let g = band(rd, 90) + band(rd, 74, ZEE) + band(rd, 16, ZEEL);
  g += korrel(300, 912, 9, 1, 15) + korrel(700, 948, 9, 1, 40);
  g += wolk(540, 760, 0.9, h.t, { regen: q, tot: 900 });
  return g + tag(250, 700, 'A LITTLE SALT', I, zicht(h, h.op('tiny', 0.8), 0.2), 22) + tag(860, 700, 'REFILL', BLAUW, zicht(h, h.op('refilling', 3.0), 0.2), 28); };
// 8 · als zeewater verdampt, blijft het zout achter
const verdamp = h => { const te = h.op('evaporates', 0.9), u = klem((h.t - te) / 1.6), ts = h.op('salt', 2.2);
  let g = zon(240, 750, 46, h.t) + zee(150, 930, 880 + 30 * u, 995, h.t);
  for (let i = 0; i < 4; i++) { const v = (h.t * 0.6 + i * 0.25) % 1, x = 420 + i * 120, y = 870 - v * 170;
    if (u > 0) g += `<path d="M ${x} ${f1(y)} q 14 -16 0 -32 q -14 -16 0 -32" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-opacity="${(0.9 * (1 - v)).toFixed(3)}"/>`; }
  for (let i = 0; i < 9; i++) g += korrel(220 + i * 80, 975 - (i % 2) * 10, 10, klem((h.t - ts) / 0.3 + 0.3), i * 17);
  return g + tag(860, 700, 'WATER UP', BLAUW, zicht(h, te, 0.2), 24) + tag(860, 1062, 'SALT STAYS', ROOD, zicht(h, h.op('stays', 2.6), 0.2), 28); };
// 10 · ook bronnen en vulkanen op de zeebodem
const bodem = h => { const tv = h.op('Vents', 0.5), tw = h.op('volcanoes', 1.2);
  let g = `<rect x="150" y="680" width="780" height="315" fill="${ZEED}" stroke="${I}" stroke-width="7"/>`;
  g += `<path d="M 150 995 L 150 930 Q 260 900 360 925 Q 470 950 560 920 Q 700 880 930 930 L 930 995 Z" fill="${AARDE}" stroke="${I}" stroke-width="7"/>`;
  // bron: schoorsteen met zwarte rook
  g += cel('M 300 935 L 312 840 L 348 840 L 362 935 Z', 330, 890, '#6A5A50', '#4A3E36', 12);
  for (let i = 0; i < 4; i++) { const v = (h.t * 0.7 + i * 0.25) % 1; g += `<circle cx="${f1(330 + Math.sin(v * 6 + i) * 18)}" cy="${f1(830 - v * 130)}" r="${f1(16 + v * 22)}" fill="#2A2A30" fill-opacity="${((1 - v) * 0.8 * klem((h.t - tv + 0.3) / 0.3)).toFixed(3)}"/>`; }
  // vulkaan met gloed
  g += cel('M 600 925 L 700 820 L 760 820 L 860 930 Z', 730, 880, '#7A6A60', '#5A4C44', 12);
  const gl = klem((h.t - tw + 0.2) / 0.4);
  g += `<path d="M 700 820 L 760 820 L 744 806 L 716 806 Z" fill="${ROOD}" opacity="${gl.toFixed(3)}"/><circle cx="730" cy="800" r="${f1(20 + 10 * Math.sin(h.t * 6))}" fill="#FF8A3C" fill-opacity="${(0.5 * gl).toFixed(3)}"/>`;
  for (let i = 0; i < 4; i++) { const v = (h.t * 0.45 + i * 0.25) % 1; g += korrel(330 + 400 * (i % 2) + (i > 1 ? 30 : -30), 820 - v * 120, 8, (1 - v) * gl, i * 33); }
  return g + tag(330, 1062, 'VENTS', I, zicht(h, tv, 0.2), 28) + tag(760, 1062, 'VOLCANOES', ROOD, zicht(h, tw, 0.2), 26); };
// 11 · al dat zout over het land: een laag van meer dan 500 voet
const laag = h => { const u = h.zacht(klem((h.t - h.op('cover', 1.4)) / 1.4)), H = 200 * u;
  let g = `<rect x="150" y="900" width="780" height="95" fill="${GROEN}" stroke="${I}" stroke-width="7"/>`;
  // huisje en boom voor de maat
  g += cel('M 230 900 L 230 840 L 270 805 L 310 840 L 310 900 Z', 270, 860, '#E9D8B4', '#CDB688', 10) + `<rect x="258" y="864" width="22" height="36" fill="${AARDED}"/>`;
  g += `<rect x="380" y="850" width="14" height="50" fill="${AARDED}" stroke="${I}" stroke-width="4"/>` + cel(ellD(387, 836, 34, 30), 387, 836, '#5FAE5A', GROEN, 10);
  if (H > 1) g += `<rect x="150" y="${f1(900 - H)}" width="780" height="${f1(H)}" fill="${ZOUT}" fill-opacity="0.72" stroke="${I}" stroke-width="6"/>`
    + Array.from({ length: 12 }, (_, i) => korrel(190 + i * 64, 900 - H * 0.5 + Math.sin(i * 2.3) * H * 0.3, 7, 0.6, i * 23)).join('');
  g += `<path d="M 900 900 L 900 ${f1(900 - Math.max(H, 4))}" stroke="${ROOD}" stroke-width="8"/>` + `<path d="M 884 900 L 916 900 M 884 ${f1(900 - H)} L 916 ${f1(900 - H)}" stroke="${ROOD}" stroke-width="8"/>`;
  return g + tag(780, 1062, '500+ FEET', ROOD, zicht(h, h.op('500', 2.6), 0.2), 28) + tag(250, 700, 'SOME ESTIMATES', I, zicht(h, h.op('estimates', 0.5), 0.2), 22); };
// 12 · slot: regen, rots, rivier, zee
const slot = h => { const tr = h.op('rock', 2.4);
  let g = rots(330, 990, 0.95, 1) + wolk(330, 740, 0.75, h.t, { regen: 1, tot: 900 }) + zee(640, 930, 880, 995, h.t);
  g += pijl(470, 950, 630, 930, I, zicht(h, 1.0, 0.2), 8);
  for (let i = 0; i < 3; i++) { const v = (h.t * 0.6 + i / 3) % 1; g += korrel(470 + 160 * v, 950 - 20 * v, 9, 1, i * 40); }
  return g + glinster(800, 820, 24, klem((h.t - tr) / 0.3)) + tag(860, 700, 'SALTY!', ROOD, zicht(h, tr, 0.2), 30); };

// ---------------------------------------------------------------- vitrines in het museum (rond 0,0; bodem op y 70)
const VR = {
  vaatje: () => vaatje(0, -6, 0),
  rots: () => rots(0, 66, 0.52, 1),
  wolk: () => wolk(0, 10, 0.5, 0, {}),
  schelp: () => cel('M -56 50 Q -60 -10 0 -54 Q 60 -10 56 50 Q 0 66 -56 50 Z', 0, 6, '#F4C9B0', '#D9A285', 12)
    + '<path d="M 0 -46 L 0 52 M -28 -26 L -18 54 M 28 -26 L 18 54 M -48 4 L -40 52 M 48 4 L 40 52" stroke="#16161A" stroke-width="5" stroke-linecap="round" fill="none"/>'
    + cel('M -22 50 L 22 50 L 16 70 L -16 70 Z', 0, 60, '#F4C9B0', '#D9A285', 10),
  pot: () => cel('M -40 -30 L 40 -30 L 44 70 L -44 70 Z', 0, 20, '#E4F1F6', '#B8CFD8', 12) + cel('M -46 -52 L 46 -52 L 46 -30 L -46 -30 Z', 0, -41, ROOD, '#A8301E', 12)
    + [[-20, 40], [4, 50], [22, 34], [-6, 22], [14, 56], [-26, 58]].map(([x, y], i) => korrel(x, y, 9, 1, i * 25)).join('') + label(0, 10, 'SEA SALT', I, 1, 13),
  vulkaan: () => cel('M -60 70 L -18 -30 L 18 -30 L 60 70 Z', 0, 30, '#7A6A60', '#5A4C44', 12) + '<path d="M -18 -30 L 18 -30 L 10 -40 L -10 -40 Z" fill="#D9432B"/>'
    + '<circle cx="0" cy="-58" r="16" fill="#FF8A3C" fill-opacity="0.6"/>',
};
const vster = (x, y, r, q) => q <= 0 || q >= 1 ? '' : glinster(x, y, r * Math.sin(q * Math.PI), 1);
const vitrine = (h, x, ding) => { const q = h.veer(h.klem((h.t - 0.15) / 0.35)), zw = 3 * Math.sin(h.t * 2.2 + x * 0.01), dr = 2.5 * Math.sin(h.t * 1.5 + x * 0.02);
  return `<rect x="${x - 66}" y="1060" width="132" height="176" fill="#E4EEF0" stroke="${I}" stroke-width="6"/>`
    + `<ellipse cx="${x}" cy="1222" rx="${f1(46 - zw)}" ry="8" fill="${I}" fill-opacity="0.16"/>`
    + `<g transform="translate(${x} ${f1(1150 + zw)}) rotate(${dr.toFixed(2)}) scale(${(0.78 * (0.55 + 0.45 * q)).toFixed(3)})" opacity="${Math.min(1, q * 2).toFixed(3)}">${VR[ding]()}</g>`
    + vster(x + 40, 1092, 16, h.klem((h.t - 0.3) / 0.5))
    + `<path d="M ${x - 46} 1080 L ${x - 46} 1150" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-opacity="0.7"/>`; };
const kast = (a, b, teken) => h => vitrine(h, 190, a) + vitrine(h, 890, b) + teken(h);
// uitleg in het museum: de camera schuift langzaam in op het uitlegvlak
const INZOOM = { zoom: [1.0, 1.07], midden: [540, 840] };

module.exports = {
  code: 'YS63',
  versie: 2,   // versie van de maker (short.cjs), niet van het script; dit is scriptversie 3
  mond: 2,   // de mond volgt de stem (proef 2, Andries wo 16 dec 2026)
  vorm: 3,
  lus: 0.5,
  stijl: 3,   // stijl OK: Andries za 14 nov 2026 ±20:43, "stijl OK stijl 3"
  watermerk: true,   // Andries zo 15 nov 2026 ±12:50 en ±13:26: "A, onder het kaartje"
  stemPlafond: 1500,   // ElevenLabs staat sinds 25 nov op Creator (ruim tegoed)
  stem: { stem: 'am_fenrir', tempo: 1.1 },
  // Stemmen van ElevenLabs, gekozen door Andries (za 14 nov 2026 ±20:02: "vraag tegen laura, peertje liam")
  stemmen: { vraag: { dienst: 'elevenlabs', stem: 'FGY2WhTYpPnrIDTdsKH5', naam: 'Laura', tempo: 1.12 }, antwoord: { dienst: 'elevenlabs', stem: 'TX3LPaxmHKxFdv7VOQHJ', naam: 'Liam', tempo: 1.12 } },
  duo: { vloer: 1590, vraag: { code: 'A', x: 285, spiegel: false, fase: 0.4, kleding: 'halsdoek' }, antwoord: { code: 'D', x: 785, spiegel: true, fase: 1.9, kleding: 'kapiteinspet' } },
  map: '2026-12-17-YS63-zoute-zee',
  nummer: 'No. 63',
  onderwerp: 'SALTY SEA',
  pakket: {
    dag: 'datum volgt na stijl OK en pakket OK (kanaal 1 stil na za 26 dec 2026)', tijd: '20:00',
    gelezen: 'za 5 dec 2026; openingszin za 19 dec 2026',
    titel: 'Why is the sea salty?',
    intro: 'Most of the salt in the sea comes from rocks on land. Rainwater is slightly acidic, so it wears away rocks and releases salts. Rivers carry an estimated four billion tons of dissolved salts to the ocean every year. Rivers do not taste salty, because their salt is very diluted and rain keeps refilling them with fresh water. In the sea the salt stays: when seawater evaporates, the salts are left behind. Vents and underwater volcanoes on the seafloor add salts too. By some estimates, the ocean\'s salt, spread over the land, would form a layer more than 500 feet (166 meters) thick.',
    feiten: ['"Rocks on land are the major source of salts dissolved in seawater." (NOAA National Ocean Service)',
      '"Rainwater that falls on land is slightly acidic, so it erodes rocks." (NOAA National Ocean Service)',
      '"rivers carry an estimated four billion tons of dissolved salts to the ocean annually." (NOAA National Ocean Service)',
      '"Rain replenishes freshwater in rivers and streams, so they don\'t taste salty." (NOAA National Ocean Service)',
      'River water "does contain salt—just a very low concentration." (Stedmon and Visser, Frontiers for Young Minds, 2023)',
      '"When ocean water evaporates into the air, the salts are left behind." (Stedmon and Visser, Frontiers for Young Minds, 2023)',
      '"Another source of salts in the ocean is hydrothermal fluids, which come from vents in the seafloor." "Some ocean salts come from underwater volcanic eruptions" (NOAA National Ocean Service)',
      '"By some estimates", spread over the land, the ocean\'s salt "would form a layer more than 500 feet (166 meters) thick". (USGS)'],
    bronnen: [['NOAA National Ocean Service, "Why is the ocean salty?"', 'https://oceanservice.noaa.gov/facts/whysalty.html'],
      ['NOAA National Ocean Service, fact page on why rivers are not salty', 'https://oceanservice.noaa.gov/facts/riversnotsalty.html'],
      ['USGS, "Why is the ocean salty?" (FAQ)', 'https://www.usgs.gov/faqs/why-ocean-salty'],
      ['Colin A. Stedmon and André W. Visser, "Why is the Sea Salty and Does it Matter?", Frontiers for Young Minds (December 11, 2023)', 'https://kids.frontiersin.org/articles/10.3389/frym.2023.1097831']],
    hashtags: '#Shorts #ocean #sea #science',
    tags: 'why is the sea salty, why is the ocean salty, ocean, sea, salt, rain, rivers, rocks, earth science, everyday science, why things are the way they are, shorts',
    md: [['NOAA National Ocean Service, "Why is the ocean salty?" (gelezen 5 dec 2026)', 'https://oceanservice.noaa.gov/facts/whysalty.html',
      ['"Rocks on land are the major source of salts dissolved in seawater." Daarom: "Most of the salt in the sea comes from rocks!" en het slot "It started out as rock!" (nagelezen za 19 dec 2026).',
        '"Rainwater that falls on land is slightly acidic, so it erodes rocks." Daarom: "Rain is slightly acidic. It wears away rocks and frees tiny bits of salt."',
        '"Another source of salts in the ocean is hydrothermal fluids, which come from vents in the seafloor."',
        '"Some ocean salts come from underwater volcanic eruptions". Daarom: "Vents and volcanoes on the seafloor add salt too."',
        '"The average salinity is about 35 parts per thousand." (niet in de video)']],
      ['NOAA National Ocean Service, de pagina over rivieren (gelezen 5 dec 2026)', 'https://oceanservice.noaa.gov/facts/riversnotsalty.html',
      ['"Throughout the world, rivers carry an estimated four billion tons of dissolved salts to the ocean annually." Daarom: "about four billion tons every year".',
        '"Rain replenishes freshwater in rivers and streams, so they don\'t taste salty." Daarom: "rain keeps refilling them".']],
      ['USGS, "Why is the ocean salty?" (FAQ; gelezen 5 dec 2026)', 'https://www.usgs.gov/faqs/why-ocean-salty',
      ['"By some estimates" ... "it would form a layer more than 500 feet (166 meters) thick". Daarom: "By some estimates ... over 500 feet deep".',
        'Regenwater "contains some dissolved carbon dioxide from the surrounding air".']],
      ['Stedmon en Visser, Frontiers for Young Minds 11:1097831 (11 dec 2023; gelezen 5 dec 2026)', 'https://kids.frontiersin.org/articles/10.3389/frym.2023.1097831',
      ['"although river water does not taste salty, it actually does contain salt—just a very low concentration." Daarom: "There\'s only a tiny bit of salt in them".',
        '"When ocean water evaporates into the air, the salts are left behind." Daarom: "when seawater evaporates, the salt stays behind".',
        'Dezelfde tekst zegt dat andere processen langzaam zout uit de zee halen; daarom zeggen we niet dat de zee steeds zouter wordt.']]],
    niet: '- Niet gezegd: een percentage natrium en chloride; "de zee wordt elk jaar zouter"; verdamping als bron van zout (het zout blijft alleen achter); een exact gemiddeld zoutgehalte. De laag van 500 voet is een schatting ("By some estimates"). Zoutvaatje, rotsen, rivier, bron, vulkaan, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    // museum (thuisbasis): de opening is een verrassend feit
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Most of the salt in the sea comes from rocks!', stemStart: 0.05, bron: NOAA, bronStart: 'rocks', bronY: 1128, camera: { ...INZOOM, stoot: ['rocks'] }, geluid: [[0.04, 'klap'], ['salt', 'tik', 0.45], ['rocks', 'boem', 0.7]],
      teken: kast('vaatje', 'rots', h => haak(h) + h.kin('Salt from *rocks*!', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg) },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.0, stem: 'Rocks? How do rocks get into the sea?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Rocks*? How?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    // reis naar de haven
    { wie: 'antwoord', decor: 'haven', duur: 1.0, stem: "Come see! Rain is slightly acidic. It wears away rocks and frees tiny bits of salt.", in: 'masker', bron: NOAA, bronStart: 'acidic', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['wears', 'tik', 0.45], ['frees', 'pop', 0.5]],
      teken: h => zuur(h) + h.kin('Rain frees *salt*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'haven', duur: 1.0, stem: 'Rivers carry that salt to the sea: about four billion tons every year!', bron: NOAA, bronStart: 'billion', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['billion'] }, geluid: [[0.1, 'whoosh', 0.35], ['billion', 'boem', 0.55], ['year', 'ding', 0.45]],
      teken: h => rivier(h) + h.kin('*4 billion* tons!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'haven', shot: 'dichtbij', duur: 1.0, stem: "Then why aren't rivers salty?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Salty *rivers*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'haven', duur: 1.0, stem: "There's only a tiny bit of salt in them, and rain keeps refilling them.", in: 'zweep', bron: FYM, bronStart: 'tiny', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['tiny', 'tik', 0.45], ['refilling', 'pop', 0.5]],
      teken: h => verdund(h) + h.kin('Rain *refills* them.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'haven', duur: 1.0, stem: 'But when seawater evaporates, the salt stays behind.', bron: FYM, bronStart: 'evaporates', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['evaporates', 'stijg', 0.45], ['stays', 'boem', 0.5]],
      teken: h => verdamp(h) + h.kin('The salt *stays*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'haven', shot: 'dichtbij', duur: 1.0, stem: 'Is that the only source?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('The *only* source?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'haven', duur: 1.0, stem: 'No! Vents and volcanoes on the seafloor add salt too.', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: NOAA, bronStart: 'Vents', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'klap', 0.45], ['Vents', 'whoosh', 0.4], ['volcanoes', 'boem', 0.55]],
      teken: h => bodem(h) + h.kin('*Vents* and volcanoes!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    // terug in het museum
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: "By some estimates, the sea's salt would cover all land over 500 feet deep!", in: 'masker', bron: USGS, bronStart: 'estimates', bronY: 1128, camera: { ...INZOOM, stoot: ['500'] }, geluid: [[0.05, 'whoosh', 0.45], ['cover', 'stijg', 0.5], ['500', 'boem', 0.55], ['deep', 'ding', 0.45]],
      teken: kast('pot', 'vulkaan', h => laag(h) + h.kin('Over *500 feet*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg) },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'So most of the salt in the sea? It started out as rock!', in: 'zweep', bron: NOAA, bronStart: 'rock', bronY: 1128, camera: { ...INZOOM, zoom: [1.07, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['rock', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: kast('schelp', 'wolk', h => slot(h) + h.kin('It was *rock*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg) },
  ],
};
// nieuwe duo-stijl op elke scène: memoblok B en de bronbalk in inkt met geel (proef 2, Andries wo 16 dec 2026)
module.exports.scenes = module.exports.scenes.map(s => ({ ...s, kaartStijl: 'memo', bronKleur: 'inkt' }));
