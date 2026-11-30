// YS56 — Why is a baker's dozen 13?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Werkwijze zoals YS54 en YS55: animatie per stap, decors die bij het onderwerp passen (nieuw: bakkerij en markt), tekeningen
// in de stijl van het duo. Plan en haak A ("de schandpaal"): Andries ma 30 nov 2026 ±11:18.
// Bronnen (uitgezocht ma 30 nov 2026): Fordham University, Internet Medieval Sourcebook, "Assize of Bread and Beer"
// (uit The Statutes of the Realm, vol. I); David Wilton, Wordorigins.org, "baker's dozen" (12 mei 2020).
// Niet gezegd: dat het zeker zo komt (Wordorigins: "we don't know for sure, but we do have a pretty good guess"; daarom
// "probably"), een jaartal of koning voor de wet, de koopman-legende uit Nieuw-Amsterdam, en "14 broden".
const FO = 'Fordham University';
const WO = 'Wordorigins';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8', PAARS = '#7A5CC9';
const VLAK = '#FBF7EC', WARM = '#F08A3C', MESSING = '#C9962E';
const HUID = '#F4C9A8', HUIDD = '#E2A787', GRIJS = '#6E7179';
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
const meng = (a, b, p) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - p) + parseInt(b.slice(i, i + 2), 16) * p).toString(16).padStart(2, '0')).join('');
const f1 = x => (+x).toFixed(1);
let nr = 0; const uid = p => p + (++nr);
// ---------------------------------------------------------------- tekenstijl van het duo
// Zoals YS55 ronde 3 (Andries zo 29 nov 2026: "Tekeningen nog niet goed"): alles in de stijl van het Vraagteken en Peertje:
// dikke inktrand, schaduwsikkel, witte glans, ogen met twee lichtpuntjes, blosjes, zachte pluizige randen.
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
// Zachte pluizige rand: bolletjes rond een ellips (a = hoe ver ze uitsteken, n = aantal)
const pluisD = (cx, cy, rx, ry, a, n = 24, rot = 0) => { let d = '';
  for (let i = 0; i <= n; i++) { const t = rot + i * 2 * Math.PI / n, x = cx + Math.cos(t) * rx, y = cy + Math.sin(t) * ry;
    if (!i) { d = `M ${f1(x)} ${f1(y)}`; continue; }
    const tm = rot + (i - 0.5) * 2 * Math.PI / n, qx = cx + Math.cos(tm) * (rx + a * 2), qy = cy + Math.sin(tm) * (ry + a * 2);
    d += ` Q ${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`; }
  return d + ' Z'; };
// Verbaasde streepjes boven een kop, zoals bij het duo
const schrikStreepjes = (x, y, op = 1) => [[-62, -16, -80, -38], [0, -30, 0, -58], [62, -16, 80, -38]].map(([a, b, c, d]) =>
  `<path d="M ${x + a} ${y + b} L ${x + c} ${y + d}" stroke="${ROOD}" stroke-width="10" stroke-linecap="round" stroke-opacity="${op}"/>`).join('');

