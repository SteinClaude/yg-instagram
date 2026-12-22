// YS59 — Why is Santa red?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Onderwerp: Andries do 3 dec 2026 ±20:27 ("Mix, 3 kerst + 4 (Recommended)"; zo 13 dec Santa rood). Script: scriptakkoord
// voor de hele week 13–19 dec, Andries za 5 dec 2026 ±19:08: "Eh, ik geef op heel de weekvoorraad het scriptakkoord."
// Werkwijze zoals YS54–YS58: animatie per stap, decor dat bij het onderwerp past (de haak en het slot in de sneeuw, de
// geschiedenis als schilderijen in het museum), tekeningen in de stijl van het duo. Coca-Cola alleen als historisch feit
// in de tekst: geen logo, geen fles, geen huisletter in beeld (zoals Koh-i-Noor in YS50).
// Bronnen (uitgezocht do 3 dec 2026, citaten nagelezen za 5 dec 2026): The Coca-Cola Company, FAQ "Did Coca-Cola create
// Santa Claus?"; St. Nicholas Center, "Origin of Santa"; Ferret Fact Service, 25 dec 2017 (oordeel "False").
// Niet gezegd: dat het rood van de mantel van de bisschop komt, losse kleuren van vroeger (groen, blauw: de bron zegt alleen
// "a wide variety of styles, sizes, and colors"), het jaar van de covers van Puck, de reclames van White Rock, dat Sundblom
// Santa dik maakte, wie het gedicht van 1823 schreef. De pagina van Coca-Cola zegt niets over rood: rood komt uit
// St. Nicholas Center en Ferret.
const COLA = 'Coca-Cola FAQ';
const SNC = 'St. Nicholas Center';
const FER = 'Ferret 2017';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8', PAARS = '#7A5CC9';
const VLAK = '#FBF7EC', WARM = '#F08A3C', MESSING = '#C9962E', GRIJS = '#8A8F99';
const klem = x => Math.max(0, Math.min(1, x));
// Opt-in voor de kwaliteitsproef (YS59P2, Andries do 17 dec 2026: "hogere kwaliteit van de objecten die bewegen",
// "de pen die tekent op t bord beter bijv dat soort dingen"). Staat uit: YS59 zelf blijft precies gelijk.
const OPT = { hoog: false };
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
const meng = (a, b, u) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(a), Bk = p(b);
  return '#' + A.map((x, i) => Math.round(x + (Bk[i] - x) * klem(u)).toString(16).padStart(2, '0')).join(''); };
const mengPaar = (a, b, u) => [meng(a[0], b[0], u), meng(a[1], b[1], u)];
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
const wangen = (x, y, af, r = 16) => [-1, 1].map(z => `<ellipse cx="${f1(x + z * af)}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r * 0.6)}" fill="${WANG}" fill-opacity="0.55"/>`).join('');
const ellD = (cx, cy, rx, ry) => `M ${f1(cx - rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
const pluisD = (cx, cy, rx, ry, a, n = 24, rot = 0) => { let d = '';
  for (let i = 0; i <= n; i++) { const t = rot + i * 2 * Math.PI / n, x = cx + Math.cos(t) * rx, y = cy + Math.sin(t) * ry;
    if (!i) { d = `M ${f1(x)} ${f1(y)}`; continue; }
    const tm = rot + (i - 0.5) * 2 * Math.PI / n, qx = cx + Math.cos(tm) * (rx + a * 2), qy = cy + Math.sin(tm) * (ry + a * 2);
    d += ` Q ${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`; }
  return d + ' Z'; };
// Een vlak (duoCel) met iets erin geknipt, bijvoorbeeld de bontrand en de riem
const metBinnen = (d, basis, diep, binnen, dx = 8, dy = 10, rand = LIJN * 2) => { const id = uid('st');
  return duoCel(d, basis, diep, dx, dy, rand) + (binnen ? `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${binnen}</g>` : ''); };
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round"/>`;
// Een gele ster die even opbloeit
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
// Een klein glinstersterretje (vier punten)
const glinster = (x, y, r, q) => { if (q <= 0) return ''; const k = r * Math.min(1, q), d = `M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z`;
  if (OPT.hoog) { const sc = 1 + 0.35 * Math.sin(Math.PI * klem(q)), rot = 45 * (1 - klem(q));
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${sc.toFixed(3)}) translate(${f1(-x)} ${f1(-y)})" opacity="${Math.min(1, q * 2).toFixed(3)}">`
      + `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><circle cx="${f1(x - k * 0.12)}" cy="${f1(y - k * 0.12)}" r="${f1(k * 0.16)}" fill="#FFFFFF"/></g>`; }
  return `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round" opacity="${Math.min(1, q * 2).toFixed(3)}"/>`; };
// Een stempel die op het beeld slaat
const stempel = (x, y, tekst, q, hoek = -9) => { if (q <= 0) return ''; if (OPT.hoog) return stempelHoog(x, y, tekst, q, hoek); const sc = 1 + 0.7 * (1 - klem(q)), w = tekst.length * 48 * 0.62 + 54;
  return `<g transform="translate(${x} ${y}) rotate(${hoek}) scale(${sc.toFixed(3)})" opacity="${Math.min(1, q * 2.5).toFixed(3)}">`
    + `<rect x="${f1(-w / 2)}" y="-48" width="${f1(w)}" height="86" rx="10" fill="${VLAK}" fill-opacity="0.92" stroke="${ROOD}" stroke-width="9"/>`
    + `<rect x="${f1(-w / 2 + 11)}" y="-37" width="${f1(w - 22)}" height="64" rx="6" fill="none" stroke="${ROOD}" stroke-width="3"/>${label(0, 14, tekst, ROOD, 1, 48)}</g>`; };

