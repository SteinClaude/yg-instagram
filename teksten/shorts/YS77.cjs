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
// Rijker getekend (Andries zo 20 dec 2026: "Rijkere tekeningen, Duo in de verhaalscènes, Meer beweging"): licht en
// schaduw, een kust die voorbijschuift, kielzog, tonnen, touw, lantaarn en vlag; het duo staat zelf aan dek.
const ZON = '#FFE08A';
const lucht = (t, boven = '#7DBDE6', onder = '#FBE6BC', zon = [860, 640]) => {
  let g = `<defs><linearGradient id="vl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${boven}"/><stop offset="0.75" stop-color="${onder}"/></linearGradient>`
    + `<radialGradient id="vz"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95"/><stop offset="0.25" stop-color="${ZON}" stop-opacity="0.8"/><stop offset="1" stop-color="${ZON}" stop-opacity="0"/></radialGradient></defs>`
    + `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="url(#vl)"/><circle cx="${zon[0]}" cy="${zon[1]}" r="260" fill="url(#vz)"/>`
    + `<circle cx="${zon[0]}" cy="${zon[1]}" r="62" fill="#FFF4C8" stroke="#F2C230" stroke-width="6"/>`;
  [[150, 520, 1.1], [700, 430, 0.85], [420, 760, 0.7], [980, 820, 0.6]].forEach(([x, y, s], i) => { const xx = ((x - t * 22 * (i + 1)) % 1500 + 1500) % 1500 - 210;
    g += `<g transform="translate(${f1(xx)} ${y}) scale(${s})"><path d="M -150 40 Q -160 -14 -96 -20 Q -80 -86 -10 -70 Q 40 -112 100 -60 Q 170 -64 166 40 Z" fill="#FFFFFF"/>`
      + `<path d="M -150 40 Q -60 8 20 30 Q 100 6 166 40 Z" fill="#DCE8F2"/><path d="M -150 40 L 166 40" stroke="#C9D9E6" stroke-width="8" stroke-linecap="round"/></g>`; });
  return g + meeuwen(t); };
const meeuwen = t => [0, 1, 2, 3].map(i => { const x = ((t * (90 + i * 25) + i * 330) % 1400) - 160, y = 600 + (i % 3) * 110 + Math.sin(t * 2 + i) * 24, v = Math.sin(t * 10 + i * 2) * 16;
  return `<path d="M ${f1(x - 36)} ${f1(y - v)} Q ${f1(x - 16)} ${f1(y - 24)} ${f1(x)} ${f1(y)} Q ${f1(x + 16)} ${f1(y - 24)} ${f1(x + 36)} ${f1(y - v)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`; }).join('');
// verre kust met een vuurtoren die langzaam voorbijschuift (het schip vaart)
const kust = (y, t, snel = 1) => { const o = ((t * 40 * snel) % 1600 + 1600) % 1600; let g = '';
  for (const b of [0, 1600]) { const x0 = 1200 - o - b + 0;
    g += `<path d="M ${x0 - 200} ${y} Q ${x0 - 120} ${y - 70} ${x0} ${y - 60} Q ${x0 + 120} ${y - 120} ${x0 + 260} ${y - 50} Q ${x0 + 360} ${y - 30} ${x0 + 420} ${y} Z" fill="#7FA68A" stroke="${I}" stroke-width="5" stroke-opacity="0.5"/>`
      + `<rect x="${x0 + 108}" y="${y - 160}" width="26" height="100" fill="${WIT}" stroke="${I}" stroke-width="4"/><rect x="${x0 + 108}" y="${y - 130}" width="26" height="22" fill="${ROOD}"/><path d="M ${x0 + 102} ${y - 160} L ${x0 + 140} ${y - 160} L ${x0 + 121} ${y - 184} Z" fill="${ROOD}" stroke="${I}" stroke-width="4"/>`; }
  return g; };
