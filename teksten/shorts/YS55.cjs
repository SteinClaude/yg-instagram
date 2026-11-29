// YS55 — Why do we get goosebumps?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Proefversie 2 (Andries zo 29 nov 2026 ±19:26 op proefversie 1: "Haak sterker,Uitleg duidelijker,Meer in het decor,
// Tekeningen mooier"; ±19:30 "C, verrassend feit" en "Goed, maak proefversie 2"): opening met een verrassend feit en een
// grote loep op de huid; alles speelt in het winterdecor; de uitleg in drie genummerde stappen in de loep; arm, kat,
// muis en thermometer opnieuw getekend met schaduw en glans; het slot loopt terug naar de opening.
// Bronnen (uitgezocht zo 29 nov 2026): NIH Research Matters, "What goosebumps are for" (28 jul 2020); Harvard Gazette,
// "Getting to the bottom of goosebumps" (20 jul 2020); Scientific American, "Why do humans get 'goosebumps' …" (2003).
// Niet gezegd: "nutteloos" (het onderzoek van 2020 spreekt dat tegen), "adrenaline" (de bronnen van 2020 spreken van
// zenuwen), "kippenvel houdt ons warm", "kippenvel laat ons haar groeien" (alleen bij muizen gezien).
const NIH = 'NIH';
const HG = 'Harvard Gazette';
const SA = 'Scientific American';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8', PAARS = '#7A5CC9';
const VLAK = '#FBF7EC', WARM = '#F08A3C', MESSING = '#C9962E';
const HUID = '#F4C9A8', HUIDD = '#E2A787', OPP = '#F0B996', DERM = '#F7D7C4', HAAR = '#3B2A22';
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
// Celschaduw zoals bij het duo: vorm in de schaduwkleur, daarover de basiskleur iets naar linksboven geschoven, omtrek in inkt.
const cel = (d, basis, diep, dx = 10, dy = 12, lijn = 7) => { const id = uid('cl');
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${diep}"/><g clip-path="url(#${id})"><path d="${d}" fill="${basis}" transform="translate(${-dx} ${-dy})"/></g>`
    + `<path d="${d}" fill="none" stroke="${I}" stroke-width="${lijn}" stroke-linejoin="round"/>`; };
const ellD = (cx, cy, rx, ry) => `M ${f1(cx - rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
// Pluizige omtrek: ellips met n punten die uitsteken (a = hoe ver)
const pluisD = (cx, cy, rx, ry, a, n = 40, rot = 0) => { let d = ''; for (let i = 0; i <= 2 * n; i++) { const t = i * Math.PI / n + rot, e = i % 2 ? 1 : 0;
  const x = cx + Math.cos(t) * (rx + e * a), y = cy + Math.sin(t) * (ry + e * a); d += (i ? ' L ' : 'M ') + f1(x) + ' ' + f1(y); } return d + ' Z'; };

// ---------------------------------------------------------------- de loep met de doorsnede van de huid
const OPP_Y = -40;   // huidoppervlak in de loep (loepcoördinaten, middelpunt = 0,0, straal 245)
// Follikel en spiertje (onder de huid) en de haarschacht (erboven) van één haar; k 0..1 = rechtop
function haarDelen(hx, sc, k) {
  const ang = -38 * (1 - k) * Math.PI / 180, ry = OPP_Y + 190 * sc, Lf = 190 * sc, Lh = 150 * sc;
  const rot = (x, y) => [hx + x * Math.cos(ang) - y * Math.sin(ang), ry + x * Math.sin(ang) + y * Math.cos(ang)];
  const P = pts => pts.map(([x, y], i) => { const [a, b] = rot(x, y); return (i ? 'L ' : 'M ') + f1(a) + ' ' + f1(b); }).join(' ') + ' Z';
  const zak = P([[-14 * sc, 0], [-9 * sc, -Lf], [9 * sc, -Lf], [14 * sc, 0]]);
  const [bx, by] = rot(0, 0), [tx, ty] = rot(0, -Lf - Lh), [sx, sy] = rot(0, -6);
  const [ax, ay] = rot(11 * sc, -0.45 * Lf), bxm = hx + 112 * sc, bym = OPP_Y + 32, mx = (ax + bxm) / 2, my = (ay + bym) / 2;
  const len = Math.hypot(bxm - ax, bym - ay), nx = -(bym - ay) / len, ny = (bxm - ax) / len, w = (13 + 11 * k) * sc;
  const spier = `M ${f1(ax)} ${f1(ay)} Q ${f1(mx + nx * w)} ${f1(my + ny * w)} ${f1(bxm)} ${f1(bym)} Q ${f1(mx - nx * w)} ${f1(my - ny * w)} ${f1(ax)} ${f1(ay)} Z`;
  const streep = [-0.25, 0, 0.25].map(f => { const cx = mx + (bxm - ax) * f, cy = my + (bym - ay) * f, ww = w * 0.7 * (1 - Math.abs(f));
    return `<path d="M ${f1(cx + nx * ww)} ${f1(cy + ny * ww)} L ${f1(cx - nx * ww)} ${f1(cy - ny * ww)}" stroke="#8E2A22" stroke-width="${f1(2.5 * sc)}" stroke-opacity="0.7"/>`; }).join('');
  return {
    onder: `<path d="${zak}" fill="#E9B497" stroke="#9A5B45" stroke-width="${f1(3 * sc)}" stroke-linejoin="round"/><circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(20 * sc)}" fill="#DE9C7C" stroke="#9A5B45" stroke-width="${f1(3 * sc)}"/>`
      + `<path d="${spier}" fill="${meng('#C8473A', '#EE5440', k)}" stroke="#8E2A22" stroke-width="${f1(3 * sc)}" stroke-linejoin="round"/>${streep}`,
    schacht: `<path d="M ${f1(sx)} ${f1(sy)} L ${f1(tx)} ${f1(ty)}" stroke="${HAAR}" stroke-width="${f1(9 * sc)}" stroke-linecap="round"/>`
      + `<path d="M ${f1(sx + (tx - sx) * 0.55)} ${f1(sy + (ty - sy) * 0.55)} L ${f1(sx + (tx - sx) * 0.92)} ${f1(sy + (ty - sy) * 0.92)}" stroke="#8A6A56" stroke-width="${f1(3 * sc)}" stroke-linecap="round"/>`,
    spierMidden: [mx, my], top: [tx, ty], punt: [sx + (tx - sx) * 0.8, sy + (ty - sy) * 0.8],
  };
}
// o: k (middelste haar 0..1 rechtop), ks (zijharen), zenuw (0..1 zichtbaar), u (signaal 0..1, <0 = geen), gloed (spiertje licht op),
//    lab: { hair, muscle, nerve, bump } (0..1), stap (0 = geen), t (voor de sneeuw)
function loep(cx, cy, R, o = {}) {
  const { k = 0, ks = k, zenuw = 0, u = -1, gloed = 0, lab = {}, stap = 0, t = 0 } = o, f = R / 245, r = 245;
  const haren = [[-165, 0.62, ks], [0, 1, k], [165, 0.62, ks]];
  const opp = x => OPP_Y - haren.reduce((s, [hx, sc, kk]) => s + 34 * sc * kk * Math.exp(-(((x - hx) / (55 * sc)) ** 2)), 0);
  let lijn = '', lijnOnder = '';
  for (let x = -r - 10; x <= r + 10; x += 8) lijn += (lijn ? ' L ' : 'M ') + x + ' ' + f1(opp(x));
  for (let x = r + 10; x >= -r - 10; x -= 8) lijnOnder += ' L ' + x + ' ' + f1(opp(x) + 30);
  const delen = haren.map(([hx, sc, kk]) => haarDelen(hx, sc, kk)), id = uid('lp');
  let s = `<g transform="translate(${cx} ${cy}) scale(${f.toFixed(4)})">`;
  // steel en schaduw van de loep
  s += `<circle cx="12" cy="16" r="${r + 16}" fill="${I}" fill-opacity="0.16"/>`;
  s += `<path d="M 170 170 L 262 262" stroke="${I}" stroke-width="58" stroke-linecap="round"/><path d="M 172 172 L 258 258" stroke="#6B3E26" stroke-width="40" stroke-linecap="round"/><path d="M 186 180 L 246 240" stroke="#9A6440" stroke-width="10" stroke-linecap="round"/>`;
  s += `<clipPath id="${id}"><circle cx="0" cy="0" r="${r - 6}"/></clipPath><g clip-path="url(#${id})">`;
  s += `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="#E3EEF6"/>`;
  for (let i = 0; i < 14; i++) { const sx = ((i * 97 + t * 30 * (1 + (i % 3) * 0.3)) % (2 * r)) - r, sy = ((i * 53 + t * 55) % (r + OPP_Y + 40)) - r;
    s += `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${3 + (i % 3)}" fill="#FFFFFF"/>`; }
  s += `<path d="${lijn} L ${r + 10} ${r + 10} L ${-r - 10} ${r + 10} Z" fill="${DERM}"/>`;
  for (let i = 0; i < 26; i++) { const dx = ((i * 71) % 440) - 220, dy = 30 + ((i * 37) % 170); s += `<circle cx="${dx}" cy="${dy}" r="4" fill="#EDBFA8"/>`; }
  s += `<path d="M ${-r} 172 C -120 150 -60 200 20 176 S 150 160 ${r} 186" fill="none" stroke="#D9534F" stroke-width="7" stroke-opacity="0.55"/>`
    + `<path d="M ${-r} 196 C -100 214 -20 178 60 200 S 170 214 ${r} 204" fill="none" stroke="#5B7FC4" stroke-width="7" stroke-opacity="0.55"/>`;
  s += delen.map(d => d.onder).join('');
  // zenuw en signaal naar het spiertje van het middelste haar
  const [mx, my] = delen[1].spierMidden, z0 = [r + 20, 120], c1 = [180, 190], c2 = [130, 60];
  const bez = v => [0, 1].map(j => (1 - v) ** 3 * z0[j] + 3 * (1 - v) ** 2 * v * c1[j] + 3 * (1 - v) * v * v * c2[j] + v ** 3 * [mx, my][j]);
  if (zenuw > 0) {
    const zd = `M ${z0[0]} ${z0[1]} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${f1(mx)} ${f1(my)}`;
    s += `<path d="${zd}" fill="none" stroke="#4B3690" stroke-width="13" stroke-linecap="round" stroke-opacity="${zenuw.toFixed(3)}"/>`
      + `<path d="${zd}" fill="none" stroke="${PAARS}" stroke-width="7" stroke-linecap="round" stroke-opacity="${zenuw.toFixed(3)}"/>`;
    if (u >= 0 && u <= 1) { const [px, py] = bez(u);
      s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="26" fill="${GEEL}" fill-opacity="0.35"/><circle cx="${f1(px)}" cy="${f1(py)}" r="12" fill="${GEEL}" stroke="${I}" stroke-width="3"/>`
        + `<path d="M ${f1(px - 8)} ${f1(py - 22)} L ${f1(px + 4)} ${f1(py - 4)} L ${f1(px - 4)} ${f1(py)} L ${f1(px + 8)} ${f1(py + 20)}" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; }
  }
  if (gloed > 0.01) s += `<circle cx="${f1(mx)}" cy="${f1(my)}" r="${f1(40 + 14 * gloed)}" fill="${GEEL}" fill-opacity="${(0.32 * gloed).toFixed(3)}"/>`;
  // opperhuid (met bultjes) en daarover de haarschachten
  s += `<path d="${lijn}${lijnOnder} Z" fill="${OPP}"/><path d="${lijn}" fill="none" stroke="#B9785C" stroke-width="5"/>`;
  s += delen.map(d => d.schacht).join('');
  s += `<ellipse cx="-90" cy="-150" rx="120" ry="60" fill="#FFFFFF" fill-opacity="0.16" transform="rotate(-30 -90 -150)"/></g>`;
  // rand van de loep met glans
  s += `<circle cx="0" cy="0" r="${r}" fill="none" stroke="${I}" stroke-width="30"/><circle cx="0" cy="0" r="${r}" fill="none" stroke="${MESSING}" stroke-width="15"/>`
    + `<path d="M ${f1(-Math.cos(0.5) * r)} ${f1(-Math.sin(0.5) * r)} A ${r} ${r} 0 0 1 ${f1(-Math.sin(0.35) * r)} ${f1(-Math.cos(0.35) * r)}" fill="none" stroke="#FFE7A6" stroke-width="5" stroke-linecap="round"/>`;
  // labels in de loep
  const [hx, hy] = delen[1].punt;
  if (lab.hair) s += `<g opacity="${klem(lab.hair).toFixed(3)}">${pijl(-40, -164, f1(hx + 8), f1(hy - 6), I, 1, 5)}${tag(-40, -180, 'HAIR', HAAR, 1, 30)}</g>`;
  if (lab.muscle) s += `<g opacity="${klem(lab.muscle).toFixed(3)}">${pijl(30, 118, f1(mx + 4), f1(my + 14), ROOD, 1, 5)}${tag(30, 150, 'TINY MUSCLE', ROOD, 1, 28)}</g>`;
  if (lab.nerve) s += `<g opacity="${klem(lab.nerve).toFixed(3)}">${tag(150, 62, 'NERVE', PAARS, 1, 28)}</g>`;
  if (lab.bump) s += `<g opacity="${klem(lab.bump).toFixed(3)}">${pijl(84, -168, 36, OPP_Y - 40, ROOD, 1, 5)}${tag(90, -186, 'BUMP!', ROOD, 1, 32)}</g>`;
  if (stap) s += `<circle cx="${f1(-0.72 * r)}" cy="${f1(-0.72 * r)}" r="42" fill="${ROOD}" stroke="${I}" stroke-width="7"/>`
    + `<text x="${f1(-0.72 * r)}" y="${f1(-0.72 * r + 16)}" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="46" fill="#FFFFFF">${stap}</text>`;
  return s + `</g>`;
}