// De stempel in de proef: valt van boven, deukt even in bij de klap, met inktspatjes en een schaduw. q ruw: 1 = de klap.
function stempelHoog(x, y, tekst, q, hoek) {
  const w = tekst.length * 48 * 0.62 + 54, na = Math.max(0, q - 1) * 0.2, v = klem(q);
  const val = (1 - v) * (1 - v), sc = 1 + 0.9 * val, deuk = na > 0 ? Math.exp(-na * 9) * Math.cos(na * 40) : 0;
  const sx = sc * (1 + 0.1 * deuk), sy = sc * (1 - 0.12 * deuk), dy = -60 * val, op = Math.min(1, v * 2.5);
  let g = `<g transform="translate(${x} ${f1(y + dy)}) rotate(${hoek}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})" opacity="${op.toFixed(3)}">`;
  g += `<rect x="${f1(-w / 2 + 8)}" y="-38" width="${f1(w)}" height="86" rx="10" fill="${I}" fill-opacity="${(0.18 * v).toFixed(3)}"/>`;
  g += `<rect x="${f1(-w / 2)}" y="-48" width="${f1(w)}" height="86" rx="10" fill="${VLAK}" fill-opacity="0.95" stroke="${ROOD}" stroke-width="9"/>`;
  g += `<rect x="${f1(-w / 2 + 11)}" y="-37" width="${f1(w - 22)}" height="64" rx="6" fill="none" stroke="${ROOD}" stroke-width="3"/>${label(0, 14, tekst, ROOD, 1, 48)}`;
  // inkt die niet helemaal pakte: kleine lichte plekjes in de letters en de rand
  for (let i = 0; i < 11; i++) g += `<circle cx="${f1(-w / 2 + 16 + ((i * 47) % (w - 32)))}" cy="${f1(-36 + ((i * 29) % 70))}" r="${(2 + (i % 3) * 1.2).toFixed(1)}" fill="${VLAK}" fill-opacity="0.85"/>`;
  g += '</g>';
  // klapstreepjes en inktspatjes net na de klap
  if (na > 0 && na < 0.3) { const e = na / 0.3, o = (1 - e).toFixed(3);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3, r1 = w * 0.55 + 20 * e, r2 = r1 + 26;
      g += `<path d="M ${f1(x + Math.cos(a) * r1)} ${f1(y + Math.sin(a) * r1 * 0.55)} L ${f1(x + Math.cos(a) * r2)} ${f1(y + Math.sin(a) * r2 * 0.55)}" stroke="${I}" stroke-width="6" stroke-linecap="round" stroke-opacity="${o}"/>`; }
    for (let i = 0; i < 5; i++) { const a = i * 1.37 + 0.6, r = w * 0.5 + 34 * e;
      g += `<circle cx="${f1(x + Math.cos(a) * r)}" cy="${f1(y + Math.sin(a) * r * 0.5)}" r="${f1(5 + (i % 2) * 3)}" fill="${ROOD}" fill-opacity="${o}"/>`; } }
  return g;
}
// Een echte tekenpen (kroontjespen): punt op 0,0, wijst omlaag; in de stijl van het duo met schaduwkant en glans
function pen(x, y, hoek, op = 1) {
  const lijf = 'M -14 -62 L -14 -206 Q -14 -222 0 -224 Q 14 -222 14 -206 L 14 -62 Z';
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(hoek)}) scale(0.72)" opacity="${(+op).toFixed(3)}">`;
  g += `<g transform="translate(16 10)"><path d="${lijf}" fill="${I}" fill-opacity="0.16"/><path d="M 0 0 L -12 -36 L 12 -36 Z" fill="${I}" fill-opacity="0.16"/></g>`;
  g += duoCel(lijf, '#2F3A5C', '#1E2640', 5, 6, 12);
  g += glans('M -6 -80 L -6 -200', 5, 0.55);
  g += duoCel('M -15 -36 L -15 -64 L 15 -64 L 15 -36 Z', MESSING, '#9C7220', 3, 3, 10);
  g += `<path d="M -15 -50 L 15 -50" stroke="${I}" stroke-width="3" stroke-opacity="0.5"/>`;
  g += duoCel('M 0 0 Q -4 -10 -12 -24 Q -14 -32 -11 -37 L 11 -37 Q 14 -32 12 -24 Q 4 -10 0 0 Z', '#D9DDE5', '#9EA4B0', 3, 3, 9);
  g += `<path d="M 0 -2 L 0 -26" stroke="${I}" stroke-width="2.5"/><circle cx="0" cy="-27" r="3.2" fill="${I}"/>`;
  g += `<path d="M 0 0 L -2 -8 L 2 -8 Z" fill="${ROOD}"/>`;
  return g + '</g>';
}
// ---------------------------------------------------------------- Santa, van voren
// Grond op y = 0, ongeveer 520 hoog (met muts) en 360 breed. o.pak en o.bont: [kleur, schaduw]; o.dik −0.3..1 (lijf);
// o.lach 0..1; o.zwaai: een getal laat de rechterarm zwaaien; o.kijk: richting van de ogen.
const PAK = { rood: ['#D9432B', '#A9311E'], groen: ['#4E9A4A', '#357A35'], blauw: ['#4E8FB8', '#356E96'], bruin: ['#9A6A3E', '#76502C'], paars: ['#7A5CC9', '#5B42A0'], sepia: ['#E9DFC6', '#CFC1A0'] };
const BONT = ['#FFFDF7', '#D9D6E2'], ZAND = ['#E8D3A8', '#CDB688'], ASGRIJS = ['#C4C8D0', '#A2A7B2'];
const HUID = ['#F7CBA8', '#E2A784'], LAARS = ['#2E2E36', '#1C1C22'];
function santa(x, y, s = 1, o = {}) {
  const [pk, pd] = o.pak || PAK.rood, [bk, bd] = o.bont || BONT, dik = o.dik ?? 0.3, lach = klem(o.lach ?? 0.6);
  const bw = 112 * (1 + 0.3 * dik), by = -205, hy = -356;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(+s).toFixed(4)})">`;
  g += `<ellipse cx="0" cy="4" rx="${f1(bw + 24)}" ry="14" fill="${I}" fill-opacity="0.15"/>`;
  // armen achter het lijf; de rechter zwaait als o.zwaai een getal is
  const arm = z => { const zw = z > 0 && o.zwaai != null, sx = z * (bw - 22), sy = -292;
    const a = zw ? Math.sin(o.zwaai * Math.PI * 2 * 1.4) : 0;
    const ex = zw ? bw + 62 + 26 * a : z * (bw + 26), ey = zw ? -438 + 8 * Math.abs(a) : -176;
    const cx = zw ? bw + 74 : z * (bw + 34), cy = zw ? -300 : -268;
    const d = `M ${f1(sx)} ${sy} Q ${f1(cx)} ${cy} ${f1(ex)} ${f1(ey)}`, u = 0.84;
    const mx = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * cx + u * u * ex, my = (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * cy + u * u * ey;
    return `<path d="${d}" fill="none" stroke="${I}" stroke-width="64" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${pk}" stroke-width="46" stroke-linecap="round"/>`
      + duoCel(ellD(ex, ey, 27, 25), LAARS[0], LAARS[1], 4, 5, 14) + duoCel(ellD(mx, my, 31, 22), bk, bd, 4, 5, 14); };
  g += arm(-1) + arm(1);
  // benen en laarzen met een bontrandje
  const been = z => `M ${z * 14} -132 L ${z * 16} -60 L ${z * 66} -60 L ${z * 68} -132 Z`;
  const laars = z => `M ${z * 12} -74 L ${z * 12} -18 Q ${z * 12} 0 ${z * 30} 0 L ${z * 84} 0 Q ${z * 98} 0 ${z * 94} -16 Q ${z * 88} -32 ${z * 70} -36 L ${z * 70} -74 Z`;
  g += [-1, 1].map(z => duoCel(been(z), pk, pd, 5, 6, 16) + duoCel(laars(z), LAARS[0], LAARS[1], 5, 6, 16)
    + duoCel(`M ${z * 6} -88 L ${z * 76} -88 L ${z * 76} -66 L ${z * 6} -66 Z`, bk, bd, 3, 4, 12)).join('');
  // lijf met bontrand onderaan, bontstrook in het midden, riem met gesp
  const lijf = ellD(0, by, bw, 118), L = f1(-bw - 10), R = f1(bw + 10), B2 = f1(2 * bw + 20);
  const binnen = `<rect x="${L}" y="-124" width="${B2}" height="52" fill="${bk}"/><path d="M ${L} -124 L ${R} -124" stroke="${I}" stroke-width="7"/>`
    + `<rect x="-17" y="-330" width="34" height="210" fill="${bk}"/><path d="M -17 -330 L -17 -124 M 17 -330 L 17 -124" stroke="${I}" stroke-width="6"/>`
    + `<rect x="${L}" y="-206" width="${B2}" height="34" fill="${LAARS[0]}"/><path d="M ${L} -206 L ${R} -206 M ${L} -172 L ${R} -172" stroke="${I}" stroke-width="6"/>`
    + `<rect x="-28" y="-214" width="56" height="50" rx="6" fill="none" stroke="${I}" stroke-width="17"/><rect x="-28" y="-214" width="56" height="50" rx="6" fill="none" stroke="${GEEL}" stroke-width="8"/>`;
  g += metBinnen(lijf, pk, pd, binnen, 10, 12);
  g += glans(`M ${f1(-bw * 0.74)} ${by - 36} Q ${f1(-bw * 0.58)} ${by - 84} ${f1(-bw * 0.24)} ${by - 102}`, 10, 0.5);
  // hoofd: oren, gezicht, haar aan de zijkant, baard
  g += [-1, 1].map(z => duoCel(ellD(z * 64, hy + 6, 15, 18), HUID[0], HUID[1], 3, 4, 12)).join('');
  g += duoCel(ellD(0, hy, 66, 64), HUID[0], HUID[1], 8, 10);
  g += [-1, 1].map(z => duoCel(pluisD(z * 60, hy - 14, 22, 26, 5, 8), bk, bd, 3, 4, 12)).join('');
  g += duoCel(pluisD(0, -282, 86, 62, 7, 18, 0.2), bk, bd, 6, 8);
  // ogen, wenkbrauwen, wangen
  const kijk = o.kijk || [0, 0.1];
  g += oog(-24, hy - 6, 12, kijk) + oog(24, hy - 6, 12, kijk);
  g += [-1, 1].map(z => { const d = `M ${z * 38} ${hy - 28} Q ${z * 25} ${hy - 44} ${z * 11} ${hy - 35}`; return band(d, 16) + band(d, 8, bk); }).join('');
  g += wangen(0, hy + 6, 42, 13 + 5 * lach);
  // mond (lacht breder met o.lach), snor, neus
  const my = -302;
  g += lach > 0.45 ? `<path d="M ${f1(-14 - 7 * lach)} ${my} Q 0 ${f1(my + 12 + 16 * lach)} ${f1(14 + 7 * lach)} ${my} Z" fill="#8A2A1E" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
    : band(`M -14 ${my} Q 0 ${f1(my + 6 + 10 * lach)} 14 ${my}`, 6);
  g += [-1, 1].map(z => duoCel(pluisD(z * 25, -322, 30, 14, 4, 10), bk, bd, 3, 4, 12)).join('');
  g += duoCel(ellD(0, -336, 16, 14), '#F0907A', '#D96F5A', 3, 4, 12) + glans('M -6 -343 Q -2 -347 4 -346', 4, 0.8);
  // muts met pompon en bontrand
  g += duoCel('M -68 -414 Q -58 -506 12 -514 Q 82 -518 106 -462 Q 84 -476 66 -414 Z', pk, pd, 8, 10);
  g += duoCel(pluisD(106, -456, 22, 22, 4, 10), bk, bd, 3, 4, 12);
  g += duoCel('M -80 -428 Q 0 -446 80 -428 L 82 -398 Q 0 -414 -82 -398 Z', bk, bd, 4, 5, 14);
  g += glans('M -44 -440 Q -36 -486 0 -500', 8, 0.5);
  return g + `</g>`;
}

// ---------------------------------------------------------------- winter: sneeuw
const sneeuw = h => { let s = '';
  for (let i = 0; i < 24; i++) { const sp = 70 + (i * 37) % 60, x = (i * 137.5) % 1080 + 16 * Math.sin(h.t * 1.3 + i), y = 390 + ((i * 211 + h.t * sp) % 880);
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${4 + (i % 4) * 1.5}" fill="#FFFFFF" stroke="${I}" stroke-width="2.5" stroke-opacity="0.3"/>`; }
  return s; };
