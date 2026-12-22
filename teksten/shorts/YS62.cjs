// YS62 — Why does Rudolph have a red nose?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Onderwerp: Andries do 3 dec 2026 ±20:27 ("Mix, 3 kerst + 4 (Recommended)"; wo 16 dec Rudolph). Script: scriptakkoord
// voor de hele week 13–19 dec, Andries za 5 dec 2026 ±19:08: "Eh, ik geef op heel de weekvoorraad het scriptakkoord."
// Decors bureau (het kantoor van de reclameschrijver) en nacht (de slee). Eigen getekend rendier in de stijl van het duo;
// geen naam of logo van de winkel in beeld (alleen in de stem), geen beeld uit het boekje of uit films, geen liedtekst.
// Geen knipmaskers in de tekeningen: een knipmasker buiten beeld liet resvg vastlopen tijdens een zweep (YS60).
// Bronnen (uitgezocht za 5 dec 2026, zinnen nagelezen op de pagina's): U.S. Census Bureau (2019); Chicago History Museum
// (2014, bijgewerkt 2025); NPR via NHPR (2013); Library of Congress (2024).
// Niet gezegd: dat het in het verhaal mistig is (geen bron); verkoopcijfers van het lied; het jaar waarin het lied geschreven
// is; dat May gepest werd; de naam van de vriend die de schetsen maakte.
const CEN = 'Census Bureau';
const CHI = 'Chicago History Museum';
const NPR = 'NPR 2013';
const LOC = 'Library of Congress';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8';
const VLAK = '#FBF7EC', GRIJS = '#8A8F99', PAPIER = '#FFFDF5';
const BRUIN = '#9A6235', BRUIND = '#76482A', BUIK = '#E2C29A', BUIKD = '#C9A57A', GEWEI = '#D9B27A', HOEF = '#3A2A20';
const HUID = '#F7CBA8', HUIDD = '#E2A784', WANG = '#FF7D6B';
const klem = x => Math.max(0, Math.min(1, x));
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).
const tag = (x, y, tekst, kleur, op = 1, grootte = 30) => { const w = tekst.length * grootte * 0.62 + 28;
  return `<g opacity="${op}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - grootte * 0.95).toFixed(1)}" width="${w.toFixed(1)}" height="${(grootte * 1.35).toFixed(1)}" rx="10" fill="${VLAK}" stroke="${I}" stroke-width="4"/>${label(x, y, tekst, kleur, 1, grootte)}</g>`; };
const f1 = x => (+x).toFixed(1);
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ellD = (cx, cy, rx, ry) => `M ${f1(cx - rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
const pil = (x1, y1, x2, y2, r) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * r, ny = (x2 - x1) / L * r;
  return `M ${f1(x1 + nx)} ${f1(y1 + ny)} L ${f1(x2 + nx)} ${f1(y2 + ny)} A ${r} ${r} 0 0 0 ${f1(x2 - nx)} ${f1(y2 - ny)} L ${f1(x1 - nx)} ${f1(y1 - ny)} A ${r} ${r} 0 0 0 ${f1(x1 + nx)} ${f1(y1 + ny)} Z`; };
const pluisD = (cx, cy, rx, ry, a, n = 24, rot = 0) => { let d = '';
  for (let i = 0; i <= n; i++) { const t = rot + i * 2 * Math.PI / n, x = cx + Math.cos(t) * rx, y = cy + Math.sin(t) * ry;
    if (!i) { d = `M ${f1(x)} ${f1(y)}`; continue; }
    const tm = rot + (i - 0.5) * 2 * Math.PI / n, qx = cx + Math.cos(tm) * (rx + a * 2), qy = cy + Math.sin(tm) * (ry + a * 2);
    d += ` Q ${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`; }
  return d + ' Z'; };
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
const glinster = (x, y, r, q) => { if (q <= 0) return ''; const k = r * Math.min(1, q), d = `M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z`;
  return `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round" opacity="${Math.min(1, q * 2).toFixed(3)}"/>`; };
const stempel = (x, y, tekst, q, hoek = -9) => { if (q <= 0) return ''; const sc = 1 + 0.7 * (1 - klem(q)), w = tekst.length * 48 * 0.62 + 54;
  return `<g transform="translate(${x} ${y}) rotate(${hoek}) scale(${sc.toFixed(3)})" opacity="${Math.min(1, q * 2.5).toFixed(3)}">`
    + `<rect x="${f1(-w / 2)}" y="-48" width="${f1(w)}" height="86" rx="10" fill="${VLAK}" fill-opacity="0.92" stroke="${ROOD}" stroke-width="9"/>`
    + `<rect x="${f1(-w / 2 + 11)}" y="-37" width="${f1(w - 22)}" height="64" rx="6" fill="none" stroke="${ROOD}" stroke-width="3"/>${label(0, 14, tekst, ROOD, 1, 48)}</g>`; };
// Tekenstijl zonder knipmasker: eerst alle randen (inkt), dan per deel de schaduwkleur en daarop de basiskleur, iets kleiner
// en naar linksboven geschoven. delen: [{ d, cx, cy, basis, diep }].
const cellen = (delen, rand = 18) => delen.map(p => `<path d="${p.d}" fill="${I}" stroke="${I}" stroke-width="${p.rand || rand}" stroke-linejoin="round"/>`).join('')
  + delen.map(p => `<path d="${p.d}" fill="${p.diep}"/>` + (p.basis ? `<path d="${p.d}" fill="${p.basis}" transform="translate(${f1(p.cx - 5)} ${f1(p.cy - 6)}) scale(0.9) translate(${f1(-p.cx)} ${f1(-p.cy)})"/>` : '')).join('');
const oog = (x, y, r, kijk = [0.3, 0]) => { const px = x + kijk[0] * r * 0.3, py = y + kijk[1] * r * 0.3;
  return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 0.82)}" ry="${f1(r)}" fill="#FFFDF7" stroke="${I}" stroke-width="6"/>`
    + `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(r * 0.48)}" ry="${f1(r * 0.55)}" fill="${I}"/><circle cx="${f1(px - r * 0.16)}" cy="${f1(py - r * 0.2)}" r="${f1(r * 0.18)}" fill="#FFFFFF"/>`; };

