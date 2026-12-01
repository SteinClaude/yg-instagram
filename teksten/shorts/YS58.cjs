// YS58 — Why do zebras have stripes?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Werkwijze zoals YS54–YS57: animatie per stap, decor dat bij het onderwerp past (nieuw: savanne; de paardenboerderij in
// Engeland in het decor boerderij), tekeningen in de stijl van het duo. Plan en haak A ("vliegen crashen"): Andries di 1 dec
// 2026 21:59.
// Bronnen (uitgezocht di 1 dec 2026): UC Davis over Caro e.a., Nature Communications (1 apr 2014); Caro e.a., PLOS ONE
// (20 feb 2019) en UC Davis daarover; Kojima e.a., PLOS ONE (3 okt 2019; correctie 26 mrt 2020 raakt de vliegentelling niet).
// Niet gezegd: dat strepen zeker niet koelen (er zijn studies die verband met temperatuur vinden; we noemen alleen de toets
// van 2014), hoe de strepen de vliegen precies verwarren (nog niet bekend), een exact percentage voor de zebra's, dat de huid
// zwart is (alleen bekend voor de Grévyzebra).
const C14 = 'Caro et al. 2014';
const C19 = 'Caro et al. 2019';
const K19 = 'Kojima et al. 2019';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8', PAARS = '#7A5CC9';
const VLAK = '#FBF7EC', WARM = '#F08A3C', MESSING = '#C9962E';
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
let nr = 0; const uid = p => p + (++nr);
// ---------------------------------------------------------------- tekenstijl van het duo
// Zoals YS55 ronde 3 (Andries zo 29 nov 2026: "Tekeningen nog niet goed"): alles in de stijl van het Vraagteken en Peertje:
// dikke inktrand, schaduwsikkel, witte glans, ogen met twee lichtpuntjes, blosjes.
const LIJN = 9, WANG = '#FF7D6B';
const duoCel = (d, basis, diep, dx = 10, dy = 12, rand = LIJN * 2) => { const id = uid('dc');
  return `<path d="${d}" fill="${I}" stroke="${I}" stroke-width="${rand}" stroke-linejoin="round"/>`
    + `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="${diep}"/><path d="${d}" fill="${basis}" transform="translate(${-dx} ${-dy})"/></g>`; };
const glans = (d, w = 10, o = 0.75) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w}" stroke-linecap="round" stroke-opacity="${o}"/>`;
const oog = (x, y, r, kijk = [0, 0], schrik = 0) => { const rx = r * 0.82, ry = r, id = uid('og'), pr = 1 - 0.45 * schrik;
  const px = x + kijk[0] * rx * 0.36, py = y + kijk[1] * ry * 0.34;
  return `<clipPath id="${id}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}"/></clipPath>`
    + `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#FFFDF7"/>`
    + `<g clip-path="url(#${id})"><ellipse cx="${f1(x)}" cy="${f1(y + ry * 0.7)}" rx="${f1(rx)}" ry="${f1(ry * 0.5)}" fill="#E6E0D4"/>`
    + `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(r * 0.5 * pr)}" ry="${f1(r * 0.56 * pr)}" fill="${I}"/>`
    + `<circle cx="${f1(px - r * 0.17 * pr)}" cy="${f1(py - r * 0.22 * pr)}" r="${f1(r * 0.2 * pr)}" fill="#FFFFFF"/><circle cx="${f1(px + r * 0.16 * pr)}" cy="${f1(py + r * 0.18 * pr)}" r="${f1(r * 0.08 * pr)}" fill="#FFFFFF"/></g>`
    + `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="none" stroke="${I}" stroke-width="${f1(LIJN * 0.75)}"/>`; };
