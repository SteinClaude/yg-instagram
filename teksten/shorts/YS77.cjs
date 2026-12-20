// YS77 — Why do ships measure speed in knots?
// PROEF van de nieuwe uitleg (Andries zo 20 dec 2026: "meer vooraad maken maar dan de uitleg over t onderwerp doen zo
// als de uitleg als met de rechecheurs"; op de vraag hoe: "ik wil de zelfde style als de recheceurs, dus peertje en
// vraag teken beginnen en dan in zoomen op het bord er achter dan de getekende secnes ook bewegende dingen").
// Opbouw: het duo begint in het museum; de camera zoomt het bord achter hen in; het verhaal speelt in grote getekende
// scènes die het scherm vullen (zeelui op een zeilschip, het houtje, de lijn met knopen, de zandloper); daarna zoomt
// de camera weer uit, terug naar het duo in het museum. Het duo vertelt erbij (stemmen ongewijzigd).
// Outfit: kapiteinspet (Peertje) en matrozenhalsdoek (het Vraagteken).
// Bronnen (gelezen zo 20 dec 2026): Royal Museums Greenwich, John Prescott, "Knots: measuring speed at sea";
// MIT School of Engineering, Ask an Engineer, "Why is speed at sea measured in knots?" (Sarah Jensen, 2012).
// Niet gezegd: de afstand tussen de knopen (bronnen verschillen en MIT rekent niet sluitend); wanneer het houtje is
// uitgevonden (alleen de zeemijl in de 15e eeuw is bekend, bij MIT); het getal 28 seconden.
const DS = require('./duostijl.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, band, pop, zicht, sch, ellD, ster } = DS;
const RMG = 'Royal Museums Greenwich';
const MIT = 'MIT Engineering';
const ROOD = '#D9432B', BLAUW = '#4E8FB8', WIT = '#FFFDF7';
const ZEE = '#3F86B8', ZEED = '#2D6A96', ZEEL = '#A8D8EE', HOUT = '#9A6A3E', HOUTD = '#6E4627', HOUTL = '#C28C55';
const HUID = '#F2C29B', HUIDD = '#D99C72', ZAND = '#E8C36A', TOUW = '#D9B77A', TOUWD = '#9C7A44';
const W = 1080, H = 1920;

// ---------------------------------------------------------------- schilderachtige onderdelen (schermvullend)
// lucht met zachte strepen en drijvende wolken
const lucht = (t, boven = '#8CC6E8', onder = '#F7E3B8') => `<defs><linearGradient id="vl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${boven}"/><stop offset="1" stop-color="${onder}"/></linearGradient></defs>`
  + `<rect x="-80" y="-80" width="${W + 160}" height="${H + 160}" fill="url(#vl)"/>`
  + [[180, 560, 1], [760, 470, 0.8], [520, 690, 0.6]].map(([x, y, s], i) => { const xx = ((x + t * 18 * (i + 1)) % 1300) - 110;
    return `<g transform="translate(${f1(xx)} ${y}) scale(${s})" opacity="0.92"><path d="M -110 30 Q -110 -20 -60 -18 Q -40 -64 10 -50 Q 50 -80 90 -40 Q 140 -40 130 30 Z" fill="#FFFFFF"/><path d="M -100 30 L 125 30" stroke="#E4EEF4" stroke-width="10" stroke-linecap="round"/></g>`; }).join('') + meeuwen(t);
// zee vanaf hoogte y; golven bewegen naar links (het schip vaart naar rechts)
const zee = (y, t, snel = 1) => { let d = `M -80 ${H + 80} L -80 ${y}`;
  for (let x = -80; x <= W + 80; x += 24) d += ` L ${x} ${f1(y + Math.sin(x / 55 + t * 2.6 * snel) * 9)}`;
  let g = `<path d="${d} L ${W + 80} ${H + 80} Z" fill="${ZEE}"/>`;
  for (let r = 0; r < 7; r++) { const yy = y + 60 + r * 120, o = ((t * 90 * snel + r * 170) % 1300);
    for (let k = 0; k < 3; k++) { const x = W + 100 - ((o + k * 430) % 1300); g += `<path d="M ${f1(x)} ${yy} q 26 -16 52 0 q 26 16 52 0" fill="none" stroke="${ZEEL}" stroke-width="7" stroke-linecap="round" stroke-opacity="0.8"/>`; } }
  return g + `<rect x="-80" y="${y + 700}" width="${W + 160}" height="900" fill="${ZEED}" fill-opacity="0.35"/>`; };
// een zeeman: midden van de voeten op (x, y); armen als hoeken (graden, 0 = recht omlaag, 90 = opzij naar voren)
const zeeman = (x, y, s, { armL = 10, armR = -10, pet = '#24304A', shirt = true, kijk = 1, mond = 'lach', t = 0 } = {}) => {
  const ademen = Math.sin(t * 3) * 3;
  const arm = (sx, a, kant) => { const r = a * Math.PI / 180, ex = sx + Math.sin(r) * 120 * kant, ey = -250 + Math.cos(r) * 120;
    return band(`M ${sx} -250 L ${f1(ex)} ${f1(ey)}`, 34, I) + band(`M ${sx} -250 L ${f1(ex)} ${f1(ey)}`, 22, shirt ? WIT : '#2D4A7A') + `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="19" fill="${HUID}" stroke="${I}" stroke-width="6"/>`; };
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">`;
  g += `<ellipse cx="0" cy="4" rx="90" ry="16" fill="${I}" fill-opacity="0.18"/>`;
  g += band('M -30 -150 L -36 -6', 36, I) + band('M 30 -150 L 36 -6', 36, I) + band('M -30 -150 L -36 -10', 24, '#2D4A7A') + band('M 30 -150 L 36 -10', 24, '#2D4A7A');
  g += cel('M -56 -10 L -16 -10 L -16 4 L -60 4 Z', -36, -3, '#3A2A1E', '#2A1E14', 8) + cel('M 16 -10 L 56 -10 L 60 4 L 16 4 Z', 36, -3, '#3A2A1E', '#2A1E14', 8);
  const romp = `M -62 ${-140 + ademen} Q -70 ${-270 + ademen} 0 ${-280 + ademen} Q 70 ${-270 + ademen} 62 ${-140 + ademen} Z`;
  g += cel(romp, 0, -210, WIT, '#D9D6E2', 12);
  if (shirt) for (let k = 0; k < 4; k++) g += `<path d="M -64 ${-250 + k * 30 + ademen} L 64 ${-250 + k * 30 + ademen}" stroke="${BLAUW}" stroke-width="11" clip-path="none" stroke-opacity="0.9"/>`;
  g += arm(-56, armL, -1) + arm(56, armR, 1);
  const hy = -340 + ademen;
  g += cel(ellD(0, hy, 64, 66), 0, hy, HUID, HUIDD, 12);
  g += `<circle cx="${-22 + kijk * 8}" cy="${hy - 6}" r="8" fill="${I}"/><circle cx="${22 + kijk * 8}" cy="${hy - 6}" r="8" fill="${I}"/>`;
  g += `<circle cx="-40" cy="${hy + 18}" r="11" fill="#E88A7A" fill-opacity="0.6"/><circle cx="40" cy="${hy + 18}" r="11" fill="#E88A7A" fill-opacity="0.6"/>`;
  g += mond === 'roep' ? `<ellipse cx="${kijk * 6}" cy="${hy + 30}" rx="16" ry="20" fill="${I}"/><ellipse cx="${kijk * 6}" cy="${hy + 38}" rx="9" ry="7" fill="${ROOD}"/>`
    : `<path d="M -18 ${hy + 26} Q ${kijk * 4} ${hy + 44} 18 ${hy + 26}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
  g += cel(`M -66 ${hy - 34} Q -60 ${hy - 92} 0 ${hy - 96} Q 60 ${hy - 92} 66 ${hy - 34} Z`, 0, hy - 60, pet, '#151C2E', 10);
  g += `<path d="M -70 ${hy - 34} L 76 ${hy - 34}" stroke="${I}" stroke-width="14" stroke-linecap="round"/>`;
  return g + '</g>'; };
// het houtje (de "chip"): houten driehoek met een gewicht aan de onderkant
const houtje = (x, y, s = 1, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})">`
  + cel('M -60 -34 L 60 -34 Q 10 60 0 62 Q -10 60 -60 -34 Z', 0, 0, HOUTL, HOUTD, 10) + `<circle cx="0" cy="48" r="10" fill="#6E7580" stroke="${I}" stroke-width="5"/>`
  + glans('M -36 -22 L 30 -22', 6, 0.5) + '</g>';
// spoel met lijn; draait met hoek a
const spoel = (x, y, s, a) => { let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += cel('M -14 0 L -60 150 L -40 150 L 0 30 L 40 150 L 60 150 L 14 0 Z', 0, 80, HOUT, HOUTD, 10);
  g += cel(ellD(0, 0, 96, 96), 0, 0, HOUT, HOUTD, 12) + cel(ellD(0, 0, 74, 74), 0, 0, TOUW, TOUWD, 6);
  for (let k = 0; k < 6; k++) { const r = a + k * Math.PI / 3; g += `<path d="M ${f1(Math.cos(r) * 20)} ${f1(Math.sin(r) * 20)} L ${f1(Math.cos(r) * 90)} ${f1(Math.sin(r) * 90)}" stroke="${HOUTD}" stroke-width="12" stroke-linecap="round"/>`; }
  for (let k = 0; k < 5; k++) g += `<circle cx="0" cy="0" r="${30 + k * 9}" fill="none" stroke="${TOUWD}" stroke-width="3" stroke-opacity="0.6"/>`;
  return g + `<circle cx="0" cy="0" r="18" fill="${HOUTD}" stroke="${I}" stroke-width="6"/></g>`; };
// lijn met knopen van (x1,y1) naar (x2,y2); de knopen schuiven met 'schuif' (pixels) mee van 1 naar 2
const knooplijn = (x1, y1, x2, y2, afstand, schuif, { dik = 9, kleur = TOUW, knoop = 15, doorzak = 40 } = {}) => {
  const L = Math.hypot(x2 - x1, y2 - y1), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + doorzak;
  let g = `<path d="M ${f1(x1)} ${f1(y1)} Q ${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}" fill="none" stroke="${I}" stroke-width="${dik + 8}" stroke-linecap="round"/>`
    + `<path d="M ${f1(x1)} ${f1(y1)} Q ${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/>`;
  for (let d = ((schuif % afstand) + afstand) % afstand; d < L; d += afstand) { const u = d / L, px = (1 - u) * (1 - u) * x1 + 2 * u * (1 - u) * mx + u * u * x2, py = (1 - u) * (1 - u) * y1 + 2 * u * (1 - u) * my + u * u * y2;
    g += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${knoop}" fill="${ROOD}" stroke="${I}" stroke-width="5"/>`; }
  return g; };
// zandloper: p = hoeveel zand al gevallen is (0..1)
const zandloper = (x, y, s, p, t) => { const q = klem(p);
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += cel('M -90 -170 L 90 -170 L 90 -150 L -90 -150 Z', 0, -160, HOUT, HOUTD, 10) + cel('M -90 150 L 90 150 L 90 170 L -90 170 Z', 0, 160, HOUT, HOUTD, 10);
  g += `<path d="M -70 -150 Q -70 -40 -10 0 Q -70 40 -70 150 L 70 150 Q 70 40 10 0 Q 70 -40 70 -150 Z" fill="#E4F2F8" fill-opacity="0.8" stroke="${I}" stroke-width="8"/>`;
  const top = -16 - 120 * (1 - q); if (q < 1) g += `<path d="M ${f1(-58 * (1 - q) - 8)} ${f1(top)} L ${f1(58 * (1 - q) + 8)} ${f1(top)} L 6 -8 L -6 -8 Z" fill="${ZAND}"/>`;
  const hoog = 120 * q; if (q > 0) g += `<path d="M -64 146 Q 0 ${f1(146 - hoog * 1.3)} 64 146 Z" fill="${ZAND}"/>`;
  if (q > 0 && q < 1) g += `<path d="M 0 -6 L 0 ${f1(146 - hoog)}" stroke="${ZAND}" stroke-width="7" stroke-dasharray="10 8" stroke-dashoffset="${f1(-t * 120)}"/>`;
  g += glans('M -48 -130 Q -48 -70 -20 -30', 7, 0.6);
  for (const sx of [-82, 82]) g += `<path d="M ${sx} -150 L ${sx} 150" stroke="${HOUTD}" stroke-width="12" stroke-linecap="round"/>`;
  return g + '</g>'; };
// achtersteven van een zeilschip: dek, reling, een stuk van de mast; dek van x0 tot x1
const dek = (y, t) => { const d = Math.sin(t * 1.6) * 5;
  let g = `<g transform="translate(0 ${f1(d)}) rotate(${(Math.sin(t * 1.3) * 0.8).toFixed(2)} 540 ${y})">`;
  g += cel(`M -80 ${y} L 900 ${y} Q 980 ${y + 120} 940 ${y + 330} L -80 ${y + 330} Z`, 400, y + 160, HOUT, HOUTD, 14);
  for (let k = 0; k < 4; k++) g += `<path d="M -80 ${y + 60 + k * 70} L ${940 - k * 6} ${y + 60 + k * 70}" stroke="${HOUTD}" stroke-width="5" stroke-opacity="0.7"/>`;
  g += `<path d="M -80 ${y - 120} L 900 ${y - 120}" stroke="${I}" stroke-width="22" stroke-linecap="round"/><path d="M -80 ${y - 120} L 900 ${y - 120}" stroke="${HOUTL}" stroke-width="12" stroke-linecap="round"/>`;
  for (let x = -40; x <= 880; x += 92) g += `<path d="M ${x} ${y - 120} L ${x} ${y}" stroke="${I}" stroke-width="16"/><path d="M ${x} ${y - 116} L ${x} ${y - 4}" stroke="${HOUTL}" stroke-width="8"/>`;
  g += `<path d="M 120 ${y - 120} L 120 -200" stroke="${I}" stroke-width="30"/><path d="M 120 ${y - 120} L 120 -200" stroke="${HOUTL}" stroke-width="18"/>`;
  const bol = 60 + Math.sin(t * 1.7) * 14;
  g += cel(`M 140 120 Q ${f1(470 + bol)} 520 140 ${y - 260} L 140 120 Z`, 200, 500, WIT, '#D9D6E2', 12) + `<path d="M 120 -100 L 1080 ${y - 120}" stroke="${I}" stroke-width="5" stroke-opacity="0.6"/>`;
  return g + '</g>'; };
const meeuwen = t => [0, 1, 2].map(i => { const x = ((t * (70 + i * 20) + i * 400) % 1400) - 160, y = 620 + i * 90 + Math.sin(t * 2 + i) * 20, v = Math.sin(t * 9 + i * 2) * 14;
  return `<path d="M ${f1(x - 34)} ${f1(y - v)} Q ${f1(x - 16)} ${f1(y - 22)} ${f1(x)} ${f1(y)} Q ${f1(x + 16)} ${f1(y - 22)} ${f1(x + 34)} ${f1(y - v)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`; }).join('');
const plons = (x, y, q) => { if (q <= 0 || q >= 1) return ''; const k = Math.sin(q * Math.PI); let g = '';
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.38, r = 30 + 90 * q; g += `<circle cx="${f1(x + Math.cos(a) * r)}" cy="${f1(y + Math.sin(a) * r * 0.9)}" r="${f1(10 * k + 2)}" fill="#FFFFFF" fill-opacity="${k.toFixed(3)}" stroke="${I}" stroke-width="3" stroke-opacity="${k.toFixed(3)}"/>`; }
  return g + `<ellipse cx="${x}" cy="${y}" rx="${f1(40 + 80 * q)}" ry="${f1(10 + 18 * q)}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-opacity="${k.toFixed(3)}"/>`; };
const ballon = (x, y, tekst, q, punt = [-60, 90]) => { if (q <= 0) return ''; const s = (0.5 + 0.5 * Math.min(1, q * 1.4)).toFixed(3), w = tekst.length * 46 + 80;
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${Math.min(1, q * 3).toFixed(3)}"><path d="M ${-w / 2} -60 L ${w / 2} -60 L ${w / 2} 50 L 20 50 L ${punt[0]} ${punt[1]} L -30 50 L ${-w / 2} 50 Z" fill="${WIT}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>`
    + `<text x="0" y="22" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="74" fill="${ROOD}">${tekst}</text></g>`; };
const teller = (x, y, n, q) => q <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * h_veer(q)).toFixed(3)})" opacity="${Math.min(1, q * 3).toFixed(3)}">`
  + `<rect x="-120" y="-84" width="240" height="168" rx="22" fill="${WIT}" stroke="${I}" stroke-width="8"/><text x="0" y="40" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="120" fill="${I}">${n}</text>`
  + `<text x="0" y="118" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="34" fill="${I}" letter-spacing="3">KNOTS</text></g>`;
const h_veer = q => { const x = klem(q); return 1 - Math.cos(x * Math.PI * 2.2) * Math.exp(-x * 5); };
// klein zeilschip (voor het museumbord en de vitrine)
const schipje = (x, y, s, t) => { const b = Math.sin(t * 2.4) * 4;
  return `<g transform="translate(${f1(x)} ${f1(y + b)}) scale(${s}) rotate(${(Math.sin(t * 2) * 2).toFixed(2)})">`
    + cel('M -90 0 L 90 0 L 66 38 L -66 38 Z', 0, 19, HOUT, HOUTD, 12) + `<path d="M -10 0 L -10 -150" stroke="${I}" stroke-width="8"/>`
    + cel('M -4 -144 L -4 -14 L 70 -14 Z', 30, -60, WIT, '#D9D6E2', 10) + cel('M -16 -128 L -16 -14 L -70 -14 Z', -40, -50, WIT, '#D9D6E2', 10)
    + `<path d="M -10 -150 L 18 -142 L -10 -134 Z" fill="${ROOD}"/></g>`; };

// ---------------------------------------------------------------- museumscènes (het vlak: x 140–940, y 670–1000)
const haak = h => { const s = h.t * 70;
  let g = `<rect x="140" y="670" width="800" height="330" fill="${ZEEL}"/>` + `<path d="M 140 880 L 940 880 L 940 1000 L 140 1000 Z" fill="${ZEE}"/>`;
  g += schipje(330, 885, 0.75, h.t) + knooplijn(400, 900, 860, 920, 70, s, { dik: 6, knoop: 10, doorzak: 30 }) + houtje(870, 915, 0.4, Math.sin(h.t * 3) * 8);
  return sch(540, 835, pop(h, 0, 0.3), g) + tag(700, 730, 'KNOTS', ROOD, zicht(h, h.op('knots', 1.0), 0.2), 30); };
const bordje = h => `<rect x="140" y="670" width="800" height="330" fill="${ZEEL}"/><path d="M 140 880 L 940 880 L 940 1000 L 140 1000 Z" fill="${ZEE}"/>` + schipje(330, 885, 0.75, h.t) + knooplijn(400, 900, 860, 920, 70, h.t * 70, { dik: 6, knoop: 10, doorzak: 30 }) + houtje(870, 915, 0.4, Math.sin(h.t * 3) * 8);
const slot = h => { const e = h.zacht(klem(h.t / 1.2));
  let g = `<rect x="140" y="670" width="800" height="330" fill="${ZEEL}"/><path d="M 140 880 L 940 880 L 940 1000 L 140 1000 Z" fill="${ZEE}"/>` + schipje(260 + 300 * e, 885, 0.7, h.t);
  return g + tag(700, 740, '1 KNOT = 1 NAUTICAL MILE / HOUR', I, zicht(h, h.op('knots', 0.8), 0.2), 24); };

// ---------------------------------------------------------------- verhaalscènes (schermvullend, onder het memoblok)
// 1 · een zeeman laat het houtje achter het schip in zee zakken
const gooien = h => { const g0 = h.op('dropped', 0.9), q = klem((h.t - g0 + 0.5) / 0.8), uit = klem((h.t - g0) / 1.0);
  const hx = 640 + 260 * uit, hy = 1250 - 60 * Math.sin(Math.min(1, uit) * Math.PI) + 220 * uit;
  let g = lucht(h.t) + zee(1240, h.t) + `<path d="M 1100 1240 L 1100 600" stroke="${I}" stroke-width="0"/>`;
  g += plons(900, 1480, klem((h.t - g0 - 0.9) / 0.9));
  g += dek(1500, h.t) + zeeman(460, 1560, 1.15, { armL: 30, armR: 40 + 70 * q, t: h.t, mond: 'lach' });
  g += uit < 1 ? houtje(hx, hy, 0.9, uit * 220) : houtje(900, 1470 + Math.sin(h.t * 3) * 6, 0.9, Math.sin(h.t * 2) * 10);
  return g + tag(810, 1020, 'THE "CHIP"', I, zicht(h, h.op('chip', 1.4), 0.2), 34); };
// 2 · de lijn loopt van de spoel; het schip vaart door en het houtje blijft achter
const lijnUit = h => { const v = h.t * 160, a = h.t * 3.2;
  let g = lucht(h.t) + zee(1240, h.t, 1.6);
  const cx = 980 + 0 * v, cy = 1330 + Math.sin(h.t * 3) * 8;
  g += dek(1500, h.t) + spoel(300, 1290, 1.1, a) + zeeman(560, 1560, 1.1, { armL: 20, armR: 70, t: h.t, kijk: 1 });
  g += knooplijn(380, 1260, cx, cy, 150, v, { doorzak: 60 }) + houtje(cx + 30, cy, 0.8, Math.sin(h.t * 2.5) * 10);
  g += `<path d="M 1000 1360 q 30 -12 60 0" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  return g + tag(300, 1050, 'ON A SPOOL', I, zicht(h, h.op('spool', 1.0), 0.2), 32); };
// 3 · dichtbij: knopen glijden door de handen
const knopen = h => { const v = h.t * 240;
  let g = lucht(h.t, '#A9D4EE', '#F3E6C2') + zee(1500, h.t, 1.6);
  g += knooplijn(-60, 1080, 1140, 1180, 210, v, { dik: 26, knoop: 34, doorzak: 30 });
  for (const [x, sp] of [[430, 1], [650, -1]]) g += `<g transform="translate(${x} 1120) scale(${sp} 1)">` + cel('M -70 -40 Q -20 -80 50 -50 L 60 40 Q 0 70 -70 40 Z', -5, 0, HUID, HUIDD, 12)
    + `<path d="M 10 -46 Q 30 -10 14 30 M 30 -48 Q 48 -10 32 34" fill="none" stroke="${HUIDD}" stroke-width="6" stroke-linecap="round"/></g>`
    + band(`M ${x - sp * 50} 1150 L ${x + sp * -170} 1960`, 120, I) + band(`M ${x - sp * 50} 1150 L ${x + sp * -170} 1960`, 104, WIT)
    + [0, 1, 2, 3, 4].map(k => { const u = 0.2 + k * 0.17, px = x - sp * 50 + (sp * -120) * u, py = 1150 + 810 * u; return `<path d="M ${f1(px - 48)} ${f1(py - 6)} L ${f1(px + 48)} ${f1(py + 6)}" stroke="${BLAUW}" stroke-width="16"/>`; }).join('');
  const tel = Math.floor(v / 210) % 9 + 1;
  return g + tag(540, 820, 'EVENLY SPACED', ROOD, zicht(h, h.op('evenly', 1.0), 0.2), 40) + tag(860, 1000, String(tel), I, zicht(h, h.op('knots', 0.4), 0.2), 48); };
// 4 · de officier met de zandloper
const glas = h => { const p = klem((h.t - 0.3) / Math.max(1.2, h.duur - 0.4));
  let g = lucht(h.t, '#F2C9A0', '#F7E3B8') + zee(1240, h.t) + dek(1500, h.t);
  g += zeeman(330, 1580, 1.2, { armL: 10, armR: 95, pet: '#24304A', shirt: false, t: h.t, kijk: 1 });
  g += zandloper(640, 1130, 1.15, p, h.t);
  return g + tag(640, 880, '30 SECONDS?', I, zicht(h, h.op('30', 1.4), 0.2), 40); };
// 5 · "Belay!": de lijn stopt, de knopen worden geteld
const tellen = h => { const b = h.op('Belay', 0.5), stop = h.t > b, v = (stop ? b : h.t) * 200;
  let g = lucht(h.t) + zee(1240, h.t) + dek(1500, h.t);
  g += spoel(220, 1290, 0.9, (stop ? b : h.t) * 3) + knooplijn(290, 1270, 1000, 1350, 130, v, { doorzak: 50 }) + houtje(1020, 1350, 0.7, Math.sin(h.t * 2) * 8);
  g += zeeman(720, 1580, 1.05, { armL: 20, armR: 150, shirt: false, t: h.t, mond: h.t > b && h.t < b + 0.8 ? 'roep' : 'lach', kijk: -1 });
  g += ballon(560, 800, 'BELAY!', klem((h.t - b + 0.05) / 0.3), [80, 100]);
  const n = Math.max(0, Math.min(6, Math.floor((h.t - h.op('counted', b + 0.8)) / 0.22) + 1));
  return g + teller(280, 1000, n, klem((h.t - h.op('counted', b + 0.8)) / 0.3)); };
// 6 · zes knopen = zes zeemijl per uur: het schip vaart over een kaart met mijlpalen
const zes = h => { const e = h.zacht(klem((h.t - 0.3) / Math.max(1, h.duur - 0.6)));
  let g = lucht(h.t, '#8CC6E8', '#E8F2DA') + zee(1000, h.t, 1.2);
  for (let k = 0; k <= 6; k++) { const x = 120 + k * 140; g += `<path d="M ${x} 1450 L ${x} 1520" stroke="${WIT}" stroke-width="8" stroke-linecap="round"/><text x="${x}" y="1580" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="36" fill="${WIT}">${k}</text>`; }
  g += `<path d="M 120 1485 L ${f1(120 + 840 * e)} 1485" stroke="${GEEL}" stroke-width="14" stroke-linecap="round"/>`;
  g += schipje(120 + 840 * e, 1300, 1.3, h.t);
  return g + tag(540, 1680, '6 NAUTICAL MILES IN 1 HOUR', I, zicht(h, h.op('nautical', 1.0), 0.2), 32) + teller(860, 820, 6, klem((h.t - 0.1) / 0.3)); };

const VR = {
  zandloper: () => zandloper(0, 0, 0.42, 0.5, 0),
  houtje: () => houtje(0, 10, 0.75, -12),
  schip: () => schipje(0, 30, 0.6, 0),
  spoel: () => spoel(0, -10, 0.5, 0.4),
};

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS77',
  map: '2027-01-04-YS77-knopen',
  nummer: 'No. 77',
  onderwerp: 'KNOTS',
  pakket: {
    dag: 'maandag 4 januari 2027', tijd: '20:00',
    gelezen: 'zo 20 dec 2026',
    titel: 'Why do ships measure speed in knots?',
    intro: 'Sailors once measured a ship\'s speed with a rope full of knots. From the stern, a wooden "chip" was dropped into the sea, tied to a line on a spool. As the ship sailed on, the line ran out. Knots were tied along it at even distances. The officer of the watch timed it with a sandglass, maybe 30 seconds, and shouted "Belay!". Then the sailors counted how many knots had run out: that was the speed in knots. A knot is one nautical mile per hour. Ships use instruments now, but the name stuck.',
    feiten: ['The chip log is "a wooden, weighted, triangular drag device" known as the "ship" or "chip", dropped "into the sea from the stern of the ship." (Royal Museums Greenwich)',
      '"The line is divided by evenly spaced knots which act as markers." (Royal Museums Greenwich)',
      '"The officer of the watch, with sandglass in hand, times the log... and shouts \'Belay!\' at a specified interval (it might be 30 seconds)." (Royal Museums Greenwich)',
      '"A knot is a unit of speed, equal to exactly one nautical mile (nm) per hour." (Royal Museums Greenwich)',
      'A sailor "counted the knots as they passed between his fingers" while another watched "the 30-second glass". (MIT School of Engineering)'],
    bronnen: [['Royal Museums Greenwich, John Prescott, "Knots: measuring speed at sea"', 'https://www.rmg.co.uk/stories/maritime-history/knots-measuring-speed-sea'],
      ['MIT School of Engineering, Ask an Engineer, Sarah Jensen, "Why is speed at sea measured in knots?" (September 17, 2012)', 'https://engineering.mit.edu/ask-an-engineer/why-is-speed-at-sea-measured-in-knots']],
    hashtags: '#Shorts #sailing #ships #history',
    tags: 'knots, knot, ship speed, chip log, sailors, sandglass, nautical mile, sailing, history, why things are the way they are, everyday history, shorts',
    md: [['Royal Museums Greenwich, John Prescott, "Knots: measuring speed at sea" (gelezen zo 20 dec 2026)', 'https://www.rmg.co.uk/stories/maritime-history/knots-measuring-speed-sea',
      ['Het houtje: "a wooden, weighted, triangular drag device" (de "ship" of "chip"), "into the sea from the stern of the ship". Daarom: "a sailor dropped a wooden chip into the sea".',
        'De lijn: "a line on a spool that is unwound as the ship sails away from the chip"; "evenly spaced knots which act as markers". Daarom: "tied to a line on a spool" en "knots, evenly spaced".',
        'De tijd: "The officer of the watch, with sandglass in hand, times the log ... and shouts \'Belay!\' at a specified interval (it might be 30 seconds)." Daarom: "An officer timed it with a sandglass. Maybe 30 seconds." en "Belay!".',
        'Tellen: de zeeman achterop kijkt hoeveel knopen in die tijd in zee zijn gelopen; dat is de snelheid in knopen.',
        '"A knot is a unit of speed, equal to exactly one nautical mile (nm) per hour." Daarom: "One knot is one nautical mile per hour."',
        'Schepen gebruikten deze methode tot er in de twintigste eeuw betere mechanische instrumenten kwamen. Daarom: "Today, ships use instruments."']],
      ['MIT School of Engineering, Ask an Engineer (Sarah Jensen, 17 sep 2012; gelezen zo 20 dec 2026)', 'https://engineering.mit.edu/ask-an-engineer/why-is-speed-at-sea-measured-in-knots',
      ['"As one sailor watched the sand empty through the 30-second glass, his shipmate held the line ... and counted the knots as they passed between his fingers." Ondersteunt de zandloper van 30 seconden en het tellen met de handen.',
        'De afstand tussen de knopen (14,4 m) en de omrekening op deze pagina kloppen niet met elkaar; daarom noemen we geen afstand.']]],
    niet: '- Niet gezegd: de afstand tussen de knopen; wanneer het houtje is uitgevonden; 28 seconden; "knots per hour" (een knoop is al per uur). Schip, zeelui, houtje, spoel, lijn, zandloper, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: "Sailors once measured a ship's speed with a rope full of knots!", stemStart: 0.05, bron: RMG, bronStart: 'rope', camera: { stoot: ['knots'] }, geluid: [[0.04, 'klap'], ['rope', 'whoosh', 0.45], ['knots', 'boem', 0.6]],
      teken: h => haak(h) + h.kin('A rope of *knots*!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'A rope? How does that tell you the speed?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('A *rope*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'From the back of the ship, a sailor dropped a wooden chip into the sea.', bron: RMG, bronStart: 'chip', camera: { zoom: [1.0, 1.05], midden: [540, 1300] }, geluid: [['dropped', 'whoosh', 0.45], [-0.5, 'pop', 0.5]],
      teken: gooien, tekst: h => h.kin('A wooden *chip*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'It was tied to a long line on a spool. The ship sailed on, and the line ran out.', in: 'flits', bron: RMG, bronStart: 'spool', camera: { zoom: [1.04, 1.0], midden: [540, 1300] }, geluid: [['spool', 'tik', 0.4], ['ran', 'whoosh', 0.45]],
      teken: lijnUit, tekst: h => h.kin('The line *runs out*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Along that line, sailors tied knots, evenly spaced.', in: 'zweep', bron: RMG, bronStart: 'knots', camera: { zoom: [1.0, 1.06], midden: [540, 1130] }, geluid: [['knots', 'pop', 0.45], ['evenly', 'tik', 0.4]],
      teken: knopen, tekst: h => h.kin('*Knots*, evenly spaced', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'An officer timed it with a sandglass. Maybe thirty seconds.', in: 'flits', bron: RMG, bronStart: 'sandglass', camera: { zoom: [1.0, 1.05], midden: [640, 1130] }, geluid: [['sandglass', 'ding', 0.45], ['thirty', 'tik', 0.45]],
      teken: glas, tekst: h => h.kin('A *sandglass*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: "Then he shouted: Belay! And they counted the knots that had run out.", in: 'zweep', bron: MIT, bronStart: 'counted', camera: { zoom: [1.0, 1.04], midden: [540, 1200], stoot: ['Belay'] }, geluid: [['Belay', 'boem', 0.55], ['counted', 'tik', 0.4], ['out', 'pop', 0.4]],
      teken: tellen, tekst: h => h.kin('*Belay!* Count!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So six knots means...?', geluid: [[0.02, 'klap', 0.4]], camera: { zoom: [1.04, 1.06], midden: [540, 1200] },
      teken: h => tellen({ ...h, t: 3, op: () => 0.5 }), tekst: h => h.kin('*Six* knots?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Six nautical miles an hour! One knot is one nautical mile per hour.', in: 'flits', bron: RMG, bronStart: 'One', camera: { zoom: [1.0, 1.04], midden: [540, 1300] }, geluid: [['Six', 'ding', 0.5], ['One', 'tik', 0.4]],
      teken: zes, tekst: h => h.kin('*6* miles an hour', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Do sailors still throw ropes?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('Still *ropes*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'No! Today, ships use instruments. But speed at sea is still counted in knots!', bron: RMG, bronStart: 'instruments', camera: { zoom: [1.07, 1.0] }, geluid: [['instruments', 'tik', 0.4], ['knots', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Still *knots*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 9, 10],
  kast: { 0: [VR.schip, VR.zandloper], 10: [VR.houtje, VR.spoel] },
  kleding: { vraag: 'halsdoek', antwoord: 'kapiteinspet' },
});