// ---------------------------------------------------------------- het rendier (eigen tekening), van opzij, vliegend
// Ongeveer 400 breed en 330 hoog bij s = 1; (x, y) is het midden van het lijf. o.gloed 0..1: de neus licht op;
// o.straal 0..1: een lichtbundel uit de neus naar voren; o.t: tijd voor de beentjes.
function rendier(x, y, s = 1, o = {}) {
  const gl = klem(o.gloed ?? 0.5), st = klem(o.straal || 0), w = Math.sin((o.t || 0) * 6) * 6;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(+s).toFixed(3)})">`;
  if (st > 0) g += `<path d="M 222 -100 L 640 -250 Q 690 -100 640 50 Z" fill="#FFE7A8" fill-opacity="${(0.4 * st).toFixed(3)}"/>`;
  const been = (x1, y1, x2, y2, r, kleur) => ({ d: pil(x1, y1, x2, y2, r), cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, basis: kleur, diep: BRUIND });
  const delen = [
    been(-96, 30, -160, 78 + w, 15, BRUIND), been(92, 30, 150, 72 - w, 15, BRUIND),
    been(-66, 32, -128, 92 - w, 16, BRUIN), been(66, 36, 126, 90 + w, 16, BRUIN),
    { d: ellD(-130, -20, 24, 17), cx: -130, cy: -20, basis: PAPIER, diep: BUIKD },
    { d: ellD(0, 0, 122, 62), cx: 0, cy: 0, basis: BRUIN, diep: BRUIND },
    { d: pil(78, -16, 118, -86, 30), cx: 98, cy: -50, basis: BRUIN, diep: BRUIND },
    { d: 'M 112 -128 Q 80 -162 58 -150 Q 76 -124 112 -128 Z', cx: 90, cy: -140, basis: BRUIN, diep: BRUIND, rand: 14 },
    { d: ellD(140, -112, 54, 42), cx: 140, cy: -112, basis: BRUIN, diep: BRUIND },
    { d: ellD(186, -98, 36, 27), cx: 186, cy: -98, basis: BUIK, diep: BUIKD },
  ];
  // gewei achter het hoofd
  const gewei = 'M 122 -142 Q 112 -182 92 -208 M 112 -178 Q 92 -182 78 -170 M 104 -196 Q 112 -216 126 -226 M 152 -146 Q 162 -188 184 -210 M 162 -180 Q 182 -180 196 -166 M 174 -200 Q 168 -220 156 -230';
  g += band(gewei, 26) + band(gewei, 13, GEWEI);
  g += cellen(delen);
  // hoeven, buik, oog, wang, mond
  for (const [hx, hy] of [[-160, 78 + w], [150, 72 - w], [-128, 92 - w], [126, 90 + w]]) g += `<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="15" ry="13" fill="${HOEF}" stroke="${I}" stroke-width="6"/>`;
  g += `<ellipse cx="14" cy="26" rx="78" ry="24" fill="${BUIK}"/>`;
  g += `<path d="M -70 -40 Q -30 -58 20 -56" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-opacity="0.35"/>`;
  g += oog(146, -124, 14) + `<ellipse cx="168" cy="-96" rx="12" ry="7" fill="${WANG}" fill-opacity="0.55"/>`;
  g += band('M 178 -78 Q 192 -70 204 -80', 6);
  // de neus met gloed
  if (gl > 0) g += `<circle cx="222" cy="-100" r="${f1(26 + 54 * gl)}" fill="#FF6B4A" fill-opacity="${(0.18 * gl).toFixed(3)}"/><circle cx="222" cy="-100" r="${f1(24 + 22 * gl)}" fill="#FF6B4A" fill-opacity="${(0.32 * gl).toFixed(3)}"/>`;
  g += `<circle cx="222" cy="-100" r="22" fill="${ROOD}" stroke="${I}" stroke-width="7"/><circle cx="215" cy="-108" r="6" fill="#FFFFFF" fill-opacity="0.85"/>`;
  return g + `</g>`;
}

