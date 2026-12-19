// YS60 — Why do snowflakes have six arms?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Onderwerp: Andries do 3 dec 2026 ±20:27 ("Mix, 3 kerst + 4 (Recommended)"; ma 14 dec sneeuwvlokken). Script: scriptakkoord
// voor de hele week 13–19 dec, Andries za 5 dec 2026 ±19:08: "Eh, ik geef op heel de weekvoorraad het scriptakkoord."
// Werkwijze zoals YS54–YS59: animatie per stap, alles in het winterdecor, tekeningen in de stijl van het duo.
// Bronnen (uitgezocht za 5 dec 2026, zinnen nagelezen op de pagina's): Kenneth G. Libbrecht (Caltech), SnowCrystals.com
// ("Snowflake primer", "Myths and nonsense", "Guide to snowflakes"); NOAA NESDIS, "How do snowflakes form?" (2025).
// Niet gezegd: "elke vlok is een perfecte ster" (de meeste zijn onregelmatig), dat de V-vorm van het watermolecuul de
// zeshoek maakt (een misverstand), "nooit vijf of acht armen" (geen bron), "geen twee vlokken gelijk" als wet, dat
// twaalf armen ontstaan door bevriezen (de bron: twee kristallen botsen en blijven plakken).
const LIB = 'Libbrecht, Caltech';
const NES = 'NOAA NESDIS';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8', PAARS = '#7A5CC9';
const VLAK = '#FBF7EC', MESSING = '#C9962E', GRIJS = '#8A8F99';
const IJS = '#CFE8F5', IJSD = '#8FBFDF', IJSL = '#FFFFFF';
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
const LIJN = 9;
const duoCel = (d, basis, diep, dx = 10, dy = 12, rand = LIJN * 2) => { const id = uid('dc');
  return `<path d="${d}" fill="${I}" stroke="${I}" stroke-width="${rand}" stroke-linejoin="round"/>`
    + `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="${diep}"/><path d="${d}" fill="${basis}" transform="translate(${-dx} ${-dy})"/></g>`; };
const glans = (d, w = 10, o = 0.75) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w}" stroke-linecap="round" stroke-opacity="${o}"/>`;
const ellD = (cx, cy, rx, ry) => `M ${f1(cx - rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round"/>`;
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
const glinster = (x, y, r, q) => { if (q <= 0) return ''; const k = r * Math.min(1, q), d = `M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z`;
  return `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round" opacity="${Math.min(1, q * 2).toFixed(3)}"/>`; };
const zeshoekD = (x, y, r, rot = 0) => 'M ' + [0, 1, 2, 3, 4, 5].map(i => { const a = rot + i * Math.PI / 3; return `${f1(x + Math.cos(a) * r)} ${f1(y + Math.sin(a) * r)}`; }).join(' L ') + ' Z';