const zee = (y, t, snel = 1) => { let d = `M -200 ${H + 200} L -200 ${y}`;
  for (let x = -200; x <= W + 200; x += 24) d += ` L ${x} ${f1(y + Math.sin(x / 55 + t * 2.6 * snel) * 8)}`;
  let g = `<defs><linearGradient id="vzee" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FA3CF"/><stop offset="1" stop-color="${ZEED}"/></linearGradient></defs><path d="${d} L ${W + 200} ${H + 200} Z" fill="url(#vzee)"/>`;
  for (let r = 0; r < 9; r++) { const yy = y + 40 + r * r * 14, o = ((t * 110 * snel * (0.5 + r * 0.15) + r * 170) % 1400), sz = 0.6 + r * 0.12;
    for (let k = 0; k < 3; k++) { const x = W + 140 - ((o + k * 470) % 1400); g += `<path d="M ${f1(x)} ${yy} q ${f1(26 * sz)} ${f1(-14 * sz)} ${f1(52 * sz)} 0 q ${f1(26 * sz)} ${f1(14 * sz)} ${f1(52 * sz)} 0" fill="none" stroke="${ZEEL}" stroke-width="${f1(5 + r)}" stroke-linecap="round" stroke-opacity="0.75"/>`; } }
  for (let k = 0; k < 7; k++) { const x = (k * 173 + t * 60) % W, yy = y + 30 + (k * 97) % 260, o = (0.5 + 0.5 * Math.sin(t * 5 + k * 2)).toFixed(2); g += `<path d="M ${f1(x - 10)} ${yy} L ${f1(x + 10)} ${yy} M ${f1(x)} ${yy - 10} L ${f1(x)} ${yy + 10}" stroke="#FFFFFF" stroke-width="4" stroke-opacity="${o}" stroke-linecap="round"/>`; }
  return g; };
// kielzog achter het schip (we kijken naar achteren): schuimstrepen die van ons af lopen
const kielzog = (cx, y0, y1, t) => { let g = '';
  for (let k = 0; k < 10; k++) { const u = ((k / 10 + t * 0.35) % 1), yy = y0 + (y1 - y0) * u, w = 260 * (1 - u) + 30, o = (0.8 * (1 - u)).toFixed(2);
    g += `<path d="M ${f1(cx - w)} ${f1(yy)} q ${f1(w * 0.5)} -10 ${f1(w)} 0 q ${f1(w * 0.5)} 10 ${f1(w)} 0" fill="none" stroke="#FFFFFF" stroke-width="${f1(10 * (1 - u) + 3)}" stroke-opacity="${o}" stroke-linecap="round"/>`; }
  return g; };
const ton = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + cel('M -60 -150 Q -78 -75 -60 0 L 60 0 Q 78 -75 60 -150 Z', 0, -75, HOUT, HOUTD, 10)
  + [-128, -75, -22].map(v => `<path d="M -70 ${v} Q 0 ${v + 10} 70 ${v}" fill="none" stroke="#5A5F66" stroke-width="12"/>`).join('') + glans('M -36 -136 Q -46 -75 -36 -14', 8, 0.35) + '</g>';
const touwrol = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="96" ry="34" fill="${TOUWD}" stroke="${I}" stroke-width="7"/>`
  + [80, 62, 44, 26].map(r => `<ellipse cx="0" cy="-4" rx="${r}" ry="${f1(r * 0.34)}" fill="none" stroke="${TOUW}" stroke-width="10"/>`).join('') + '</g>';
const lantaarn = (x, y, t) => { const a = Math.sin(t * 2.2) * 9;
  return `<g transform="translate(${x} ${y}) rotate(${f1(a)})"><path d="M 0 0 L 0 40" stroke="${I}" stroke-width="6"/><circle cx="0" cy="96" r="70" fill="${ZON}" fill-opacity="0.25"/>`
    + cel('M -30 40 L 30 40 L 36 130 L -36 130 Z', 0, 85, '#FFE9A8', '#E8C060', 8) + `<path d="M -40 40 L 40 40 M -42 130 L 42 130" stroke="${I}" stroke-width="12" stroke-linecap="round"/><ellipse cx="0" cy="92" rx="10" ry="18" fill="#F59A2E"/></g>`; };
const vlag = (x, y, t, kleur = ROOD) => { let d = `M ${x} ${y}`; for (let k = 0; k <= 8; k++) d += ` L ${f1(x + k * 16)} ${f1(y + Math.sin(t * 7 - k * 0.8) * 8 * k / 8)}`;
  for (let k = 8; k >= 0; k--) d += ` L ${f1(x + k * 16)} ${f1(y + 70 + Math.sin(t * 7 - k * 0.8) * 8 * k / 8)}`;
  return `<path d="${d} Z" fill="${kleur}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`; };