// ---------------------------------------------------------------- slee met de Kerstman (alleen het hoofd) en een zak
function slee(x, y, s = 1) {
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(+s).toFixed(3)})">`;
  g += cellen([{ d: ellD(-70, -96, 70, 58), cx: -70, cy: -96, basis: '#B98B57', diep: '#93683C' }]);
  // Kerstman: gezicht, baard, muts
  g += cellen([{ d: ellD(30, -104, 36, 34), cx: 30, cy: -104, basis: HUID, diep: HUIDD }], 14);
  g += cellen([{ d: pluisD(30, -78, 40, 26, 5, 12), cx: 30, cy: -78, basis: PAPIER, diep: '#D9D6E2' }], 14);
  g += oog(18, -112, 7, [0.4, 0]) + oog(42, -112, 7, [0.4, 0]) + `<circle cx="30" cy="-98" r="7" fill="#F0907A" stroke="${I}" stroke-width="4"/>`;
  g += cellen([{ d: 'M -8 -128 Q 4 -176 40 -178 Q 76 -176 84 -150 Q 70 -150 66 -130 Z', cx: 36, cy: -150, basis: ROOD, diep: '#A9311E' }], 14);
  g += cellen([{ d: 'M -12 -136 Q 30 -146 72 -136 L 72 -122 Q 30 -132 -12 -122 Z', cx: 30, cy: -130, basis: PAPIER, diep: '#D9D6E2' }, { d: ellD(86, -146, 13, 13), cx: 86, cy: -146, basis: PAPIER, diep: '#D9D6E2' }], 12);
  // de slee zelf
  g += cellen([{ d: 'M -170 -110 Q -182 -30 -150 20 L 120 20 Q 166 20 174 -24 L 174 -46 L -60 -46 L -96 -110 Z', cx: 0, cy: -20, basis: ROOD, diep: '#A9311E' }]);
  g += band('M -150 -16 L 150 -16', 8, GEEL);
  g += band('M -120 20 L -120 62 M 90 20 L 90 62', 14) + band('M -180 62 L 150 62 Q 206 62 210 18', 18) + band('M -180 62 L 150 62 Q 206 62 210 18', 8, GEEL);
  return g + `</g>`;
}