// ---------------------------------------------------------------- museum: het schilderij en het bordje eronder
// Het vlak in de gouden lijst: x 140–940, y 670–1000. Het bordje komt over het kleine bordje van het decor.
const bordje = (tekst, op) => { const w = Math.max(230, tekst.length * 30 * 0.62 + 64);
  return `<g opacity="${op}"><rect x="${f1(546 - w / 2)}" y="1046" width="${f1(w)}" height="50" rx="6" fill="${I}" fill-opacity="0.2"/>`
    + `<rect x="${f1(540 - w / 2)}" y="1040" width="${f1(w)}" height="50" rx="6" fill="#F2D27A" stroke="${I}" stroke-width="5"/>${label(540, 1076, tekst, I, 1, 30)}</g>`; };
// Een reclameaffiche van 1931 (eigen tekening: geen merk, geen fles, geen letters): rode rand, Santa van dichtbij
function affiche(cx, top, w, hgt, o = {}) {
  const x0 = cx - w / 2, id = uid('af'), ix = x0 + 18, iy = top + 18, iw = w - 36, ih = hgt - 36;
  let g = `<rect x="${f1(x0 + 10)}" y="${top + 12}" width="${w}" height="${hgt}" rx="8" fill="${I}" fill-opacity="0.22"/>`;
  g += `<rect x="${f1(x0)}" y="${top}" width="${w}" height="${hgt}" rx="8" fill="${o.rand || ROOD}" stroke="${I}" stroke-width="7"/>`;
  g += `<clipPath id="${id}"><rect x="${f1(ix)}" y="${iy}" width="${f1(iw)}" height="${ih}" rx="4"/></clipPath><g clip-path="url(#${id})">`;
  g += `<rect x="${f1(ix)}" y="${iy}" width="${f1(iw)}" height="${ih}" fill="#FBF3E2"/>`;
  for (let i = 0; i < 14; i++) g += `<circle cx="${f1(ix + 10 + ((i * 53) % (iw - 20)))}" cy="${f1(iy + 10 + ((i * 37) % (ih - 20)))}" r="${4 + (i % 3)}" fill="${BLAUW}" fill-opacity="0.25"/>`;
  g += santa(cx, iy + ih + 212, o.s ?? 0.95, { lach: o.lach ?? 1, dik: 0.6, kijk: [0, 0] });
  g += `</g><rect x="${f1(ix)}" y="${iy}" width="${f1(iw)}" height="${ih}" rx="4" fill="none" stroke="${I}" stroke-width="5"/>`;
  return g;
}
// Een oud schilderij uit de jaren 1830: donkere kamer met een haard, een kleine figuur in het rood
function oudDoek(h, rood) {
  let g = `<rect x="140" y="670" width="800" height="330" fill="#4E3828"/><ellipse cx="500" cy="860" rx="380" ry="190" fill="#6E5038" fill-opacity="0.85"/>`;
  g += `<rect x="140" y="955" width="800" height="45" fill="#3A2A1E"/><path d="M 140 955 L 940 955" stroke="${I}" stroke-width="5"/>`;
  // haard rechts
  g += `<rect x="650" y="776" width="230" height="179" fill="#9A4E32" stroke="${I}" stroke-width="6"/>`;
  for (let r = 0; r < 4; r++) g += `<path d="M 650 ${816 + r * 40} L 880 ${816 + r * 40}" stroke="#6E3420" stroke-width="4"/>`
    + [0, 1, 2, 3].map(c => `<path d="M ${670 + c * 60 + (r % 2) * 30} ${776 + r * 40} L ${670 + c * 60 + (r % 2) * 30} ${816 + r * 40}" stroke="#6E3420" stroke-width="4"/>`).join('');
  g += `<path d="M 700 955 L 700 870 Q 765 826 830 870 L 830 955 Z" fill="#24160E" stroke="${I}" stroke-width="6"/>`;
  const fl = Math.sin(h.t * 9) * 6;
  g += `<path d="M 730 955 Q 738 ${f1(912 + fl)} 760 ${f1(890 - fl)} Q 768 922 788 ${f1(904 + fl)} Q 804 935 800 955 Z" fill="${WARM}"/><path d="M 748 955 Q 756 930 766 ${f1(918 - fl)} Q 776 940 784 955 Z" fill="${GEEL}"/>`;
  g += `<rect x="630" y="758" width="270" height="26" rx="4" fill="#6E4627" stroke="${I}" stroke-width="6"/>`;
  // de figuur, met een gouden gloed als het woord "red" valt
  if (rood > 0 && rood < 1) g += `<ellipse cx="450" cy="850" rx="${f1(120 + 30 * rood)}" ry="${f1(150 + 30 * rood)}" fill="none" stroke="${GEEL}" stroke-width="10" stroke-opacity="${(Math.sin(rood * Math.PI) * 0.9).toFixed(3)}"/>`;
  g += santa(450, 975, 0.48, { dik: -0.1, lach: 0.5, kijk: [0.5, 0] });
  g += `<rect x="140" y="670" width="800" height="330" fill="none" stroke="#2A1A10" stroke-width="40" stroke-opacity="0.35"/>`;
  return g;
}
// Een tekenvel (rond 1869): eerst inkt op papier, dan kleurt het pak rood; een pen gaat over het pak
function tekenvel(h, u) {
  let g = `<rect x="140" y="670" width="800" height="330" fill="#EFE6D0"/>`;
  for (let i = 0; i < 9; i++) g += `<path d="M ${170 + i * 26} 990 L ${206 + i * 26} 950" stroke="#C9BC9C" stroke-width="3"/><path d="M ${730 + i * 22} 700 L ${760 + i * 22} 668" stroke="#C9BC9C" stroke-width="3"/>`;
  if (OPT.hoog) return g + tekenvelHoog(h, u);
  g += santa(540, 988, 0.56, { pak: mengPaar(PAK.sepia, PAK.rood, u), lach: 0.7, dik: 0.5 });
  if (u > 0 && u < 1) { const px = 540 + 46 * Math.sin(h.t * 15), py = 988 - 0.56 * (110 + 260 * u);
    g += `<g transform="translate(${f1(px)} ${f1(py)}) rotate(32)"><rect x="-9" y="-160" width="18" height="138" rx="6" fill="#3A2A20" stroke="${I}" stroke-width="5"/>`
      + `<path d="M -11 -24 L 11 -24 L 0 8 Z" fill="#B8BCC6" stroke="${I}" stroke-width="5" stroke-linejoin="round"/></g>`; }
  return g;
}
// Proef: de pen kleurt het pak in van onder naar boven (zigzag), het rood volgt de pen, met verse arceerstreepjes.
function tekenvelHoog(h, u) {
  const S = 0.56, top = 988 - S * 470, onder = 988 - S * 20, yL = onder + (top - onder) * u;
  const zz = tt => Math.asin(Math.sin(tt * 11)) / (Math.PI / 2);   // driehoeksgolf −1..1: echte heen-en-weer-streken
  const breed = yy => { const r = klem((yy - top) / (onder - top)); return 48 + 40 * Math.sin(Math.PI * Math.min(1, r * 1.2)); };
  const id = uid('tv');
  let g = santa(540, 988, S, { pak: PAK.sepia, lach: 0.7, dik: 0.5 });
  if (u <= 0) return g;
  g += `<clipPath id="${id}"><rect x="140" y="${f1(yL)}" width="800" height="${f1(1000 - yL)}"/></clipPath><g clip-path="url(#${id})">${santa(540, 988, S, { pak: PAK.rood, lach: 0.7, dik: 0.5 })}</g>`;
  if (u >= 1) return g;
  // verse streken net onder de pen
  let d = '';
  for (let k = 0; k <= 10; k++) { const tt = h.t - k * 0.016, yy = yL + k * 2.2, xx = 540 + breed(yy) * zz(tt); d += (k ? ' L ' : 'M ') + f1(xx) + ' ' + f1(yy); }
  g += `<path d="${d}" fill="none" stroke="${ROOD}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.85"/>`;
  const px = 540 + breed(yL) * zz(h.t), dx = Math.cos(h.t * 11);   // de pen kantelt mee met de richting van de streek
  const op = Math.min(klem(u / 0.04), klem((1 - u) / 0.04));
  return g + pen(px, yL - 2, 38 + 6 * dx, op);
}
// Vijf Santa's in allerlei kleuren en maten; m = 0..1 maakt ze allemaal rood met wit bont en even groot (eind jaren 1920)
const RIJ = [[220, 0.42, 0.0, PAK.groen, BONT], [380, 0.53, 0.8, PAK.blauw, ZAND], [540, 0.32, -0.2, PAK.bruin, BONT], [700, 0.56, 1.0, PAK.paars, ZAND], [860, 0.4, 0.2, PAK.rood, ASGRIJS]];
const rij = (h, q, m) => `<path d="M 140 992 L 940 992" stroke="#D8CCB1" stroke-width="6"/>` + RIJ.map(([x, s, dik, pak, bont], i) => {
  const mi = klem(m[i] ?? 0), sm = s + (0.46 - s) * mi, wieg = q[i] >= 1 ? Math.sin(h.t * 6 + i) * 3 : 0;
  return q[i] > 0 ? sch(x, 900, q[i], `<g transform="rotate(${f1(wieg)} ${x} 990)">${santa(x, 990, sm, { pak: mengPaar(pak, PAK.rood, mi), bont: mengPaar(bont, BONT, mi), dik: dik + (0.4 - dik) * mi, lach: 0.6 })}</g>`) : ''; }).join('');

