// Gedeelde tekeningen en vaste instellingen voor de kerstweek zo 20 t/m za 26 dec 2026 (YS66–YS72).
// Besluit Andries zo 6 dec 2026 ±00:13 (MANON-2): "Kerstweek 20–26 dec (Recommended)", "Alle zeven (Recommended)";
// zo 6 dec ±08:32: "Ik wil nu gewoon even alles voor deze kanaal afmaken, deze sessie. Dus, ehm, de voorraad, de kerst, eh, ideeën, et cetera."
// Stijl 3 (Andries za 14 nov 2026 ±20:43: "stijl OK stijl 3"), watermerk (zo 15 nov ±12:50 en ±13:26). Eigen tekenwerk,
// zonder knipmaskers (YS60); doorzichtigheid op een losse lijn altijd met stroke-opacity (YS50).
const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#2F7D5B', DEN = '#2F6B4A', BLAUW = '#4E8FB8', PAARS = '#7A5CC9', ORANJE = '#E8822E';
const VLAK = '#FBF7EC', GRIJS = '#8A8F99', PAPIER = '#FFFDF5', HOUT = '#8A5A34', GOUD = '#E8B830', WIT = '#F4F1E6';
const klem = x => Math.max(0, Math.min(1, x));
const f1 = x => (+x).toFixed(1);
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
const tag = (x, y, tekst, kleur, op = 1, grootte = 30) => { const w = tekst.length * grootte * 0.62 + 28;
  return `<g opacity="${op}"><rect x="${f1(x - w / 2)}" y="${f1(y - grootte * 0.95)}" width="${f1(w)}" height="${f1(grootte * 1.35)}" rx="10" fill="${VLAK}" stroke="${I}" stroke-width="4"/>${label(x, y, tekst, kleur, 1, grootte)}</g>`; };
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
const glinster = (x, y, r, q) => { if (q <= 0) return ''; const k = r * Math.min(1, q);
  const d = `M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z`;
  return `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round" opacity="${Math.min(1, q * 2).toFixed(3)}"/>`; };
const kruis = (x, y, r, q) => q <= 0 ? '' : band(`M ${x - r} ${y - r} L ${x + r * (2 * Math.min(1, q * 2) - 1)} ${y - r + 2 * r * Math.min(1, q * 2)}`, 16, ROOD) + (q > 0.5 ? band(`M ${x + r} ${y - r} L ${f1(x + r - 2 * r * (q - 0.5) * 2)} ${f1(y - r + 2 * r * (q - 0.5) * 2)}`, 16, ROOD) : '');
const vinkje = (x, y, s, q) => q <= 0 ? '' : `<path d="M ${x - 30 * s} ${y} L ${x - 8 * s} ${y + 24 * s} L ${x + 34 * s} ${y - 28 * s}" fill="none" stroke="${GROEN}" stroke-width="${16 * s}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f1(130 * s * q)} 400"/>`;

// ---------------------------------------------------------------- kersttekeningen
const vlam = (x, y, s, t) => { const w = Math.sin(t * 11) * 3 * s;
  return `<path d="M ${f1(x)} ${f1(y - 34 * s)} Q ${f1(x + 16 * s + w)} ${f1(y - 8 * s)} ${f1(x)} ${f1(y + 4 * s)} Q ${f1(x - 16 * s + w)} ${f1(y - 8 * s)} ${f1(x)} ${f1(y - 34 * s)} Z" fill="${ORANJE}" stroke="${I}" stroke-width="${f1(4 * s)}"/><path d="M ${f1(x)} ${f1(y - 18 * s)} Q ${f1(x + 7 * s)} ${f1(y - 4 * s)} ${f1(x)} ${f1(y + 1 * s)} Q ${f1(x - 7 * s)} ${f1(y - 4 * s)} ${f1(x)} ${f1(y - 18 * s)} Z" fill="${GEEL}"/>`; };