// ---------------------------------------------------------------- spullen op het prikbord
const punaise = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${ROOD}" stroke="${I}" stroke-width="4"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#FFFFFF" fill-opacity="0.8"/>`;
const vel = (x, y, w, hh, rot = 0, inhoud = '') => `<g transform="rotate(${rot} ${x + w / 2} ${y + hh / 2})"><rect x="${x + 6}" y="${y + 8}" width="${w}" height="${hh}" fill="${I}" fill-opacity="0.18"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${PAPIER}" stroke="${I}" stroke-width="5"/>${inhoud}${punaise(x + w / 2, y + 16)}</g>`;
// het boekje: rode kaft met een rendierkopje en de titel
function boekje(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(+s).toFixed(3)})">`
    + `<rect x="-62" y="-84" width="132" height="176" rx="8" fill="${I}" fill-opacity="0.2"/>`
    + `<rect x="-60" y="-88" width="128" height="172" rx="6" fill="${PAPIER}" stroke="${I}" stroke-width="6"/>`
    + `<rect x="-70" y="-92" width="128" height="172" rx="6" fill="#C8402C" stroke="${I}" stroke-width="6"/>`
    + `<rect x="-58" y="-80" width="104" height="148" rx="4" fill="none" stroke="${PAPIER}" stroke-width="4"/>`
    + label(-6, -46, 'RUDOLPH', PAPIER, 1, 19)
    + `<circle cx="-6" cy="10" r="30" fill="${BRUIN}" stroke="${I}" stroke-width="5"/><circle cx="20" cy="16" r="10" fill="#FF8A6A" stroke="${I}" stroke-width="4"/>`
    + band('M -18 -18 L -26 -38 M 4 -18 L 12 -38', 7, GEWEI) + `<circle cx="-10" cy="2" r="4" fill="${I}"/>` + `</g>`;
}
// een winkelpand van rond 1939, zonder naam
const winkel = (x, y) => vel(x, y, 330, 270, -3,
  `<rect x="${x + 30}" y="${y + 60}" width="270" height="190" fill="#E9D8B4" stroke="${I}" stroke-width="5"/>`
  + `<rect x="${x + 70}" y="${y + 40}" width="190" height="40" rx="6" fill="${I}"/>${label(x + 165, y + 70, 'STORE', GEEL, 1, 26)}`
  + [0, 1, 2, 3, 4, 5].map(i => `<path d="M ${x + 30 + i * 45} ${y + 90} L ${x + 75 + i * 45} ${y + 90} L ${x + 70 + i * 45} ${y + 118} L ${x + 35 + i * 45} ${y + 118} Z" fill="${i % 2 ? PAPIER : ROOD}" stroke="${I}" stroke-width="3"/>`).join('')
  + `<rect x="${x + 50}" y="${y + 140}" width="80" height="70" fill="#BFDCE8" stroke="${I}" stroke-width="4"/><rect x="${x + 200}" y="${y + 140}" width="80" height="70" fill="#BFDCE8" stroke="${I}" stroke-width="4"/>`
  + `<rect x="${x + 142}" y="${y + 150}" width="46" height="100" fill="${BRUIND}" stroke="${I}" stroke-width="4"/>`);