// ---------------------------------------------------------------- scènes
// 1 · haak: Santa in de sneeuw; op "didn't" slaat de stempel MYTH erop
const SX = 540, SY = 1110;
const haak = h => sneeuw(h) + sch(SX, SY - 260, pop(h, 0, 0.3), santa(SX, SY, 1.02, { zwaai: h.t, lach: 0.8 }))
  + stempel(838, 800, 'MYTH!', (h.t - h.op('didn', 0.6)) / 0.2);
// 3 · 1931: een reclameaffiche met een warme, vrolijke Santa
const reclame = h => { const q = pop(h, 0, 0.35), j = h.zacht(klem((h.t - h.op('jolly', 1.8)) / 0.4)), w = h.op('warm', 1.5);
  return sch(540, 835, q, affiche(540, 682, 280, 312, { lach: 0.45 + 0.55 * j }))
    + glinster(370, 760, 26, klem((h.t - w) / 0.25)) + glinster(720, 720, 22, klem((h.t - w - 0.15) / 0.25)) + glinster(735, 930, 18, klem((h.t - h.op('jolly', 1.8)) / 0.25))
    + bordje('1931 · AD', zicht(h, h.op('1931', 0.3), 0.2)); };
// 5 · jaren 1830: een schilder toonde Sint-Nicolaas al in het rood
const schilder = h => { const q = pop(h, h.op('1830', 0.4), 0.35), r = klem((h.t - h.op('red', 2.4)) / 0.7);
  return sch(540, 835, q, oudDoek(h, r)) + bordje('1830s · PAINTING', zicht(h, h.op('1830', 0.4), 0.2)); };