const kaars = (x, y, s, t, aan = true) => `<rect x="${f1(x - 9 * s)}" y="${f1(y)}" width="${f1(18 * s)}" height="${f1(46 * s)}" rx="${f1(4 * s)}" fill="${WIT}" stroke="${I}" stroke-width="${f1(5 * s)}"/>` + (aan ? vlam(x, y - 2 * s, s, t + x) : '');
const lampje = (x, y, s, kleur, aan = 1) => `<circle cx="${f1(x)}" cy="${f1(y + 12 * s)}" r="${f1(20 * s)}" fill="${kleur}" fill-opacity="${(0.35 * aan).toFixed(3)}"/><rect x="${f1(x - 6 * s)}" y="${f1(y - 8 * s)}" width="${f1(12 * s)}" height="${f1(10 * s)}" fill="${GRIJS}" stroke="${I}" stroke-width="${f1(3 * s)}"/><ellipse cx="${f1(x)}" cy="${f1(y + 12 * s)}" rx="${f1(9 * s)}" ry="${f1(13 * s)}" fill="${aan > 0.5 ? kleur : '#C9C9C9'}" stroke="${I}" stroke-width="${f1(4 * s)}"/>`;
// boompje: punt op (x, y), hoogte ±300·s; opties: lampjes (0..1), kaarsen, ballen, ster, t
function boompje(x, y, s, o = {}) { const t = o.t || 0; let g = '';
  g += `<rect x="${f1(x - 16 * s)}" y="${f1(y + 270 * s)}" width="${f1(32 * s)}" height="${f1(40 * s)}" fill="#6E4627" stroke="${I}" stroke-width="${f1(5 * s)}"/>`;
  for (const [top, voet, br] of [[0, 110, 70], [70, 200, 105], [150, 285, 140]])
    g += `<path d="M ${f1(x)} ${f1(y + top * s)} L ${f1(x + br * s)} ${f1(y + voet * s)} Q ${f1(x)} ${f1(y + (voet + 18) * s)} ${f1(x - br * s)} ${f1(y + voet * s)} Z" fill="${DEN}" stroke="${I}" stroke-width="${f1(6 * s)}" stroke-linejoin="round"/>`;
  const plek = [[-24, 90], [30, 96], [-56, 180], [10, 170], [66, 186], [-90, 270], [-30, 258], [40, 270], [96, 266]];
  if (o.ballen !== false) plek.forEach(([bx, by], i) => { g += `<circle cx="${f1(x + bx * s)}" cy="${f1(y + by * s)}" r="${f1(10 * s)}" fill="${[ROOD, GEEL, BLAUW, WIT, PAARS][i % 5]}" stroke="${I}" stroke-width="${f1(4 * s)}"/>`; });
  if (o.kaarsen) [[-10, 52], [-70, 140], [60, 150], [-110, 236], [0, 226], [104, 238]].forEach(([kx, ky]) => { g += kaars(x + kx * s, y + ky * s, s * 0.6, t); });
  if (o.lampjes) [[-8, 60], [20, 130], [-40, 136], [48, 146], [-80, 224], [-6, 216], [80, 230]].forEach(([lx, ly], i) => { g += lampje(x + lx * s, y + ly * s, s * 0.7, [ROOD, GEEL, BLAUW][i % 3], o.lampjes); });
  if (o.ster !== false) { const p = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 11 : 26) * s; return `${f1(x + Math.cos(a) * r)} ${f1(y - 6 * s + Math.sin(a) * r)}`; }); g += `<path d="M ${p.join(' L ')} Z" fill="${GEEL}" stroke="${I}" stroke-width="${f1(5 * s)}" stroke-linejoin="round"/>`; }
  return g; }
