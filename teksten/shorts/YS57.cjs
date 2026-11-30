// YS57 — Why does the moon look bigger near the horizon?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Werkwijze zoals YS54–YS56: animatie per stap, decor dat bij het onderwerp past (nieuw: nacht), tekeningen in de stijl van
// het duo. Plan en haak B ("de vraag"): Andries ma 30 nov 2026 ±22:48.
// Bronnen (uitgezocht ma 30 nov 2026): NASA Science, "The Moon Illusion: Why Does the Moon Look So Big Sometimes?" (2023,
// bijgewerkt 2025); Scientific American, Phil Plait, "Why Does the Moon Look Bigger Near the Horizon?" (2024); National
// Geographic, Nadia Drake (2016).
// Niet gezegd: de oorzaak als zeker feit (NASA en National Geographic: nog niet volledig verklaard; daarom "scientists think"),
// "de maan staat dichterbij", een percentage voor de afstand, supermaan.
const NASA = 'NASA';
const SA = 'Scientific American';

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

// ---------------------------------------------------------------- maan, heuvels, foto, liniaal, koepel, rails, hand, brein
const MAANL = '#F2B25C', MAANLD = '#D98A3A', MAANH = '#F4EFD8', MAANHD = '#D4CCB0', HEUVEL = '#26325A', HEUVEL2 = '#1E2A4A';
// De maan; laag 0..1 = oranje bij de horizon, plat 0..1 = een tikje platgedrukt
function maan(x, y, r, laag = 0, plat = 0, gloed = 1) {
  const basis = meng(MAANH, MAANL, laag), diep = meng(MAANHD, MAANLD, laag);
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(1 ${(1 - 0.14 * plat).toFixed(3)})">`;
  if (gloed > 0.01) g += `<circle cx="0" cy="0" r="${f1(r * 1.4)}" fill="${basis}" fill-opacity="${(0.12 * gloed).toFixed(3)}"/><circle cx="0" cy="0" r="${f1(r * 1.18)}" fill="${basis}" fill-opacity="${(0.2 * gloed).toFixed(3)}"/>`;
  g += duoCel(ellD(0, 0, r, r), basis, diep, r * 0.07, r * 0.08, Math.max(8, r * 0.07));
  g += [[-0.35, -0.2, 0.18], [0.25, 0.18, 0.22], [0.12, -0.46, 0.12], [-0.18, 0.42, 0.14], [0.5, -0.12, 0.1]].map(([a, b, c]) =>
    `<circle cx="${f1(a * r)}" cy="${f1(b * r)}" r="${f1(c * r)}" fill="${diep}" fill-opacity="0.55"/>`).join('');
  g += glans(`M ${f1(-0.7 * r)} ${f1(-0.25 * r)} Q ${f1(-0.6 * r)} ${f1(-0.62 * r)} ${f1(-0.25 * r)} ${f1(-0.72 * r)}`, Math.max(4, r * 0.06), 0.55);
  return g + `</g>`;
}
// De heuvels van het nachtdecor nog eens, alleen rond de maan (zodat de maan erachter opkomt)
const HEUVELS = 'M -60 1230 Q 120 1150 300 1210 Q 480 1130 700 1200 Q 900 1140 1140 1190 L 1140 1480 L -60 1480 Z';
const HEUVELS2 = 'M -60 1330 Q 260 1270 560 1320 Q 860 1270 1140 1310 L 1140 1480 L -60 1480 Z';
const heuvelsVoor = (x0 = 240, x1 = 840) => { const id = uid('hv');
  return `<clipPath id="${id}"><rect x="${x0}" y="900" width="${x1 - x0}" height="600"/></clipPath><g clip-path="url(#${id})">`
    + `<path d="${HEUVELS}" fill="${HEUVEL}" stroke="${I}" stroke-width="5"/><path d="${HEUVELS2}" fill="${HEUVEL2}" stroke="${I}" stroke-width="5"/></g>`; };