const wangen = (x, y, af, r = 16) => [-1, 1].map(z => `<ellipse cx="${f1(x + z * af)}" cy="${f1(y)}" rx="${r}" ry="${f1(r * 0.6)}" fill="${WANG}" fill-opacity="0.55"/>`).join('');
const ellD = (cx, cy, rx, ry) => `M ${f1(cx - rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
const pluisD = (cx, cy, rx, ry, a, n = 24, rot = 0) => { let d = '';
  for (let i = 0; i <= n; i++) { const t = rot + i * 2 * Math.PI / n, x = cx + Math.cos(t) * rx, y = cy + Math.sin(t) * ry;
    if (!i) { d = `M ${f1(x)} ${f1(y)}`; continue; }
    const tm = rot + (i - 0.5) * 2 * Math.PI / n, qx = cx + Math.cos(tm) * (rx + a * 2), qy = cy + Math.sin(tm) * (ry + a * 2);
    d += ` Q ${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`; }
  return d + ' Z'; };
// Een vlak (duoCel) met iets erin geknipt, bijvoorbeeld strepen
const metStrepen = (d, basis, diep, binnen, dx = 8, dy = 10, rand = LIJN * 2) => { const id = uid('st');
  return duoCel(d, basis, diep, dx, dy, rand) + (binnen ? `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${binnen}</g>` : ''); };
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round"/>`;

// ---------------------------------------------------------------- dieren: zebra, paard (met of zonder gestreepte deken), koe
// Een viervoeter van opzij, kijkt naar rechts (spiegel = naar links). Grond op y = 0, ongeveer 470 breed en 440 hoog.
const SOORT = {
  zebra: { basis: '#FFFDF7', diep: '#D9D6E2', manen: I, snuit: '#3A3A44', hoef: I },
  paard: { basis: '#B9773E', diep: '#94592A', manen: '#5A3418', snuit: '#7E4A24', hoef: '#3A2A20' },
  koe: { basis: '#3E3E48', diep: '#2C2C34', manen: null, snuit: '#F2A8B0', hoef: '#22222A' },
};
function dier(x, y, s = 1, o = {}) {
  const k = SOORT[o.soort || 'zebra'], zebra = (o.soort || 'zebra') === 'zebra', koe = o.soort === 'koe';
  const staart = Math.sin((o.zwaai || 0) * Math.PI * 2) * 14;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${o.spiegel ? -s : s} ${s})">`;
  g += `<ellipse cx="20" cy="4" rx="190" ry="16" fill="${I}" fill-opacity="0.15"/>`;
  // staart
  const sd = `M -150 -205 Q ${f1(-200 + staart)} -170 ${f1(-190 + staart)} -105`;
  g += `<path d="${sd}" fill="none" stroke="${I}" stroke-width="22" stroke-linecap="round"/><path d="${sd}" fill="none" stroke="${koe ? k.basis : k.diep}" stroke-width="8" stroke-linecap="round"/>`;
  g += duoCel(`M ${f1(-200 + staart)} -130 Q ${f1(-214 + staart)} -90 ${f1(-190 + staart)} -70 Q ${f1(-170 + staart)} -90 ${f1(-180 + staart)} -128 Z`, zebra ? I : (koe ? '#22222A' : k.manen), I, 3, 4, 10);
  // poten: eerst de verre (donkerder), dan het lijf, dan de dichtbije
  const poot = (px, ver) => { const d = `M ${px - 17} -130 L ${px - 15} -16 Q ${px - 15} 0 ${px - 2} 0 L ${px + 4} 0 Q ${px + 17} 0 ${px + 17} -16 L ${px + 19} -130 Z`;
    const str = zebra ? [-108, -84, -60, -38].map(py => band(`M ${px - 30} ${py + 6} L ${px + 30} ${py - 4}`, 12)).join('') : '';
    return metStrepen(d, ver ? k.diep : k.basis, k.diep, str + `<rect x="${px - 30}" y="-24" width="60" height="30" fill="${k.hoef}"/>`, 6, 6, 16); };
  g += poot(-70, true) + poot(110, true);
  // lijf
  const lijf = ellD(0, -170, 165, 82);
  let lstr = '';
  if (zebra) for (let i = -5; i <= 5; i++) { const px = i * 30; lstr += band(`M ${px + 8} -262 Q ${px + 26} -180 ${px - 6} -84`, 15); }
  if (koe) lstr += [[-110, 0.8], [-40, 1], [30, 0.9], [100, 0.8]].map(([px, kk]) => band(`M ${px} -258 Q ${px + 22 * kk} -176 ${px - 4} -86`, 20, '#FFFDF7')).join('');
  g += metStrepen(lijf, k.basis, k.diep, lstr, 10, 12);
  // gestreepte deken over de rug (paard in de proef met dekens)
  if (o.deken) { const dd = 'M -150 -208 Q -90 -262 10 -258 Q 110 -258 150 -210 L 138 -128 Q 0 -112 -142 -132 Z';
    let dstr = ''; for (let i = -6; i <= 6; i++) dstr += band(`M ${i * 26 + 6} -270 L ${i * 26 - 6} -110`, 12);
    g += metStrepen(dd, '#FFFDF7', '#D9D6E2', dstr, 6, 8, 14) + `<path d="M -142 -132 Q 0 -112 138 -128" fill="none" stroke="${I}" stroke-width="7"/>`; }
  if (koe) g += duoCel('M -60 -104 Q -30 -70 0 -104 Z', '#F2A8B0', '#D98890', 3, 4, 10) + [-48, -30, -12].map(px => `<path d="M ${px} -92 L ${px} -78" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`).join('');
  g += poot(-110, false) + poot(70, false);
  // nek en kop
  const nek = 'M 70 -230 Q 110 -330 170 -350 L 224 -300 Q 176 -262 150 -168 Z';
  const nstr = zebra ? [0, 1, 2, 3, 4].map(i => band(`M ${88 + i * 22} ${-160 - i * 30} L ${150 + i * 22} ${-210 - i * 32}`, 14)).join('') : '';
  g += metStrepen(nek, k.basis, k.diep, nstr, 8, 10);
  // manen
  if (k.manen) { const md = 'M 74 -236 Q 108 -330 166 -364';
    g += `<path d="${md}" fill="none" stroke="${I}" stroke-width="40" stroke-linecap="round"/><path d="${md}" fill="none" stroke="${zebra ? '#FFFDF7' : k.manen}" stroke-width="24" stroke-linecap="round"/>`;
    if (zebra) g += [0, 1, 2, 3, 4, 5].map(i => { const u = i / 5, mx = 74 + (166 - 74) * u + 0, my = -236 + (-364 + 236) * u + 10 * Math.sin(u * 3);
      return `<path d="M ${f1(mx - 10)} ${f1(my + 8)} L ${f1(mx + 10)} ${f1(my - 8)}" stroke="${I}" stroke-width="11" stroke-linecap="round"/>`; }).join(''); }
  // oren
  const oor = (ox, h2) => `M ${ox - 12} -372 Q ${ox - 22} ${-372 - h2} ${ox + 4} ${-380 - h2 * 1.1} Q ${ox + 18} ${-376 - h2 * 0.6} ${ox + 12} -370 Z`;
  if (koe) g += [[150, -356], [230, -356]].map(([hx, hy], i) => `<path d="M ${hx} ${hy} Q ${hx + (i ? 30 : -30)} ${hy - 30} ${hx + (i ? 14 : -14)} ${hy - 56}" fill="none" stroke="${I}" stroke-width="22" stroke-linecap="round"/><path d="M ${hx} ${hy} Q ${hx + (i ? 30 : -30)} ${hy - 30} ${hx + (i ? 14 : -14)} ${hy - 56}" fill="none" stroke="#F4E6C4" stroke-width="10" stroke-linecap="round"/>`).join('');
  if (koe) g += duoCel(ellD(146, -352, 34, 14), k.basis, k.diep, 3, 4, 12) + duoCel(ellD(236, -364, 30, 13), k.basis, k.diep, 3, 4, 12);
  else g += duoCel(oor(172, 52), k.basis, k.diep, 4, 5, 14) + duoCel(oor(198, 58), k.basis, k.diep, 4, 5, 14);
  const kop = 'M 150 -376 Q 200 -408 252 -378 L 300 -296 Q 312 -262 280 -254 Q 246 -248 226 -272 L 160 -322 Q 128 -350 150 -376 Z';
  const kstr = zebra ? [band('M 160 -392 Q 186 -350 172 -318', 13), band('M 196 -404 Q 214 -364 206 -330', 13), band('M 226 -396 Q 236 -360 244 -334', 13), band('M 232 -312 Q 250 -320 270 -312', 12)].join('') : '';
  g += metStrepen(kop, k.basis, k.diep, kstr + `<ellipse cx="282" cy="-276" rx="${koe ? 38 : 32}" ry="${koe ? 34 : 30}" fill="${k.snuit}"/>`, 8, 10);
  g += `<ellipse cx="292" cy="-284" rx="6" ry="9" fill="${I}" fill-opacity="0.8"/>`;
  g += oog(208, -344, 20, o.kijk || [0.25, 0.05], o.schrik || 0) + wangen(244, -306, 0, 14);
  g += o.schrik > 0.5 ? `<ellipse cx="268" cy="-262" rx="9" ry="11" fill="${I}"/>`
    : `<path d="M 252 -266 Q 262 -256 274 -262" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
  g += glans('M 160 -366 Q 184 -392 218 -394', 8, 0.6) + glans('M -130 -210 Q -100 -240 -50 -246', 10, zebra ? 0.35 : 0.55);
  return g + `</g>`;
}
// Een daas (paardenvlieg) van opzij, kijkt naar rechts; hoek in graden, fase laat de vleugels slaan
function vlieg(x, y, s = 1, hoek = 0, fase = 0, o = {}) {
  const slag = Math.sin(fase * Math.PI * 2 * 9) * 16;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(hoek)}) scale(${s})">`;
  // vleugels achter het lijf
  g += [-1, 1].map(z => `<ellipse cx="-14" cy="${f1(-26 - z * 4)}" rx="34" ry="14" transform="rotate(${f1(-20 + z * slag)} 0 -10)" fill="#FFFFFF" fill-opacity="0.75" stroke="${I}" stroke-width="5"/>`).join('');
  g += [-14, 2, 16].map(px => `<path d="M ${px} 10 L ${px - 6} 30" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`).join('');
  g += duoCel(ellD(-34, 4, 30, 17), '#8A7560', '#6B5848', 4, 5, 10);
  g += [-46, -32, -18].map(px => band(`M ${px} -10 L ${px} 18`, 5, '#4A3C30')).join('');
  g += duoCel(ellD(0, 0, 22, 19), '#6B5B4A', '#54473A', 4, 5, 10);
  g += duoCel(ellD(26, 0, 16, 18), '#4FB07A', '#2F8A5A', 3, 4, 9);
  if (o.slurf) g += `<path d="M 36 12 L ${36 + o.slurf * 0.15} ${12 + o.slurf}" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
  g += glans('M 18 -10 Q 24 -16 32 -14', 4, 0.8);
  return g + `</g>`;
}
// Een botsing: een gele ster die even opbloeit
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
// Een vlieg die rond (cx, cy) cirkelt
const rond = (h, cx, cy, rx, ry, fase, s = 0.8) => { const a = (h.t * 1.6 + fase) * Math.PI * 2;
  return vlieg(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, s, Math.cos(a) < 0 ? 12 : -12, h.t + fase); };

// ---------------------------------------------------------------- kaartjes met de vijf ideeën
function icoon(soort) {
  if (soort === 'hide') return duoCel(pluisD(0, 10, 58, 40, 7, 12), '#6FA84A', '#4F8634', 6, 7, 12) + oog(-18, 4, 11, [0.4, 0]) + oog(14, 4, 11, [0.4, 0]);
  if (soort === 'lions') return duoCel(pluisD(0, 0, 50, 50, 8, 14), '#C9772E', '#A85A1E', 6, 7, 12) + duoCel(ellD(0, 4, 32, 30), '#F2B25C', '#D98A3A', 4, 5, 10)
    + oog(-12, -2, 9) + oog(12, -2, 9) + `<path d="M -6 14 L 6 14 L 0 20 Z" fill="${I}"/>`;
  if (soort === 'cool') return [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M ${f1(Math.cos(a) * 42)} ${f1(Math.sin(a) * 42)} L ${f1(Math.cos(a) * 58)} ${f1(Math.sin(a) * 58)}" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M ${f1(Math.cos(a) * 42)} ${f1(Math.sin(a) * 42)} L ${f1(Math.cos(a) * 58)} ${f1(Math.sin(a) * 58)}" stroke="${GEEL}" stroke-width="5" stroke-linecap="round"/>`; }).join('')
    + duoCel(ellD(0, 0, 32, 32), GEEL, '#D9A21E', 4, 5, 10);
  if (soort === 'friends') { const hart = (hx, hy, r) => `M ${hx} ${hy + r * 0.9} C ${hx - r * 1.4} ${hy - r * 0.2} ${hx - r * 0.7} ${hy - r * 1.3} ${hx} ${hy - r * 0.5} C ${hx + r * 0.7} ${hy - r * 1.3} ${hx + r * 1.4} ${hy - r * 0.2} ${hx} ${hy + r * 0.9} Z`;
    return duoCel(hart(-20, 4, 30), ROOD, '#B0301C', 4, 5, 10) + duoCel(hart(24, -4, 26), '#F27C8C', '#D45A6C', 4, 5, 10); }
  return vlieg(4, 6, 1.25, 0, 0);
}
const IDEEEN = [['hide', 'HIDE', 230, 715], ['lions', 'LIONS', 540, 715], ['cool', 'COOL', 850, 715], ['friends', 'FRIENDS', 385, 925], ['flies', 'FLIES', 695, 925]];
function kaart(x, y, soort, tekst, q = 1, kruis = 0, licht = 0) {
  if (q <= 0) return '';
  let g = `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)})" opacity="${Math.min(1, q * 3).toFixed(3)}">`;
  if (licht > 0) g += `<rect x="-126" y="-100" width="252" height="200" rx="26" fill="${GEEL}" fill-opacity="${(0.55 * licht).toFixed(3)}"/>`;
  g += `<rect x="-104" y="-80" width="216" height="168" rx="20" fill="${I}" fill-opacity="0.2"/><rect x="-110" y="-86" width="220" height="168" rx="20" fill="${VLAK}" stroke="${I}" stroke-width="7"/>`;
  g += `<g transform="translate(0 -18)">${icoon(soort)}</g>` + label(0, 66, tekst, I, 1, 30);
  if (kruis > 0) { const k = klem(kruis); g += `<g opacity="${k.toFixed(3)}">${band(`M -80 -60 L ${f1(-80 + 160 * k)} ${f1(-60 + 120 * k)}`, 18, ROOD)}${k > 0.5 ? band(`M 80 -60 L ${f1(80 - 160 * (k - 0.5) * 2)} ${f1(-60 + 120 * (k - 0.5) * 2)}`, 18, ROOD) : ''}</g>`; }
  return g + `</g>`;
}