const kous = (x, y, s, kleur = ROOD) => `<path d="M ${f1(x - 26 * s)} ${f1(y)} L ${f1(x + 26 * s)} ${f1(y)} L ${f1(x + 26 * s)} ${f1(y + 82 * s)} Q ${f1(x + 30 * s)} ${f1(y + 118 * s)} ${f1(x - 4 * s)} ${f1(y + 122 * s)} L ${f1(x - 50 * s)} ${f1(y + 124 * s)} Q ${f1(x - 76 * s)} ${f1(y + 122 * s)} ${f1(x - 70 * s)} ${f1(y + 98 * s)} Q ${f1(x - 62 * s)} ${f1(y + 78 * s)} ${f1(x - 26 * s)} ${f1(y + 76 * s)} Z" fill="${kleur}" stroke="${I}" stroke-width="${f1(6 * s)}" stroke-linejoin="round"/><rect x="${f1(x - 32 * s)}" y="${f1(y - 4 * s)}" width="${f1(64 * s)}" height="${f1(30 * s)}" rx="${f1(8 * s)}" fill="${WIT}" stroke="${I}" stroke-width="${f1(5 * s)}"/>`;
const munt = (x, y, r = 22) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${GOUD}" stroke="${I}" stroke-width="5"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.62)}" fill="none" stroke="#B8891C" stroke-width="4"/><circle cx="${f1(x - r * 0.35)}" cy="${f1(y - r * 0.35)}" r="${f1(r * 0.18)}" fill="#FFFFFF" fill-opacity="0.7"/>`;
const doos = (x, y, w, h, kleur, deksel = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="6" fill="${kleur}" stroke="${I}" stroke-width="6"/><rect x="${f1(x - 8)}" y="${f1(y - 22 - deksel)}" width="${f1(w + 16)}" height="26" rx="6" fill="${kleur}" stroke="${I}" stroke-width="6"/><rect x="${f1(x + w / 2 - 22)}" y="${f1(y - 14 - deksel)}" width="44" height="8" rx="4" fill="${I}"/>`;
const cadeau = (x, y, w, h, kleur, lint = GEEL) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="6" fill="${kleur}" stroke="${I}" stroke-width="6"/><path d="M ${f1(x + w / 2)} ${f1(y)} L ${f1(x + w / 2)} ${f1(y + h)} M ${f1(x)} ${f1(y + h * 0.42)} L ${f1(x + w)} ${f1(y + h * 0.42)}" stroke="${lint}" stroke-width="12"/><path d="M ${f1(x + w / 2)} ${f1(y)} Q ${f1(x + w / 2 - 30)} ${f1(y - 30)} ${f1(x + w / 2 - 5)} ${f1(y - 4)} Q ${f1(x + w / 2 + 30)} ${f1(y - 30)} ${f1(x + w / 2 + 5)} ${f1(y - 4)}" fill="${lint}" stroke="${I}" stroke-width="4"/>`;
const brief = (x, y, s = 1, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})"><rect x="-60" y="-38" width="120" height="76" rx="6" fill="${PAPIER}" stroke="${I}" stroke-width="6"/><path d="M -60 -38 L 0 8 L 60 -38" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><rect x="30" y="-28" width="20" height="24" fill="${ROOD}" stroke="${I}" stroke-width="3"/></g>`;
const kalender = (x, y, s, boven, groot, kleur = ROOD) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-80" y="-90" width="160" height="180" rx="12" fill="${PAPIER}" stroke="${I}" stroke-width="7"/><path d="M -80 -40 L 80 -40 L 80 -78 Q 80 -90 68 -90 L -68 -90 Q -80 -90 -80 -78 Z" fill="${kleur}" stroke="${I}" stroke-width="7"/>`
  + `<text x="0" y="-52" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="28" fill="#FFFFFF" letter-spacing="2">${boven}</text><text x="0" y="56" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="${String(groot).length > 3 ? 52 : 88}" fill="${I}">${groot}</text>`
  + `<circle cx="-44" cy="-90" r="9" fill="${I}"/><circle cx="44" cy="-90" r="9" fill="${I}"/></g>`;