// ---------------------------------------------------------------- de sneeuwvlok
// Zes armen langs de hoeken van een zeshoekig plaatje. o.plaat: straal van het plaatje; o.arm 0..1: hoe ver de armen
// gegroeid zijn; o.zij 0..1: zijtakken; o.scheef: lengte per arm (lijst van 6); o.rot: draaiing (radialen); o.armen: 6 of 12.
function vlok(x, y, r, o = {}) {
  const rot = o.rot || 0, arm = o.arm ?? 1, zij = o.zij ?? 1, n = o.armen || 6, w = Math.max(8, r * 0.13), pl = o.plaat ?? r * 0.26;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = rot + i * 2 * Math.PI / n - Math.PI / 2, k = (o.scheef ? o.scheef[i % o.scheef.length] : 1), L = pl + (r - pl) * arm * k;
    if (L <= pl + 1) continue;
    const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L;
    d += `M ${f1(x + Math.cos(a) * pl * 0.9)} ${f1(y + Math.sin(a) * pl * 0.9)} L ${f1(ex)} ${f1(ey)} `;
    for (const [p, lz] of [[0.48, 0.34], [0.74, 0.24]]) { const pos = pl + (r - pl) * p * k; if (pos > L - 4) continue;
      const bx = x + Math.cos(a) * pos, by = y + Math.sin(a) * pos, ll = r * lz * zij * k * klem((L - pos) / (r * 0.2));
      if (ll < 3) continue;
      for (const z of [-1, 1]) { const b = a + z * Math.PI / 3; d += `M ${f1(bx)} ${f1(by)} L ${f1(bx + Math.cos(b) * ll)} ${f1(by + Math.sin(b) * ll)} `; } }
  }
  let g = d ? `<path d="${d}" fill="none" stroke="${I}" stroke-width="${f1(w + 13)}" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="${d}" fill="none" stroke="${IJSD}" stroke-width="${f1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="${d}" fill="none" stroke="${IJS}" stroke-width="${f1(w * 0.62)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${f1(-w * 0.18)} ${f1(-w * 0.18)})"/>` : '';
  // Plaatje zonder knipmasker (een knipmasker buiten beeld laat resvg vastlopen tijdens een zweep): donkere zeshoek met
  // daarop een iets kleinere, lichte zeshoek die naar linksboven verschoven is.
  if (pl > 2) g += `<path d="${zeshoekD(x, y, pl, rot - Math.PI / 2)}" fill="${I}" stroke="${I}" stroke-width="${f1(Math.max(10, w + 4))}" stroke-linejoin="round"/>`
    + `<path d="${zeshoekD(x, y, pl, rot - Math.PI / 2)}" fill="${IJSD}"/>`
    + `<path d="${zeshoekD(x - pl * 0.06, y - pl * 0.07, pl * 0.84, rot - Math.PI / 2)}" fill="${IJS}"/>`
    + `<path d="${zeshoekD(x, y, pl * 0.55, rot - Math.PI / 2)}" fill="none" stroke="${IJSL}" stroke-width="${f1(Math.max(3, w * 0.25))}" stroke-opacity="0.8"/>`;
  if (o.glans !== false && r > 60) g += glans(`M ${f1(x - pl * 0.5)} ${f1(y - pl * 0.35)} L ${f1(x - pl * 0.1)} ${f1(y - pl * 0.62)}`, Math.max(4, w * 0.3), 0.9);
  if (o.zeshoek) g += `<path d="${zeshoekD(x, y, pl * 1.25, rot - Math.PI / 2)}" fill="none" stroke="${ROOD}" stroke-width="9" stroke-opacity="${klem(o.zeshoek).toFixed(3)}" stroke-linejoin="round"/>`;
  return g;
}
// Vallende kleine vlokjes op de achtergrond
const sneeuw = h => { let s = '';
  for (let i = 0; i < 16; i++) { const sp = 60 + (i * 37) % 50, x = 60 + (i * 137.5) % 960 + 16 * Math.sin(h.t * 1.3 + i), y = 400 + ((i * 211 + h.t * sp) % 860);
    s += vlok(x, y, 12 + (i % 3) * 4, { rot: h.t * 0.4 + i, glans: false }); }
  return s; };