// achtersteven: we kijken over de reling naar achteren; mast met bollend zeil links, tuigage, lantaarn
const dek = (y, t, { zeil = true } = {}) => { const d = Math.sin(t * 1.6) * 5;
  let g = `<g transform="translate(0 ${f1(d)}) rotate(${(Math.sin(t * 1.3) * 0.9).toFixed(2)} 540 ${y})">`;
  if (zeil) { const bol = Math.sin(t * 1.7) * 18;
    g += `<path d="M 110 ${y} L 110 -300" stroke="${I}" stroke-width="34"/><path d="M 110 ${y} L 110 -300" stroke="${HOUTL}" stroke-width="20"/><path d="M 102 ${y} L 102 -300" stroke="#E8B97E" stroke-width="5"/>`;
    g += cel(`M 128 60 Q ${f1(480 + bol)} 420 128 ${y - 300} Z`, 220, 500, '#FBF4E2', '#D9CFB6', 12);
    for (let k = 1; k < 5; k++) g += `<path d="M 128 ${60 + k * (y - 360) / 5} Q ${f1(128 + (352 + bol) * Math.sin(k / 5 * Math.PI) * 0.95)} ${f1(60 + k * (y - 360) / 5 + 10)} 128 ${f1(60 + k * (y - 360) / 5 + 20)}" fill="none" stroke="#CFC4A8" stroke-width="5"/>`;
    g += vlag(110, -140, t) + `<path d="M 110 -200 L 1080 ${y - 130}" stroke="${I}" stroke-width="6" stroke-opacity="0.7"/><path d="M 110 -60 L 980 ${y - 130}" stroke="${I}" stroke-width="5" stroke-opacity="0.5"/>`;
  }
  g += cel(`M -120 ${y} L 1200 ${y} L 1200 ${y + 520} L -120 ${y + 520} Z`, 540, y + 260, HOUT, HOUTD, 14);
  for (let k = 0; k < 6; k++) { const yy = y + 40 + k * k * 16; g += `<path d="M -120 ${yy} L 1200 ${yy}" stroke="${HOUTD}" stroke-width="${4 + k}" stroke-opacity="0.75"/>`;
    for (let x = (k * 137) % 260 - 60; x < 1200; x += 260) g += `<circle cx="${x}" cy="${yy + 8 + k * 3}" r="${3 + k * 0.6}" fill="${HOUTD}"/><path d="M ${x + 30} ${yy + 14 + k * 4} q 40 -6 80 0" fill="none" stroke="#B07A46" stroke-width="3" stroke-opacity="0.7"/>`; }
  g += `<path d="M -120 ${y - 130} L 1200 ${y - 130}" stroke="${I}" stroke-width="26" stroke-linecap="round"/><path d="M -120 ${y - 132} L 1200 ${y - 132}" stroke="${HOUTL}" stroke-width="14" stroke-linecap="round"/><path d="M -120 ${y - 136} L 1200 ${y - 136}" stroke="#E8B97E" stroke-width="4"/>`;
  for (let x = -60; x <= 1160; x += 86) g += `<path d="M ${x} ${y - 128} L ${x} ${y}" stroke="${I}" stroke-width="20"/><path d="M ${x - 2} ${y - 122} L ${x - 2} ${y - 6}" stroke="${HOUTL}" stroke-width="10"/><path d="M ${x + 4} ${y - 122} L ${x + 4} ${y - 6}" stroke="${HOUTD}" stroke-width="3"/>`;
  g += lantaarn(1010, y - 330, t) + `<path d="M 1010 ${y - 330} L 1010 ${y - 130}" stroke="${I}" stroke-width="12"/>`;
  return g + `<rect x="-120" y="${y + 140}" width="1320" height="420" fill="#000000" fill-opacity="0.12"/></g>`; };