// Polaroid met een stukje nachthemel; maanY = hoogte van de maan in de foto (0 = bovenaan, 1 = bij de horizon)
function foto(x, y, w, maanY, onder, rMaan = 46, kantel = 0) {
  const h = w, id = uid('ft'), my = -h / 2 + 40 + maanY * (h - 150), laag = maanY;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${kantel})">`;
  g += `<rect x="${f1(-w / 2 - 20 + 8)}" y="${f1(-h / 2 - 20 + 10)}" width="${w + 40}" height="${h + 110}" rx="8" fill="${I}" fill-opacity="0.25"/>`;
  g += `<rect x="${f1(-w / 2 - 20)}" y="${f1(-h / 2 - 20)}" width="${w + 40}" height="${h + 110}" rx="8" fill="#FBF7EC" stroke="${I}" stroke-width="7"/>`;
  g += `<clipPath id="${id}"><rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">`;
  g += `<rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${w}" height="${h}" fill="#26315C"/>`;
  for (let i = 0; i < 14; i++) g += `<circle cx="${f1(-w / 2 + ((i * 97) % w))}" cy="${f1(-h / 2 + ((i * 61) % (h - 60)))}" r="2.5" fill="#FFFFFF" fill-opacity="0.7"/>`;
  g += maan(0, my, rMaan, laag, 0, 0.8);
  g += `<path d="M ${f1(-w / 2)} ${f1(h / 2 - 40)} Q ${f1(-w / 4)} ${f1(h / 2 - 80)} 0 ${f1(h / 2 - 50)} Q ${f1(w / 4)} ${f1(h / 2 - 85)} ${f1(w / 2)} ${f1(h / 2 - 55)} L ${f1(w / 2)} ${f1(h / 2)} L ${f1(-w / 2)} ${f1(h / 2)} Z" fill="${HEUVEL2}"/>`;
  g += `</g><rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${w}" height="${h}" fill="none" stroke="${I}" stroke-width="5"/>`;
  g += label(0, h / 2 + 62, onder, I, 1, 34);
  return { svg: g + `</g>`, maanY: my };
}
// Een maatstreep (liniaal) over een breedte b, gecentreerd op (x, y)
const maatstreep = (x, y, b, op = 1, kleur = GEEL) => `<g opacity="${klem(op).toFixed(3)}"><path d="M ${f1(x - b / 2)} ${y} L ${f1(x + b / 2)} ${y}" stroke="${I}" stroke-width="12" stroke-linecap="round"/>`
  + `<path d="M ${f1(x - b / 2)} ${y} L ${f1(x + b / 2)} ${y}" stroke="${kleur}" stroke-width="6" stroke-linecap="round"/>`
  + [x - b / 2, x + b / 2].map(px => `<path d="M ${f1(px)} ${y - 16} L ${f1(px)} ${y + 16}" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`).join('') + `</g>`;