// 6 · rond 1869: een tekenaar tekende Santa in een rood pak
const tekenaar = h => { const q = pop(h, 0.05, 0.35), u = h.zacht(klem((h.t - h.op('cartoonist', 1.0)) / 1.6)), s = h.op('suit', 2.6);
  return sch(540, 835, q, tekenvel(h, u)) + tag(268, 740, 'RED SUIT', ROOD, zicht(h, s, 0.2), 30) + bonk(700, 760, klem((h.t - s) / 0.5), 34)
    + bordje('ABOUT 1869', zicht(h, h.op('150', 0.4), 0.2)); };
// 8 · lange tijd allerlei kleuren en maten
const kleuren = h => { const k = h.op('colors', 1.6), q = RIJ.map((_, i) => pop(h, Math.min(0.25 + 0.2 * i, k - 0.4 + 0.18 * i), 0.3));
  return rij(h, q, []) + bordje('ALL COLORS + SIZES', zicht(h, k, 0.2)); };
// 9 · eind jaren 1920: rood met wit bont is de standaard
const standaard = h => { const t0 = h.op('settled', 1.6), m = RIJ.map((_, i) => h.zacht(klem((h.t - t0 - 0.12 * i) / 0.6)));
  return rij(h, [1, 1, 1, 1, 1], m) + bonk(540, 708, klem((h.t - h.op('fur', 2.8)) / 0.5), 30)
    + bordje('LATE 1920s', zicht(h, h.op('1920', 0.4), 0.2)); };