const zon = (x, y, r, t, kleur = GEEL) => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + t * 0.4; return band(`M ${f1(x + Math.cos(a) * (r + 12))} ${f1(y + Math.sin(a) * (r + 12))} L ${f1(x + Math.cos(a) * (r + 32))} ${f1(y + Math.sin(a) * (r + 32))}`, 8, kleur); }).join('')
  + `<circle cx="${x}" cy="${y}" r="${r}" fill="${kleur}" stroke="${I}" stroke-width="7"/>`;
const vuur = (x, y, s, t) => { const w = Math.sin(t * 9) * 6 * s;
  return `<path d="M ${f1(x - 60 * s)} ${f1(y)} Q ${f1(x - 80 * s)} ${f1(y - 60 * s)} ${f1(x - 30 * s + w)} ${f1(y - 100 * s)} Q ${f1(x - 30 * s)} ${f1(y - 60 * s)} ${f1(x - 10 * s)} ${f1(y - 70 * s)} Q ${f1(x - 6 * s + w)} ${f1(y - 130 * s)} ${f1(x + 26 * s)} ${f1(y - 150 * s)} Q ${f1(x + 20 * s)} ${f1(y - 90 * s)} ${f1(x + 40 * s)} ${f1(y - 84 * s)} Q ${f1(x + 50 * s - w)} ${f1(y - 110 * s)} ${f1(x + 60 * s)} ${f1(y - 116 * s)} Q ${f1(x + 90 * s)} ${f1(y - 50 * s)} ${f1(x + 60 * s)} ${f1(y)} Z" fill="${ORANJE}" stroke="${I}" stroke-width="${f1(6 * s)}" stroke-linejoin="round"/>`
    + `<path d="M ${f1(x - 30 * s)} ${f1(y)} Q ${f1(x - 30 * s)} ${f1(y - 40 * s)} ${f1(x + w)} ${f1(y - 70 * s)} Q ${f1(x + 10 * s)} ${f1(y - 36 * s)} ${f1(x + 34 * s)} ${f1(y - 40 * s)} Q ${f1(x + 40 * s)} ${f1(y - 16 * s)} ${f1(x + 30 * s)} ${f1(y)} Z" fill="${GEEL}"/>`; };
// maretak: takje met blaadjes en witte besjes (bes = aantal besjes)
const maretak = (x, y, s, bes = 5) => { let g = band(`M ${f1(x)} ${f1(y)} L ${f1(x)} ${f1(y + 40 * s)}`, 7 * s, '#6E4627');
  g += `<path d="M ${f1(x - 30 * s)} ${f1(y)} L ${f1(x + 30 * s)} ${f1(y)}" stroke="${ROOD}" stroke-width="${f1(10 * s)}" stroke-linecap="round"/>`;
  for (const a of [-62, -28, 28, 62, 0]) { const r = a * Math.PI / 180, cx = x + Math.sin(r) * 46 * s, cy = y + 40 * s + Math.cos(r) * 40 * s;
    g += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(16 * s)}" ry="${f1(42 * s)}" transform="rotate(${f1(-a)} ${f1(cx)} ${f1(cy)})" fill="#7FA34A" stroke="${I}" stroke-width="${f1(5 * s)}"/>`; }
  for (let i = 0; i < bes; i++) { const a = (i - (bes - 1) / 2) * 0.5; g += `<circle cx="${f1(x + Math.sin(a) * 26 * s)}" cy="${f1(y + 48 * s + Math.cos(a) * 14 * s)}" r="${f1(11 * s)}" fill="#FFFFFF" stroke="${I}" stroke-width="${f1(4 * s)}"/>`; }
  return g; };