// schrijfmachine met papier
function typmachine(x, y, getikt) {
  let g = `<rect x="${x - 70}" y="${y - 170}" width="140" height="150" fill="${PAPIER}" stroke="${I}" stroke-width="5"/>`;
  for (let i = 0; i < 5; i++) { const w = Math.max(0, Math.min(1, getikt * 5 - i)) * (i === 4 ? 60 : 100); if (w > 0) g += `<path d="M ${x - 50} ${y - 140 + i * 24} L ${f1(x - 50 + w)} ${y - 140 + i * 24}" stroke="${GRIJS}" stroke-width="7" stroke-linecap="round"/>`; }
  g += `<rect x="${x - 170}" y="${y - 40}" width="340" height="40" rx="14" fill="#3A3A44" stroke="${I}" stroke-width="7"/>`;
  g += `<path d="M ${x - 150} ${y} L ${x + 150} ${y} L ${x + 190} ${y + 110} L ${x - 190} ${y + 110} Z" fill="#4A4A55" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8 - r; c++) g += `<circle cx="${f1(x - 120 + r * 16 + c * 34)}" cy="${y + 28 + r * 28}" r="11" fill="${PAPIER}" stroke="${I}" stroke-width="3"/>`;
  return g;
}

// ---------------------------------------------------------------- scènes
const sterren = h => [[160, 720], [930, 760], [260, 1010], [860, 980], [520, 690], [700, 1040]].map(([x, y], i) => glinster(x, y, 14, 0.5 + 0.5 * Math.sin(h.t * 3 + i * 1.7))).join('');
// 1 · haak: het rendier vliegt, de neus gloeit
const haak = h => sterren(h) + sch(540, 880, pop(h, 0, 0.35), rendier(470, 900 + Math.sin(h.t * 2.2) * 14, 1.2, { gloed: 0.55 + 0.45 * Math.sin(h.t * 5), t: h.t }))
  + tag(880, 700, 'RED NOSE', ROOD, zicht(h, h.op('red', 0.8), 0.2), 30);
// 2 · omdat een winkel een kerstcadeautje nodig had
const cadeau = h => { const tg = h.op('giveaway', 1.4);
  return winkel(190, 700) + sch(740, 850, pop(h, tg - 0.3, 0.35), boekje(740, 850, 1.0, 6)) + stempel(780, 960, 'FREE', klem((h.t - tg) / 0.3), -10); };
// 4 · 1939, Chicago: een eigen gratis boekje voor kinderen
const boekjes = h => { const tf = h.op('free', 2.2);
  return winkel(170, 700) + [0, 1, 2].map(i => sch(700 + i * 50, 860 - i * 10, pop(h, tf - 0.2 + 0.12 * i, 0.3), boekje(700 + i * 50, 860 - i * 10, 0.85, -8 + 8 * i))).join('')
    + tag(200, 1062, '1939', I, zicht(h, h.op('1939', 0.3), 0.2), 30) + tag(880, 700, 'CHICAGO', I, zicht(h, h.op('Chicago', 1.3), 0.2), 28)
    + tag(780, 1062, 'FOR KIDS', ROOD, zicht(h, h.op('kids', 3.0), 0.2), 26); };
// 5 · reclameschrijver Robert May; bijna Rollo of Reginald
const namen = h => { const t1 = h.op('Rollo', 2.6), t2 = h.op('Reginald', 3.2);
  const s1 = klem((h.t - t1 - 0.25) / 0.25), s2 = klem((h.t - t2 - 0.35) / 0.25), rd = klem((h.t - t2 - 0.7) / 0.3);
  const lijst = vel(640, 700, 280, 280, 3,
    label(780, 790, 'ROLLO', I, zicht(h, t1 - 0.1, 0.15), 36) + label(780, 860, 'REGINALD', I, zicht(h, t2 - 0.1, 0.15), 36) + label(780, 930, 'RUDOLPH', ROOD, rd.toFixed(3), 36)
    + (s1 > 0 ? band(`M 715 778 L ${f1(715 + 130 * s1)} 778`, 7, ROOD) : '') + (s2 > 0 ? band(`M 690 848 L ${f1(690 + 180 * s2)} 848`, 7, ROOD) : '')
    + (rd > 0 ? `<ellipse cx="780" cy="918" rx="${f1(120 * rd)}" ry="34" fill="none" stroke="${ROOD}" stroke-width="6"/>` : ''));
  return typmachine(370, 900, klem((h.t - 0.2) / 2.0)) + lijst + tag(250, 700, 'COPYWRITER', I, zicht(h, h.op('Copywriter', 0.2), 0.2), 26); };
// 7 · mist voor het kantoorraam; een felle neus wijst de weg
const mist = h => { const tb = h.op('bright', 2.4), q = klem((h.t - tb) / 0.4), st = h.zacht(klem((h.t - tb - 0.2) / 0.8));
  let g = `<rect x="200" y="690" width="680" height="300" fill="#C5CFD8" stroke="${I}" stroke-width="10"/>`;
  g += `<path d="M 200 900 L 330 860 L 420 880 L 520 840 L 640 870 L 760 830 L 880 860 L 880 990 L 200 990 Z" fill="#9AA6B2"/>`;
  for (let i = 0; i < 5; i++) { const fx = 160 + ((i * 190 + h.t * (30 + i * 8)) % 760), fy = 730 + i * 52;
    g += `<rect x="${f1(fx)}" y="${fy}" width="${260 + i * 20}" height="54" rx="27" fill="#FFFFFF" fill-opacity="0.6"/>`; }
  if (q > 0) g += `<path d="M 470 880 L 880 780 L 880 990 Z" fill="#FFE7A8" fill-opacity="${(0.5 * st).toFixed(3)}"/>`
    + `<circle cx="470" cy="880" r="${f1(30 + 50 * q)}" fill="#FF6B4A" fill-opacity="${(0.3 * q).toFixed(3)}"/><circle cx="470" cy="880" r="20" fill="${ROOD}" stroke="${I}" stroke-width="6" opacity="${q.toFixed(3)}"/>`;
  g += `<rect x="200" y="690" width="680" height="300" fill="none" stroke="${I}" stroke-width="10"/><path d="M 540 690 L 540 990 M 200 840 L 880 840" stroke="#E9DFC6" stroke-width="14"/><path d="M 540 690 L 540 990 M 200 840 L 880 840" stroke="${I}" stroke-width="4" stroke-opacity="0.5"/>`;
  return g + tag(250, 700, 'FOG', GRIJS, zicht(h, h.op('fog', 0.6), 0.2), 30) + tag(860, 1062, 'GUIDE', ROOD, zicht(h, h.op('guide', 3.4), 0.2), 30); };
// 8 · in het verhaal wijst de neus de slee de weg
const sleetocht = h => { const dx = -30 + 60 * h.zacht(klem(h.t / 3)), b = Math.sin(h.t * 2.4) * 10;
  return sterren(h) + band(`M ${f1(390 + dx)} ${f1(800 + b)} Q ${f1(520 + dx)} ${f1(860 + b)} ${f1(640 + dx)} ${f1(840 + b * 0.6)}`, 5, BRUIND)
    + slee(300 + dx, 900 + b, 0.72) + rendier(690 + dx, 840 + b * 0.6, 0.62, { gloed: 1, straal: 1, t: h.t })
    + tag(860, 1062, 'SLEIGH', I, zicht(h, h.op('sleigh', 2.0), 0.2), 28); };
// 10 · eerst niet: een rode neus deed denken aan drinken
const drinken = h => { const td = h.op('drinking', 2.2), q = klem((h.t - td + 0.4) / 0.4);
  let g = `<circle cx="330" cy="860" r="${f1(90 + 10 * Math.sin(h.t * 4))}" fill="#FF6B4A" fill-opacity="0.22"/><circle cx="330" cy="860" r="70" fill="${ROOD}" stroke="${I}" stroke-width="9"/><circle cx="306" cy="834" r="16" fill="#FFFFFF" fill-opacity="0.8"/>`;
  if (q > 0) g += `<g opacity="${q.toFixed(3)}"><circle cx="440" cy="800" r="12" fill="${PAPIER}" stroke="${I}" stroke-width="5"/><circle cx="480" cy="770" r="18" fill="${PAPIER}" stroke="${I}" stroke-width="5"/>`
    + `<ellipse cx="700" cy="820" rx="190" ry="120" fill="${PAPIER}" stroke="${I}" stroke-width="7"/>`
    + `<path d="M 650 760 L 740 760 L 732 900 L 658 900 Z" fill="#E8A93A" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M 740 790 Q 790 790 788 830 Q 786 868 736 866" fill="none" stroke="${I}" stroke-width="12"/>`
    + `<path d="M 640 770 Q 650 736 676 744 Q 690 722 712 738 Q 736 726 750 752 Q 762 770 742 776 L 646 776 Z" fill="#FFFFFF" stroke="${I}" stroke-width="5"/></g>`;
  return g + stempel(860, 720, 'NO!', klem((h.t - 0.15) / 0.3), 8); };