// 11 · rood was al de standaard, en het paste bij de reclames
const paste = h => { const a = pop(h, 0.05, 0.35), b = pop(h, h.op('matched', 2.0) - 0.5, 0.35), m = h.op('matched', 2.0);
  return sch(320, 900, a, santa(320, 990, 0.5, { dik: 0.4, lach: 0.6 })) + tag(320, 720, 'ALREADY RED', ROOD, zicht(h, h.op('standard', 1.2), 0.2), 26)
    + (b > 0 ? sch(720, 835, b, affiche(720, 686, 250, 300, { lach: 0.9, s: 0.85 })) : '')
    + label(515, 870, '=', I, zicht(h, m, 0.15), 96) + bonk(515, 840, klem((h.t - m) / 0.5), 50)
    + bordje('1931', zicht(h, m, 0.2)); };
// 12 · Coca-Cola zegt zelf: niet bedacht, wel mee vormgegeven (warm, vrolijk, menselijk)
const vorm = h => { const c = h.op('create', 1.2), s = h.op('shape', 2.6), j = h.zacht(klem((h.t - s) / 0.5));
  return affiche(540, 682, 280, 312, { lach: 0.35 + 0.65 * j })
    + tag(262, 760, "DIDN'T CREATE", I, zicht(h, c, 0.2), 26) + tag(820, 760, 'HELPED SHAPE', ROOD, zicht(h, s, 0.2), 26)
    + glinster(390, 900, 24, klem((h.t - s - 0.1) / 0.25)) + glinster(700, 880, 20, klem((h.t - s - 0.25) / 0.25))
    + bordje('1931', 1); };