const hart = (x, y, s, kleur = ROOD) => `<path d="M ${f1(x)} ${f1(y + 30 * s)} Q ${f1(x - 60 * s)} ${f1(y - 10 * s)} ${f1(x - 30 * s)} ${f1(y - 36 * s)} Q ${f1(x - 8 * s)} ${f1(y - 52 * s)} ${f1(x)} ${f1(y - 24 * s)} Q ${f1(x + 8 * s)} ${f1(y - 52 * s)} ${f1(x + 30 * s)} ${f1(y - 36 * s)} Q ${f1(x + 60 * s)} ${f1(y - 10 * s)} ${f1(x)} ${f1(y + 30 * s)} Z" fill="${kleur}" stroke="${I}" stroke-width="${f1(6 * s)}" stroke-linejoin="round"/>`;
const kroon = (x, y, s) => `<path d="M ${f1(x - 40 * s)} ${f1(y + 20 * s)} L ${f1(x - 46 * s)} ${f1(y - 24 * s)} L ${f1(x - 20 * s)} ${f1(y)} L ${f1(x)} ${f1(y - 34 * s)} L ${f1(x + 20 * s)} ${f1(y)} L ${f1(x + 46 * s)} ${f1(y - 24 * s)} L ${f1(x + 40 * s)} ${f1(y + 20 * s)} Z" fill="${GOUD}" stroke="${I}" stroke-width="${f1(6 * s)}" stroke-linejoin="round"/>`;
const boek = (x, y, s, tekst = '', kleur = ROOD) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M -110 -70 Q -55 -86 0 -66 Q 55 -86 110 -70 L 110 70 Q 55 54 0 74 Q -55 54 -110 70 Z" fill="${PAPIER}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/><path d="M 0 -66 L 0 74" stroke="${I}" stroke-width="5"/>`
  + [-40, -14, 12, 38].map(yy => `<path d="M -92 ${yy} L -18 ${yy - 4} M 18 ${yy - 4} L 92 ${yy}" stroke="${GRIJS}" stroke-width="5" stroke-linecap="round"/>`).join('') + (tekst ? `<rect x="-60" y="-112" width="120" height="40" rx="8" fill="${kleur}" stroke="${I}" stroke-width="5"/><text x="0" y="-82" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="26" fill="#FFFFFF">${tekst}</text>` : '') + `</g>`;
const kerkje = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-70" y="-60" width="140" height="120" fill="#E9DCC4" stroke="${I}" stroke-width="7"/><path d="M -84 -58 L 0 -130 L 84 -58 Z" fill="${ROOD}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/><rect x="-14" y="-196" width="28" height="70" fill="#E9DCC4" stroke="${I}" stroke-width="6"/><path d="M 0 -232 L 0 -198 M -14 -218 L 14 -218" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M -22 60 L -22 10 Q 0 -14 22 10 L 22 60 Z" fill="#6E4627" stroke="${I}" stroke-width="6"/></g>`;

// vaste instellingen van een kerstshort
const STEMMEN = { vraag: { dienst: 'elevenlabs', stem: 'FGY2WhTYpPnrIDTdsKH5', naam: 'Laura', tempo: 1.12 }, antwoord: { dienst: 'elevenlabs', stem: 'TX3LPaxmHKxFdv7VOQHJ', naam: 'Liam', tempo: 1.12 } };
const basis = (code, map, nummer, onderwerp) => ({ code, versie: 2, vorm: 3, lus: 0.5, stijl: 3, watermerk: true, stemPlafond: 1500,
  stem: { stem: 'am_fenrir', tempo: 1.1 }, stemmen: STEMMEN,
  duo: { vloer: 1590, vraag: { code: 'A', x: 285, spiegel: false, fase: 0.4 }, antwoord: { code: 'D', x: 785, spiegel: true, fase: 1.9 } },
  map, nummer, onderwerp });

module.exports = { I, GEEL, ROOD, GROEN, DEN, BLAUW, PAARS, ORANJE, VLAK, GRIJS, PAPIER, HOUT, GOUD, WIT, klem, f1, pop, zicht, sch, label, tag, band, bonk, glinster, kruis, vinkje,
  vlam, kaars, lampje, boompje, kous, munt, doos, cadeau, brief, kalender, zon, vuur, maretak, hart, kroon, boek, kerkje, basis };