// zeeman, rijker: haar, wenkbrauwen, neus, schaduw; lopen = 0..1 (beenzwaai), baard optioneel; officier met jas
const zeeman = (x, y, s, { armL = 10, armR = -10, pet = '#24304A', shirt = true, kijk = 1, mond = 'lach', t = 0, lopen = 0, baard = false, jas = false } = {}) => {
  const ademen = Math.sin(t * 3) * 3, zw = Math.sin(t * 7) * 22 * lopen, hop = Math.abs(Math.sin(t * 7)) * 8 * lopen;
  const kleur = jas ? '#24304A' : WIT;
  const arm = (sx, a, kant) => { const r = (a + (kant < 0 ? zw : -zw) * 0.6) * Math.PI / 180, ex = sx + Math.sin(r) * 120 * kant, ey = -250 + Math.cos(r) * 120;
    return band(`M ${sx} -250 L ${f1(ex)} ${f1(ey)}`, 36, I) + band(`M ${sx} -250 L ${f1(ex)} ${f1(ey)}`, 24, kleur) + `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="20" fill="${HUID}" stroke="${I}" stroke-width="6"/>`; };
  let g = `<g transform="translate(${f1(x)} ${f1(y - hop)}) scale(${s})">`;
  g += `<ellipse cx="0" cy="${f1(4 + hop)}" rx="96" ry="18" fill="${I}" fill-opacity="0.22"/>`;
  const been = (bx, a) => { const r = a * Math.PI / 180, ex = bx + Math.sin(r) * 150, ey = -150 + Math.cos(r) * 150;
    return band(`M ${bx} -150 L ${f1(ex)} ${f1(ey)}`, 38, I) + band(`M ${bx} -150 L ${f1(ex)} ${f1(ey)}`, 26, '#2D4A7A') + cel(`M ${f1(ex - 22)} ${f1(ey - 8)} L ${f1(ex + 24)} ${f1(ey - 8)} L ${f1(ex + 28)} ${f1(ey + 8)} L ${f1(ex - 22)} ${f1(ey + 8)} Z`, ex, ey, '#3A2A1E', '#2A1E14', 8); };
  g += been(-28, -6 + zw) + been(28, 6 - zw);
  const romp = `M -64 ${-140 + ademen} Q -74 ${-272 + ademen} 0 ${-282 + ademen} Q 74 ${-272 + ademen} 64 ${-140 + ademen} Z`;
  g += cel(romp, 0, -210, kleur, jas ? '#151C2E' : '#D9D6E2', 12);
  if (shirt && !jas) for (let k = 0; k < 4; k++) g += `<path d="M -66 ${-250 + k * 30 + ademen} L 66 ${-250 + k * 30 + ademen}" stroke="${BLAUW}" stroke-width="11"/>`;
  if (jas) g += [0, 1, 2].map(k => `<circle cx="0" cy="${-240 + k * 34 + ademen}" r="7" fill="${GEEL}" stroke="${I}" stroke-width="3"/>`).join('') + `<path d="M -20 ${-276 + ademen} L 0 ${-246 + ademen} L 20 ${-276 + ademen}" fill="${WIT}" stroke="${I}" stroke-width="4"/>`;
  g += `<path d="M -40 ${-150 + ademen} Q 0 ${-166 + ademen} 40 ${-150 + ademen}" fill="none" stroke="#000000" stroke-opacity="0.15" stroke-width="18"/>`;
  g += arm(-58, armL, -1) + arm(58, armR, 1);
  const hy = -342 + ademen;
  g += cel(ellD(0, hy, 66, 68), 0, hy, HUID, HUIDD, 12) + `<ellipse cx="${-66}" cy="${hy + 4}" rx="14" ry="20" fill="${HUID}" stroke="${I}" stroke-width="6"/><ellipse cx="66" cy="${hy + 4}" rx="14" ry="20" fill="${HUID}" stroke="${I}" stroke-width="6"/>`;
  g += `<path d="M -56 ${hy - 34} Q -40 ${hy - 50} -20 ${hy - 40} Q 0 ${hy - 54} 24 ${hy - 40} Q 44 ${hy - 50} 58 ${hy - 32}" fill="#6B4226" stroke="${I}" stroke-width="5"/>`;
  g += `<path d="M ${-34 + kijk * 6} ${hy - 24} l 22 -4 M ${12 + kijk * 6} ${hy - 28} l 22 4" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
  g += `<circle cx="${-22 + kijk * 8}" cy="${hy - 6}" r="8" fill="${I}"/><circle cx="${22 + kijk * 8}" cy="${hy - 6}" r="8" fill="${I}"/><circle cx="${-19 + kijk * 8}" cy="${hy - 9}" r="3" fill="#FFFFFF"/><circle cx="${25 + kijk * 8}" cy="${hy - 9}" r="3" fill="#FFFFFF"/>`;
  g += `<path d="M ${kijk * 6} ${hy - 2} q 10 14 -2 18" fill="none" stroke="${HUIDD}" stroke-width="6" stroke-linecap="round"/>`;
  g += `<circle cx="-42" cy="${hy + 18}" r="12" fill="#E88A7A" fill-opacity="0.55"/><circle cx="42" cy="${hy + 18}" r="12" fill="#E88A7A" fill-opacity="0.55"/>`;
  if (baard) g += cel(`M -58 ${hy + 6} Q -50 ${hy + 76} 0 ${hy + 82} Q 50 ${hy + 76} 58 ${hy + 6} Q 30 ${hy + 34} 0 ${hy + 30} Q -30 ${hy + 34} -58 ${hy + 6} Z`, 0, hy + 44, '#8A5A34', '#6B4226', 8);
  g += mond === 'roep' ? `<ellipse cx="${kijk * 6}" cy="${hy + 34}" rx="18" ry="22" fill="${I}"/><ellipse cx="${kijk * 6}" cy="${hy + 42}" rx="10" ry="8" fill="${ROOD}"/>`
    : `<path d="M -18 ${hy + 30} Q ${kijk * 4} ${hy + 48} 18 ${hy + 30}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
  if (jas) g += cel(`M -96 ${hy - 40} Q 0 ${hy - 150} 96 ${hy - 40} Q 0 ${hy - 70} -96 ${hy - 40} Z`, 0, hy - 70, '#1E2638', '#11161F', 10) + `<circle cx="0" cy="${hy - 86}" r="11" fill="${GEEL}" stroke="${I}" stroke-width="4"/>`;
  else { g += cel(`M -68 ${hy - 34} Q -62 ${hy - 94} 0 ${hy - 98} Q 62 ${hy - 94} 68 ${hy - 34} Z`, 0, hy - 60, pet, '#151C2E', 10); g += `<path d="M -72 ${hy - 34} L 78 ${hy - 34}" stroke="${I}" stroke-width="14" stroke-linecap="round"/>`; }
  return g + '</g>'; };