// 14 · slot: terug in de sneeuw; de stempel, en de tijdlijn: rood vóór 1931
const TIJD = [['1830s', 190], ['1869', 400], ['1920s', 610], ['1931', 860]];
const slot = h => { const f = h.op('first', 1.4);
  let g = sneeuw(h) + santa(SX, SY, 1.02, { zwaai: h.t, lach: 0.9 }) + stempel(838, 800, 'MYTH!', (h.t - h.op('Not', 0.1)) / 0.2);
  TIJD.forEach(([t, x], i) => { const q = pop(h, 0.35 + 0.18 * i, 0.3), pulse = i < 3 ? 1 + 0.12 * Math.sin(klem((h.t - f) / 0.5) * Math.PI) : 1;
    if (q > 0) g += sch(x, 495, q, `<g transform="translate(${x} 495) scale(${pulse.toFixed(3)}) translate(${-x} -495)">${tag(x, 505, t, i < 3 ? ROOD : GRIJS, 1, 32)}</g>`);
    if (i && q > 0.5) g += pijl(TIJD[i - 1][1] + 68, 494, x - 74, 494, I, Math.min(1, (q - 0.5) * 2), 6); });
  return g; };

module.exports = {
  code: 'YS59',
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
  map: '2026-12-13-YS59-santa-rood',
  nummer: 'No. 59',
  onderwerp: 'SANTA RED',
  pakket: {
    dag: 'zondag 13 december 2026', tijd: '20:00',
    gelezen: 'do 3 dec 2026 (citaten nagelezen za 5 dec 2026)',
    titel: 'Why is Santa red?',
    intro: 'Coca-Cola did not make Santa red. In 1931 the company asked illustrator Haddon Sundblom to paint Santa for its Christmas ads, and those paintings made him a warm, happy character. But Santa was red long before that: Robert Walter Weir showed St. Nicholas wearing red in the 1830s, Thomas Nast drew his first red-suited Santa around 1869, and after years of all kinds of styles, sizes and colors, a standard Santa in a red, fur-trimmed suit had emerged by the late 1920s. The red suit simply matched the company\'s advertising colors.',
    feiten: ['"Coca-Cola did not create the legend of Santa Claus." (The Coca-Cola Company, FAQ)',
      '"in 1931, Coca-Cola commissioned illustrator Haddon Sundblom to paint Santa for Christmas advertisements." "Those paintings established Santa as a warm, happy character with human features" (The Coca-Cola Company, FAQ)',
      '"St. Nicholas was shown wearing red in Robert Walter Weir\'s illustration" (c. 1836). (St. Nicholas Center)',
      'Thomas Nast, Santa Claus and his Works, ca 1869: "First red suit for a Nast Santa" (St. Nicholas Center)',
      '"Santa was then portrayed by dozens of artists in a wide variety of styles, sizes, and colors." By the late 1920s, "a standard American Santa—life-sized in a red, fur-trimmed suit—had emerged" (St. Nicholas Center)',
      '"The red suit was a convenient feature of the character as it matched the advertising colours of the company." Verdict on "Coca-Cola made Santa red": "False" (Ferret Fact Service, 2017)'],
    bronnen: [['The Coca-Cola Company, "Did Coca-Cola create Santa Claus?" (FAQ)', 'https://www.coca-cola.com/gb/en/about-us/faq/did-coca-cola-create-santa-claus-0'],
      ['St. Nicholas Center, "Origin of Santa"', 'https://www.stnicholascenter.org/who-is-st-nicholas/origin-of-santa'],
      ['Ferret Fact Service, "No, Santa Claus was not first dressed in red by Coca-Cola" (December 25, 2017)', 'https://theferret.scot/fact-check-coca-cola-red-santa-claus-christmas/']],
    hashtags: '#Shorts #Santa #Christmas #history',
    tags: 'santa, why is santa red, santa claus, red suit, santa history, christmas history, saint nicholas, thomas nast, haddon sundblom, christmas myth, christmas facts, why things are the way they are, shorts',
    md: [['The Coca-Cola Company, "Did Coca-Cola create Santa Claus?" (FAQ, zonder datum; gelezen 3 dec en 5 dec 2026)', 'https://www.coca-cola.com/gb/en/about-us/faq/did-coca-cola-create-santa-claus-0',
      ['"Coca-Cola did not create the legend of Santa Claus."',
        '"Coca-Cola advertising did play a big role in shaping the jolly character we know today."',
        '"in 1931, Coca-Cola commissioned illustrator Haddon Sundblom to paint Santa for Christmas advertisements."',
        '"Those paintings established Santa as a warm, happy character with human features"',
        'De pagina zegt niets over de kleur rood of het rode pak.']],
      ['St. Nicholas Center, "Origin of Santa" (zonder datum; gelezen 3 dec en 5 dec 2026)', 'https://www.stnicholascenter.org/who-is-st-nicholas/origin-of-santa',
      ['"St. Nicholas was shown wearing red in Robert Walter Weir\'s illustration" (in de tekst c. 1836; onderschrift bij het beeld: "Robert Walter Weir\'s c. 1838 St. Nicholas (detail)"). Daarom in de video "in the 1830s".',
        'Onderschrift: "ca 1869 / Thomas Nast / Santa Claus and his Works / First red suit for a Nast Santa". Daarom "over 150 years ago".',
        '"Santa was then portrayed by dozens of artists in a wide variety of styles, sizes, and colors."',
        '"a standard American Santa—life-sized in a red, fur-trimmed suit—had emerged", met de namen N. C. Wyeth, J. C. Leyendecker en Norman Rockwell.',
        '"The image was solidified before Haddon Sundblom, in 1931, began thirty-five years of Coca-Cola Santa advertisements"',
        '"many other artists also pictured Santa in red before Sundblom."']],
      ['Ferret Fact Service, "No, Santa Claus was not first dressed in red by Coca-Cola" (Ferret Journalists, 25 dec 2017)', 'https://theferret.scot/fact-check-coca-cola-red-santa-claus-christmas/',
      ['"Ferret Fact Service verdict: False"',
        '"The depiction of Santa Claus as a red-suited old man has been in existence since at least the 19th century."',
        '"The red suit was a convenient feature of the character as it matched the advertising colours of the company."']]],
    niet: '- Niet gezegd: dat het rood van de mantel van de bisschop komt (geen bron gelezen die dat zegt), losse kleuren van vroeger zoals groen of blauw (de bron zegt alleen "a wide variety of styles, sizes, and colors"; de kleuren in beeld zijn een voorbeeld van "allerlei kleuren"), het jaar van de covers van Puck, de reclames van White Rock (niet na te lezen), dat Sundblom Santa dik maakte, wie het gedicht van 1823 schreef (betwist). Coca-Cola staat alleen in de tekst, als historisch feit: geen logo, geen fles, geen huisletter in beeld. Santa, de affiche (zonder merk of tekst), het oude schilderij, het tekenvel, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: "Coca-Cola didn't make Santa red!", stemStart: 0.05, bron: FER, bronStart: 'didn', bronY: 1128, camera: { zoom: [1, 1.06], stoot: ['didn'] }, geluid: [[0.08, 'klap'], [0.08, 'boem', 0.6], ['didn', 'boem', 0.7]],
      teken: h => haak(h) + h.kin('Not *Coke*!', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.0, stem: 'What? Everyone says they did!', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*What*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'In 1931, Coca-Cola ads showed a warm, jolly Santa in red.', in: 'zweep', bron: COLA, bronStart: '1931', bronY: 1128, camera: { zoom: [1, 1.05] }, geluid: [['1931', 'tik', 0.5], ['warm', 'pop', 0.4], ['jolly', 'ding', 0.5]],
      teken: h => reclame(h) + h.kin('*1931* ads.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.0, stem: 'So they did make him red!', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('They *did*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Nope. In the 1830s, a painter already showed Saint Nicholas in red.', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: SNC, bronStart: '1830', bronY: 1128, camera: { zoom: [1, 1.05] }, geluid: [[0.05, 'klap', 0.45], ['1830', 'tik', 0.5], ['red', 'ding', 0.5]],
      teken: h => schilder(h) + h.kin('Already *red*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'And over 150 years ago, a cartoonist drew Santa in a red suit.', bron: SNC, bronStart: '150', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['150', 'tik', 0.5], ['cartoonist', 'whoosh', 0.35], ['suit', 'pop', 0.5]],
      teken: h => tekenaar(h) + h.kin('A red *suit*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.0, stem: 'So Santa was always red?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Always* red?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Not always. For years he came in all kinds of colors and sizes.', in: 'zweep', bron: SNC, bronStart: 'colors', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.3, 'tik', 0.4], [0.5, 'tik', 0.4], [0.7, 'tik', 0.4], [0.9, 'tik', 0.4], [1.1, 'tik', 0.4], ['sizes', 'pop', 0.5]],
      teken: h => kleuren(h) + h.kin('All *colors*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'By the late 1920s, artists had settled on red with white fur.', bron: SNC, bronStart: '1920', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['1920', 'tik', 0.5], ['settled', 'stijg', 0.45], ['fur', 'ding', 0.5]],
      teken: h => standaard(h) + h.kin('Red + white *fur*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.0, stem: 'And then came Coca-Cola?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Then *Coke*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Yes! Red was already standard, and it matched their ads.', in: 'zweep', bron: FER, bronStart: 'matched', bronY: 1128, camera: { zoom: [1, 1.05] }, geluid: [[0.05, 'pop', 0.45], ['standard', 'tik', 0.45], ['matched', 'ding', 0.55]],
      teken: h => paste(h) + h.kin('It *matched*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: "Even Coca-Cola says it didn't create Santa. It helped shape him.", bron: COLA, bronStart: 'create', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['create', 'tik', 0.45], ['shape', 'stijg', 0.45]],
      teken: h => vorm(h) + h.kin('Helped *shape* him.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.0, stem: 'So who made Santa red?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Who* then?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'Not Coke. Santa was red first!', in: 'zweep', bron: SNC, bronStart: 'first', bronY: 1128, camera: { zoom: [1.03, 1.0], stoot: ['Not'] }, geluid: [['Not', 'boem', 0.6], [0.45, 'tik', 0.35], [0.63, 'tik', 0.35], [0.81, 'tik', 0.35], [0.99, 'tik', 0.35], ['first', 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Red *first*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
};
module.exports.OPT = OPT;