// ---------------------------------------------------------------- arm, kat, muis, thermometer
// Onderarm met hand; n = hoeveel bultjes (0..1), kh = haartjes rechtop (0..1)
const ARM = 'M -222 -56 C -268 -56 -268 56 -222 56 L 150 48 C 160 30 160 -30 150 -48 Z';
function arm(x, y, s = 1, n = 0, kh = 0) {
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += `<ellipse cx="0" cy="78" rx="250" ry="14" fill="${I}" fill-opacity="0.12"/>`;
  g += [[-34, 74], [-11, 84], [12, 80], [34, 66]].map(([fy, fl]) => `<rect x="200" y="${fy - 11}" width="${fl}" height="22" rx="11" fill="${HUID}" stroke="${I}" stroke-width="6"/>`).join('');   // vingers
  g += cel('M 140 -48 C 170 -58 214 -56 226 -40 C 238 -20 238 22 226 42 C 212 58 170 56 140 46 Z', HUID, HUIDD, 6, 9, 7);   // handpalm
  g += `<path d="M 176 -40 C 190 -76 222 -88 236 -72" fill="none" stroke="${I}" stroke-width="34" stroke-linecap="round"/><path d="M 176 -40 C 190 -76 222 -88 236 -72" fill="none" stroke="${HUID}" stroke-width="22" stroke-linecap="round"/>`;   // duim
    g += cel(ARM, HUID, HUIDD, 0, 16, 7);
  g += `<path d="M -200 -34 L 110 -30" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-opacity="0.45"/>`;
  for (let i = 0; i < 11; i++) { const bx = -190 + i * 31, a = (-12 - 78 * kh) * Math.PI / 180;
    g += `<path d="M ${bx} -52 L ${f1(bx + 30 * Math.cos(a))} ${f1(-52 + 30 * Math.sin(a))}" stroke="#5A4032" stroke-width="4" stroke-linecap="round"/>`; }
  for (let i = 0; i < 18; i++) { const q = klem((n - i / 18) * 6); if (q <= 0) continue;
    const bx = -190 + (i % 6) * 62 + (Math.floor(i / 6) % 2) * 30, by = -24 + Math.floor(i / 6) * 22, rr = 8.5 * q;
    g += `<circle cx="${bx}" cy="${by}" r="${f1(rr)}" fill="#EDB090" stroke="#B97A5E" stroke-width="2"/><circle cx="${f1(bx - 2.5 * q)}" cy="${f1(by - 3 * q)}" r="${f1(2.6 * q)}" fill="#FFFFFF" fill-opacity="0.85"/>`; }
  return g + `</g>`;
}
// Vachtarm: dezelfde arm onder een dikke vacht die afvalt (v 0 = vol, 1 = kaal)
function vachtArm(x, y, s, v) {
  let g = arm(0, 0, 1, 1, 0.2);
  const vacht = klem(1 - v * 1.6);
  if (vacht > 0.01) g += `<path d="${pluisD(-55, 0, 222, 70, 16, 46)}" fill="#8A5A32" fill-opacity="${vacht.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${vacht.toFixed(3)}" stroke-linejoin="round"/>`
    + `<path d="${pluisD(-60, -14, 190, 40, 8, 40)}" fill="#A8743F" fill-opacity="${(vacht * 0.8).toFixed(3)}"/>`;
  for (let i = 0; i < 90; i++) { const fx = -262 + ((i * 137.5) % 420), fy = -62 + ((i * 61.8) % 124), d = klem((v - (i % 12) / 24) * 2.2);
    const val = 170 * d * d, op = (1 - d) * (d > 0 ? 1 : vacht); if (op <= 0.01) continue; const a = ((i * 37) % 70 - 35) * Math.PI / 180;
    g += `<path d="M ${f1(fx)} ${f1(fy + val)} q ${f1(9 * Math.cos(a))} ${f1(9 + 5 * Math.sin(a))} ${f1(3 * Math.cos(a))} 20" fill="none" stroke="${i % 3 ? '#6E4426' : '#B07A44'}" stroke-width="7" stroke-linecap="round" stroke-opacity="${op.toFixed(3)}"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
// Kat, zittend, kijkt naar rechts; dik 0..1 = haren overeind (pluizig, rug bol), schrik 0..1 = grote ogen
function kat(x, y, s = 1, dik = 0, schrik = 0) {
  const BAS = '#62667A', DIEP = '#45485A', LICHT = '#8A8EA2', a = 3 + 24 * dik;
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += `<ellipse cx="0" cy="4" rx="${f1(130 + 30 * dik)}" ry="16" fill="${I}" fill-opacity="0.15"/>`;
  const sd = `M -60 -26 C -150 -10 ${f1(-190 - 10 * dik)} ${f1(-110 - 30 * dik)} ${f1(-130 + 10 * dik)} ${f1(-190 - 40 * dik)}`;
  g += `<path d="${sd}" fill="none" stroke="${I}" stroke-width="${f1(36 + 34 * dik)}" stroke-linecap="round"/><path d="${sd}" fill="none" stroke="${BAS}" stroke-width="${f1(22 + 34 * dik)}" stroke-linecap="round"/>`;
  g += cel(pluisD(0, -100 - 12 * dik, 86 + 6 * dik, 100 + 10 * dik, a, 34, 0.05), BAS, DIEP, -12, 12, 7);
  g += `<ellipse cx="34" cy="-76" rx="36" ry="52" fill="${LICHT}" fill-opacity="0.75"/>`;
  g += [22, 66].map(px => `<path d="M ${px} -60 L ${px} -6" stroke="${I}" stroke-width="34" stroke-linecap="round"/><path d="M ${px} -60 L ${px} -6" stroke="${BAS}" stroke-width="22" stroke-linecap="round"/><ellipse cx="${px + 4}" cy="-2" rx="18" ry="10" fill="${LICHT}" stroke="${I}" stroke-width="4"/>`).join('');
  const kx = 66, ky = -212 - 10 * dik;
  const oor = (p, q, r) => `<path d="M ${p} L ${q} L ${r} Z" fill="${BAS}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
  g += oor(`${kx - 52} ${ky - 30}`, `${kx - 40} ${ky - 96}`, `${kx - 6} ${ky - 52}`) + oor(`${kx + 8} ${ky - 52}`, `${kx + 44} ${ky - 94}`, `${kx + 54} ${ky - 28}`);
  g += `<path d="M ${kx - 42} ${ky - 42} L ${kx - 36} ${ky - 78} L ${kx - 16} ${ky - 52} Z M ${kx + 18} ${ky - 52} L ${kx + 40} ${ky - 76} L ${kx + 44} ${ky - 38} Z" fill="#F2A3A8"/>`;
  g += cel(pluisD(kx, ky, 64, 56, a * 0.6, 26), BAS, DIEP, -8, 10, 7);
  g += `<ellipse cx="${kx}" cy="${ky + 22}" rx="34" ry="22" fill="${LICHT}" fill-opacity="0.8"/>`;
  const rog = 15 + 7 * schrik, pup = 4 + 10 * schrik;
  g += [kx - 22, kx + 22].map(ex => `<ellipse cx="${ex}" cy="${ky - 8}" rx="${f1(rog * 0.85)}" ry="${f1(rog)}" fill="#F2D27A" stroke="${I}" stroke-width="5"/>`
    + `<ellipse cx="${ex + 2}" cy="${ky - 7}" rx="${f1(pup * 0.75)}" ry="${f1(rog * 0.8)}" fill="${I}"/><circle cx="${ex - 3}" cy="${ky - 15}" r="4" fill="#FFFFFF"/>`).join('');
  g += `<path d="M ${kx - 7} ${ky + 12} L ${kx + 7} ${ky + 12} L ${kx} ${ky + 20} Z" fill="#E87D8A" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>`;
  g += schrik > 0.5 ? `<ellipse cx="${kx}" cy="${ky + 32}" rx="9" ry="8" fill="${I}"/>` : `<path d="M ${kx - 12} ${ky + 26} Q ${kx - 6} ${ky + 32} ${kx} ${ky + 24} Q ${kx + 6} ${ky + 32} ${kx + 12} ${ky + 26}" fill="none" stroke="${I}" stroke-width="3.5" stroke-linecap="round"/>`;
  g += [-1, 1].map(z => [0, 12].map(dy => `<path d="M ${kx + z * 26} ${ky + 18 + dy} L ${kx + z * 72} ${f1(ky + 10 + dy * 1.6)}" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-opacity="0.85"/>`).join('')).join('');
  return g + `</g>`;
}
// Muis, kijkt naar rechts; gloed 0..1 = haarstamcellen lichten op, g 0..1 = nieuwe vacht groeit
function muis(x, y, s = 1, gloed = 0, g = 0) {
  const BAS = '#B7BAC8', DIEP = '#9396A6';
  let m = `<g transform="translate(${f1(x)} ${y}) scale(${s})">`;
  m += `<ellipse cx="0" cy="4" rx="120" ry="12" fill="${I}" fill-opacity="0.15"/>`;
  const staart = 'M -92 -22 C -170 -10 -190 -90 -140 -96 C -110 -100 -112 -60 -136 -62';
  m += `<path d="${staart}" fill="none" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="${staart}" fill="none" stroke="#E8A0AA" stroke-width="6" stroke-linecap="round"/>`;
  if (g > 0.02) for (let i = 0; i < 18; i++) { const t = Math.PI * (1.02 + i * 0.05), rx = 96, ry = 62, cx = -8, cy = -50, l = 3 + 16 * g;
    const ex = cx + Math.cos(t) * (rx + l), ey = cy + Math.sin(t) * (ry + l);
    m += `<path d="M ${f1(cx + Math.cos(t) * (rx - 4))} ${f1(cy + Math.sin(t) * (ry - 4))} Q ${f1(ex + 6)} ${f1(ey - 2)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#A3A6B4" stroke-width="9" stroke-linecap="round"/>`; }
  m += cel(ellD(-8, -50, 96, 60), BAS, DIEP, -8, 10, 6);
  m += [-40, 40].map(px => `<ellipse cx="${px}" cy="-4" rx="18" ry="9" fill="#F2A8B2" stroke="${I}" stroke-width="4"/>`).join('');
  m += `<circle cx="70" cy="-118" r="34" fill="${BAS}" stroke="${I}" stroke-width="6"/><circle cx="72" cy="-118" r="20" fill="#F2A8B2"/>`;
  m += cel(ellD(92, -72, 46, 40), BAS, DIEP, -6, 8, 6);
  m += `<circle cx="108" cy="-82" r="8" fill="${I}"/><circle cx="105" cy="-85" r="3" fill="#FFFFFF"/><circle cx="138" cy="-66" r="8" fill="#E87D8A" stroke="${I}" stroke-width="3"/>`;
  m += [0, 10].map(dy => `<path d="M 128 ${-62 + dy} L 172 ${f1(-70 + dy * 1.8)}" stroke="${I}" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.7"/>`).join('');
  m += [-62, -30, 2, 34].map((px, i) => `<circle cx="${px}" cy="${-78 + (i % 2) * 8}" r="${f1(9 + 12 * gloed)}" fill="${GEEL}" fill-opacity="${(0.22 * gloed).toFixed(3)}"/>`
    + `<circle cx="${px}" cy="${-78 + (i % 2) * 8}" r="7" fill="${meng(DIEP, GEEL, gloed)}" stroke="${I}" stroke-width="2.5" stroke-opacity="${(0.3 + 0.7 * gloed).toFixed(3)}"/>`).join('');
  return m + `</g>`;
}
// Thermometer; lvl 1 = warm (rood), 0 = koud (blauw)
function thermo(x, y, lvl, s = 1) {
  const kl = meng('#4E8FB8', '#D9432B', klem(lvl)), hh = 18 + 150 * klem(lvl);
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += `<rect x="-24" y="-168" width="48" height="196" rx="24" fill="#FFFFFF" stroke="${I}" stroke-width="6"/>`;
  g += `<rect x="-10" y="${f1(20 - hh)}" width="20" height="${f1(hh)}" rx="8" fill="${kl}"/><circle cx="0" cy="44" r="38" fill="${kl}" stroke="${I}" stroke-width="6"/>`;
  g += `<circle cx="-11" cy="33" r="9" fill="#FFFFFF" fill-opacity="0.6"/><path d="M -12 -150 L -12 -20" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-opacity="0.8"/>`;
  g += [0, 1, 2, 3, 4].map(i => `<path d="M 24 ${-140 + i * 32} L 40 ${-140 + i * 32}" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`).join('');
  if (lvl < 0.5) { const q = klem((0.5 - lvl) * 4);
    g += `<g transform="translate(78 -140) scale(${f1(Math.max(0.05, q))})">` + [0, 60, 120].map(rt => `<path d="M 0 -22 L 0 22" stroke="${BLAUW}" stroke-width="7" stroke-linecap="round" transform="rotate(${rt})"/>`).join('') + `</g>`; }
  return g + `</g>`;
}

// ---------------------------------------------------------------- scènes
const LX = 540, LY = 850, LR = 245;   // de loep, in het winterdecor
const LOEP_BRON = 1128;   // bronlabel onder de loep (boven de figuren)
const loepIn = (h, o) => sch(LX, LY, pop(h, 0, 0.32), loep(LX, LY, LR, { t: h.t, ...o }));
// 1 · haak: de loep op de huid; de zijharen gaan eerst rechtop, dan schiet het middelste haar omhoog
const haak = h => { const ks = h.zacht(klem((h.t - 0.35) / 0.45)), k = h.zacht(klem((h.t - h.op('pulling', 2.4)) / 0.45));
  return loepIn(h, { k, ks, lab: { muscle: +zicht(h, h.op('muscle', 1.3)) } }); };
// 4 · stap 1: elk haar een eigen spiertje
const stap1 = h => { const m = h.op('muscle', 1.6), gl = Math.max(0, Math.sin(klem((h.t - m) / 0.9) * Math.PI));
  return loepIn(h, { stap: 1, gloed: gl, lab: { hair: +zicht(h, h.op('hair', 1.0)), muscle: +zicht(h, m) } }); };
// 5 · stap 2: een zenuw stuurt een signaal
const stap2 = h => { const z = h.op('nerve', 1.6), u = klem((h.t - z - 0.1) / 0.9), gl = h.t > z + 1.0 ? Math.max(0, Math.sin(klem((h.t - z - 1.0) / 0.7) * Math.PI)) : 0;
  return loepIn(h, { stap: 2, zenuw: +zicht(h, z - 0.3, 0.3), u: h.t > z + 0.1 && h.t < z + 1.0 ? u : -1, gloed: gl, lab: { nerve: +zicht(h, z), muscle: 1 } }); };
// 6 · stap 3: het spiertje knijpt, haar rechtop, huid bolt op
const stap3 = h => { const q = h.op('squeezes', 0.5), k = h.zacht(klem((h.t - q) / 0.5)), ks = h.zacht(klem((h.t - q - 0.25) / 0.5));
  return loepIn(h, { stap: 3, k, ks, zenuw: 1, gloed: k * 0.6, lab: { bump: +zicht(h, h.op('bumps', 2.6)) } }); };
// 8 · vacht: warme lucht blijft hangen, en een bange kat lijkt groter
const vacht = h => { const w = h.zacht(klem((h.t - h.op('traps', 1.2)) / 0.8)), b = h.zacht(klem((h.t - h.op('scared', 2.6)) / 0.45));
  const dik = Math.min(1, 0.45 * w + 0.55 * b), halo = w * (1 - b), sc = 1.0 * (1 + 0.18 * b);
  let s = '';
  if (halo > 0.02) s += `<ellipse cx="560" cy="880" rx="${f1(185 + 20 * halo)}" ry="${f1(160 + 14 * halo)}" fill="${WARM}" fill-opacity="${(0.22 * halo).toFixed(3)}" stroke="${WARM}" stroke-width="6" stroke-dasharray="16 12" stroke-opacity="${halo.toFixed(3)}"/>`
    + [0, 1, 2].map(i => `<path d="M ${430 + i * 120} ${f1(1000 - 70 * ((h.t * 0.8 + i * 0.3) % 1))} q 12 -14 0 -28 q -12 -14 0 -28" fill="none" stroke="${WARM}" stroke-width="6" stroke-linecap="round" stroke-opacity="${(halo * 0.8).toFixed(3)}"/>`).join('');
  return s + sch(540, 1005, pop(h, 0, 0.3), kat(540, 1005, sc, dik, b))
    + tag(540, 612, b > 0.5 ? 'LOOKS BIGGER!' : 'TRAPS WARM AIR', b > 0.5 ? ROOD : WARM, zicht(h, h.op('traps', 1.2)), 32); };
// 10 · wij: de vacht valt af, wat overblijft is een overblijfsel
const rest = h => { const v = h.zacht(klem((h.t - h.op('lost', 0.5)) / 1.4)), r = pop(h, h.op('leftover', 2.4));
  return sch(540, 860, pop(h, 0, 0.3), vachtArm(540, 860, 0.95, v))
    + tag(540, 650, v < 0.5 ? 'THEN: FUR' : 'NOW: LITTLE HAIR', v < 0.5 ? '#8A5A32' : I, zicht(h, 0.2), 32)
    + (r > 0 ? tag(540, 1010, 'MOSTLY A LEFTOVER', ROOD, Math.min(1, r).toFixed(3), 30) : ''); };
// 11 · bij muizen: dezelfde zenuwen maken haarstamcellen wakker en er groeit nieuwe vacht
const muizen = h => { const gl = h.zacht(klem((h.t - h.op('stem', 1.6)) / 0.6)), g = h.zacht(klem((h.t - h.op('grows', 2.9)) / 0.8)), ril = g < 0.5 ? Math.sin(h.t * 50) * 2.5 : 0;
  return sch(210, 900, pop(h, 0, 0.3), thermo(210, 900, 0.1, 1)) + sch(610, 960, pop(h, 0, 0.3), muis(610 + ril, 960, 1.75, gl, g))
    + tag(250, 650, 'IN MICE', I, zicht(h, h.op('mice', 0.2)), 30)
    + tag(690, 650, g > 0.3 ? 'NEW FUR!' : 'STEM CELLS WAKE UP', g > 0.3 ? GROEN : '#A57A08', zicht(h, h.op('stem', 1.6)), 28); };
// 12 · slot: terug naar de opening, het haar schiet weer omhoog
const slot = h => { const ks = h.zacht(klem((h.t - h.op('goosebump', 0.4)) / 0.45)), k = h.zacht(klem((h.t - h.op('straight', 2.2)) / 0.45));
  return loepIn(h, { k, ks, lab: { muscle: +zicht(h, h.op('muscle', 1.2)) } }); };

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
    intro: 'Every goosebump has a tiny muscle inside. When you are cold or scared, a nerve tells it to squeeze: the hair stands up and the skin around it bumps up. For furry animals that traps warm air; for us it is mostly a leftover. But in mice, the same nerves help grow new fur.',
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
      ['Elk haar heeft een eigen spiertje; bij het samentrekken bolt de huid rond het haar op.', 'Bij dieren met een dikke vacht wordt de laag isolerende lucht dikker; een kat zet zijn haren op om groter te lijken. Kou, angst en andere emoties geven kippenvel.']]],
    niet: '- Niet gezegd: "kippenvel is nutteloos" (het onderzoek van 2020 spreekt dat tegen), "adrenaline" (de bronnen van 2020 spreken van zenuwen), "kippenvel houdt ons warm" (NIH: niet bij mensen), "kippenvel laat je haar groeien" (alleen bij muizen gezien; daarom "in mice"). Loep met huiddoorsnede, arm, kat, muis, thermometer, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'winter', duur: 4.0, stem: 'Every goosebump has a tiny muscle inside, pulling one hair straight up!', stemStart: 0.05, bron: NIH, bronStart: 'muscle', bronY: LOEP_BRON, camera: { zoom: [1, 1.05], stoot: [0.15] },
      geluid: [[0.12, 'klap'], [0.4, 'pop', 0.4], [0.6, 'pop', 0.35], ['pulling', 'stijg', 0.5], ['straight', 'pop', 0.6]],
      teken: h => haak(h) + h.kin('One tiny *muscle*!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.0, stem: 'Wait, why?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Wait, *why*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'Here\'s how: each hair has its own muscle.', in: 'zweep', bron: SA, bronStart: 'hair', bronY: LOEP_BRON, camera: { zoom: [1, 1.04] }, geluid: [[0.1, 'whoosh', 0.4], ['hair', 'tik', 0.5], ['muscle', 'pop', 0.5]],
      teken: h => stap1(h) + h.kin('*1.* One hair, one *muscle*.', { y: 300, g: 96, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'Cold or scared? A nerve sends a signal.', bron: HG, bronStart: 'nerve', bronY: LOEP_BRON, camera: { zoom: [1.02, 1.05] }, geluid: [['nerve', 'whoosh', 0.45], ['signal', 'tik', 0.5]],
      teken: h => stap2(h) + h.kin('*2.* A *nerve* signal.', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'The muscle squeezes: hair up, skin bumps up!', bron: NIH, bronStart: 'squeezes', bronY: LOEP_BRON, camera: { zoom: [1.03, 1.06] }, geluid: [['squeezes', 'stijg', 0.45], ['hair', 'pop', 0.5], ['bumps', 'pop', 0.6]],
      teken: h => stap3(h) + h.kin('*3.* Squeeze, *hair up*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.0, stem: 'But what\'s that for?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('What\'s it *for*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'In thick fur, it traps warm air. And a scared cat looks bigger!', in: 'zweep', bron: SA, bronStart: 'fur', camera: { zoom: [1, 1.05] }, geluid: [['traps', 'stijg', 0.4], ['scared', 'klap', 0.55], ['bigger', 'pop', 0.6]],
      teken: h => vacht(h) + h.kin('Fur *stands up*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.0, stem: 'And for us?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('And for *us*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'We lost most of our fur, so it\'s mostly a leftover.', in: 'zweep', bron: NIH, bronStart: 'lost', camera: { zoom: [1.02, 1.05] }, geluid: [['lost', 'whoosh', 0.4], ['leftover', 'pop', 0.5]],
      teken: h => rest(h) + h.kin('Mostly a *leftover*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'But in mice, the same nerves wake hair stem cells, and new fur grows!', in: 'zweep', bron: HG, bronStart: 'mice', camera: { zoom: [1, 1.05] }, geluid: [['mice', 'tik', 0.5], ['stem', 'stijg', 0.4], ['grows', 'pop', 0.6]],
      teken: h => muizen(h) + h.kin('New *fur* grows!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'So every goosebump? One tiny muscle, one hair, straight up!', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: NIH, bronStart: 'muscle', bronY: LOEP_BRON, camera: { zoom: [1.03, 1.0] }, geluid: [['goosebump', 'pop', 0.4], ['straight', 'stijg', 0.5], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('One tiny *muscle*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
};