const plons = (x, y, q) => { if (q <= 0 || q >= 1) return ''; const k = Math.sin(q * Math.PI); let g = '';
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.32, r = 30 + 120 * q; g += `<circle cx="${f1(x + Math.cos(a) * r)}" cy="${f1(y + Math.sin(a) * r * 0.9 + 60 * q * q)}" r="${f1(12 * k + 2)}" fill="#FFFFFF" fill-opacity="${k.toFixed(3)}" stroke="${I}" stroke-width="3" stroke-opacity="${k.toFixed(3)}"/>`; }
  return g + `<ellipse cx="${x}" cy="${y}" rx="${f1(40 + 110 * q)}" ry="${f1(10 + 24 * q)}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-opacity="${k.toFixed(3)}"/>`; };
const zon = (h, warm) => warm ? ['#F4B98A', '#FBE3B4'] : ['#7DBDE6', '#FBE6BC'];
// een matroos die op de achtergrond met een zwabber over het dek loopt
const zwabber = (t, y) => { const x = ((t * 120) % 1500) - 200;
  return zeeman(x, y, 0.62, { armL: 40, armR: -60, t, lopen: 1, kijk: 1, pet: '#7A2E22' }) + `<path d="M ${f1(x + 60)} ${y - 160} L ${f1(x + 140)} ${y + 2}" stroke="${HOUTD}" stroke-width="10" stroke-linecap="round"/><path d="M ${f1(x + 110)} ${y} L ${f1(x + 170)} ${y}" stroke="#D9D6E2" stroke-width="22" stroke-linecap="round"/>`; };