// ---------------------------------------------------------------- brood, weegschaal, schandpaal, tarwezak, munt, mand
const KORST = '#D9953F', KORSTD = '#B06A22', KERF = '#8A5418', HOUT = '#A8743F';
// Een brood; gezicht 0..1: het dertiende brood kijkt blij
function brood(x, y, s = 1, gezicht = 0) {
  const d = 'M -78 6 C -80 -34 -40 -50 0 -50 C 40 -50 80 -34 78 6 C 76 34 40 40 0 40 C -40 40 -76 34 -78 6 Z';
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})">` + duoCel(d, KORST, KORSTD, 8, 10, 14);
  g += [-34, 0, 34].map(dx => `<path d="M ${dx - 14} -26 Q ${dx} -40 ${dx + 14} -22" fill="none" stroke="${KERF}" stroke-width="7" stroke-linecap="round"/>`).join('');
  g += glans('M -56 -20 Q -44 -38 -20 -42', 7, 0.6);
  if (gezicht > 0.01) g += `<g opacity="${klem(gezicht).toFixed(3)}">` + oog(-20, 8, 12, [0.1, 0], 0) + oog(20, 8, 12, [0.1, 0], 0) + wangen(0, 24, 38, 10)
    + `<path d="M -10 24 Q 0 34 10 24" fill="none" stroke="${I}" stroke-width="4.5" stroke-linecap="round"/></g>`;
  return g + `</g>`;
}
// Weegschaal; kantel in graden (positief = rechts omlaag); links/rechts = inhoud van de schalen
function weegschaal(x, y, s = 1, kantel = 0, links = '', rechts = '') {
  const a = kantel * Math.PI / 180, L = 170, lx = -L * Math.cos(a), ly = -L * Math.sin(a), rx = L * Math.cos(a), ry = L * Math.sin(a);
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})">`;
  g += `<path d="M -90 200 L 90 200 L 60 170 L -60 170 Z" fill="#8A5A34" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`;
  g += `<rect x="-12" y="-10" width="24" height="185" fill="${MESSING}" stroke="${I}" stroke-width="7"/>`;
  g += `<path d="M ${f1(lx)} ${f1(ly)} L ${f1(rx)} ${f1(ry)}" stroke="${I}" stroke-width="22" stroke-linecap="round"/><path d="M ${f1(lx)} ${f1(ly)} L ${f1(rx)} ${f1(ry)}" stroke="${MESSING}" stroke-width="10" stroke-linecap="round"/>`;
  g += `<circle cx="0" cy="0" r="16" fill="${MESSING}" stroke="${I}" stroke-width="6"/>`;
  for (const [px, py, inh] of [[lx, ly, links], [rx, ry, rechts]]) {
    g += `<path d="M ${f1(px)} ${f1(py)} L ${f1(px - 60)} ${f1(py + 90)} M ${f1(px)} ${f1(py)} L ${f1(px + 60)} ${f1(py + 90)}" stroke="${I}" stroke-width="4"/>`;
    g += `<g transform="translate(${f1(px)} ${f1(py + 90)})">${inh}</g>`;
    g += `<path d="M ${f1(px - 82)} ${f1(py + 90)} L ${f1(px + 82)} ${f1(py + 90)} Q ${f1(px)} ${f1(py + 142)} ${f1(px - 82)} ${f1(py + 90)} Z" fill="${MESSING}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`;
  }
  return g + `</g>`;
}
const gewicht = (k = 1) => `<g transform="scale(${k})"><path d="M -38 0 L 38 0 L 28 -58 L -28 -58 Z" fill="#7A7E88" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M -12 -58 Q 0 -82 12 -58" fill="none" stroke="${I}" stroke-width="7"/>${glans('M -18 -46 L -22 -12', 5, 0.5)}</g>`;
// Schandpaal met een getekende bakker (verzonnen figuur); schaam 0..1 = grote ogen en zweetdruppel
function schandpaal(x, y, s = 1, schaam = 1) {
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})">`;
  // de bakker staat achter de paal: jas, benen en schoenen, daarna de paal ervoor
  g += [-36, 36].map(lx => `<path d="M ${lx} 230 L ${lx} 330" stroke="${I}" stroke-width="30" stroke-linecap="round"/><path d="M ${lx} 230 L ${lx} 326" stroke="#4A4F5C" stroke-width="18" stroke-linecap="round"/><ellipse cx="${lx + (lx < 0 ? -10 : 10)}" cy="338" rx="26" ry="13" fill="${I}"/>`).join('');
  g += duoCel('M -96 250 Q -104 110 0 100 Q 104 110 96 250 Z', '#FBF6EA', '#DDD4C2', 8, 10, 14);
  g += `<path d="M -40 120 L -40 240 M 40 120 L 40 240" stroke="#DDD4C2" stroke-width="6"/>`;
  g += `<rect x="-22" y="-40" width="44" height="400" fill="#8A5A34" stroke="${I}" stroke-width="8"/>` + glans('M -10 40 L -10 300', 5, 0.35);
  g += `<path d="M -120 360 L 120 360 L 86 326 L -86 326 Z" fill="#6E4627" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`;
  g += `<rect x="-210" y="-36" width="420" height="72" rx="8" fill="${HOUT}" stroke="${I}" stroke-width="8"/><path d="M -210 0 L 210 0" stroke="${I}" stroke-width="5"/>`;
  g += glans('M -190 -22 L -60 -22', 6, 0.4) + `<circle cx="-194" cy="-18" r="6" fill="${I}"/><circle cx="194" cy="-18" r="6" fill="${I}"/>`;
  g += `<rect x="-24" y="-44" width="48" height="44" fill="${HUID}" stroke="${I}" stroke-width="6"/>`;
  g += duoCel(ellD(0, -96, 66, 60), HUID, HUIDD, 6, 8, 14);
  g += duoCel(pluisD(0, -180, 58, 32, 9, 10), '#FFFFFF', '#E2DDD2', 6, 8, 14) + `<rect x="-50" y="-166" width="100" height="26" rx="6" fill="#FFFFFF" stroke="${I}" stroke-width="7"/>`;
  g += oog(-24, -100, 16, [0, 0.2], schaam) + oog(24, -100, 16, [0, 0.2], schaam);
  g += `<path d="M -42 -128 Q -26 -136 -10 -124 M 42 -128 Q 26 -136 10 -124" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
  g += wangen(0, -74, 44, 13);
  g += `<path d="M -34 -66 Q -16 -80 0 -68 Q 16 -80 34 -66 Q 16 -56 0 -62 Q -16 -56 -34 -66 Z" fill="#6E4627" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`;
  g += `<ellipse cx="0" cy="-48" rx="9" ry="${f1(6 + 4 * schaam)}" fill="${I}"/>`;
  if (schaam > 0.3) g += `<path d="M 66 -140 Q 54 -118 66 -110 Q 78 -118 66 -140 Z" fill="#8FD3F2" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`;
  g += [-140, 140].map(hx => `<circle cx="${hx}" cy="0" r="24" fill="${HUID}" stroke="${I}" stroke-width="6"/><path d="M ${hx - 10} -12 L ${hx - 10} 4 M ${hx} -14 L ${hx} 4 M ${hx + 10} -12 L ${hx + 10} 4" stroke="${HUIDD}" stroke-width="4" stroke-linecap="round"/>`).join('');
  return g + `</g>`;
}
// Zak tarwe; prijs 0..1 = de prijspijl groeit omhoog
function tarwezak(x, y, s = 1, prijs = 0) {
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})">`;
  g += [-26, 0, 26].map((dx, i) => `<path d="M ${dx} -60 L ${dx + (i - 1) * 10} -130" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M ${dx} -60 L ${dx + (i - 1) * 10} -130" stroke="#C9962E" stroke-width="5" stroke-linecap="round"/>`
    + `<ellipse cx="${dx + (i - 1) * 12}" cy="-142" rx="13" ry="30" fill="#E2B84A" stroke="${I}" stroke-width="5" transform="rotate(${(i - 1) * 10} ${dx + (i - 1) * 12} -142)"/>`).join('');
  g += duoCel('M -84 96 Q -100 -26 -52 -66 L 52 -66 Q 100 -26 84 96 Z', '#EDE2C8', '#CDBE9C', 8, 10, 14);
  g += `<path d="M -52 -66 Q 0 -92 52 -66" fill="none" stroke="${I}" stroke-width="8"/>` + label(0, 34, 'WHEAT', '#8A5418', 1, 30) + glans('M -64 -20 Q -66 20 -58 60', 8, 0.5);
  if (prijs > 0.01) { const top = 70 - 190 * prijs;
    g += `<path d="M 140 70 L 140 ${f1(top + 20)}" stroke="${I}" stroke-width="26" stroke-linecap="round"/><path d="M 140 70 L 140 ${f1(top + 20)}" stroke="${ROOD}" stroke-width="14" stroke-linecap="round"/>`
      + `<path d="M 110 ${f1(top + 30)} L 140 ${f1(top - 10)} L 170 ${f1(top + 30)} Z" fill="${ROOD}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`; }
  return g + `</g>`;
}
const munt = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})">${duoCel(ellD(0, 0, 36, 36), '#F2C230', '#C9962E', 4, 5, 12)}`
  + `<circle cx="0" cy="0" r="23" fill="none" stroke="#B0821F" stroke-width="4"/>${glans('M -20 -14 Q -12 -26 2 -28', 5, 0.7)}</g>`;