// ---------------------------------------------------------------- loep met het ijsrooster
// Honingraat: zuurstof (rood) op de hoeken van de zeshoeken, waterstof (wit) op de lijnen ertussen.
function loep(cx, cy, R, q, t) {
  const id = uid('lp');
  let b = `<rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#E4F1F8"/>`;
  const a = 56, hw = a * Math.sqrt(3), lijnen = [], ballen = [], hballen = [];
  for (let rr = -4; rr <= 4; rr++) for (let c = -4; c <= 4; c++) {
    const hx = cx + c * hw + (rr % 2 ? hw / 2 : 0), hy = cy + rr * a * 1.5;
    const af = Math.hypot(hx - cx, hy - cy) / R, zie = klem((q * 1.6 - af) * 3);
    if (zie <= 0) continue;
    const hoek = [0, 1, 2, 3, 4, 5].map(i => { const an = -Math.PI / 2 + i * Math.PI / 3; return [hx + Math.cos(an) * a, hy + Math.sin(an) * a]; });
    for (let i = 0; i < 6; i++) { const [x1, y1] = hoek[i], [x2, y2] = hoek[(i + 1) % 6];
      lijnen.push(`<path d="M ${f1(x1)} ${f1(y1)} L ${f1(x2)} ${f1(y2)}" stroke="${GRIJS}" stroke-width="7" stroke-opacity="${zie.toFixed(3)}"/>`);
      hballen.push(`<circle cx="${f1(x1 + (x2 - x1) * 0.32)}" cy="${f1(y1 + (y2 - y1) * 0.32)}" r="8" fill="#FFFFFF" stroke="${I}" stroke-width="4" opacity="${zie.toFixed(3)}"/>`);
      ballen.push(`<g opacity="${zie.toFixed(3)}">${duoCel(ellD(x1, y1, 15, 15), '#E8573F', '#B83A26', 3, 4, 10)}</g>`); }
  }
  b += lijnen.join('') + hballen.join('') + ballen.join('');
  // de middelste zeshoek oplichten
  b += `<path d="${zeshoekD(cx, cy, a, -Math.PI / 2)}" fill="${GEEL}" fill-opacity="${(0.35 * klem(q * 2 - 1)).toFixed(3)}" stroke="${GEEL}" stroke-width="10" stroke-opacity="${klem(q * 2 - 1).toFixed(3)}"/>`;
  let g = `<circle cx="${cx + 12}" cy="${cy + 16}" r="${R + 16}" fill="${I}" fill-opacity="0.16"/>`;
  g += `<path d="M ${cx + R * 0.7} ${cy + R * 0.7} L ${cx + R * 1.07} ${cy + R * 1.07}" stroke="${I}" stroke-width="58" stroke-linecap="round"/><path d="M ${cx + R * 0.71} ${cy + R * 0.71} L ${cx + R * 1.05} ${cy + R * 1.05}" stroke="#7A4B2A" stroke-width="40" stroke-linecap="round"/>`;
  g += `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R - 6}"/></clipPath><g clip-path="url(#${id})">${b}<ellipse cx="${cx - 90}" cy="${cy - 150}" rx="120" ry="60" fill="#FFFFFF" fill-opacity="0.18" transform="rotate(-30 ${cx - 90} ${cy - 150})"/></g>`;
  g += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${I}" stroke-width="28"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${MESSING}" stroke-width="13"/>`;
  return g;
}
// ---------------------------------------------------------------- fototoestel (voor de mooiste vlok)
function camera(x, y, s, flits) {
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += duoCel('M -90 -50 L -40 -50 L -28 -72 L 28 -72 L 40 -50 L 90 -50 Q 104 -50 104 -36 L 104 56 Q 104 70 90 70 L -90 70 Q -104 70 -104 56 L -104 -36 Q -104 -50 -90 -50 Z', '#3A3A44', '#26262E', 6, 8);
  g += duoCel(ellD(0, 10, 44, 44), '#5A6270', '#3E4450', 4, 5, 14) + `<circle cx="0" cy="10" r="24" fill="#1C2A3A"/><circle cx="-9" cy="0" r="8" fill="#FFFFFF" fill-opacity="0.8"/>`;
  g += `<rect x="54" y="-40" width="34" height="18" rx="4" fill="${flits > 0 ? '#FFFFFF' : '#C9D1DC'}" stroke="${I}" stroke-width="5"/>`;
  g += `</g>`;
  if (flits > 0 && flits < 1) g += `<circle cx="${x + 71 * s}" cy="${y - 31 * s}" r="${f1(30 + 90 * flits)}" fill="#FFFFFF" fill-opacity="${(0.8 * (1 - flits)).toFixed(3)}"/>`;
  return g;
}

// ---------------------------------------------------------------- scènes
const VX = 540, VY = 860;
// 1 · haak: een grote vlok die langzaam draait, zes armen tellen op
const haak = h => sneeuw(h) + sch(VX, VY, pop(h, 0, 0.3), vlok(VX, VY, 230, { rot: h.t * 0.25 }))
  + [0, 1, 2, 3, 4, 5].map(i => { const a = h.t * 0.25 + i * Math.PI / 3 - Math.PI / 2, q = klem((h.t - h.op('six', 0.9) - 0.08 * i) / 0.15);
    return q > 0 ? `<circle cx="${f1(VX + Math.cos(a) * 275)}" cy="${f1(VY + Math.sin(a) * 275)}" r="30" fill="${ROOD}" stroke="${I}" stroke-width="6" opacity="${q.toFixed(3)}"/>${label(f1(VX + Math.cos(a) * 275), f1(VY + Math.sin(a) * 275 + 13), i + 1, '#FFFFFF', q.toFixed(3), 36)}` : ''; }).join('');
// 2 · ijs is gemaakt van zeshoeken: de zeshoek in het midden licht op
const zeshoek = h => { const z = h.zacht(klem((h.t - h.op('hexagons', 1.0)) / 0.4));
  return sneeuw(h) + vlok(VX, VY, 230, { rot: h.t * 0.25 + 0.2, zeshoek: z }) + tag(905, 700, 'HEXAGON', ROOD, zicht(h, h.op('hexagons', 1.0), 0.2), 34); };
// 4 · in de loep: watermoleculen in een zeshoekig patroon
const rooster = h => { const q = h.zacht(klem((h.t - 0.1) / 1.6)), p = h.op('six', 2.2);
  return loep(VX, 870, 255, q, h.t) + tag(150, 700, 'O = OXYGEN', ROOD, zicht(h, 0.6, 0.2), 22) + tag(905, 700, 'SIX-SIDED', I, zicht(h, p, 0.2), 28); };
// 5 · eerst een plaatje, dan groeien de armen uit de zes hoeken
const groei = h => { const t1 = h.op('plate', 1.0), t2 = h.op('sprout', 2.2), p = h.zacht(klem((h.t - t1 + 0.3) / 0.6)), u = h.zacht(klem((h.t - t2) / 1.6));
  return sneeuw(h) + vlok(VX, VY, 230, { plaat: 26 + 40 * p, arm: u, zij: klem(u * 1.4 - 0.4), rot: 0.0 })
    + (u > 0 && u < 0.9 ? [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 - Math.PI / 2; return glinster(VX + Math.cos(a) * (66 + 164 * u), VY + Math.sin(a) * (66 + 164 * u), 18, 1); }).join('') : '')
    + tag(905, 700, u > 0.1 ? 'FROM CORNERS' : 'PLATE', u > 0.1 ? ROOD : I, zicht(h, t1, 0.2), 28); };
// 7 · ze praten niet met elkaar: spraakwolkje doorgestreept; dan reizen ze samen (de vlok zweeft)
const samen = h => { const t1 = h.op('talk', 0.6), t2 = h.op('travel', 1.4), z = h.zacht(klem((h.t - t2) / 1.2));
  const dx = -40 + 80 * z, dy = Math.sin(h.t * 2) * 10;
  const wolk = `<path d="M 760 720 Q 760 680 820 680 L 960 680 Q 1010 680 1010 720 L 1010 760 Q 1010 798 960 798 L 860 798 L 820 836 L 830 798 L 820 798 Q 760 798 760 760 Z" fill="${VLAK}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>${label(885, 758, '...', I, 1, 44)}`;
  const kruis = klem((h.t - t1 - 0.2) / 0.3);
  return sneeuw(h) + vlok(VX - 40 + dx, VY + dy, 210, { rot: 0.1 })
    + (h.t > t1 - 0.1 ? `<g opacity="${zicht(h, t1 - 0.1, 0.15)}">${wolk}${kruis > 0 ? band(`M 780 690 L ${f1(780 + 210 * kruis)} ${f1(690 + 100 * kruis)}`, 14, ROOD) : ''}</g>` : '')
    + (z > 0 ? [0, 1, 2].map(i => band(`M ${f1(VX + dx - 300 - i * 30)} ${f1(VY - 60 + i * 60)} L ${f1(VX + dx - 260 - i * 30)} ${f1(VY - 60 + i * 60)}`, 8, I)).join('') : ''); };