// 1 · een zeeman laat het houtje achter het schip in zee zakken
const gooien = h => { const g0 = h.op('dropped', 0.9), q = klem((h.t - g0 + 0.5) / 0.6), uit = klem((h.t - g0) / 0.9);
  const hx = 520 + 160 * uit, hy = 1270 - 160 * Math.sin(Math.min(1, uit) * Math.PI) + 60 * uit;
  let g = lucht(h.t) + kust(1150, h.t, 0.5) + zee(1150, h.t) + kielzog(560, 1460, 1160, h.t);
  g += plons(680, 1330, klem((h.t - g0 - 0.9) / 0.9));
  g += (uit >= 1 ? houtje(680 + Math.sin(h.t * 2) * 6, 1320 - (h.t - g0 - 0.9) * 20, 0.6, Math.sin(h.t * 2) * 10) : '');
  g += dek(1560, h.t) + ton(860, 1700, 0.9) + touwrol(150, 1740, 0.9);
  g += zeeman(400, 1680, 1.15, { armL: 25, armR: 40 + 80 * q, t: h.t, mond: 'lach', baard: true });
  g += uit < 1 ? houtje(hx, hy, 0.8, uit * 260) : '';
  return g + tag(700, 1080, 'THE "CHIP"', I, zicht(h, h.op('chip', 1.4), 0.2), 34); };
// 2 · de lijn loopt van de spoel; het houtje drijft weg naar de horizon
const lijnUit = h => { const v = h.t * 260, a = h.t * 5, u = h.zacht(klem(h.t / Math.max(1, h.duur)));
  const cx = 640 + 120 * u, cy = 1320 - 150 * u, cs = 0.7 - 0.45 * u;
  let g = lucht(h.t) + kust(1150, h.t, 0.5) + zee(1150, h.t, 1.4) + kielzog(560, 1460, 1160, h.t);
  g += houtje(cx, cy, cs, Math.sin(h.t * 2.5) * 10);
  g += dek(1560, h.t) + `<g transform="translate(0 0)">${knooplijn(300, 1400, cx, cy, 120 - 40 * u, v, { doorzak: 30, dik: 8, knoop: 13 })}</g>`;
  g += spoel(260, 1470, 1.0, a) + zeeman(470, 1700, 1.1, { armL: 30, armR: 80, t: h.t, kijk: 1 });
  return g + tag(260, 1250, 'ON A SPOOL', I, zicht(h, h.op('spool', 1.0), 0.2), 32); };