// Mand met broden; extra 0..1 = het dertiende brood komt eruit
function mand(x, y, s = 1, extra = 0, gezicht = 0) {
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})">`;
  const plek = [[-120, -46], [-60, -58], [0, -62], [60, -58], [120, -46], [-150, -18], [-90, -26], [-30, -30], [30, -30], [90, -26], [150, -18], [0, -4]];
  g += plek.map(([px, py]) => brood(px, py, 0.62)).join('');
  g += brood(0, -40 - 170 * extra, 0.75 + 0.15 * extra, gezicht);
  g += duoCel('M -200 -10 L 200 -10 L 160 150 L -160 150 Z', '#C08A4E', '#9C6A34', 8, 10, 14);
  for (let i = 0; i < 4; i++) g += `<path d="M ${-190 + i * 8} ${20 + i * 34} L ${190 - i * 8} ${20 + i * 34}" stroke="#8A5A28" stroke-width="6"/>`;
  for (let i = -4; i <= 4; i++) g += `<path d="M ${i * 44} -10 L ${i * 36} 150" stroke="#8A5A28" stroke-width="5"/>`;
  g += `<path d="M -210 -10 L 210 -10" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M -210 -10 L 210 -10" stroke="#D9A866" stroke-width="8" stroke-linecap="round"/>`;
  return g + `</g>`;
}
const glinster = (x, y, r = 16) => `<path d="M ${x} ${y - r} Q ${x + 2} ${y - 2} ${x + r} ${y} Q ${x + 2} ${y + 2} ${x} ${y + r} Q ${x - 2} ${y + 2} ${x - r} ${y} Q ${x - 2} ${y - 2} ${x} ${y - r} Z" fill="${GEEL}" stroke="${I}" stroke-width="4"/>`;