// Een hand met gestrekte wijsvinger, van rechtsonder het beeld in; tip = punt van de vinger
function hand(tx, ty) {
  const bx = tx + 40, by = ty + 70;
  let g = `<path d="M 1180 1260 L ${f1(bx + 30)} ${f1(by + 70)}" stroke="${I}" stroke-width="${LIJN * 2 + 70}" stroke-linecap="round"/><path d="M 1180 1260 L ${f1(bx + 30)} ${f1(by + 70)}" stroke="${HUID}" stroke-width="70" stroke-linecap="round"/>`;
  g += duoCel(`M ${f1(bx - 40)} ${f1(by)} C ${f1(bx - 50)} ${f1(by + 60)} ${f1(bx + 10)} ${f1(by + 110)} ${f1(bx + 60)} ${f1(by + 96)} C ${f1(bx + 96)} ${f1(by + 80)} ${f1(bx + 80)} ${f1(by + 10)} ${f1(bx + 50)} ${f1(by - 4)} Z`, HUID, HUIDD, 6, 8, 14);
  g += `<path d="M ${f1(tx)} ${f1(ty + 8)} L ${f1(bx - 18)} ${f1(by + 20)}" stroke="${I}" stroke-width="${LIJN * 2 + 26}" stroke-linecap="round"/><path d="M ${f1(tx)} ${f1(ty + 8)} L ${f1(bx - 18)} ${f1(by + 20)}" stroke="${HUID}" stroke-width="26" stroke-linecap="round"/>`;
  g += `<ellipse cx="${f1(tx + 1)}" cy="${f1(ty + 6)}" rx="8" ry="10" fill="#FFE6D6"/>`;
  g += `<path d="M ${f1(bx + 6)} ${f1(by + 30)} Q ${f1(bx + 30)} ${f1(by + 38)} ${f1(bx + 46)} ${f1(by + 26)}" fill="none" stroke="${HUIDD}" stroke-width="6" stroke-linecap="round"/>`;
  return g;
}
// Een roze hersentje met gezichtje dat met een loep naar de maan kijkt; zoom 0..1 = loep vergroot de maan
function brein(x, y, s = 1, zoom = 1, knipoog = 0, maanX = 0, maanY = 0, rMaan = 50) {
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})">`;
  g += duoCel('M -110 20 C -150 -40 -110 -120 -40 -112 C -10 -150 70 -150 92 -100 C 160 -86 160 10 110 34 C 96 80 20 92 -10 70 C -60 96 -130 76 -110 20 Z', '#F7A8C0', '#E07A9C', 8, 10, 14);
  g += ['M -80 -40 Q -60 -70 -30 -60 Q -20 -90 10 -84', 'M 20 -100 Q 50 -110 70 -84 Q 100 -80 104 -50', 'M -70 30 Q -40 10 -10 30 Q 20 50 50 30', 'M 0 -56 Q 0 -20 -20 0'].map(d => `<path d="${d}" fill="none" stroke="#C45E80" stroke-width="7" stroke-linecap="round"/>`).join('');
  g += oog(-34, -6, 18, [0.5, -0.1], 0) + (knipoog > 0.5 ? `<path d="M 22 -4 Q 36 6 50 -4" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>` : oog(36, -6, 18, [0.5, -0.1], 0));
  g += wangen(0, 20, 54, 13) + `<path d="M -16 26 Q 0 42 18 26" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
  g += glans('M -96 -30 Q -90 -70 -56 -84', 8, 0.5);
  g += `</g>`;
  // loep met vergrote maan (in beeldcoördinaten)
  const lx = maanX, ly = maanY, R = rMaan * (1.2 + 0.9 * zoom), id = uid('lb');
  g += `<path d="M ${f1(x + 120 * s)} ${f1(y - 40 * s)} L ${f1(lx - R * 0.8)} ${f1(ly + R * 0.55)}" stroke="${I}" stroke-width="30" stroke-linecap="round"/><path d="M ${f1(x + 120 * s)} ${f1(y - 40 * s)} L ${f1(lx - R * 0.8)} ${f1(ly + R * 0.55)}" stroke="#7A4B2A" stroke-width="16" stroke-linecap="round"/>`;
  g += `<clipPath id="${id}"><circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(R)}"/></clipPath><circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(R)}" fill="#26315C"/>`;
  g += `<g clip-path="url(#${id})">${maan(lx, ly, rMaan * (1 + 0.7 * zoom), 1, 0, 0.6)}</g>`;
  g += `<circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(R)}" fill="none" stroke="${I}" stroke-width="20"/><circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(R)}" fill="none" stroke="${MESSING}" stroke-width="9"/>`;
  g += glans(`M ${f1(lx - R * 0.6)} ${f1(ly - R * 0.2)} A ${f1(R * 0.62)} ${f1(R * 0.62)} 0 0 1 ${f1(lx - R * 0.1)} ${f1(ly - R * 0.64)}`, 7, 0.8);
  return g;
}

// ---------------------------------------------------------------- scènes
// 1 · haak: een reusachtige maan komt op achter de heuvels
const haak = h => { const u = h.zacht(klem(h.t / 1.4)), my = 1290 - 190 * u;
  return maan(540, my, 205, 1, 0, 1) + heuvelsVoor(200, 880); };
// 2 · het brein zoomt in
const zoomt = h => { const z = h.zacht(klem((h.t - h.op('brain', 0.8)) / 0.6));
  return sch(540, 880, pop(h, 0, 0.3), maan(730, 850, 58, 1, 0, 0.8) + brein(290, 900, 1.1, z, h.t > h.op('tricking', 1.6) ? 1 : 0, 730, 850, 58)); };
// 4 · foto's: laag of hoog, even breed
const fotos = h => { const a = pop(h, 0.05, 0.3), b = pop(h, 0.35, 0.3), m = zicht(h, h.op('same', 2.2), 0.2);
  const L = foto(300, 850, 300, 0.92, 'LOW', 42, -4), H = foto(780, 850, 300, 0.05, 'HIGH', 42, 4);
  return sch(300, 850, a, L.svg + `<g transform="translate(300 850) rotate(-4)">${maatstreep(0, L.maanY - 60, 84, +m)}</g>`)
    + sch(780, 850, b, H.svg + `<g transform="translate(780 850) rotate(4)">${maatstreep(0, H.maanY - 60, 84, +m)}</g>`)
    + tag(540, 640, 'SAME WIDTH', ROOD, m, 30); };
// 5 · de lucht vergroot niet, ze drukt hem een tikje plat
const lucht = h => { const p = h.zacht(klem((h.t - h.op('squashes', 2.4)) / 0.5)), m = zicht(h, h.op('magnify', 1.0));
  let s = maan(650, 1050, 150, 1, p, 1) + heuvelsVoor(380, 920);
  if (p > 0.02) s += [-1, 1].map(z => pijl(650, 1050 + z * (150 + 90), 650, 1050 + z * (150 * (1 - 0.14 * p) + 14), ROOD, p.toFixed(3), 9)).join('');
  return s + tag(540, 680, 'NOT A MAGNIFIER', ROOD, m, 32) + tag(300, 930, 'A BIT FLATTER', I, p.toFixed(3), 30); };
// 7 · de platte koepel: de horizon lijkt verder weg dan boven je hoofd
const koepel = h => { const k = h.zacht(klem((h.t - h.op('flat', 1.6)) / 0.7)), v = zicht(h, h.op('horizon', 3.0), 0.25);
  let s = `<path d="M 100 1060 L 980 1060" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M 100 1060 L 980 1060" stroke="#4E6A5A" stroke-width="4"/>`;
  s += `<path d="M 160 1060 A 380 380 0 0 1 920 1060" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="14 12" stroke-opacity="${(0.55 * (1 - k)).toFixed(3)}"/>`;
  const top = 1060 - (380 - 190 * k);
  s += `<path d="M 160 1060 C 160 ${f1(top)} 920 ${f1(top)} 920 1060" fill="#4A5A8C" fill-opacity="0.25" stroke="${GEEL}" stroke-width="9" stroke-linecap="round"/>`;
  s += `<circle cx="540" cy="1036" r="22" fill="${ROOD}" stroke="${I}" stroke-width="6"/><circle cx="534" cy="1030" r="6" fill="#FFFFFF"/>`;
  if (v > 0) s += `<g opacity="${v}">${pijl(540, 1020, 540, f1(top + 40 + 0.75 * (1060 - top - 40) * 0.05), '#FFFFFF', 1, 7)}${pijl(510, 1040, 210, 1040, '#FFFFFF', 1, 7)}</g>`
    + tag(540, f1(top - 30), 'CLOSE', I, v, 28) + tag(330, 1000, 'FAR', ROOD, v, 32);
  return s + maan(205, 1010, 34, 1, 0, 0.6) + maan(540, f1(top + 4), 34, 0, 0, 0.6) + tag(540, 650, 'SKY = FLAT BOWL', I, zicht(h, h.op('flat', 1.6)), 30); };