// 11 · schetsen overtuigden de baas; 2,4 miljoen boekjes in dat jaar
const miljoen = h => { const tm = h.op('million', 2.6), u = h.zacht(klem((h.t - tm + 0.9) / 1.0)), n = Math.round(2400000 * u);
  const schets = (x, rot) => vel(x, 690, 200, 170, rot, `<g opacity="0.9">${rendier(x + 92, 790, 0.32, { gloed: 0.3 })}</g>`);
  return schets(170, -5) + schets(400, 4) + stempel(330, 900, 'OK!', klem((h.t - h.op('changed', 1.0)) / 0.3), -6)
    + (u > 0 ? `<rect x="610" y="880" width="320" height="100" rx="14" fill="${PAPIER}" stroke="${I}" stroke-width="6"/>` + label(770, 948, n.toLocaleString('en-US'), ROOD, 1, 44) : '')
    + [0, 1, 2].map(i => u > 0.2 ? boekje(700 + i * 90, 790 - 30 * Math.sin(h.t * 2 + i), 0.5, -12 + 12 * i) : '').join('')
    + tag(800, 1062, 'COPIES', I, zicht(h, h.op('copies', 3.4), 0.2), 28); };
// 12 · 1949: de plaat van Gene Autry; en alles dankzij mist
const plaat = h => { const r = h.t * 140;
  let g = `<g transform="rotate(${f1(r)} 380 860)"><circle cx="380" cy="860" r="150" fill="#1C1C22" stroke="${I}" stroke-width="8"/>`;
  for (const rr of [70, 95, 120, 140]) g += `<circle cx="380" cy="860" r="${rr}" fill="none" stroke="#3A3A44" stroke-width="4"/>`;
  g += `<circle cx="380" cy="860" r="50" fill="${ROOD}" stroke="${I}" stroke-width="5"/><circle cx="380" cy="860" r="8" fill="${PAPIER}"/><path d="M 360 812 Q 380 800 400 812" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-opacity="0.5"/></g>`;
  g += `<path d="M 330 740 Q 300 720 320 700" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-opacity="0.35"/>`;
  return sterren(h) + g + rendier(720, 900 + Math.sin(h.t * 2.2) * 10, 0.5, { gloed: 1, t: h.t })
    + [[650, 760], [880, 800], [780, 1000]].map(([x, y], i) => glinster(x, y, 22, klem((h.t - h.op('star', 1.6) - 0.1 * i) / 0.3))).join('')
    + tag(200, 1062, '1949', I, zicht(h, h.op('1949', 0.2), 0.2), 30) + tag(860, 700, 'NO. 1 HIT', ROOD, zicht(h, h.op('star', 1.6), 0.2), 28); };