// ---------------------------------------------------------------- scènes
// 1 · haak: de bakker in de schandpaal, naast een weegschaal met een te licht brood
const haak = h => { const k = 14 * h.zacht(klem((h.t - 0.3) / 0.6));
  return sch(250, 770, pop(h, 0.05, 0.3), weegschaal(250, 770, 0.8, k, brood(0, -26, 0.55), gewicht(0.9)))
    + sch(700, 820, pop(h, h.op('pillory', 1.2), 0.32), schandpaal(700, 820, 0.95, 1))
    + tag(200, 655, 'TOO LIGHT!', ROOD, zicht(h, h.op('light', 3.2)), 34); };
// 3 · de wet: tarwe duurder, zelfde prijs, het brood wordt lichter
const wet = h => { const p = h.zacht(klem((h.t - h.op('wheat', 2.4)) / 0.7)), l = h.zacht(klem((h.t - h.op('lighter', 3.6)) / 0.7));
  return sch(330, 860, pop(h, 0, 0.3), tarwezak(330, 860, 1.0, p)) + tag(330, 650, 'WHEAT PRICE UP', ROOD, zicht(h, h.op('wheat', 2.4)), 30)
    + sch(760, 860, pop(h, 0.1, 0.3), brood(760, 860, 1.5 - 0.55 * l))
    + tag(760, 700, 'SAME PRICE', I, zicht(h, h.op('price', 1.0)), 32) + tag(760, 1000, 'LIGHTER LOAF', KORSTD, l.toFixed(3), 32); };
// 4 · boete, en daarna de schandpaal
const straf = h => { const k = 14 * h.zacht(klem((h.t - 0.2) / 0.5)), f = pop(h, h.op('fine', 1.2)), sp = pop(h, h.op('pillory', 2.6), 0.32);
  return sch(300, 790, pop(h, 0, 0.3), weegschaal(300, 790, 0.88, k, brood(0, -26, 0.55), gewicht(0.9)))
    + (f > 0 ? sch(320, 650, f, munt(250, 650, 1.1) + tag(370, 662, 'FINE', ROOD, 1, 30)) : '')
    + (sp > 0 ? sch(790, 850, sp, schandpaal(790, 850, 0.72, 1)) : ''); };
// 6 · twaalf broden tellen, dan het dertiende erbij
const tellen = h => { const d = h.op('thirteenth', 2.6), z = pop(h, d, 0.35); let s = '';
  for (let i = 0; i < 12; i++) { const c = i % 4, r = Math.floor(i / 4), q = pop(h, 0.15 + i * 0.13, 0.22); if (q <= 0) continue;
    const x = 285 + c * 170, y = 664 + r * 104; s += sch(x, y, q, brood(x, y, 0.78) + label(x, y - 44, String(i + 1), I, '1', 26)); }
  if (z > 0) s += `<circle cx="560" cy="985" r="${f1(70 + 10 * Math.sin(h.t * 6))}" fill="${GEEL}" fill-opacity="0.3"/>` + sch(560, 985, z, brood(560, 985, 0.95, 1) + label(560, 925, '13', ROOD, '1', 34));
  return s + tag(820, 985, '+1 = SAFE', ROOD, zicht(h, h.op('safe', 4.2)), 30); };