// 8 · de rails-illusie (Ponzo): twee even grote manen, de verre lijkt groter
const rails = h => { const m = zicht(h, h.op('same', 3.6), 0.2);
  let s = `<path d="M 330 1110 L 520 640 M 750 1110 L 560 640" stroke="${I}" stroke-width="18" stroke-linecap="round"/><path d="M 330 1110 L 520 640 M 750 1110 L 560 640" stroke="#B9B2A4" stroke-width="8" stroke-linecap="round"/>`;
  for (let i = 0; i < 8; i++) { const u = i / 7, y = 1100 - 450 * (1 - Math.pow(1 - u, 1.6)), hw = 230 - 190 * (1 - Math.pow(1 - u, 1.6)); s += `<path d="M ${f1(540 - hw - 30 * (1 - u))} ${f1(y)} L ${f1(540 + hw + 30 * (1 - u))} ${f1(y)}" stroke="#8A5A34" stroke-width="${f1(14 - 9 * u)}" stroke-linecap="round" stroke-opacity="0.9"/>`; }
  s = `<g opacity="${zicht(h, 0.05, 0.3)}">${s}</g>`;
  s += sch(540, 730, pop(h, h.op('moons', 2.6), 0.3), maan(540, 730, 62, 1, 0, 0.5)) + sch(540, 1000, pop(h, h.op('moons', 2.6) + 0.15, 0.3), maan(540, 1000, 62, 1, 0, 0.5));
  return s + maatstreep(540, 650, 124, +m) + maatstreep(540, 1088, 124, +m) + tag(820, 870, 'SAME SIZE!', ROOD, m, 32); };