module.exports = {
  code: 'YS62',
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
  map: '2026-12-16-YS62-rudolph',
  nummer: 'No. 62',
  onderwerp: 'RUDOLPH',
  pakket: {
    dag: 'woensdag 16 december 2026', tijd: '20:00',
    gelezen: 'za 5 dec 2026',
    titel: 'Why does Rudolph have a red nose?',
    intro: 'Rudolph began as a store giveaway. In 1939, the Montgomery Ward department store in Chicago gave free copies of an illustrated poem to children, written by advertising copywriter Robert L. May. May considered the names Rollo and Reginald before he chose Rudolph. The idea for the guiding red nose came when he watched a fog bank from his office window, and in the story Rudolph guides Santa\'s sleigh. The store was unsure at first, because red noses were linked to drunkenness, but sketches from a friend in the art department convinced the boss. That year the store gave away 2.4 million copies, and in 1949 Gene Autry\'s recording of the song topped the charts at Christmas.',
    feiten: ['"advertising copywriter Robert L. May published Rudolph the Red-Nosed Reindeer as part of a holiday promotion" (U.S. Census Bureau)',
      'The promotion was "sponsored by the Montgomery Ward department store headquartered in Chicago, IL" (U.S. Census Bureau)',
      'The store "began distributing complimentary copies of the illustrated poem to children who visited their stores" (Chicago History Museum)',
      '"After considering Rollo and Reginald as possible names, May decided on Rudolph" (Chicago History Museum)',
      '"the idea for Rudolph\'s guiding red nose came after watching a fog bank from his office window." (U.S. Census Bureau)',
      '"Ward was initially apprehensive about the concept because of the association between red noses and drunkenness" (Chicago History Museum)',
      '"He got his buddy in the art department to draw up some sketches and, together, they convinced the boss." (NPR, 2013)',
      '"Montgomery Ward distributed 2.4 million copies" (U.S. Census Bureau)',
      '"Western star Gene Autry reluctantly recorded it in 1949" (Library of Congress); "the song topped the U.S. music charts at Christmas 1949." (U.S. Census Bureau)'],
    bronnen: [['U.S. Census Bureau, "Rudolph the Red-Nosed Reindeer" (December 2019, revised 2025)', 'https://www.census.gov/about/history/stories/monthly/2019/december-2019.html'],
      ['Chicago History Museum, Petra Slinkard, on Rudolph (2014, updated 2025)', 'https://www.chicagohistory.org/?p=135027'],
      ['NPR (via NHPR), Jessica Pupovac, "Writing Rudolph: The Original Red-Nosed Manuscript" (December 25, 2013)', 'https://www.nhpr.org/national/2013-12-25/writing-rudolph-the-original-red-nosed-manuscript'],
      ['Library of Congress, Neely Tucker, "How Johnny Marks, King of Christmas Hits, Made Rudolph a Classic" (December 11, 2024)', 'https://blogs.loc.gov/loc/2024/12/how-johnny-marks-king-of-christmas-hits-made-rudolph-a-classic/']],
    hashtags: '#Shorts #Rudolph #Christmas #history',
    tags: 'rudolph, rudolph the red-nosed reindeer, why does rudolph have a red nose, reindeer, christmas history, robert may, 1939, christmas facts, why things are the way they are, shorts',
    md: [['U.S. Census Bureau, "Rudolph the Red-Nosed Reindeer" (1 dec 2019, herzien 23 sep 2025; gelezen 5 dec 2026)', 'https://www.census.gov/about/history/stories/monthly/2019/december-2019.html',
      ['"advertising copywriter Robert L. May published Rudolph the Red-Nosed Reindeer as part of a holiday promotion" (in 1939)',
        '"sponsored by the Montgomery Ward department store headquartered in Chicago, IL"',
        '"the idea for Rudolph\'s guiding red nose came after watching a fog bank from his office window." Daarom: "May watched fog from his office window."',
        '"knowing that Rudolph is guiding Santa\'s sleigh". Daarom: "Rudolph\'s nose guides Santa\'s sleigh" (geen mist in het verhaal: daar zegt geen bron iets over).',
        '"May\'s supervisors reconsidered after May resubmitted the story along with illustrations drawn by a friend in Ward\'s art department" (samengevat; "after May resubmitted the story" letterlijk).',
        '"Montgomery Ward distributed 2.4 million copies"',
        '"the song topped the U.S. music charts at Christmas 1949."']],
      ['Chicago History Museum, Petra Slinkard (2 dec 2014, bijgewerkt 8 dec 2025; gelezen 5 dec 2026)', 'https://www.chicagohistory.org/?p=135027',
      ['"began distributing complimentary copies of the illustrated poem to children who visited their stores". Daarom: "free booklet for kids".',
        '"After considering Rollo and Reginald as possible names, May decided on Rudolph"',
        '"Ward was initially apprehensive about the concept because of the association between red noses and drunkenness". Daarom: "A red nose made people think of drinking."',
        '"Ward distributed roughly 2.4 million copies at stores across the country"']],
      ['NPR (via NHPR), Jessica Pupovac (25 dec 2013; gelezen 5 dec 2026)', 'https://www.nhpr.org/national/2013-12-25/writing-rudolph-the-original-red-nosed-manuscript',
      ['"He got his buddy in the art department to draw up some sketches and, together, they convinced the boss." Daarom: "sketches changed their minds".',
        'Noemt "more than 2 million copies that year"; wij volgen de 2,4 miljoen van Census en het Chicago History Museum.']],
      ['Library of Congress, Neely Tucker (11 dec 2024; gelezen 5 dec 2026)', 'https://blogs.loc.gov/loc/2024/12/how-johnny-marks-king-of-christmas-hits-made-rudolph-a-classic/',
      ['"Western star Gene Autry reluctantly recorded it in 1949". Daarom: "In 1949, Gene Autry\'s recording made him a star."']]],
    niet: '- Niet gezegd: dat het in het verhaal mistig is (de mist is alleen waar May het idee kreeg); verkoopcijfers van het lied; het jaar waarin het lied geschreven is; dat May gepest werd; de naam van de vriend die de schetsen maakte. Geen naam of logo van de winkel in beeld, geen beeld uit het boekje, uit films of tekenfilms, geen liedtekst. Rendier, slee, Kerstman, boekje, winkel, schrijfmachine, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'nacht', duur: 1.0, stem: 'Why does Rudolph have a red nose?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['red', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('A *red* nose?', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'Because a store needed a Christmas giveaway!', in: 'zweep', bron: CHI, bronStart: 'store', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['giveaway'] }, geluid: [[0.2, 'whoosh', 0.4], ['giveaway', 'boem', 0.55], ['giveaway', 'pop', 0.5]],
      teken: h => cadeau(h) + h.kin('A store *giveaway*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'bureau', shot: 'dichtbij', duur: 1.0, stem: 'A store made Rudolph?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('A *store*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'In 1939, Montgomery Ward in Chicago wanted its own free booklet for kids.', bron: CEN, bronStart: '1939', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [['1939', 'tik', 0.45], ['free', 'pop', 0.5], ['kids', 'ding', 0.45]],
      teken: h => boekjes(h) + h.kin('A *free* booklet.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'Copywriter Robert May wrote it. He almost called the reindeer Rollo or Reginald!', bron: CHI, bronStart: 'Rollo', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [[0.2, 'tik', 0.35], [0.5, 'tik', 0.3], ['Rollo', 'klap', 0.45], ['Reginald', 'klap', 0.45]],
      teken: h => namen(h) + h.kin('Almost *Rollo*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'bureau', shot: 'dichtbij', duur: 1.0, stem: 'But why a red nose?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why *red*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'May watched fog from his office window. A bright nose could guide the way!', in: 'zweep', bron: CEN, bronStart: 'fog', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['bright'] }, geluid: [[0.2, 'whoosh', 0.4], ['bright', 'ding', 0.55], ['guide', 'stijg', 0.45]],
      teken: h => mist(h) + h.kin('A nose to *guide*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: "So in the story, Rudolph's nose guides Santa's sleigh.", in: 'zweep', bron: CEN, bronStart: 'story', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [[0.2, 'whoosh', 0.45], ['sleigh', 'ding', 0.5]],
      teken: h => sleetocht(h) + h.kin('Guiding the *sleigh*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'bureau', shot: 'dichtbij', duur: 1.0, stem: 'Did the store love it?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Did they *love* it?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'Not at first! A red nose made people think of drinking.', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: CHI, bronStart: 'drinking', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.15, 'klap', 0.5], ['drinking', 'pop', 0.45]],
      teken: h => drinken(h) + h.kin('Not at *first*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bureau', duur: 1.0, stem: 'But sketches changed their minds, and they gave away 2.4 million copies!', bron: CEN, bronStart: 'million', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['million'] }, geluid: [['sketches', 'tik', 0.4], ['changed', 'klap', 0.45], ['million', 'stijg', 0.5], ['copies', 'boem', 0.55]],
      teken: h => miljoen(h) + h.kin('*2.4 million*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: "In 1949, Gene Autry's recording made him a star. All thanks to fog!", in: 'zweep', bron: LOC, bronStart: '1949', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['star', 'ding', 0.55], ['fog', 'boem', 0.5], [-0.6, 'stijg', 0.5]],
      teken: h => plaat(h) + h.kin('Thanks to *fog*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
};