// 7 · wie het brood doorverkocht, verdiende aan dat extra brood
const winst = h => { const e = h.zacht(klem((h.t - h.op('extra', 2.4)) / 0.6)), w = pop(h, h.op('profit', 2.0));
  return sch(540, 940, pop(h, 0, 0.3), mand(540, 940, 1.15, e, e))
    + (w > 0 ? sch(700, 700, w, munt(700, 700, 1.0) + glinster(660, 650) + glinster(750, 740, 12)) : '')
    + tag(540, 650, 'PROFIT', GROEN, zicht(h, h.op('profit', 2.0)), 32); };
// 8 · slot: het dertiende brood als verzekering
const slot = h => { const q = pop(h, 0, 0.3), v = pop(h, h.op('insurance', 1.6));
  return sch(540, 960, q, mand(540, 960, 1.05, 1, 1))
    + (v > 0 ? sch(800, 760, v, `<path d="M 800 690 L 860 712 L 856 790 Q 840 840 800 860 Q 760 840 744 790 L 740 712 Z" fill="${GROEN}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><path d="M 772 770 L 794 794 L 832 748" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`) : '')
    + tag(540, 650, 'IN PRINT SINCE 1596', GRIJS, zicht(h, 0.3), 28); };

module.exports = {
  code: 'YS56',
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
  map: '2026-12-09-YS56-bakkersdozijn',
  nummer: 'No. 56',
  onderwerp: "BAKER'S DOZEN",
  pakket: {
    dag: 'woensdag 9 december 2026', tijd: '20:00',
    gelezen: 'ma 30 nov 2026',
    titel: "Why is a baker's dozen 13?",
    intro: "In medieval England, the law fixed the price of a loaf, and the weight changed with the price of wheat. Bakers who sold bread that was too light were fined, and repeat offenders could end up in the pillory. So bakers probably added a thirteenth loaf to every dozen, just to be safe, and people who resold the bread made their profit on that extra loaf. Nobody knows for sure, but it is a pretty good guess.",
    feiten: ['The medieval Assize of Bread set the weight of a loaf by the price of wheat: "When a Quarter of Wheat is sold for 12d., then Wastel Bread of a farthing shall weigh £6 and 16s." (Statutes of the Realm, via Fordham University)',
      'Bakers whose bread was short in weight were fined, and repeat offenders faced "the Judgment of the Body, that is to say, the Pillory." (Statutes of the Realm, via Fordham University)',
      'On the origin of the phrase: "The short answer is that we don\'t know for sure, but we do have a pretty good guess." The extra loaf avoided short weight and let the resellers make a profit. (Wordorigins, 2020)',
      'The phrase baker\'s dozen first appears in print in 1596, in a pamphlet by Thomas Nashe. (Wordorigins, 2020)'],
    bronnen: [['"Assize of Bread and Beer" (from The Statutes of the Realm, vol. I), Internet Medieval Sourcebook, Fordham University', 'https://sourcebooks.web.fordham.edu/source/breadbeer.asp'],
      ['David Wilton, "baker\'s dozen", Wordorigins.org (May 12, 2020)', 'https://www.wordorigins.org/big-list-entries/bakers-dozen']],
    hashtags: "#Shorts #bakersdozen #history #everydaythings",
    tags: "baker's dozen, why is a baker's dozen 13, bakers dozen meaning, assize of bread, medieval bakers, pillory, bread history, word origins, history, everyday things, why things are the way they are, shorts",
    md: [['"Assize of Bread and Beer", Internet Medieval Sourcebook, Fordham University (uit A. Luders e.a., The Statutes of the Realm, vol. I, 1810–1828, p. 199–200)', 'https://sourcebooks.web.fordham.edu/source/breadbeer.asp',
      ['Het gewicht van het brood hangt af van de tarweprijs: "When a Quarter of Wheat is sold for 12d., then Wastel Bread of a farthing shall weigh £6 and 16s."',
        'Een bakker met te licht brood krijgt een boete ("amerced") voor de eerste overtredingen, "according to the Quantity of their offence".',
        'Bij herhaling: "the Judgment of the Body, that is to say, the Pillory."',
        'De inleiding: de broodwetten werden "First issued in various forms during the reign of Henry II, with variations in form and issuance dates down to that of Edward II".']],
      ['David Wilton, "baker\'s dozen", Wordorigins.org (12 mei 2020)', 'https://www.wordorigins.org/big-list-entries/bakers-dozen',
      ['"The short answer is that we don\'t know for sure, but we do have a pretty good guess."',
        'De wetten "strictly regulated the price and weight of loaves of bread" en straften bakkers die klanten tekort deden.',
        'Het extra brood voorkwam te licht brood, en omdat de prijs niet omhoog mocht, liet het de doorverkopers ("hucksters") winst maken.',
        'Eerste vindplaats van de uitdrukking: Thomas Nashe, "Haue with You to Saffron-Walden" (1596).',
        '"there is no record that connects the phrase to the older laws" — daarom zegt de video "probably".']]],
    niet: '- Niet gezegd: dat het zeker zo is (de bron noemt het een goede gok; daarom "probably"), een jaartal of koning voor de wet (de wetten liepen van Henry II tot Edward II), "inspecteurs", het verhaal van de bakker in Nieuw-Amsterdam, en "soms 14 broden". Bakker, schandpaal, broden, weegschaal, tarwezak, mand, decors en figuren zijn eigen tekenwerk; de bakker is een verzonnen figuur.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'markt', duur: 3.6, stem: 'In medieval England, a baker could end up in the pillory for a loaf that was too light!', stemStart: 0.05, bron: FO, bronStart: 'pillory', bronY: 1128, camera: { zoom: [1, 1.05], stoot: [0.15] },
      geluid: [[0.12, 'klap'], [0.12, 'boem', 0.7], ['pillory', 'klap', 0.55], ['light', 'pop', 0.5]],
      teken: h => haak(h) + h.kin('The *pillory*!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'markt', shot: 'dichtbij', duur: 1.0, stem: "Wait, is that why a baker's dozen is thirteen?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*13*, not 12?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bakkerij', duur: 1.0, stem: 'Back then, the law fixed the price of a loaf. When wheat got pricier, the loaf just got lighter.', in: 'zweep', bron: FO, bronStart: 'law', camera: { zoom: [1, 1.05] },
      geluid: [['price', 'tik', 0.5], ['wheat', 'stijg', 0.45], ['lighter', 'whoosh', 0.4]],
      teken: h => wet(h) + h.kin('Same price, *lighter* loaf.', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'markt', duur: 1.0, stem: 'Too light? The baker paid a fine. Kept doing it? The pillory!', in: 'zweep', bron: FO, bronStart: 'fine', camera: { zoom: [1.02, 1.05] },
      geluid: [['fine', 'pop', 0.55], ['pillory', 'klap', 0.6]],
      teken: h => straf(h) + h.kin('Fine, then *pillory*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'bakkerij', shot: 'dichtbij', duur: 1.0, stem: 'But no two loaves weigh exactly the same!', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Every loaf is *different*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bakkerij', duur: 1.0, stem: 'Exactly. So bakers probably added a thirteenth loaf to every dozen, just to be safe.', in: 'zweep', bron: WO, bronStart: 'probably', bronY: 1128, camera: { zoom: [1, 1.04] },
      geluid: [[0.2, 'tik', 0.35], [0.6, 'tik', 0.35], [1.0, 'tik', 0.35], ['thirteenth', 'pop', 0.6], ['safe', 'stijg', 0.45]],
      teken: h => tellen(h) + h.kin('Twelve plus *one*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'markt', duur: 1.0, stem: 'And people who resold the bread made their profit on that extra loaf.', in: 'zweep', bron: WO, bronStart: 'resold', bronY: 1128, camera: { zoom: [1.02, 1.05] },
      geluid: [['profit', 'pop', 0.55], ['extra', 'stijg', 0.45]],
      teken: h => winst(h) + h.kin('Extra loaf, *profit*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'bakkerij', duur: 1.0, stem: "So a baker's dozen? Probably the baker's insurance!", in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: WO, bronStart: 'dozen', bronY: 1128, camera: { zoom: [1.03, 1.0] },
      geluid: [['insurance', 'stijg', 0.5], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin("Baker's *insurance*!", { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
  ],
};