// 8 · zelfde weg door de wolk: drie lagen, bij elke laag groeien alle zes armen tegelijk
const LAGEN = [[700, 'COLD', '#DCEAF4'], [830, 'COLDER', '#C9DEEE'], [960, 'DAMP', '#E6EEF2']];
const reis = h => { const u = h.zacht(klem((h.t - 0.15) / Math.max(1.5, (h.duur || 3.6) - 0.6))), y = 680 + 280 * u;
  let g = LAGEN.map(([ly, t, k], i) => `<rect x="80" y="${ly - 60}" width="920" height="120" rx="40" fill="${k}" fill-opacity="0.75" stroke="${I}" stroke-width="4" stroke-dasharray="14 12"/>` + tag(200, ly + 12, t, i === 2 ? BLAUW : I, 1, 26)).join('');
  const arm = 0.25 + 0.75 * u, zij = klem((u - 0.35) * 2);
  g += vlok(560, y, 70 + 80 * u, { arm, zij, rot: 0.15 });
  g += tag(860, 1060, 'SAME CHANGES', ROOD, zicht(h, h.op('changes', 2.6), 0.2), 30);
  return g; };
// 10 · de meeste kristallen zijn scheef; voor foto's kiezen ze de mooiste
const SCHEEF = [[200, 760, 95, [1, 0.6, 0.9, 0.5, 0.8, 0.7], 0.3], [420, 930, 85, [0.7, 1, 0.5, 0.9, 0.6, 1], 1.2], [180, 980, 75, [0.5, 0.8, 1, 0.6, 0.4, 0.9], 2.0], [440, 720, 70, [0.9, 0.4, 0.7, 1, 0.6, 0.5], 0.8]];
const scheef = h => { const t1 = h.op('lopsided', 1.0), t2 = h.op('pretty', 2.4), f = klem((h.t - t2 - 0.2) / 0.5);
  return SCHEEF.map(([x, y, r, s, rt], i) => sch(x, y, pop(h, 0.1 + 0.12 * i, 0.3), vlok(x, y, r, { scheef: s, rot: rt, zij: 0.7 }))).join('')
    + sch(760, 900, pop(h, t2 - 0.4, 0.3), vlok(760, 900, 120, { rot: 0 })) + camera(870, 700, 0.8, f)
    + tag(330, 1095, 'LOPSIDED', I, zicht(h, t1, 0.2), 28) + tag(760, 1062, 'PICKED', ROOD, zicht(h, t2, 0.2), 30); };