// 3 · dichtbij: knopen glijden door de handen
const knopen = h => { const v = h.t * 300;
  let g = lucht(h.t, '#9CCDEA', '#F6E7C4') + zee(1300, h.t, 1.6) + kielzog(540, 1700, 1300, h.t);
  g += knooplijn(-80, 1040, 1160, 1160, 220, v, { dik: 28, knoop: 36, doorzak: 40 });
  for (const [x, sp] of [[300, 1], [560, -1]]) g += band(`M ${x - sp * 50} 1150 L ${x + sp * -170} 1960`, 124, I) + band(`M ${x - sp * 50} 1150 L ${x + sp * -170} 1960`, 108, WIT)
    + [0, 1, 2, 3, 4].map(k => { const uu = 0.2 + k * 0.17, px = x - sp * 50 + (sp * -120) * uu, py = 1150 + 810 * uu; return `<path d="M ${f1(px - 50)} ${f1(py - 6)} L ${f1(px + 50)} ${f1(py + 6)}" stroke="${BLAUW}" stroke-width="16"/>`; }).join('')
    + `<g transform="translate(${x} ${1110 + Math.sin(h.t * 8 + x) * 4}) scale(${sp} 1)">` + cel('M -74 -44 Q -20 -86 54 -54 L 64 44 Q 0 76 -74 44 Z', -5, 0, HUID, HUIDD, 12)
    + `<path d="M 12 -50 Q 32 -10 16 32 M 34 -52 Q 52 -10 36 36" fill="none" stroke="${HUIDD}" stroke-width="6" stroke-linecap="round"/></g>`;
  const tel = Math.floor(v / 220) % 9 + 1;
  return g + tag(540, 820, 'EVENLY SPACED', ROOD, zicht(h, h.op('evenly', 1.0), 0.2), 40) + teller(860, 900, tel, zicht(h, h.op('knots', 0.4), 0.2) * 1); };
// 4 · de officier met de zandloper, de zon gaat onder
const glas = h => { const p = klem((h.t - 0.3) / Math.max(1.2, h.duur - 0.4));
  let g = lucht(h.t, '#F2B98C', '#FBE3B4', [820, 900]) + kust(1150, h.t, 0.5) + zee(1150, h.t) + kielzog(560, 1460, 1160, h.t);
  g += dek(1560, h.t) + zwabber(h.t, 1560) + ton(940, 1720, 0.8);
  g += zeeman(300, 1720, 1.2, { armL: 10, armR: 95, t: h.t, kijk: 1, jas: true });
  g += zandloper(530, 1290, 1.0, p, h.t);
  return g + tag(530, 1040, '30 SECONDS?', I, zicht(h, h.op('thirty', 1.4), 0.2), 40); };
// 5 · "Belay!": de lijn stopt, de knopen worden geteld
const tellen = h => { const b = h.op('Belay', 0.5), stop = h.t > b, v = (stop ? b : h.t) * 220;
  let g = lucht(h.t) + kust(1150, h.t, 0.5) + zee(1150, h.t) + kielzog(560, 1460, 1160, h.t);
  g += houtje(800, 1180, 0.4, Math.sin(h.t * 2) * 8) + dek(1560, h.t) + knooplijn(260, 1410, 800, 1180, 110, v, { doorzak: 20, dik: 8, knoop: 13 });
  g += spoel(230, 1480, 1.0, (stop ? b : h.t) * 5) + touwrol(880, 1760, 0.8);
  g += zeeman(520, 1700, 1.1, { armL: 20, armR: 150, jas: true, t: h.t, mond: h.t > b && h.t < b + 0.8 ? 'roep' : 'lach', kijk: -1 });
  g += ballon(560, 940, 'BELAY!', klem((h.t - b + 0.05) / 0.3), [-40, 110]);
  const n = Math.max(0, Math.min(6, Math.floor((h.t - h.op('counted', b + 0.8)) / 0.22) + 1));
  return g + teller(860, 1100, n, klem((h.t - h.op('counted', b + 0.8)) / 0.3)); };