// ---------------------------------------------------------------- scènes
// 1 · haak: een zebra met vliegen eromheen
const ZX = 470, ZY = 1090;
const haak = h => sch(ZX, ZY - 200, pop(h, 0, 0.3), dier(ZX, ZY, 0.95, { zwaai: h.t * 0.8 }))
  + rond(h, ZX + 20, ZY - 250, 290, 120, 0.1) + rond(h, ZX + 20, ZY - 250, 250, 150, 0.55, 0.7) + rond(h, ZX + 40, ZY - 300, 320, 90, 0.8, 0.75);
// 2 · een vlieg vliegt op volle snelheid tegen de zebra en tuimelt weg
const crash = h => { const tb = h.op('crash', 0.7), p = klem(h.t / tb), na = klem((h.t - tb) / 0.9);
  const bx = ZX - 60, by = ZY - 190;
  let fx, fy, hk;
  if (h.t < tb) { fx = -60 + (bx - 40 + 60) * p * p; fy = 660 + (by - 660) * p; hk = 18; }
  else { fx = bx - 40 - 220 * na; fy = by - 120 * Math.sin(na * Math.PI) + 260 * na * na; hk = 18 - 520 * na; }
  return dier(ZX, ZY, 0.95, { zwaai: h.t * 0.8, kijk: [-0.5, 0.2] }) + (h.t < tb ? `<path d="M ${f1(fx - 160)} ${f1(fy - 50)} L ${f1(fx - 40)} ${f1(fy - 6)} M ${f1(fx - 150)} ${f1(fy + 10)} L ${f1(fx - 40)} ${f1(fy + 12)}" stroke="${I}" stroke-width="6" stroke-linecap="round" stroke-opacity="0.5"/>` : '')
    + vlieg(fx, fy, 1.1, hk, h.t) + bonk(bx - 20, by - 10, klem((h.t - tb) / 0.5), 60) + tag(ZX + 90, 660, 'BONK!', ROOD, zicht(h, tb, 0.1), 40); };