// 9 · de vingerproef: op armlengte bedekt je vingertop de maan, laag en hoog
const vinger = h => { const omhoog = h.zacht(klem((h.t - h.op('low', 2.8) - 0.15) / 0.6)), my = 1010 - 300 * omhoog;
  return maan(420, my, 30, 1 - omhoog, 0, 1) + heuvelsVoor(200, 700) + hand(420, my + 4)
    + tag(720, 680, "ARM'S LENGTH", I, zicht(h, h.op('arm', 0.9)), 28) + tag(720, 760, omhoog > 0.5 ? 'HIGH: FITS!' : 'LOW: FITS!', GROEN, zicht(h, h.op('covers', 1.9)), 28); };
// 10 · slot: zelfde maan, het brein zoomt in
const slot = h => { const z = h.zacht(klem((h.t - h.op('zooms', 1.2)) / 0.5));
  return maan(730, 850, 58, 1, 0, 0.8) + brein(290, 900, 1.1, z, 0, 730, 850, 58)
    + tag(540, 650, 'SAME MOON', ROOD, zicht(h, 0.2), 32); };

module.exports = {
  code: 'YS57',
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
  map: '2026-12-10-YS57-maanillusie',
  nummer: 'No. 57',
  onderwerp: 'MOON ILLUSION',
  pakket: {
    dag: 'donderdag 10 december 2026', tijd: '20:00',
    gelezen: 'ma 30 nov 2026',
    titel: 'Why does the moon look bigger near the horizon?',
    intro: 'The giant moon on the horizon is the same moon you see high in the sky: photos show it is the same width. The air does not magnify it; it even squashes it a little. Scientists think the trick is in your brain: it sees the sky as a flattened bowl, so the horizon seems farther away, and something that seems far but looks just as wide must be huge. Try it: at arm\'s length, your fingertip covers the moon, low or high.',
    feiten: ['"Photographs prove that the Moon is the same width near the horizon as when it\'s high in the sky" (NASA)',
      'The atmosphere does not magnify the moon; near the horizon it makes it look slightly squashed. (NASA; Scientific American)',
      'NASA astronauts in orbit also see the moon illusion, with no foreground objects. (NASA)',
      'A leading explanation: the Ponzo illusion and a sky that looks like a "flat-bottomed bowl" (Scientific American). NASA: "we still don\'t have a rock-solid scientific explanation for it."',
      'Test: hold up a finger at arm\'s length; "your fingernail and the Moon are about the same size." (NASA)'],
    bronnen: [['Preston Dyches, "The Moon Illusion: Why Does the Moon Look So Big Sometimes?", NASA Science (January 24, 2023; updated February 13, 2025)', 'https://science.nasa.gov/solar-system/moon/the-moon-illusion-why-does-the-moon-look-so-big-sometimes/'],
      ['Phil Plait, "Why Does the Moon Look Bigger Near the Horizon?", Scientific American (October 18, 2024)', 'https://www.scientificamerican.com/article/why-does-the-moon-look-bigger-near-the-horizon/'],
      ['Nadia Drake, "Why the Moon Looks Bigger Near the Horizon", National Geographic (December 13, 2016)', 'https://www.nationalgeographic.com/science/article/moon-illusion-explained-horizon-size-supermoon-space-science']],
    hashtags: '#Shorts #moon #moonillusion #science',
    tags: 'moon illusion, why does the moon look bigger, moon on the horizon, big moon, ponzo illusion, optical illusion, brain, astronomy, everyday science, why things are the way they are, shorts',
    md: [['Preston Dyches, "The Moon Illusion: Why Does the Moon Look So Big Sometimes?", NASA Science (24 jan 2023, bijgewerkt 13 feb 2025)', 'https://science.nasa.gov/solar-system/moon/the-moon-illusion-why-does-the-moon-look-so-big-sometimes/',
      ['"Photographs prove that the Moon is the same width near the horizon as when it\'s high in the sky"',
        'De platte vorm bij de horizon: "This is the result of the atmosphere acting like a weak lens."',
        '"NASA astronauts in orbit also see the Moon illusion, and they have no foreground objects."',
        '"we still don\'t have a rock-solid scientific explanation for it"; de Ponzo-illusie is "not a perfect explanation".',
        'Proef: een vinger op armlengte, "your fingernail and the Moon are about the same size"; ook een papieren koker of tussen je benen door kijken.']],
      ['Phil Plait, "Why Does the Moon Look Bigger Near the Horizon?", Scientific American (18 okt 2024)', 'https://www.scientificamerican.com/article/why-does-the-moon-look-bigger-near-the-horizon/',
      ['"Simple measurements of the moon show it\'s essentially the same size on the horizon as when it\'s overhead."',
        'De lucht maakt zon en maan "look squished, like flat ovals", niet groter.',
        '"The Ponzo illusion is the heart of the moon illusion, but there\'s more to it."; de hemel lijkt "more like a flat-bottomed bowl overhead".',
        'De illusie treedt ook op "when the horizon is empty, such as at sea or on the plains."']],
      ['Nadia Drake, "Why the Moon Looks Bigger Near the Horizon", National Geographic (13 dec 2016)', 'https://www.nationalgeographic.com/science/article/moon-illusion-explained-horizon-size-supermoon-space-science',
      ['Foto\'s laag en hoog: "exactly zero difference".', 'De hemel als "a gently flattened dome"; "no one yet agrees about what\'s going on."']]],
    niet: '- Niet gezegd: de oorzaak als zeker feit (NASA en National Geographic: nog niet volledig verklaard; daarom "scientists think"), "de maan staat dichterbij", een percentage voor de afstand, de supermaan. Maan, heuvels, foto\'s, liniaal, koepel, rails, hand, hersentje, decors en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'nacht', duur: 1.0, stem: 'Why is the moon so huge tonight?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.7], [0.5, 'stijg', 0.5]],
      teken: h => haak(h) + h.kin('So *huge*?!', { y: 300, g: 108, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: "It isn't. Your brain is tricking you!", bron: NASA, bronStart: 'brain', bronY: 1128, camera: { zoom: [1, 1.05] }, geluid: [['brain', 'pop', 0.5], ['tricking', 'tik', 0.5]],
      teken: h => zoomt(h) + h.kin('Your *brain* zooms!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'nacht', shot: 'dichtbij', duur: 1.0, stem: 'But it looks way bigger!', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Way *bigger*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: 'Photos prove it: low or high, the moon is the same width.', in: 'zweep', bron: NASA, bronStart: 'photos', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'tik', 0.4], [0.35, 'tik', 0.4], ['same', 'pop', 0.55]],
      teken: h => fotos(h) + h.kin('Same *width*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: "And the air doesn't magnify it. It even squashes it a little.", in: 'zweep', bron: NASA, bronStart: 'air', camera: { zoom: [1.02, 1.05] }, geluid: [['magnify', 'whoosh', 0.4], ['squashes', 'pop', 0.5]],
      teken: h => lucht(h) + h.kin('Not the *air*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'nacht', shot: 'dichtbij', duur: 1.0, stem: "Then what's going on?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin("Then *what*?", { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: 'Scientists think your brain sees the sky as a flat bowl, so the horizon seems farther away.', in: 'zweep', bron: SA, bronStart: 'flat', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [['flat', 'whoosh', 0.4], ['horizon', 'tik', 0.5]],
      teken: h => koepel(h) + h.kin('A *flat* sky.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: 'Same width, but farther away? Your brain decides it must be bigger. Like these two moons!', in: 'zweep', bron: SA, bronStart: 'brain', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['moons', 'pop', 0.5], ['bigger', 'stijg', 0.45]],
      teken: h => rails(h) + h.kin('Far = *bigger*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: "Try it: at arm's length, your fingertip covers the moon, low or high!", in: 'zweep', bron: NASA, bronStart: 'fingertip', camera: { zoom: [1, 1.04] }, geluid: [['covers', 'pop', 0.5], ['high', 'stijg', 0.45]],
      teken: h => vinger(h) + h.kin('Try your *fingertip*!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'nacht', duur: 1.0, stem: 'Same moon. Your brain just zooms in!', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: NASA, bronStart: 'moon', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [['zooms', 'stijg', 0.5], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Same *moon*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
};