// 11 · twee kristallen botsen en blijven plakken: twaalf armen
const twaalf = h => { const tb = h.op('stick', 1.8), u = h.zacht(klem((h.t - 0.1) / Math.max(0.5, tb - 0.1))), na = h.t > tb;
  if (!na) return sneeuw(h) + vlok(200 + 280 * u, VY, 150, { rot: h.t }) + vlok(880 - 280 * u, VY, 150, { rot: -h.t + 0.5 });
  return sneeuw(h) + vlok(VX, VY, 200, { rot: Math.PI / 6 + h.t * 0.3 }) + vlok(VX, VY, 200, { rot: h.t * 0.3 }) + bonk(VX, VY, klem((h.t - tb) / 0.5), 70)
    + tag(905, 700, '12 ARMS', ROOD, zicht(h, tb + 0.1, 0.2), 32); };
// 12 · slot: de grote vlok, de zeshoek in het midden
const slot = h => { const z = h.zacht(klem((h.t - h.op('hexagons', 1.6)) / 0.4));
  return sneeuw(h) + vlok(VX, VY, 230, { rot: h.t * 0.25, zeshoek: z }) + tag(905, 700, 'HEXAGONS!', ROOD, zicht(h, h.op('Six', 0.8), 0.2), 30); };

module.exports = {
  code: 'YS60',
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
  map: '2026-12-14-YS60-sneeuwvlok',
  nummer: 'No. 60',
  onderwerp: 'SNOWFLAKES',
  pakket: {
    dag: 'woensdag 30 december 2026', tijd: '20:00',
    gelezen: 'za 5 dec 2026',
    titel: 'Why do snowflakes have six arms?',
    intro: 'Because ice is made of hexagons. Inside ice, water molecules lock into a six-sided pattern, so a snow crystal starts as a tiny six-sided plate, and its arms sprout from the six corners. The arms match because they travel together: all six take the same path through the cloud and feel the same changes at the same time. Most snow crystals are lopsided, though, and some even have twelve arms, when two crystals collide and stick together.',
    feiten: ['"The six-fold symmetry you see in a snow crystal arises from the arrangement of water molecules in the ice crystal lattice." (Kenneth G. Libbrecht, Caltech)',
      'A star-shaped crystal begins as a small hexagonal plate, and "branches sprout from the six corners when the crystal grows larger". (Libbrecht)',
      '"the six arms all took the same path, and so each experienced the same changes at the same times", "even though the branches do not communicate with one another". (Libbrecht)',
      'Irregular crystals "are by far the most common type". (Libbrecht)',
      '"If two small six-branched snow crystals collide in mid-air, they might stick together and grow into a twelve-branched snowflake." (Libbrecht, Guide to snowflakes)'],
    bronnen: [['Kenneth G. Libbrecht (Caltech), "Snowflake primer", SnowCrystals.com', 'http://www.snowcrystals.com/science/science.html'],
      ['Kenneth G. Libbrecht, "Myths and nonsense", SnowCrystals.com', 'http://www.snowcrystals.com/myths/myths.html'],
      ['Kenneth G. Libbrecht, "Guide to snowflakes", SnowCrystals.com', 'http://www.snowcrystals.com/guide/guide.html'],
      ['NOAA NESDIS (NASA Space Place), "How do snowflakes form?" (August 27, 2025)', 'https://www.nesdis.noaa.gov/about/k-12-education/ice-snow/how-do-snowflakes-form']],
    hashtags: '#Shorts #snowflake #snow #science',
    tags: 'snowflake, why do snowflakes have six arms, snow crystal, ice, hexagon, water molecules, winter, snow science, physics, everyday science, why things are the way they are, shorts',
    md: [['Kenneth G. Libbrecht (Caltech), "Snowflake primer", SnowCrystals.com (gelezen 5 dec 2026)', 'http://www.snowcrystals.com/science/science.html',
      ['"The six-fold symmetry you see in a snow crystal arises from the arrangement of water molecules in the ice crystal lattice."',
        'Een sterkristal begint als een klein zeshoekig plaatje; "branches sprout from the six corners when the crystal grows larger".',
        '"the six arms all took the same path, and so each experienced the same changes at the same times"; "even though the branches do not communicate with one another".',
        '"The way snow crystals grow depends strongly on the temperature and humidity in the clouds."',
        '"irregular crystals ... are by far the most common type".']],
      ['Kenneth G. Libbrecht, "Myths and nonsense", SnowCrystals.com (gelezen 5 dec 2026)', 'http://www.snowcrystals.com/myths/myths.html',
      ['"I always select their most symmetrical crystals to display" (over de foto\'s). Daarom in de video: "Photos show the pretty ones."']],
      ['Kenneth G. Libbrecht, "Guide to snowflakes", SnowCrystals.com (gelezen 5 dec 2026)', 'http://www.snowcrystals.com/guide/guide.html',
      ['"If two small six-branched snow crystals collide in mid-air, they might stick together and grow into a twelve-branched snowflake."']],
      ['NOAA NESDIS (gemaakt door NASA Space Place, JPL), "How do snowflakes form?" (27 aug 2025; gelezen 5 dec 2026)', 'https://www.nesdis.noaa.gov/about/k-12-education/ice-snow/how-do-snowflakes-form',
      ['"the snowflake generally starts as a prism with six facets".']]],
    niet: '- Niet gezegd: dat elke vlok een perfecte ster is (de meeste zijn onregelmatig), dat de V-vorm van het watermolecuul de zeshoek maakt (een misverstand), "nooit vijf of acht armen" (geen bron), "geen twee vlokken gelijk" als wet, dat twaalf armen ontstaan door bevriezen (de bron zegt: botsen en blijven plakken). Het rooster in de loep is een vereenvoudigde tekening: zuurstof op de hoeken van de zeshoeken. Vlokken, loep, fototoestel, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'winter', duur: 1.0, stem: 'Why do snowflakes have six arms?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['six', 'tik', 0.4]],
      teken: h => haak(h) + h.kin('Six *arms*?', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'Because ice is made of hexagons!', bron: LIB, bronStart: 'hexagons', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['hexagons'] }, geluid: [['hexagons', 'boem', 0.6], ['hexagons', 'ding', 0.5]],
      teken: h => zeshoek(h) + h.kin('*Hexagons*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.0, stem: 'Hexagons? Inside ice?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Inside *ice*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'Yes! Water molecules in ice lock into a six-sided pattern.', in: 'zweep', bron: LIB, bronStart: 'molecules', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['lock', 'tik', 0.45], ['six', 'pop', 0.5]],
      teken: h => rooster(h) + h.kin('Six-sided *pattern*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'It starts as a tiny six-sided plate. Arms sprout from the corners.', bron: LIB, bronStart: 'plate', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['plate', 'pop', 0.5], ['sprout', 'stijg', 0.5]],
      teken: h => groei(h) + h.kin('Arms *sprout*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.0, stem: 'But why do all six arms match?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why do they *match*?', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: "They don't talk. They travel together!", in: 'zweep', bron: LIB, bronStart: 'talk', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [['talk', 'klap', 0.4], ['travel', 'whoosh', 0.5]],
      teken: h => samen(h) + h.kin('They *travel* together!', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'Same path through the cloud, same changes, at the same time.', bron: LIB, bronStart: 'path', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['path', 'whoosh', 0.4], ['changes', 'stijg', 0.45], ['time', 'pop', 0.5]],
      teken: h => reis(h) + h.kin('Same *path*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'winter', shot: 'dichtbij', duur: 1.0, stem: 'So every snowflake is a perfect star?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Perfect* stars?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'Nope! Most are lopsided. Photos show the pretty ones.', in: 'zweep', pose: { antwoord: 'verbaasd' }, bron: LIB, bronStart: 'lopsided', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'klap', 0.45], ['lopsided', 'tik', 0.45], ['pretty', 'ding', 0.5]],
      teken: h => scheef(h) + h.kin('Most are *lopsided*.', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'Some even get twelve arms, when two crystals stick together!', bron: LIB, bronStart: 'twelve', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['stick'] }, geluid: [[0.2, 'whoosh', 0.45], ['stick', 'boem', 0.6], ['stick', 'pop', 0.5]],
      teken: h => twaalf(h) + h.kin('*Twelve* arms!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'winter', duur: 1.0, stem: 'But the stars? Six arms, because ice is made of hexagons!', in: 'zweep', bron: LIB, bronStart: 'hexagons', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [['stars', 'klap', 0.4], ['hexagons', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Six *arms*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
};

// Nieuwe duo-stijl (stijl OK Andries za 19 dec 2026 19:47). Opening met een verrassend feit in plaats van een vraag
// (Libbrecht: de zeshoekige vorm komt van het kristalrooster van ijs); het museum is de thuisbasis, het duo reist naar
// de sneeuw en komt terug voor het slot. Outfit: wintermuts en sjaal. Geen kerstversiering (na 2e kerstdag).
{
  const DS = require('./duostijl.cjs'), V = require('./vitrine-dingen.cjs');
  module.exports = DS.zetOm(module.exports, {
    pas: {
      0: { wie: 'antwoord', stem: "Ice is built from tiny hexagons. That's why snowflakes have six arms!", bron: LIB, bronStart: 'hexagons', bronY: 1128,
        camera: { zoom: [1, 1.06], stoot: ['hexagons'] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['hexagons', 'ding', 0.45], ['six', 'tik', 0.4]],
        teken: h => zeshoek(h) + h.kin('*Hexagons*!', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    },
    weg: [1],
    thuis: [0, 1, 10],
    kast: { 0: [V.sneeuwvlok, V.ijsblok], 10: [V.sneeuwbol, V.want] },
    kleding: { vraag: 'sjaal', antwoord: 'wintermuts' },
  });
}