// 4 · vijf ideeën verschijnen snel na elkaar: verstoppen, leeuwen, afkoelen, vrienden, vliegen
const ideeen = h => { return IDEEEN.map(([s, t, x, y], i) => kaart(x, y, s, t, pop(h, 0.15 + 0.2 * i, 0.3))).join(''); };
// 5 · vier ideeën vallen af; alleen de vliegen blijven over; meer vliegen = meer strepen
const afvallen = h => { const t0 = h.op('only', 0.1), tv = h.op('most', 1.6);
  return IDEEEN.map(([s, t, x, y], i) => i < 4 ? kaart(x, y, s, t, 1, (h.t - t0 - i * 0.18) / 0.25)
    : kaart(x, y, s, t, 1 + 0.18 * h.zacht(klem((h.t - t0 - 0.8) / 0.4)), 0, h.zacht(klem((h.t - t0 - 0.8) / 0.4)))).join('')
    + tag(540, 1080, 'MORE FLIES = MORE STRIPES', ROOD, zicht(h, tv, 0.2), 30); };
// 6 · door de loep: kort haar, en de monddelen van de vlieg reiken tot de huid
const haar = h => { const cx = 540, cy = 850, R = 235, id = uid('lp'), t1 = h.op('short', 0.9), t2 = h.op('through', 2.6);
  const q = pop(h, 0.02, 0.35), naar = h.zacht(klem((h.t - t1) / 0.6)), slurf = 40 + 88 * h.zacht(klem((h.t - t2 + 0.5) / 0.5));
  let b = `<rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#F6E7C4"/>`;
  b += `<rect x="${cx - R}" y="${cy + 60}" width="${2 * R}" height="${R}" fill="#3A3A44"/><path d="M ${cx - R} ${cy + 60} L ${cx + R} ${cy + 60}" stroke="${I}" stroke-width="6"/>`;
  for (let i = 0; i < 22; i++) { const hx = cx - R + 14 + i * 21.5, wit = Math.floor(i / 4) % 2 === 0;
    b += `<path d="M ${f1(hx)} ${cy + 62} L ${f1(hx + 6)} ${cy + 14}" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M ${f1(hx)} ${cy + 62} L ${f1(hx + 6)} ${cy + 14}" stroke="${wit ? '#FFFDF7' : '#2A2A30'}" stroke-width="5" stroke-linecap="round"/>`; }
  b += vlieg(cx + 40 - 30 * (1 - naar), cy - 110 - 120 * (1 - naar), 2.2, 0, h.t, { slurf });
  b += bonk(cx + 120, cy + 58, klem((h.t - t2) / 0.6), 30);
  let g = `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#${id})">${b}</g>`;
  g += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${I}" stroke-width="24"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${MESSING}" stroke-width="11"/>`;
  g += glans(`M ${cx - R * 0.66} ${cy - R * 0.3} A ${R * 0.7} ${R * 0.7} 0 0 1 ${cx - R * 0.2} ${cy - R * 0.68}`, 9, 0.8);
  return sch(cx, cy, q, g) + tag(300, 1070, 'SHORT HAIR', I, zicht(h, t1, 0.2), 30) + tag(800, 1070, 'BITE!', ROOD, zicht(h, t2, 0.15), 32); };
// 8 · op de boerderij: even veel vliegen bij het paard als bij de zebra
const PX = 300, PY = 1080, QX = 780, s2 = 0.62;
const gelijk = h => { const m = zicht(h, h.op('often', 2.0), 0.2);
  return dier(PX, PY, s2, { soort: 'paard', zwaai: h.t }) + dier(QX, PY, s2, { zwaai: h.t + 0.3 })
    + rond(h, PX + 20, PY - 220, 170, 60, 0.1, 0.6) + rond(h, PX + 20, PY - 240, 150, 80, 0.6, 0.55)
    + rond(h, QX + 20, PY - 220, 170, 60, 0.35, 0.6) + rond(h, QX + 20, PY - 240, 150, 80, 0.85, 0.55)
    + tag(PX + 20, 700, 'HORSE', I, zicht(h, 0.1), 30) + tag(QX + 20, 700, 'ZEBRA', I, zicht(h, 0.3), 30)
    + tag(540, 785, 'JUST AS MANY FLIES', ROOD, m, 30); };
// 9 · bij het paard remt de vlieg en landt; bij de zebra remt hij niet, botst en vliegt weg
const landen = h => { const t1 = h.op('slow', 1.0), tb = h.op('bumped', 2.6), tf = h.op('fewer', 3.8);
  const u = h.zacht(klem((h.t - 0.2) / 1.6)), landP = [PX - 10, PY - 182];
  // paard: rustige boog die afremt en landt
  const hx = PX - 180 + (landP[0] - PX + 180) * u, hy = 650 + (landP[1] - 650) * (1 - Math.pow(1 - u, 2));
  // zebra: snel en recht, botst, kaatst terug
  const v = klem((h.t - t1) / Math.max(0.4, tb - t1)), na = klem((h.t - tb) / 0.9), bz = [QX - 10, PY - 182];
  let zx, zy, zh;
  if (h.t < tb) { zx = QX - 200 + (bz[0] - QX + 200) * v * v; zy = 640 + (bz[1] - 640) * v * v; zh = 30; }
  else { zx = bz[0] - 160 * na; zy = bz[1] - 150 * Math.sin(na * Math.PI * 0.8); zh = 30 - 400 * na; }
  return dier(PX, PY, s2, { soort: 'paard', zwaai: h.t }) + dier(QX, PY, s2, { zwaai: h.t + 0.3 })
    + vlieg(hx, hy, 0.7, u > 0.95 ? 0 : 14, u > 0.97 ? 0 : h.t) + vlieg(zx, zy, 0.7, zh, h.t)
    + bonk(bz[0] + 6, bz[1] + 4, klem((h.t - tb) / 0.5), 40)
    + tag(PX + 20, 700, 'LANDS', GROEN, zicht(h, 1.6, 0.2), 30) + tag(QX + 20, 700, 'BONK!', ROOD, zicht(h, tb, 0.1), 34)
    + tag(540, 785, 'FEWER LANDINGS', ROOD, zicht(h, tf, 0.2), 30); };
// 10 · paard met gestreepte deken en een gestreepte koe: veel minder vliegen, bij de koe de helft
const proeven = h => { const tc = h.op('cows', 2.0), th = h.op('half', 3.2);
  const bots = (cx, cy, fase) => { const p = ((h.t * 0.9 + fase) % 1), b = p < 0.5 ? p * 2 : 2 - p * 2;
    return vlieg(cx - 150 + 130 * b, cy - 120 + 60 * b, 0.55, 20, h.t + fase) + bonk(cx - 16, cy - 58, (p - 0.45) / 0.15, 26); };
  return dier(PX, PY, s2, { soort: 'paard', deken: true, zwaai: h.t }) + sch(QX, PY - 150, pop(h, tc - 0.2, 0.35), dier(QX, PY, s2, { soort: 'koe', zwaai: h.t + 0.3 }))
    + bots(PX + 10, PY - 130, 0) + bots(PX + 50, PY - 150, 0.5) + (h.t > tc ? bots(QX + 10, PY - 130, 0.25) : '')
    + tag(PX + 20, 700, 'STRIPED COAT', I, zicht(h, 0.1), 28) + tag(QX + 20, 700, 'STRIPED COW', I, zicht(h, tc, 0.2), 28)
    + tag(540, 785, 'HALF THE FLIES', ROOD, zicht(h, th, 0.15), 34); };
// 11 · slot: de zebra, en vlieg na vlieg botst
const slot = h => { const tl = h.op('lions', 0.8);
  const een = (fase, hoogte) => { const p = ((h.t * 0.75 + fase) % 1), raak = 0.6;
    const bx = ZX - 40 + 60 * fase, by = ZY - 200 - hoogte;
    const fx = p < raak ? bx - 320 + 300 * (p / raak) : bx - 20 - 200 * ((p - raak) / (1 - raak)), fy = p < raak ? by - 40 + 40 * (p / raak) : by - 140 * Math.sin(((p - raak) / (1 - raak)) * Math.PI);
    return vlieg(fx, fy, 0.8, p < raak ? 10 : -200 * (p - raak), h.t + fase) + bonk(bx - 20, by, (p - raak) / 0.18, 36); };
  return dier(ZX, ZY, 0.95, { zwaai: h.t * 0.8 }) + een(0, 0) + een(0.45, 70) + een(0.8, -40)
    + tag(ZX + 70, 660, 'NOT FOR LIONS', ROOD, zicht(h, tl, 0.2), 32); };

module.exports = {
  code: 'YS58',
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
  map: '2026-12-12-YS58-zebrastrepen',
  nummer: 'No. 58',
  onderwerp: 'ZEBRA STRIPES',
  pakket: {
    dag: 'zaterdag 12 december 2026', tijd: '20:00',
    gelezen: 'di 1 dec 2026',
    titel: 'Why do zebras have stripes?',
    intro: 'Scientists tested five ideas for zebra stripes: hiding, confusing predators, keeping cool, a social signal, or biting flies. Only the flies fit: zebras and their relatives have the most stripes where biting flies are worst, and zebra hair is shorter than a biting fly\'s mouthparts. On a horse farm in England, flies were just as attracted to zebras as to horses, but near the stripes they did not slow down, bumped into them, and fewer landed. Horses in striped coats got far fewer landings, and cows painted with stripes in Japan got about half the biting flies.',
    feiten: ['Five hypotheses were tested; the scientists "ruled out all but one: avoiding blood-sucking flies." (UC Davis on Caro et al., Nature Communications, 2014)',
      '"Again and again, there was greater striping on areas of the body in those parts of the world where there was more annoyance from biting flies." (Tim Caro, UC Davis, 2014)',
      '"zebra hair is shorter than the mouthpart length of biting flies" (UC Davis, 2014)',
      'Flies "were just as attracted to zebras as they were to horses", but "tabanids approached zebras faster and failed to decelerate before contacting zebras"; fewer landed on zebras. (Caro et al., PLOS ONE, 2019)',
      'Horses "wearing a striped pattern suffered far lower rates of tabanid touching and landing on coats" than in black or white coats. (Caro et al., PLOS ONE, 2019)',
      'Cows painted with zebra-like stripes: the numbers of biting flies "were almost half" those on unpainted cows. (Kojima et al., PLOS ONE, 2019)'],
    bronnen: [['Kat Kerlin, "Scientists Solve the Riddle of Zebras\' Stripes", UC Davis (April 1, 2014), on Caro et al., Nature Communications', 'https://www.ucdavis.edu/news/scientists-solve-riddle-zebras-stripes'],
      ['Caro et al., "Benefits of zebra stripes: Behaviour of tabanid flies around zebras and horses", PLOS ONE (February 20, 2019)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210831'],
      ['Kat Kerlin, "How Zebra Stripes Disrupt Flies\' Flight Patterns", UC Davis (February 20, 2019)', 'https://www.ucdavis.edu/curiosity/news/how-zebra-stripes-disrupt-flies-flight-patterns'],
      ['Kojima et al., "Cows painted with zebra-like striping can avoid biting fly attack", PLOS ONE (October 3, 2019)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0223447']],
    hashtags: '#Shorts #zebra #animals #science',
    tags: 'zebra, why do zebras have stripes, zebra stripes, horse flies, biting flies, tabanids, animal facts, nature, biology, everyday science, why things are the way they are, shorts',
    md: [['Kat Kerlin, "Scientists Solve the Riddle of Zebras\' Stripes", UC Davis (1 apr 2014), over Caro, Izzo, Reiner, Walker en Stankowich, Nature Communications (1 apr 2014)', 'https://www.ucdavis.edu/news/scientists-solve-riddle-zebras-stripes',
      ['Vijf hypotheses: "A form of camouflage", "Disrupting predatory attack by visually confusing carnivores", "A mechanism of heat management", "Having a social function", "Avoiding ectoparasite attack, such as from biting flies".',
        '"After analyzing the five hypotheses, the scientists ruled out all but one: avoiding blood-sucking flies."',
        '"Again and again, there was greater striping on areas of the body in those parts of the world where there was more annoyance from biting flies." (Tim Caro)',
        '"zebra hair is shorter than the mouthpart length of biting flies"']],
      ['Caro, Argueta, Briolat e.a., "Benefits of zebra stripes: Behaviour of tabanid flies around zebras and horses", PLOS ONE 14(2): e0210831 (20 feb 2019)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210831',
      ['Proef op een paardenboerderij in North Somerset (VK), juli 2016 en juni–juli 2017.',
        '"there was no significant difference in the rate at which tabanids touched (< 2 sec) zebras and horses"; "significantly fewer tabanids landed on zebras than on horses".',
        '"tabanids approached zebras faster and failed to decelerate before contacting zebras"; "flies often simply bumped into zebras".',
        'Paarden met dekens: "those wearing a striped pattern suffered far lower rates of tabanid touching and landing on coats than the same horses wearing black or white."']],
      ['Kat Kerlin, "How Zebra Stripes Disrupt Flies\' Flight Patterns", UC Davis (20 feb 2019)', 'https://www.ucdavis.edu/curiosity/news/how-zebra-stripes-disrupt-flies-flight-patterns',
      ['"flies were just as attracted to zebras as they were to horses, indicating that stripes do not deter flies at a distance."', '"Once they get close to the zebras, however, they tend to fly past or bump into them." (Tim Caro)', 'Op "a horse farm in Great Britain that kept both zebras and horses".']],
      ['Kojima, Oishi, Matsubara e.a., "Cows painted with zebra-like striping can avoid biting fly attack", PLOS ONE 14(10): e0223447 (3 okt 2019); correctie PLOS ONE 15(3): e0231183 (26 mrt 2020)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0223447',
      ['Zes Japanse zwarte koeien in Nagakute (Japan), 2017 en 2018; de strepen waren tijdelijk geschilderd.',
        '"The total numbers of biting flies on legs, body, and the sum of legs and body for B&W cows were almost half those on CONT and B cows".',
        'De correctie (2020) verandert alleen waarden van kopschudden en oorslaan in tabel 1 en dier-nummers in de ruwe data, niet de vliegentelling.']]],
    niet: '- Niet gezegd: dat strepen zeker niet koelen (de toets van 2014 vond geen steun, maar er zijn ook studies die een verband met temperatuur vinden; daarom alleen "scientists tested five ideas"), hoe de strepen de vliegen precies in de war brengen (nog niet bekend), een exact percentage voor de zebra\'s ("one-quarter" staat niet in de studie), dat zebra\'s een zwarte huid hebben (alleen bekend voor de Grévyzebra). Zebra, paard, koe, vliegen, kaartjes, loep, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'savanne', duur: 1.0, stem: 'Why do zebras have stripes?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.7], [0.5, 'whoosh', 0.4]],
      teken: h => haak(h) + h.kin('Why *stripes*?', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'savanne', duur: 1.0, stem: 'To make flies crash!', bron: C19, bronStart: 'crash', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['crash'] }, geluid: [[0.05, 'whoosh', 0.5], ['crash', 'boem', 0.7], ['crash', 'pop', 0.5]],
      teken: h => crash(h) + h.kin('Flies *crash*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'savanne', shot: 'dichtbij', duur: 1.0, stem: 'Not to hide from lions?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Not for *lions*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'savanne', duur: 1.0, stem: 'Scientists tested five ideas.', in: 'zweep', bron: C14, bronStart: 'five', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.25, 'tik', 0.45], [0.45, 'tik', 0.45], [0.65, 'tik', 0.45], [0.85, 'tik', 0.45], [1.05, 'pop', 0.5]],
      teken: h => ideeen(h) + h.kin('Five *ideas*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'savanne', duur: 1.0, stem: 'Only flies fit: where flies bite most, zebras have the most stripes.', bron: C14, bronStart: 'only', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['only', 'klap', 0.45], ['fit', 'stijg', 0.45], ['stripes', 'pop', 0.5]],
      teken: h => afvallen(h) + h.kin('Only *flies*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'savanne', duur: 1.0, stem: "Their hair is so short, a fly's mouthparts reach right through.", in: 'zweep', bron: C14, bronStart: 'hair', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [['short', 'tik', 0.5], ['through', 'pop', 0.55]],
      teken: h => haar(h) + h.kin('Short *hair*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'savanne', shot: 'dichtbij', duur: 1.0, stem: 'So how do stripes stop them?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('But *how*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'boerderij', duur: 1.0, stem: 'On a farm in England, flies flew at zebras as often as at horses.', in: 'zweep', bron: C19, bronStart: 'farm', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [['zebras', 'tik', 0.4], ['horses', 'tik', 0.4], ['often', 'pop', 0.45]],
      teken: h => gelijk(h) + h.kin('Same *flies*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'boerderij', duur: 1.0, stem: "But near stripes they didn't slow down. They bumped in, and fewer landed!", bron: C19, bronStart: 'slow', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['bumped'] }, geluid: [['slow', 'whoosh', 0.45], ['bumped', 'boem', 0.6], ['fewer', 'pop', 0.5]],
      teken: h => landen(h) + h.kin('*Bonk*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'boerderij', duur: 1.0, stem: 'Horses in striped coats got far fewer. Striped cows? About half!', in: 'zweep', bron: K19, bronStart: 'cows', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [['coats', 'tik', 0.45], ['cows', 'pop', 0.5], ['half', 'stijg', 0.5]],
      teken: h => proeven(h) + h.kin('Half the *flies*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'savanne', duur: 1.0, stem: 'Not for lions. Stripes make flies crash!', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: C19, bronStart: 'stripes', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [['lions', 'klap', 0.4], ['crash', 'boem', 0.6], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Flies *crash*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
};