// 6 · zes knopen = zes zeemijl per uur: het schip vaart langs mijlboeien
const zes = h => { const e = h.zacht(klem((h.t - 0.3) / Math.max(1, h.duur - 0.6)));
  let g = lucht(h.t, '#7DBDE6', '#E8F2DA') + kust(1000, h.t, 1.5) + zee(1000, h.t, 1.4);
  for (let k = 0; k <= 6; k++) { const x = 110 + k * 143, aan = e * 6 >= k - 0.01; g += `<g transform="translate(${x} ${f1(1470 + Math.sin(h.t * 3 + k) * 6)})"><path d="M -18 0 L 18 0 L 10 -60 L -10 -60 Z" fill="${aan ? GEEL : WIT}" stroke="${I}" stroke-width="5"/><path d="M 0 -60 L 0 -86" stroke="${I}" stroke-width="5"/><circle cx="0" cy="-90" r="8" fill="${aan ? ROOD : WIT}" stroke="${I}" stroke-width="4"/>`
    + `<text x="0" y="50" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="34" fill="${WIT}">${k}</text></g>`; }
  g += kielzog(110 + 840 * e - 120, 1340, 1340, h.t).replace(/q /g, 'q ');
  g += schipje(110 + 840 * e, 1340, 1.35, h.t);
  return g + tag(540, 1050, '6 NAUTICAL MILES IN 1 HOUR', I, zicht(h, h.op('nautical', 1.0), 0.2), 32) + teller(220, 780, 6, klem((h.t - 0.1) / 0.3)); };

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
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'From the back of the ship, a sailor dropped a wooden chip into the sea.', bron: RMG, bronStart: 'chip', duoPlek: { x: 800, y: 1800, s: 0.6 }, camera: { zoom: [1.0, 1.08], midden: [500, 1300], pan: [[30, 0], [-30, 0]] }, geluid: [['dropped', 'whoosh', 0.45], [-0.5, 'pop', 0.5]],
      teken: gooien, tekst: h => h.kin('A wooden *chip*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'It was tied to a long line on a spool. The ship sailed on, and the line ran out.', in: 'flits', bron: RMG, bronStart: 'spool', duoPlek: { x: 820, y: 1820, s: 0.6 }, camera: { zoom: [1.08, 1.0], midden: [600, 1250], pan: [[0, -20], [0, 20]] }, geluid: [['spool', 'tik', 0.4], ['ran', 'whoosh', 0.45]],
      teken: lijnUit, tekst: h => h.kin('The line *runs out*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Along that line, sailors tied knots, evenly spaced.', in: 'zweep', bron: RMG, bronStart: 'knots', duoPlek: { x: 830, y: 1960, s: 0.58 }, camera: { zoom: [1.0, 1.1], midden: [440, 1130], pan: [[-30, 0], [30, 0]] }, geluid: [['knots', 'pop', 0.45], ['evenly', 'tik', 0.4]],
      teken: knopen, tekst: h => h.kin('*Knots*, evenly spaced', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'An officer timed it with a sandglass. Maybe thirty seconds.', in: 'flits', bron: RMG, bronStart: 'sandglass', duoPlek: { x: 810, y: 1830, s: 0.6 }, camera: { zoom: [1.0, 1.08], midden: [480, 1300], draai: [-0.6, 0.6] }, geluid: [['sandglass', 'ding', 0.45], ['thirty', 'tik', 0.45]],
      teken: glas, tekst: h => h.kin('A *sandglass*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: "Then he shouted: Belay! And they counted the knots that had run out.", in: 'zweep', bron: MIT, bronStart: 'counted', duoPlek: { x: 820, y: 1860, s: 0.6 }, camera: { zoom: [1.0, 1.05], midden: [540, 1250], stoot: ['Belay'], schud: ['Belay'] }, geluid: [['Belay', 'boem', 0.55], ['counted', 'tik', 0.4], ['out', 'pop', 0.4]],
      teken: tellen, tekst: h => h.kin('*Belay!* Count!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So six knots means...?', geluid: [[0.02, 'klap', 0.4]], duoPlek: { x: 820, y: 1860, s: 0.6 }, camera: { zoom: [1.05, 1.1], midden: [700, 1500] },
      teken: h => tellen({ ...h, t: 3, op: () => 0.5 }), tekst: h => h.kin('*Six* knots?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Six nautical miles an hour! One knot is one nautical mile per hour.', in: 'flits', bron: RMG, bronStart: 'One', duoPlek: { x: 540, y: 1900, s: 0.62 }, camera: { zoom: [1.0, 1.06], midden: [540, 1300], pan: [[40, 0], [-40, 0]] }, geluid: [['Six', 'ding', 0.5], ['One', 'tik', 0.4]],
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
