// Vaste cartoonfiguur voor kanaal 1 (vanaf YS40). Drie ontwerpen ter keuze; eigen werk, geen bestaand personage.
// Besluit Andries za 14 nov 2026: "vanaf YS40 een nieuwe weergave met een vaste eigen cartoonfiguur die elke
// short iets uitzoekt" (jesse-10, docs/manager/animatie-koers.md). Ronde 2 (za 14 nov, "betere figuren"):
// celschaduw en glans per vorm, handschoentjes met vingers, ogen met oogleden en wenkbrauwen, lijf dat meebuigt.
//
//   const F = require('./figuur.cjs');
//   F.teken('A', { x: 540, y: 1700, s: 1, pose: 'wijst', mond: 'open', knipper: 0 })  → SVG-groep
//
// Ontwerpen: A = Vraagteken, B = Memo (plakbriefje), C = Ekster.
// Poses: 'rust', 'wijst' (rechterarm naar boven-rechts), 'verbaasd' (armen omhoog, sprongetje).
// Mond: 'glim', 'open', 'o'. Het nulpunt is tussen de voeten; de figuur is ±540 eenheden hoog bij s = 1.
// Alles is vector, zodat short.cjs de figuur per beeld kan laten bewegen (knipperen, praten, wijzen).

const K = {
  papier: '#EFEAE0', inkt: '#16161A', grijs: '#6E6A62', signaal: '#D9432B', geel: '#F2C230', wit: '#FFFDF7',
  glas: '#CFE3EA', oranje: '#E8962E', rood: '#E24A30', roodDiep: '#A9311E', roodLicht: '#FF8A6E',
  memo: '#F8CC3E', memoDiep: '#D9A21C', memoLicht: '#FFE68A',
  zwart: '#23253A', zwartDiep: '#101119', blauw: '#2D4C86', groenblauw: '#2F7E86', witDiep: '#D9D2C4',
  wang: '#FF7D6B', huid: '#FFFDF7', handDiep: '#DCD5C7', messing: '#C9962E',
};
const LIJN = 9;
let teller = 0;
// twee hex-kleuren mengen (p = 0 → a, p = 1 → b)
const meng = (a, b, p) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - p) + parseInt(b.slice(i, i + 2), 16) * p).toString(16).padStart(2, '0')).join('');

// ------------------------------------------------------------------ bouwstenen
// Celschaduw: de vorm in de basiskleur, met een schaduwsikkel rechtsonder en een glans linksboven.
// `vorm(kleur)` geeft dezelfde vorm in één kleur terug (fill of stroke), zodat hij als masker kan dienen.
function cel(vorm, basis, diep, licht, { dx = 16, dy = 14, omtrek = LIJN, omtrekVorm = null } = {}) {
  const id = 'cel' + (++teller);
  let s = '';
  s += omtrekVorm ? omtrekVorm : `<g stroke="${K.inkt}" stroke-width="${omtrek * 2}" stroke-linejoin="round">${vorm(K.inkt)}</g>`;
  s += `<mask id="${id}" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="4000" height="4000">${vorm('#fff')}</mask>`;
  s += `<g mask="url(#${id})">${vorm(diep)}<g transform="translate(${-dx} ${-dy})">${vorm(basis)}</g>`;
  if (licht) s += `<g transform="translate(${-dx * 2.4} ${-dy * 2.4})" opacity="0.55"><g mask="url(#${id})">${vorm(licht)}</g></g><g transform="translate(${-dx * 2.4 - 10} ${-dy * 2.4 - 10})">${vorm(basis)}</g>`;
  s += `</g>`;
  return s;
}
// eenvoudiger: glansstreep
const glans = (d, w = 12, o = 0.75) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;

const oog = (x, y, r, kijk = [0, 0], open = 1, lid = 0) => {
  const rx = r * 0.82, ry = r;
  if (open < 0.15) return `<path d="M ${x - rx} ${y + 2} Q ${x} ${y + r * 0.45} ${x + rx} ${y + 2}" fill="none" stroke="${K.inkt}" stroke-width="${LIJN * 0.9}" stroke-linecap="round"/>`;
  const px = x + kijk[0] * rx * 0.36, py = y + kijk[1] * ry * 0.34, id = 'oog' + (++teller);
  let s = `<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry * open}"/></clipPath>`;
  s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry * open}" fill="${K.wit}"/>`;
  s += `<g clip-path="url(#${id})">`;
  s += `<ellipse cx="${x}" cy="${y + ry * 0.7}" rx="${rx}" ry="${ry * 0.5}" fill="#E6E0D4"/>`;
  s += `<ellipse cx="${px}" cy="${py}" rx="${r * 0.5}" ry="${r * 0.56}" fill="${K.inkt}"/>`;
  s += `<circle cx="${px - r * 0.17}" cy="${py - r * 0.22}" r="${r * 0.2}" fill="#fff"/><circle cx="${px + r * 0.16}" cy="${py + r * 0.18}" r="${r * 0.08}" fill="#fff"/>`;
  if (lid > 0) s += `<rect x="${x - rx - 4}" y="${y - ry - 4}" width="${rx * 2 + 8}" height="${ry * 2 * lid + 4}" fill="${K.lidKleur || K.inkt}" opacity="0"/>`;
  s += `</g>`;
  s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry * open}" fill="none" stroke="${K.inkt}" stroke-width="${LIJN * 0.75}"/>`;
  if (lid > 0) s += `<path d="M ${x - rx - 3} ${y - ry * (1 - 2 * lid)} Q ${x} ${y - ry * (1 - 2 * lid) - 6} ${x + rx + 3} ${y - ry * (1 - 2 * lid)}" fill="none" stroke="${K.inkt}" stroke-width="${LIJN * 0.75}" stroke-linecap="round"/>`;
  return s;
};
const wenkbrauw = (x, y, b, hoek = 0, hoog = 0, kleur = K.inkt, dik = 9) => {
  const a = hoek * Math.PI / 180, dx = Math.cos(a) * b / 2, dy = Math.sin(a) * b / 2;
  return `<path d="M ${x - dx} ${y - hoog - dy} Q ${x} ${y - hoog - 8} ${x + dx} ${y - hoog + dy}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/>`;
};
const wangen = (x, y, afstand, r = 16) => `<ellipse cx="${x - afstand}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="${K.wang}" opacity="0.55"/><ellipse cx="${x + afstand}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="${K.wang}" opacity="0.55"/>`;

// Een open mond: breedte w en diepte d, met tanden bovenin en een tong onderin.
const mondOpen = (x, y, w, d) => {
  const id = 'mond' + (++teller), p = `M ${x - w / 2} ${y - 4} Q ${x} ${y - 10} ${x + w / 2} ${y - 4} Q ${x + w * 0.4} ${y + d * 0.975} ${x} ${y + d} Q ${x - w * 0.4} ${y + d * 0.975} ${x - w / 2} ${y - 4} Z`;
  return `<clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="${K.inkt}"/>` +
    `<g clip-path="url(#${id})"><rect x="${x - w * 0.4}" y="${y - 10}" width="${w * 0.8}" height="${Math.min(w * 0.2, d * 0.36)}" rx="4" fill="#fff"/><ellipse cx="${x}" cy="${y + d * 0.975}" rx="${w * 0.34}" ry="${d * 0.3}" fill="${K.signaal}"/></g>` +
    `<path d="${p}" fill="none" stroke="${K.inkt}" stroke-width="${LIJN * 0.7}" stroke-linejoin="round"/>`;
};
const mond = (x, y, b, type) => {
  if (type === 'o') return `<ellipse cx="${x}" cy="${y + 6}" rx="${b * 0.26}" ry="${b * 0.34}" fill="${K.inkt}"/><ellipse cx="${x}" cy="${y + 6 + b * 0.16}" rx="${b * 0.16}" ry="${b * 0.1}" fill="${K.signaal}"/>`;
  // standen bij het praten (de generator kiest ze per klank): wijd open, half, klein, breed en dicht
  if (type === 'open') return mondOpen(x, y, b, b * 0.8);
  if (type === 'half') return mondOpen(x, y, b * 0.88, b * 0.52);
  if (type === 'klein') return mondOpen(x, y, b * 0.68, b * 0.3);
  if (type === 'breed') return mondOpen(x, y, b * 1.16, b * 0.4);
  if (type === 'dicht') return `<path d="M ${x - b * 0.36} ${y + 1} Q ${x} ${y + b * 0.17} ${x + b * 0.36} ${y + 1}" fill="none" stroke="${K.inkt}" stroke-width="${LIJN * 0.85}" stroke-linecap="round"/>`;
  return `<path d="M ${x - b / 2} ${y} Q ${x} ${y + b * 0.55} ${x + b / 2} ${y}" fill="none" stroke="${K.inkt}" stroke-width="${LIJN * 0.85}" stroke-linecap="round"/>` +
    `<path d="M ${x - b / 2 - 5} ${y - 3} Q ${x - b / 2} ${y + 2} ${x - b / 2 + 3} ${y + 5}" fill="none" stroke="${K.inkt}" stroke-width="${LIJN * 0.6}" stroke-linecap="round"/>`;
};

// rubberen arm: schouder → hand, met knik; dikke inktlijn met een dunne lichte binnenlijn
const arm = (sx, sy, hx, hy, buig = 20, dik = 14, kleur = K.inkt) => {
  const mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, l = Math.hypot(dx, dy) || 1;
  const cx = mx - dy / l * buig, cy = my + dx / l * buig;
  return `<path d="M ${sx} ${sy} Q ${cx} ${cy} ${hx} ${hy}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/>`;
};
// handschoen: palm met duim; `wijs` = gestrekte wijsvinger in richting `hoek` (graden)
function handschoen(x, y, hoek = 0, soort = 'vuist', schaal = 1) {
  const g = (inhoud) => `<g transform="translate(${x} ${y}) rotate(${hoek}) scale(${schaal})">${inhoud}</g>`;
  const omtrek = `stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"`;
  const manchet = `<rect x="-30" y="-15" width="14" height="30" rx="6" fill="${K.huid}" ${omtrek}/>`;
  if (soort === 'wijs') return g(manchet +
    `<path d="M -18 -16 Q 6 -24 16 -12 L 46 -12 Q 56 -6 46 0 L 16 0 Q 22 16 2 20 Q -20 22 -20 2 Z" fill="${K.huid}" ${omtrek}/>` +
    `<path d="M -2 -20 Q -10 -30 -2 -34 Q 8 -30 6 -18" fill="${K.huid}" ${omtrek}/>` +
    `<path d="M -10 8 Q 0 12 8 6" fill="none" stroke="${K.handDiep}" stroke-width="5" stroke-linecap="round"/>`);
  if (soort === 'open') return g(manchet +
    `<path d="M -18 -18 Q 0 -26 12 -20 L 30 -30 Q 38 -26 32 -18 L 40 -16 Q 46 -8 36 -4 L 40 4 Q 42 12 32 10 L 30 16 Q 24 24 14 18 Q -2 26 -18 14 Z" fill="${K.huid}" ${omtrek}/>` +
    `<path d="M -6 -22 Q -12 -36 -2 -38 Q 8 -34 6 -22" fill="${K.huid}" ${omtrek}/>`);
  return g(manchet + `<path d="M -18 -16 Q 4 -26 20 -12 Q 30 2 18 16 Q 0 26 -18 14 Z" fill="${K.huid}" ${omtrek}/>` +
    `<path d="M 4 -10 Q 14 -2 6 8" fill="none" stroke="${K.handDiep}" stroke-width="5" stroke-linecap="round"/>`);
}
const hoekVan = (sx, sy, hx, hy) => Math.atan2(hy - sy, hx - sx) * 180 / Math.PI;

const schoen = (x, y, richting = 1, kleur = K.inkt) =>
  `<g transform="translate(${x} ${y}) scale(${richting} 1)">` +
  `<path d="M -18 0 Q -22 -34 6 -32 Q 40 -30 44 -6 Q 44 0 38 0 Z" fill="${kleur}" stroke="${K.inkt}" stroke-width="${LIJN * 0.7}" stroke-linejoin="round"/>` +
  `<path d="M -18 0 L 40 0" stroke="${K.wit}" stroke-width="7" stroke-linecap="round"/>` +
  glans('M 0 -24 Q 14 -26 24 -20', 6, 0.5) + `</g>`;
const been = (x, y0, y1, richting = 1, dik = 13) =>
  `<path d="M ${x} ${y0} L ${x} ${y1 - 18}" stroke="${K.inkt}" stroke-width="${dik}" stroke-linecap="round"/>` + schoen(x, y1, richting);

const loep = (x, y, hoek = -40, r = 38) => {
  const a = hoek * Math.PI / 180, ex = x + Math.cos(a) * 52, ey = y + Math.sin(a) * 52;
  const gx = x + Math.cos(a) * (r + 54), gy = y + Math.sin(a) * (r + 54);
  return `<path d="M ${x - Math.cos(a) * 10} ${y - Math.sin(a) * 10} L ${ex} ${ey}" stroke="${K.inkt}" stroke-width="22" stroke-linecap="round"/>` +
    `<path d="M ${x - Math.cos(a) * 10} ${y - Math.sin(a) * 10} L ${ex} ${ey}" stroke="#7A4B2A" stroke-width="10" stroke-linecap="round"/>` +
    `<circle cx="${gx}" cy="${gy}" r="${r}" fill="${K.glas}" fill-opacity="0.8"/>` +
    `<circle cx="${gx}" cy="${gy}" r="${r}" fill="none" stroke="${K.inkt}" stroke-width="16"/>` +
    `<circle cx="${gx}" cy="${gy}" r="${r}" fill="none" stroke="${K.messing}" stroke-width="6"/>` +
    glans(`M ${gx - r * 0.55} ${gy - r * 0.05} A ${r * 0.58} ${r * 0.58} 0 0 1 ${gx - r * 0.05} ${gy - r * 0.6}`, 7, 0.9);
};
const pen = (x, y, hoek = -60) => `<g transform="translate(${x} ${y}) rotate(${hoek})">` +
  `<rect x="-16" y="-15" width="104" height="30" rx="10" fill="${K.rood}" stroke="${K.inkt}" stroke-width="7"/>` +
  `<rect x="-16" y="3" width="104" height="10" rx="5" fill="${K.roodDiep}" opacity="0.6"/>` +
  `<path d="M 88 -11 L 116 -2 Q 120 0 116 2 L 88 11 Z" fill="${K.wit}" stroke="${K.inkt}" stroke-width="6" stroke-linejoin="round"/>` +
  `<path d="M 108 -4 L 120 0 L 108 4 Z" fill="${K.signaal}"/>` +
  `<rect x="-18" y="-17" width="30" height="34" rx="8" fill="${K.inkt}"/>` + glans('M 20 -7 L 70 -7', 5, 0.6) + `</g>`;
const boekje = (x, y, hoek = -8) => `<g transform="translate(${x} ${y}) rotate(${hoek})">` +
  `<rect x="-40" y="-50" width="80" height="100" rx="7" fill="${K.witDiep}" stroke="${K.inkt}" stroke-width="7" transform="translate(6 6)"/>` +
  `<rect x="-40" y="-50" width="80" height="100" rx="7" fill="${K.wit}" stroke="${K.inkt}" stroke-width="7"/>` +
  [-22, -6, 10, 26].map(v => `<path d="M -26 ${v} L 26 ${v}" stroke="#B9B2A4" stroke-width="4"/>`).join('') +
  `<path d="M -26 -32 L 10 -32" stroke="${K.signaal}" stroke-width="7" stroke-linecap="round"/>` +
  [-38, -20, -2, 16, 34].map(v => `<circle cx="-40" cy="${v}" r="4" fill="${K.inkt}"/>`).join('') + `</g>`;
const verbaasdStreepjes = (x, y) => [[-62, -16, -78, -36], [0, -30, 0, -56], [62, -16, 78, -36]].map(([a, b, c, d]) =>
  `<path d="M ${x + a} ${y + b} L ${x + c} ${y + d}" stroke="${K.signaal}" stroke-width="10" stroke-linecap="round"/>`).join('');
const sterretje = (x, y, r = 14) => `<path d="M ${x} ${y - r} Q ${x + 2} ${y - 2} ${x + r} ${y} Q ${x + 2} ${y + 2} ${x} ${y + r} Q ${x - 2} ${y + 2} ${x - r} ${y} Q ${x - 2} ${y - 2} ${x} ${y - r} Z" fill="${K.geel}" stroke="${K.inkt}" stroke-width="4"/>`;

// ------------------------------------------------------------------ A · Vraagteken
function A(o) {
  const { pose, kijk, mondType, open } = o;
  const P = 'M -116 -386 C -116 -516, 116 -516, 116 -386 C 116 -304, 16 -296, 16 -216';
  const lijf = c => `<path d="${P}" fill="none" stroke="${c}" stroke-width="116" stroke-linecap="round"/>`;
  const buik = c => `<circle cx="16" cy="-100" r="68" fill="${c}"/>`;
  let s = '';
  s += been(-8, -64, 0, -1) + been(42, -64, 0, 1);
  s += cel(buik, K.rood, K.roodDiep, null, { dx: 14, dy: 12 });
  s += glans('M -26 -130 Q -24 -150 -6 -158', 12, 0.7);
  s += cel(lijf, K.rood, K.roodDiep, null, { dx: 16, dy: 14, omtrekVorm: `<path d="${P}" fill="none" stroke="${K.inkt}" stroke-width="136" stroke-linecap="round"/>` });
  s += glans('M -96 -404 C -98 -470, -40 -500, 8 -500', 14, 0.6) + glans('M 56 -496 Q 70 -490 80 -480', 10, 0.5);
  // gezicht bovenop de boog
  const br = pose === 'verbaasd' ? 14 : pose === 'wijst' ? 6 : 0;
  s += wenkbrauw(-34, -508, 34, -8, br) + wenkbrauw(34, -508, 34, pose === 'wijst' ? -14 : 8, pose === 'wijst' ? br + 6 : br);
  s += oog(-32, -474, 24, kijk, open) + oog(32, -474, 24, kijk, open);
  s += wangen(0, -446, 64, 14) + mond(0, -446, 36, mondType);
  if (pose === 'wijst') {
    s += arm(36, -244, 150, -336, -18) + handschoen(150, -336, hoekVan(36, -244, 150, -336) - 10, 'wijs');
    s += arm(-6, -236, -90, -176, 16) + loep(-90, -176, 210) + handschoen(-90, -176, 210, 'vuist', 0.95);
  } else if (pose === 'verbaasd') {
    s += arm(36, -244, 128, -344, -20) + handschoen(128, -344, -70, 'open');
    s += arm(-6, -236, -104, -330, 20) + loep(-104, -330, 230) + handschoen(-104, -330, 230, 'vuist', 0.95) + verbaasdStreepjes(0, -570);
  } else {
    s += arm(36, -244, 106, -160, -14) + loep(106, -160, -58) + handschoen(106, -160, -58, 'vuist', 0.95);
    s += arm(-6, -236, -74, -156, 14) + handschoen(-74, -156, 110, 'vuist');
  }
  return s;
}

// ------------------------------------------------------------------ B · Memo
function B(o) {
  const { pose, kijk, mondType, open } = o;
  const vel = 'M -140 -470 Q 0 -478 140 -470 Q 146 -340 140 -238 L 96 -190 Q -20 -186 -140 -192 Q -146 -330 -140 -470 Z';
  const blad = c => `<path d="${vel}" fill="${c}"/>`;
  let s = '';
  s += been(-48, -196, 0, -1) + been(48, -196, 0, 1);
  s += `<path d="M 96 -190 L 140 -238 L 150 -200 Z" fill="${K.inkt}" opacity="0.18"/>`; // schaduw onder de omgevouwen hoek
  s += cel(blad, K.memo, K.memoDiep, null, { dx: 18, dy: 16 });
  s += `<path d="M -124 -444 Q 0 -450 124 -444" stroke="#E7B52B" stroke-width="5" fill="none"/>`;
  s += [-404, -364, -324, -284, -244].map(v => `<path d="M -116 ${v} Q 0 ${v - 3} 116 ${v}" stroke="#EBBE3F" stroke-width="3" fill="none" opacity="0.7"/>`).join('');
  s += `<path d="M 140 -238 Q 112 -236 98 -228 Q 100 -206 96 -190 Z" fill="${K.memoLicht}" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`;
  s += glans('M -118 -448 L -118 -340', 10, 0.45);
  s += `<g transform="rotate(5 0 -478)"><rect x="-54" y="-500" width="108" height="44" rx="4" fill="#FFFFFF" fill-opacity="0.55" stroke="#A8A196" stroke-width="3"/>` +
    `<path d="M -54 -500 l 6 6 l -6 6 l 6 6 l -6 6 l 6 6 l -6 6 l 6 6 M 54 -500 l -6 6 l 6 6 l -6 6 l 6 6 l -6 6 l 6 6 l -6 6" fill="none" stroke="#A8A196" stroke-width="3"/></g>`;
  // gezicht
  const br = pose === 'verbaasd' ? 16 : pose === 'wijst' ? 6 : 0;
  s += wenkbrauw(-50, -404, 50, -6, br) + wenkbrauw(50, -404, 50, pose === 'wijst' ? -14 : 6, pose === 'wijst' ? br + 8 : br);
  s += oog(-48, -358, 28, kijk, open) + oog(48, -358, 28, kijk, open);
  s += wangen(0, -316, 84, 18) + mond(0, -310, 52, mondType);
  if (pose === 'wijst') {
    s += arm(134, -292, 234, -398, -18) + handschoen(234, -398, hoekVan(134, -292, 234, -398) - 8, 'wijs');
    s += arm(-136, -282, -204, -206, 16) + pen(-206, -204, -112) + handschoen(-204, -206, 200, 'vuist', 0.95);
  } else if (pose === 'verbaasd') {
    s += arm(134, -292, 222, -430, -20) + handschoen(222, -430, -70, 'open');
    s += arm(-136, -282, -214, -424, 20) + pen(-214, -422, -132) + handschoen(-214, -424, 240, 'vuist', 0.95) + verbaasdStreepjes(0, -552);
  } else {
    s += arm(134, -280, 182, -176, -14) + pen(182, -174, -72) + handschoen(182, -176, -70, 'vuist', 0.95);
    s += arm(-136, -274, -176, -174, 14) + handschoen(-176, -174, 110, 'vuist');
  }
  return s;
}

// ------------------------------------------------------------------ C · Ekster
function C(o) {
  const { pose, kijk, mondType, open } = o;
  let s = '';
  const poot = (x, r) => `<path d="M ${x} -96 L ${x} -14" stroke="${K.inkt}" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M ${x - 26 * r} -2 L ${x} -14 L ${x + 30 * r} -4 M ${x} -14 L ${x + 6 * r} 4" stroke="${K.inkt}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  s += poot(-36, -1) + poot(40, 1);
  // lange getrapte staart met groenblauwe glans
  const staart = c => `<path d="M -60 -168 Q -170 -110 -300 -40 Q -312 -18 -292 -8 Q -170 -56 -36 -104 Z" fill="${c}"/>`;
  s += cel(staart, K.zwart, K.zwartDiep, null, { dx: 8, dy: 8 });
  s += `<path d="M -110 -122 Q -200 -76 -284 -30" fill="none" stroke="${K.groenblauw}" stroke-width="12" stroke-linecap="round"/>`;
  s += `<path d="M -100 -142 Q -190 -98 -270 -54" fill="none" stroke="${K.blauw}" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
  // lijf
  const lijf = c => `<path d="M 0 -352 C 110 -352 128 -250 120 -170 C 112 -96 60 -76 0 -76 C -60 -76 -116 -100 -118 -180 C -120 -260 -100 -352 0 -352 Z" fill="${c}"/>`;
  s += cel(lijf, K.zwart, K.zwartDiep, null, { dx: 16, dy: 14 });
  const buik = c => `<path d="M 20 -258 C 82 -258 92 -190 86 -150 C 80 -104 50 -92 20 -92 C -14 -92 -40 -110 -40 -160 C -40 -210 -20 -258 20 -258 Z" fill="${c}"/>`;
  s += cel(buik, K.wit, K.witDiep, null, { dx: 10, dy: 10, omtrek: 3 });
  // tas
  s += `<path d="M -96 -318 L 98 -142" stroke="${K.inkt}" stroke-width="24" stroke-linecap="round"/><path d="M -96 -318 L 98 -142" stroke="${K.rood}" stroke-width="14" stroke-linecap="round"/>`;
  const tas = c => `<rect x="62" y="-168" width="92" height="72" rx="14" fill="${c}"/>`;
  s += cel(tas, K.rood, K.roodDiep, null, { dx: 8, dy: 8, omtrek: 4 });
  s += `<path d="M 62 -140 Q 108 -126 154 -140" fill="none" stroke="${K.inkt}" stroke-width="6"/><rect x="100" y="-138" width="16" height="16" rx="3" fill="${K.messing}" stroke="${K.inkt}" stroke-width="4"/>`;
  // kop
  const kop = c => `<circle cx="0" cy="-392" r="106" fill="${c}"/>`;
  s += cel(kop, K.zwart, K.zwartDiep, null, { dx: 14, dy: 12 });
  s += `<path d="M -10 -494 Q -4 -538 26 -532 M 6 -496 Q 26 -528 50 -512" fill="none" stroke="${K.inkt}" stroke-width="14" stroke-linecap="round"/>`;
  s += `<path d="M -78 -448 Q -46 -486 2 -490" fill="none" stroke="${K.blauw}" stroke-width="11" stroke-linecap="round"/>` + glans('M -84 -430 Q -80 -446 -70 -458', 8, 0.35);
  const br = pose === 'verbaasd' ? 14 : pose === 'wijst' ? 5 : 0;
  s += wenkbrauw(-40, -442, 40, -10, br, '#5A5F7E', 9) + wenkbrauw(40, -442, 40, pose === 'wijst' ? -16 : 10, pose === 'wijst' ? br + 8 : br, '#5A5F7E', 9);
  s += oog(-38, -404, 32, kijk, open) + oog(38, -404, 32, kijk, open);
  // snavel
  const bo = mondType === 'open' ? 18 : mondType === 'o' ? 12 : 0;
  if (bo) s += `<path d="M -22 -350 Q 0 -344 22 -350 L 2 ${-322 + bo} Z" fill="${K.inkt}" stroke="${K.inkt}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M -18 -346 Q 0 -340 18 -346 L 2 ${-326 + bo} Z" fill="${K.signaal}" opacity="0.8"/>`;
  s += `<path d="M -30 -366 Q 0 -384 30 -366 Q 26 -352 4 ${-334 + (bo ? -6 : 0)} Q -24 -350 -30 -366 Z" fill="${K.geel}" stroke="${K.inkt}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M -20 -366 Q 0 -376 18 -368" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
  // vleugels: veren aan het eind, witte vlek bij de schouder
  const vleugel = (sx, sy, hx, hy, spiegel) => {
    const h = hoekVan(sx, sy, hx, hy), l = Math.hypot(hx - sx, hy - sy);
    const v = c => `<path d="M 0 -26 Q ${l * 0.5} -32 ${l + 10} -18 L ${l + 34} -20 Q ${l + 40} -10 ${l + 26} -4 L ${l + 38} 2 Q ${l + 40} 14 ${l + 22} 12 L ${l + 26} 22 Q ${l + 20} 32 ${l} 22 Q ${l * 0.5} 26 0 26 Z" fill="${c}"/>`;
    return `<g transform="translate(${sx} ${sy}) rotate(${h}) scale(1 ${spiegel ? -1 : 1})">` +
      cel(v, K.zwart, K.zwartDiep, null, { dx: 6, dy: 8 }) +
      `<path d="M ${l * 0.45} 8 Q ${l * 0.75} 10 ${l + 16} 4" fill="none" stroke="${K.blauw}" stroke-width="8" stroke-linecap="round"/>` +
      `<ellipse cx="${l * 0.2}" cy="-6" rx="${l * 0.2}" ry="16" fill="${K.wit}" stroke="${K.inkt}" stroke-width="5"/></g>`;
  };
  if (pose === 'wijst') s += vleugel(-96, -250, -150, -172, true) + boekje(-160, -168, 8) + vleugel(96, -262, 196, -330, false);
  else if (pose === 'verbaasd') s += vleugel(-96, -262, -196, -420, true) + vleugel(96, -262, 196, -420, false) + verbaasdStreepjes(0, -570) + sterretje(-150, -500) + sterretje(160, -510, 11);
  else s += vleugel(-96, -250, -150, -172, true) + boekje(-160, -168, 8) + vleugel(96, -250, 132, -150, false);
  return s;
}

// ------------------------------------------------------------------ D · Peertje
// Een gloeilamp die oplicht als hij iets ontdekt: het "aha" van elke short.
function D(o) {
  const { pose, kijk, mondType, open } = o;
  // gloei: 0 = uit, 1 = volop aan (een getal ertussen = opgloeien); zonder opgave brandt hij alleen bij verbazing
  const gloei = typeof o.aan === 'number' ? Math.max(0, Math.min(1, o.aan)) : (o.aan ?? pose === 'verbaasd') ? 1 : 0, aan = gloei > 0.5;
  let s = '';
  s += been(-34, -150, 0, -1) + been(34, -150, 0, 1);
  if (gloei > 0.02) s += `<g opacity="${gloei.toFixed(3)}">` + Array.from({ length: 9 }, (_, i) => {
    const a = (-180 + i * 22.5) * Math.PI / 180, r1 = 170, r2 = 214;
    return `<path d="M ${Math.cos(a) * r1} ${-400 + Math.sin(a) * r1} L ${Math.cos(a) * r2} ${-400 + Math.sin(a) * r2}" stroke="${K.geel}" stroke-width="14" stroke-linecap="round"/>` +
      `<path d="M ${Math.cos(a) * r1} ${-400 + Math.sin(a) * r1} L ${Math.cos(a) * r2} ${-400 + Math.sin(a) * r2}" stroke="${K.inkt}" stroke-width="3" stroke-linecap="round" stroke-opacity="0.25"/>`;
  }).join('') + `<circle cx="0" cy="-400" r="190" fill="${K.geel}" fill-opacity="0.18"/></g>`;
  // fitting: metalen ringen
  const fitting = c => `<path d="M -70 -262 L 70 -262 L 64 -180 Q 0 -168 -64 -180 Z" fill="${c}"/>`;
  s += cel(fitting, '#C4BFB5', '#8F8A81', null, { dx: 8, dy: 6 });
  s += [-240, -218, -196].map(v => `<path d="M -68 ${v} Q 0 ${v + 10} 68 ${v}" fill="none" stroke="${K.inkt}" stroke-width="6" stroke-linecap="round"/>`).join('');
  s += `<path d="M -30 -176 Q 0 -150 30 -176 Z" fill="${K.inkt}"/>`;
  // glas
  const glasvorm = 'M -66 -262 C -66 -300 -146 -328 -146 -408 C -146 -492 -80 -548 0 -548 C 80 -548 146 -492 146 -408 C 146 -328 66 -300 66 -262 Z';
  const bol = c => `<path d="${glasvorm}" fill="${c}"/>`;
  s += cel(bol, meng('#FFF5D2', '#FFE56B', gloei), meng('#EADDB0', '#F4C53A', gloei), null, { dx: 16, dy: 14 });
  // gloeidraad
  s += `<path d="M -22 -264 L -26 -318 M 22 -264 L 26 -318" stroke="#8F8A81" stroke-width="5" fill="none"/>`;
  s += `<path d="M -26 -318 q 6 -14 12 0 q 6 14 12 0 q 6 -14 12 0 q 6 14 12 0" fill="none" stroke="${aan ? K.signaal : K.oranje || '#E8962E'}" stroke-width="6" stroke-linecap="round"/>`;
  s += glans('M -112 -420 C -110 -476 -74 -514 -24 -524', 16, 0.8) + glans('M -116 -380 L -114 -364', 14, 0.7);
  const br = pose === 'verbaasd' ? 16 : pose === 'wijst' ? 6 : 0;
  s += wenkbrauw(-46, -466, 42, -8, br) + wenkbrauw(46, -466, 42, pose === 'wijst' ? -14 : 8, pose === 'wijst' ? br + 8 : br);
  s += oog(-44, -428, 28, kijk, open) + oog(44, -428, 28, kijk, open);
  s += wangen(0, -390, 82, 16) + mond(0, -390, 56, mondType);
  if (pose === 'wijst') {
    s += arm(66, -228, 196, -330, -18) + handschoen(196, -330, hoekVan(66, -228, 196, -330) - 8, 'wijs');
    s += arm(-66, -224, -140, -150, 16) + handschoen(-140, -150, 120, 'vuist');
  } else if (pose === 'verbaasd') {
    s += arm(66, -228, 176, -320, -18) + handschoen(176, -320, -60, 'open');
    s += arm(-66, -228, -176, -320, 18) + handschoen(-176, -320, -120, 'open', 1).replace('scale(1)', 'scale(1 -1)');
  } else {
    s += arm(66, -224, 128, -150, -14) + handschoen(128, -150, 70, 'vuist');
    s += arm(-66, -224, -128, -150, 14) + handschoen(-128, -150, 110, 'vuist');
  }
  return s;
}

// ------------------------------------------------------------------ E · Robot
// Een archiefrobot: zijn lijf is een archiefkast met een lade vol bronnen.
function E(o) {
  const { pose, kijk, mondType, open } = o;
  const T = '#3E9A94', TD = '#2A6E6A';
  let s = '';
  s += been(-46, -120, 0, -1, 16) + been(46, -120, 0, 1, 16);
  // lijf: archiefkast
  const kast = c => `<rect x="-118" y="-338" width="236" height="222" rx="22" fill="${c}"/>`;
  s += cel(kast, T, TD, null, { dx: 14, dy: 12 });
  s += [[-80, -306], [80, -306], [-80, -148], [80, -148]].map(([x, y]) => `<circle cx="${x + (x < 0 ? -18 : 18)}" cy="${y}" r="6" fill="${TD}" stroke="${K.inkt}" stroke-width="3"/>`).join('');
  const lade = (y, h, uit) => {
    let l = '';
    if (uit) l += `<g transform="rotate(-6 -30 ${y})"><rect x="-48" y="${y - 44}" width="66" height="60" rx="3" fill="${K.wit}" stroke="${K.inkt}" stroke-width="5"/><path d="M -38 ${y - 30} L 6 ${y - 30} M -38 ${y - 18} L 6 ${y - 18}" stroke="#B9B2A4" stroke-width="4"/></g>` +
      `<g transform="rotate(8 30 ${y})"><rect x="0" y="${y - 50}" width="62" height="60" rx="3" fill="${K.memo}" stroke="${K.inkt}" stroke-width="5"/></g>`;
    l += `<rect x="-86" y="${y}" width="172" height="${h}" rx="10" fill="#49ABA4" stroke="${K.inkt}" stroke-width="7" ${uit ? 'transform="translate(0 10)"' : ''}/>`;
    l += `<rect x="-34" y="${y + 14}" width="68" height="30" rx="4" fill="${K.wit}" stroke="${K.inkt}" stroke-width="5" ${uit ? 'transform="translate(0 10)"' : ''}/>`;
    l += `<text x="0" y="${y + 37}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="20" fill="${K.inkt}" ${uit ? 'transform="translate(0 10)"' : ''}>A–Z</text>`;
    l += `<rect x="-26" y="${y + h - 22}" width="52" height="12" rx="6" fill="#C4BFB5" stroke="${K.inkt}" stroke-width="4" ${uit ? 'transform="translate(0 10)"' : ''}/>`;
    return l;
  };
  s += lade(-310, 96, pose === 'verbaasd') + lade(-200, 70, false);
  // nek
  s += `<rect x="-26" y="-372" width="52" height="40" fill="#8F8A81" stroke="${K.inkt}" stroke-width="7"/>`;
  // kop
  const kop = c => `<rect x="-128" y="-552" width="256" height="186" rx="40" fill="${c}"/>`;
  s += `<path d="M 0 -552 L 0 -612" stroke="${K.inkt}" stroke-width="9"/>`;
  s += `<circle cx="0" cy="-622" r="${pose === 'verbaasd' ? 22 : 18}" fill="${K.signaal}" stroke="${K.inkt}" stroke-width="6"/>` + glans('M -8 -630 L -4 -634', 6, 0.8);
  if (pose === 'verbaasd') s += `<circle cx="0" cy="-622" r="40" fill="${K.signaal}" opacity="0.2"/>`;
  s += [-1, 1].map(z => `<rect x="${z * 128 - (z < 0 ? 22 : 0)}" y="-492" width="22" height="62" rx="8" fill="#C4BFB5" stroke="${K.inkt}" stroke-width="6"/>`).join('');
  s += cel(kop, T, TD, null, { dx: 14, dy: 12 });
  s += glans('M -100 -520 L -100 -470', 12, 0.45);
  s += `<rect x="-104" y="-530" width="208" height="140" rx="28" fill="#DDEFEA" stroke="${K.inkt}" stroke-width="6"/>`;
  const br = pose === 'verbaasd' ? 14 : pose === 'wijst' ? 5 : 0;
  s += wenkbrauw(-44, -500, 40, -8, br, K.inkt, 8) + wenkbrauw(44, -500, 40, pose === 'wijst' ? -14 : 8, pose === 'wijst' ? br + 8 : br, K.inkt, 8);
  s += oog(-44, -462, 26, kijk, open) + oog(44, -462, 26, kijk, open);
  s += wangen(0, -426, 76, 14) + mond(0, -428, 40, mondType);
  if (pose === 'wijst') {
    s += arm(116, -300, 226, -396, -18) + handschoen(226, -396, hoekVan(116, -300, 226, -396) - 8, 'wijs');
    s += arm(-116, -290, -186, -200, 16) + handschoen(-186, -200, 120, 'vuist');
  } else if (pose === 'verbaasd') {
    s += arm(116, -300, 214, -420, -18) + handschoen(214, -420, -70, 'open');
    s += arm(-116, -300, -214, -420, 18) + handschoen(-214, -420, -110, 'open').replace('scale(1)', 'scale(1 -1)') + verbaasdStreepjes(0, -660);
  } else {
    s += arm(116, -290, 162, -170, -14) + handschoen(162, -170, 70, 'vuist');
    s += arm(-116, -290, -162, -170, 14) + handschoen(-162, -170, 110, 'vuist');
  }
  return s;
}

// ------------------------------------------------------------------ F · Mol
// Een mol die de geschiedenis opgraaft: mijnhelm met lamp, grote bril (mollen zien slecht), graafpoten en een kwastje.
function F(o) {
  const { pose, kijk, mondType, open } = o;
  const BR = '#6F5D55', BD = '#4A3D38', ROZE = '#F3A0A2', ROZED = '#D97A80';
  let s = '';
  // voeten
  s += [-1, 1].map(z => `<g transform="translate(${z * 44} -8) scale(${z} 1)"><path d="M -30 8 Q -34 -30 8 -28 Q 50 -24 50 4 Z" fill="${ROZE}" stroke="${K.inkt}" stroke-width="7" stroke-linejoin="round"/>` +
    `<path d="M 30 -6 L 30 6 M 42 -8 L 42 4" stroke="${ROZED}" stroke-width="5" stroke-linecap="round"/></g>`).join('');
  // lijf
  const lijf = c => `<path d="M 0 -480 C 96 -480 136 -390 138 -290 C 140 -160 104 -40 0 -40 C -104 -40 -140 -160 -138 -290 C -136 -390 -96 -480 0 -480 Z" fill="${c}"/>`;
  s += cel(lijf, BR, BD, null, { dx: 16, dy: 14 });
  s += Array.from({ length: 10 }, (_, i) => { const x = -96 + (i % 5) * 46, y = -230 + Math.floor(i / 5) * 90 + (i % 2) * 20; return `<path d="M ${x} ${y} q 6 -10 12 0" fill="none" stroke="${BD}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`; }).join('');
  const buik = c => `<ellipse cx="6" cy="-170" rx="76" ry="96" fill="${c}"/>`;
  s += cel(buik, '#A79387', '#8C796E', null, { dx: 8, dy: 8, omtrek: 3 });
  // snuit, neus, snorharen
  s += `<ellipse cx="0" cy="-322" rx="58" ry="40" fill="#8E7B72" stroke="${K.inkt}" stroke-width="7"/>`;
  s += `<path d="M -50 -318 L -110 -330 M -50 -306 L -108 -300 M 50 -318 L 110 -330 M 50 -306 L 108 -300" stroke="${K.inkt}" stroke-width="4" stroke-linecap="round"/>`;
  const neus = c => `<ellipse cx="0" cy="-346" rx="32" ry="24" fill="${c}"/>`;
  s += cel(neus, ROZE, ROZED, null, { dx: 6, dy: 6, omtrek: 4 }) + glans('M -14 -356 Q -8 -362 0 -362', 6, 0.9);
  s += mond(0, -304, 32, mondType);
  // bril met kleine oogjes
  s += oog(-44, -402, 16, kijk, open) + oog(44, -402, 16, kijk, open);
  s += [-44, 44].map(x => `<circle cx="${x}" cy="-402" r="36" fill="${K.glas}" fill-opacity="0.35" stroke="${K.inkt}" stroke-width="10"/>` + glans(`M ${x - 22} -412 A 24 24 0 0 1 ${x - 6} -428`, 5, 0.9)).join('');
  s += `<path d="M -8 -406 Q 0 -414 8 -406" fill="none" stroke="${K.inkt}" stroke-width="8"/><path d="M -80 -408 L -120 -420 M 80 -408 L 120 -420" stroke="${K.inkt}" stroke-width="8" stroke-linecap="round"/>`;
  const br = pose === 'verbaasd' ? 12 : pose === 'wijst' ? 4 : 0;
  s += wenkbrauw(-44, -446, 36, -8, br, K.inkt, 8) + wenkbrauw(44, -446, 36, pose === 'wijst' ? -14 : 8, pose === 'wijst' ? br + 6 : br, K.inkt, 8);
  // helm met lamp
  const helm = c => `<path d="M -112 -452 C -110 -560 110 -560 112 -452 Z" fill="${c}"/>`;
  s += cel(helm, K.geel, '#C99A12', null, { dx: 10, dy: 8 });
  s += `<path d="M -134 -452 Q 0 -440 134 -452" fill="none" stroke="${K.inkt}" stroke-width="16" stroke-linecap="round"/><path d="M -134 -452 Q 0 -440 134 -452" fill="none" stroke="#E2AE1C" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M 0 -548 L 0 -470" stroke="#E2AE1C" stroke-width="10" opacity="0.8"/>` + glans('M -80 -488 Q -70 -520 -40 -532', 9, 0.6);
  if (pose === 'verbaasd') s += `<path d="M -16 -516 L -150 -680 L 150 -680 L 16 -516 Z" fill="${K.geel}" opacity="0.28"/>`;
  s += `<circle cx="0" cy="-506" r="26" fill="${pose === 'verbaasd' ? '#FFF2A8' : K.wit}" stroke="${K.inkt}" stroke-width="7"/><circle cx="0" cy="-506" r="12" fill="${K.geel}"/>`;
  // graafpoten
  const poot = (x, y, hoek, wijs = false) => `<g transform="translate(${x} ${y}) rotate(${hoek})">` +
    `<path d="M -10 -24 Q 30 -34 40 -10 Q 46 14 20 24 Q -10 30 -16 6 Z" fill="${ROZE}" stroke="${K.inkt}" stroke-width="7" stroke-linejoin="round"/>` +
    (wijs ? `<path d="M 36 -6 L 70 -10" stroke="${K.inkt}" stroke-width="16" stroke-linecap="round"/><path d="M 36 -6 L 70 -10" stroke="${K.wit}" stroke-width="6" stroke-linecap="round"/>`
      : [-14, 0, 14].map(v => `<path d="M 38 ${v} L 52 ${v + 2}" stroke="${K.inkt}" stroke-width="9" stroke-linecap="round"/><path d="M 38 ${v} L 50 ${v + 2}" stroke="${K.wit}" stroke-width="3" stroke-linecap="round"/>`).join('')) + `</g>`;
  const armB = (sx, sy, hx, hy, buig) => arm(sx, sy, hx, hy, buig, 40, K.inkt) + arm(sx, sy, hx, hy, buig, 26, BR);
  const kwast = (x, y, hoek) => `<g transform="translate(${x} ${y}) rotate(${hoek})"><rect x="-10" y="-6" width="76" height="14" rx="6" fill="#B07A45" stroke="${K.inkt}" stroke-width="5"/>` +
    `<rect x="62" y="-10" width="16" height="22" fill="#C4BFB5" stroke="${K.inkt}" stroke-width="5"/><path d="M 76 -12 Q 108 -14 112 0 Q 108 14 76 14 Z" fill="#E8D8B8" stroke="${K.inkt}" stroke-width="5"/></g>`;
  if (pose === 'wijst') s += armB(112, -280, 214, -380, -18) + poot(214, -380, hoekVan(112, -280, 214, -380), true) + armB(-112, -270, -170, -180, 16) + kwast(-170, -180, -120) + poot(-170, -180, 200);
  else if (pose === 'verbaasd') s += armB(112, -290, 200, -420, -18) + poot(200, -420, -70) + armB(-112, -290, -200, -420, 18) + poot(-200, -420, -110);
  else s += armB(112, -270, 150, -170, -14) + kwast(150, -170, -70) + poot(150, -170, 70) + armB(-112, -270, -150, -170, 14) + poot(-150, -170, 110);
  return s;
}

// ================================================================== Waaromdorp (do 19 nov 2026)
// Nieuwe bewoners voor de wereld van kanaal 1, na Andries do 19 nov 2026 ±20:16: "waaromdorp met museum en tijdreizen".
// Het Vraagteken en Peertje blijven de hoofdrolspelers; deze drie zijn nieuw (geen keuze uit B, C, E, F: "nieuwe opties").

// ------------------------------------------------------------------ G · Opa Klok
// Een staande klok, de oudste bewoner van Waaromdorp. In zijn kast zit de tijdmachine: als de slinger gaat zwaaien,
// reist het duo naar het moment waarop iets is ontstaan.
function G(o) {
  const { pose, kijk, mondType, open } = o;
  const H = '#9A5B34', HD = '#6E3F22', HL = '#C98A5A';
  let s = '';
  s += been(-48, -70, 0, -1, 15) + been(48, -70, 0, 1, 15);
  // voet (plint) en kast
  const plint = c => `<rect x="-128" y="-128" width="256" height="66" rx="12" fill="${c}"/>`;
  s += cel(plint, H, HD, null, { dx: 10, dy: 8 });
  const kast = c => `<rect x="-104" y="-420" width="208" height="300" rx="10" fill="${c}"/>`;
  s += cel(kast, H, HD, null, { dx: 14, dy: 12 });
  // raampje met de slinger
  s += `<rect x="-58" y="-380" width="116" height="214" rx="54" fill="#3A2416" stroke="${K.inkt}" stroke-width="7"/>`;
  const sl = pose === 'verbaasd' ? 16 : pose === 'wijst' ? -8 : 4;
  s += `<g transform="rotate(${sl} 0 -372)"><path d="M 0 -372 L 0 -228" stroke="${K.messing}" stroke-width="8"/><circle cx="0" cy="-214" r="30" fill="${K.messing}" stroke="${K.inkt}" stroke-width="6"/>` + glans('M -14 -222 Q -10 -232 0 -236', 5, 0.8) + `</g>`;
  s += `<rect x="-58" y="-380" width="116" height="214" rx="54" fill="#FFFFFF" opacity="0.08"/>` + glans('M -40 -350 L -40 -300', 6, 0.35);
  // kap met boog en knop
  const kap = c => `<path d="M -134 -420 L -134 -560 Q -134 -640 0 -650 Q 134 -640 134 -560 L 134 -420 Z" fill="${c}"/>`;
  s += cel(kap, H, HD, HL, { dx: 14, dy: 12 });
  s += `<circle cx="0" cy="-666" r="18" fill="${K.messing}" stroke="${K.inkt}" stroke-width="6"/>`;
  s += [-1, 1].map(z => `<rect x="${z * 134 - (z < 0 ? 0 : 20)}" y="-560" width="20" height="132" rx="6" fill="${HL}" stroke="${K.inkt}" stroke-width="5"/>`).join('');
  // wijzerplaat = gezicht
  s += `<circle cx="0" cy="-522" r="104" fill="${K.messing}" stroke="${K.inkt}" stroke-width="8"/><circle cx="0" cy="-522" r="88" fill="${K.wit}" stroke="${K.inkt}" stroke-width="5"/>`;
  s += Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, r1 = 78, r2 = i % 3 ? 70 : 62; return `<path d="M ${Math.sin(a) * r1} ${-522 - Math.cos(a) * r1} L ${Math.sin(a) * r2} ${-522 - Math.cos(a) * r2}" stroke="${K.inkt}" stroke-width="${i % 3 ? 3 : 6}" stroke-linecap="round"/>`; }).join('');
  const br = pose === 'verbaasd' ? 12 : pose === 'wijst' ? 4 : 0;
  // borstelige grijze wenkbrauwen, ogen achter een brilletje, witte snor
  s += wenkbrauw(-32, -568, 38, -10, br, '#E9E4DA', 14) + wenkbrauw(32, -568, 38, pose === 'wijst' ? -16 : 10, pose === 'wijst' ? br + 6 : br, '#E9E4DA', 14);
  s += wenkbrauw(-32, -568, 38, -10, br, K.inkt, 3) + wenkbrauw(32, -568, 38, pose === 'wijst' ? -16 : 10, pose === 'wijst' ? br + 6 : br, K.inkt, 3);
  s += oog(-30, -536, 18, kijk, open) + oog(30, -536, 18, kijk, open);
  s += [-30, 30].map(x => `<circle cx="${x}" cy="-536" r="27" fill="none" stroke="${K.inkt}" stroke-width="6"/>`).join('') + `<path d="M -4 -538 Q 0 -544 4 -538" fill="none" stroke="${K.inkt}" stroke-width="5"/>`;
  s += mond(0, -478, 30, mondType);
  s += `<path d="M -4 -500 Q -30 -520 -62 -500 Q -56 -484 -36 -488 Q -14 -490 -4 -500 Z M 4 -500 Q 30 -520 62 -500 Q 56 -484 36 -488 Q 14 -490 4 -500 Z" fill="#F4F1EA" stroke="${K.inkt}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<circle cx="0" cy="-502" r="7" fill="${K.inkt}"/>`;
  // armen uit de zijkant van de kast; in de rust-houding steunt hij op een wandelstok
  if (pose === 'wijst') {
    s += arm(100, -380, 220, -470, -18) + handschoen(220, -470, hoekVan(100, -380, 220, -470) - 8, 'wijs');
    s += arm(-100, -360, -176, -260, 16) + handschoen(-176, -260, 120, 'vuist');
  } else if (pose === 'verbaasd') {
    s += arm(100, -380, 206, -500, -18) + handschoen(206, -500, -70, 'open');
    s += arm(-100, -380, -206, -500, 18) + handschoen(-206, -500, -110, 'open').replace('scale(1)', 'scale(1 -1)') + verbaasdStreepjes(0, -700);
  } else {
    s += `<path d="M 176 -250 L 196 0" stroke="${K.inkt}" stroke-width="18" stroke-linecap="round"/><path d="M 176 -250 L 196 0" stroke="#7A4B2A" stroke-width="8" stroke-linecap="round"/><path d="M 176 -250 Q 170 -290 140 -284" fill="none" stroke="${K.inkt}" stroke-width="18" stroke-linecap="round"/><path d="M 176 -250 Q 170 -290 140 -284" fill="none" stroke="#7A4B2A" stroke-width="8" stroke-linecap="round"/>`;
    s += arm(100, -360, 172, -262, -14) + handschoen(172, -262, 80, 'vuist');
    s += arm(-100, -360, -150, -250, 14) + handschoen(-150, -250, 110, 'vuist');
  }
  return s;
}

// ------------------------------------------------------------------ H · Professor Globe
// De conservator van het Museum van Gewone Dingen: een wereldbol op een standaard, met een rond brilletje,
// een vlinderdas en een koperen meridiaanring. Weet waar alles vandaan komt.
function H(o) {
  const { pose, kijk, mondType, open } = o;
  const Z = '#4E9CC4', ZD = '#2F6F95', LAND = '#8CC36A', LANDD = '#5F9446';
  let s = '';
  s += been(-40, -96, 0, -1, 14) + been(40, -96, 0, 1, 14);
  // voet en steel
  const voet = c => `<ellipse cx="0" cy="-104" rx="104" ry="30" fill="${c}"/>`;
  s += cel(voet, '#7A4B2A', '#4F2F19', null, { dx: 8, dy: 6 });
  s += `<rect x="-16" y="-226" width="32" height="118" rx="8" fill="#7A4B2A" stroke="${K.inkt}" stroke-width="7"/>`;
  // vlinderdas op de steel
  s += `<path d="M 0 -214 L -46 -238 Q -54 -214 -46 -190 Z M 0 -214 L 46 -238 Q 54 -214 46 -190 Z" fill="${K.rood}" stroke="${K.inkt}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-214" r="12" fill="${K.roodDiep}" stroke="${K.inkt}" stroke-width="5"/>`;
  // de bol, met verzonnen land (geen echte kaart)
  const bol = c => `<circle cx="0" cy="-420" r="168" fill="${c}"/>`;
  s += cel(bol, Z, ZD, null, { dx: 18, dy: 16 });
  const id = 'land' + (++teller);
  s += `<clipPath id="${id}"><circle cx="0" cy="-420" r="160"/></clipPath><g clip-path="url(#${id})">` +
    `<path d="M -170 -500 Q -120 -560 -60 -540 Q -30 -520 -70 -490 Q -110 -470 -100 -430 Q -120 -400 -170 -420 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="5"/>` +
    `<path d="M 80 -580 Q 150 -560 168 -500 Q 150 -470 110 -480 Q 70 -500 80 -540 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="5"/>` +
    `<path d="M 60 -330 Q 130 -340 150 -300 Q 120 -260 70 -270 Q 40 -290 60 -330 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="5"/>` +
    `<path d="M -150 -330 Q -110 -320 -110 -290 Q -140 -270 -168 -290 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="5"/>` +
    `<ellipse cx="0" cy="-420" rx="160" ry="44" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.35"/><ellipse cx="0" cy="-420" rx="70" ry="160" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.35"/></g>`;
  s += glans('M -126 -470 C -118 -530 -76 -568 -24 -578', 16, 0.7);
  // meridiaanring (koper), half om de bol
  s += `<path d="M -150 -300 A 196 196 0 1 1 150 -300" fill="none" stroke="${K.inkt}" stroke-width="24" stroke-linecap="round" transform="rotate(-18 0 -420)"/><path d="M -150 -300 A 196 196 0 1 1 150 -300" fill="none" stroke="${K.messing}" stroke-width="12" stroke-linecap="round" transform="rotate(-18 0 -420)"/>`;
  // gezicht: wenkbrauwen, ogen met rond brilletje, wangen, mond
  const br = pose === 'verbaasd' ? 14 : pose === 'wijst' ? 5 : 0;
  s += wenkbrauw(-50, -484, 40, -8, br) + wenkbrauw(50, -484, 40, pose === 'wijst' ? -14 : 8, pose === 'wijst' ? br + 8 : br);
  s += `<circle cx="-50" cy="-446" r="38" fill="${K.wit}"/><circle cx="50" cy="-446" r="38" fill="${K.wit}"/>`;
  s += oog(-50, -446, 24, kijk, open) + oog(50, -446, 24, kijk, open);
  s += [-50, 50].map(x => `<circle cx="${x}" cy="-446" r="38" fill="none" stroke="${K.inkt}" stroke-width="8"/>`).join('') + `<path d="M -12 -450 Q 0 -460 12 -450" fill="none" stroke="${K.inkt}" stroke-width="7"/>`;
  s += wangen(0, -390, 92, 16) + mond(0, -384, 50, mondType);
  if (pose === 'wijst') {
    s += arm(150, -400, 262, -500, -18) + handschoen(262, -500, hoekVan(150, -400, 262, -500) - 8, 'wijs');
    s += arm(-150, -380, -210, -280, 16) + handschoen(-210, -280, 120, 'vuist');
  } else if (pose === 'verbaasd') {
    s += arm(150, -420, 250, -540, -18) + handschoen(250, -540, -70, 'open');
    s += arm(-150, -420, -250, -540, 18) + handschoen(-250, -540, -110, 'open').replace('scale(1)', 'scale(1 -1)') + verbaasdStreepjes(0, -650) + sterretje(-200, -620) + sterretje(210, -630, 11);
  } else {
    s += arm(150, -390, 196, -270, -14) + handschoen(196, -270, 70, 'vuist');
    s += arm(-150, -390, -196, -270, 14) + handschoen(-196, -270, 110, 'vuist');
  }
  return s;
}

// ------------------------------------------------------------------ I · Krantje
// De krantenjongen van Waaromdorp: een opgevouwen krant ("THE DAILY WHY") met een pet en een tas vol kranten.
// Hij brengt aan het begin van elke video de vraag van de dag.
function I(o) {
  const { pose, kijk, mondType, open } = o;
  const P = '#F3EEE2', PD = '#D6CCB8', PET = '#44506B', PETD = '#2C354A';
  let s = '';
  s += been(-46, -150, 0, -1) + been(46, -150, 0, 1);
  // tasband (achter het lijf)
  s += `<path d="M -110 -430 L 120 -190" stroke="${K.inkt}" stroke-width="26" stroke-linecap="round"/><path d="M -110 -430 L 120 -190" stroke="#8A5A34" stroke-width="15" stroke-linecap="round"/>`;
  // lijf: krant met een vouw
  const krant = c => `<path d="M -130 -500 L 122 -506 Q 132 -330 126 -156 L -126 -150 Q -136 -330 -130 -500 Z" fill="${c}"/>`;
  s += cel(krant, P, PD, null, { dx: 16, dy: 14 });
  s += `<path d="M -128 -330 Q 0 -322 126 -332" fill="none" stroke="${PD}" stroke-width="6"/>`;
  // kop van de krant
  s += `<rect x="-112" y="-486" width="226" height="38" fill="${K.inkt}"/><text x="2" y="-458" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="22" fill="${K.wit}" letter-spacing="2">THE DAILY WHY</text>`;
  // kolommen en fotootje onder de vouw
  s += [-300, -282, -264, -246, -228, -210].map((y, i) => `<path d="M -104 ${y} L ${i % 3 === 2 ? -34 : -14} ${y}" stroke="#A8A196" stroke-width="7" stroke-linecap="round"/>`).join('');
  s += `<rect x="14" y="-306" width="90" height="70" fill="#CFC6B6" stroke="${K.inkt}" stroke-width="4"/><text x="59" y="-256" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="48" fill="${K.signaal}">?</text>`;
  s += [-216, -198, -180].map(y => `<path d="M 14 ${y} L 104 ${y}" stroke="#A8A196" stroke-width="7" stroke-linecap="round"/>`).join('');
  s += glans('M -112 -436 L -114 -360', 10, 0.5);
  // gezicht in het bovenste vak
  const br = pose === 'verbaasd' ? 14 : pose === 'wijst' ? 5 : 0;
  s += wenkbrauw(-44, -424, 38, -8, br) + wenkbrauw(44, -424, 38, pose === 'wijst' ? -14 : 8, pose === 'wijst' ? br + 8 : br);
  s += oog(-42, -392, 24, kijk, open) + oog(42, -392, 24, kijk, open);
  s += wangen(0, -358, 78, 15) + mond(0, -356, 44, mondType);
  // sproetjes
  s += [[-76, -366], [-66, -356], [-84, -352], [76, -366], [66, -356], [84, -352]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#C98A5A"/>`).join('');
  // pet met klep
  const pet = c => `<path d="M -120 -506 Q -118 -590 0 -596 Q 118 -590 122 -506 Z" fill="${c}"/>`;
  s += cel(pet, PET, PETD, null, { dx: 12, dy: 10 });
  s += `<path d="M -10 -508 Q 90 -520 168 -498 Q 150 -480 60 -486 Q 10 -490 -10 -508 Z" fill="${PETD}" stroke="${K.inkt}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<circle cx="0" cy="-596" r="12" fill="${PET}" stroke="${K.inkt}" stroke-width="5"/>` + glans('M -80 -548 Q -60 -572 -24 -578', 8, 0.4);
  // tas met kranten
  s += `<rect x="70" y="-232" width="34" height="70" rx="3" fill="${P}" stroke="${K.inkt}" stroke-width="4" transform="rotate(8 87 -197)"/><rect x="96" y="-238" width="34" height="74" rx="3" fill="${P}" stroke="${K.inkt}" stroke-width="4" transform="rotate(-6 113 -201)"/>`;
  const tas = c => `<rect x="60" y="-200" width="126" height="96" rx="16" fill="${c}"/>`;
  s += cel(tas, '#A8693C', '#7A4B2A', null, { dx: 8, dy: 8, omtrek: 4 });
  s += `<path d="M 60 -166 Q 123 -150 186 -166" fill="none" stroke="${K.inkt}" stroke-width="6"/><rect x="114" y="-162" width="18" height="18" rx="3" fill="${K.messing}" stroke="${K.inkt}" stroke-width="4"/>`;
  if (pose === 'wijst') {
    s += arm(-124, -300, -250, -420, 18) + handschoen(-250, -420, hoekVan(-124, -300, -250, -420) + 8, 'wijs');
    s += arm(124, -300, 220, -390, -18);
    // hij houdt een krant omhoog
    s += `<g transform="rotate(-12 236 -440)"><rect x="186" y="-500" width="110" height="130" rx="4" fill="${P}" stroke="${K.inkt}" stroke-width="6"/><rect x="194" y="-490" width="94" height="22" fill="${K.inkt}"/><text x="241" y="-410" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="62" fill="${K.signaal}">?</text></g>`;
    s += handschoen(220, -390, -60, 'vuist');
  } else if (pose === 'verbaasd') {
    s += arm(124, -320, 222, -450, -18) + handschoen(222, -450, -70, 'open');
    s += arm(-124, -320, -222, -450, 18) + handschoen(-222, -450, -110, 'open').replace('scale(1)', 'scale(1 -1)') + verbaasdStreepjes(0, -650);
  } else {
    s += arm(124, -300, 170, -186, -14) + handschoen(170, -186, 70, 'vuist');
    s += arm(-124, -300, -170, -186, 14) + handschoen(-170, -186, 110, 'vuist');
  }
  return s;
}

// ================================================================== Rechercheurs (do 19 nov 2026, ±20:35)
// Andries: "ik wil ook nieuwe figureren en het meer voor vollwase maken ook"; het duo: "Vervangen"; richting:
// "Rechercheurs (Recommended)". Volwassener: dunnere lijnen, kleinere ogen, geen blosjes, rustige kleuren, mensenhanden.
// Verzonnen personen; namen kiest Andries later.
const hand = (x, y, hoek, soort, huid, schaal = 0.9) => handschoen(x, y, hoek, soort, schaal)
  .split(K.huid).join(huid).split(K.handDiep).join(meng(huid, '#000000', 0.18));
// mouw: inktrand met de stofkleur erin
const mouw = (sx, sy, hx, hy, buig, kleur, dik = 30) => arm(sx, sy, hx, hy, buig, dik + 10, K.inkt) + arm(sx, sy, hx, hy, buig, dik, kleur);
const ogen = (x, y, afstand, kijk, open, r = 12) => oog(x - afstand, y, r, kijk, open) + oog(x + afstand, y, r, kijk, open);

// ------------------------------------------------------------------ J · Rechercheur (hoofdpersoon)
// Lange camelkleurige jas met ceintuur, roestrode sjaal, donker kort haar met een scheiding. Scherp, droog, vraagt door.
function J(o) {
  const { pose, kijk, mondType, open } = o;
  const JAS = '#B98E55', JASD = '#8C6A3C', BROEK = '#2C3142', HUID = '#E7B48E', HAAR = '#25232B', SJAAL = '#9C4632';
  let s = '';
  // benen en schoenen
  s += [-26, 26].map(x => `<path d="M ${x} -250 L ${x} -22" stroke="${K.inkt}" stroke-width="40" stroke-linecap="round"/><path d="M ${x} -250 L ${x} -22" stroke="${BROEK}" stroke-width="30" stroke-linecap="round"/>`).join('');
  s += [-1, 1].map(z => `<g transform="translate(${z * 26} 0) scale(${z} 1)"><path d="M -16 0 Q -18 -24 6 -24 Q 36 -22 40 -4 Q 40 0 34 0 Z" fill="#4A2E1E" stroke="${K.inkt}" stroke-width="6" stroke-linejoin="round"/></g>`).join('');
  // jas
  const jas = c => `<path d="M -84 -470 Q 0 -488 84 -470 L 118 -214 Q 0 -196 -118 -214 Z" fill="${c}"/>`;
  s += cel(jas, JAS, JASD, null, { dx: 12, dy: 10, omtrek: 5 });
  s += `<path d="M 0 -474 L 0 -206" stroke="${JASD}" stroke-width="5"/>`;
  s += `<path d="M -40 -476 L -6 -380 L -54 -420 Z M 40 -476 L 6 -380 L 54 -420 Z" fill="${JASD}" stroke="${K.inkt}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<rect x="-104" y="-352" width="208" height="20" fill="${JASD}" stroke="${K.inkt}" stroke-width="5"/><rect x="-14" y="-356" width="28" height="28" rx="3" fill="none" stroke="#C9962E" stroke-width="5"/>`;
  s += [-58, 58].map(x => `<circle cx="${x}" cy="-300" r="6" fill="${JASD}" stroke="${K.inkt}" stroke-width="3"/><circle cx="${x}" cy="-260" r="6" fill="${JASD}" stroke="${K.inkt}" stroke-width="3"/>`).join('');
  // hals en sjaal
  s += `<rect x="-18" y="-506" width="36" height="40" fill="${HUID}" stroke="${K.inkt}" stroke-width="5"/>`;
  s += `<path d="M -46 -480 Q 0 -456 46 -480 Q 50 -462 30 -452 Q 0 -440 -30 -452 Q -50 -462 -46 -480 Z" fill="${SJAAL}" stroke="${K.inkt}" stroke-width="5" stroke-linejoin="round"/><path d="M 20 -452 L 34 -380 L 12 -384 L 6 -450 Z" fill="${SJAAL}" stroke="${K.inkt}" stroke-width="5" stroke-linejoin="round"/>`;
  // hoofd
  const hoofd = c => `<ellipse cx="0" cy="-566" rx="50" ry="62" fill="${c}"/>`;
  s += cel(hoofd, HUID, meng(HUID, '#000000', 0.15), null, { dx: 8, dy: 6, omtrek: 5 });
  s += `<ellipse cx="-52" cy="-562" rx="9" ry="14" fill="${HUID}" stroke="${K.inkt}" stroke-width="4"/><ellipse cx="52" cy="-562" rx="9" ry="14" fill="${HUID}" stroke="${K.inkt}" stroke-width="4"/>`;
  // haar: korte bob met scheiding
  s += `<path d="M -58 -548 Q -66 -640 0 -638 Q 66 -640 58 -548 Q 56 -520 50 -516 Q 44 -580 10 -600 Q -30 -578 -46 -560 Q -50 -530 -58 -520 Z" fill="${HAAR}" stroke="${K.inkt}" stroke-width="5" stroke-linejoin="round"/>`;
  s += glans('M -30 -620 Q -10 -632 14 -628', 5, 0.25);
  // gezicht: smalle wenkbrauwen, kleine ogen, neus, mond
  const br = pose === 'verbaasd' ? 10 : pose === 'wijst' ? 3 : 0;
  s += wenkbrauw(-20, -584, 26, -6, br, HAAR, 6) + wenkbrauw(22, -584, 26, pose === 'wijst' ? -16 : 4, pose === 'wijst' ? br + 4 : br, HAAR, 6);
  s += ogen(1, -566, 20, kijk, open, 10);
  s += `<path d="M 4 -560 Q 12 -540 2 -536" fill="none" stroke="${meng(HUID, '#000000', 0.35)}" stroke-width="4" stroke-linecap="round"/>`;
  s += mond(2, -522, 22, mondType === 'glim' ? 'dicht' : mondType === 'open' ? 'half' : mondType);
  // armen
  if (pose === 'wijst') {
    s += mouw(78, -456, 196, -560, -16, JAS) + hand(196, -560, hoekVan(78, -456, 196, -560) - 8, 'wijs', HUID);
    s += mouw(-78, -456, -118, -320, 14, JAS) + boekje(-130, -300, 10) + hand(-118, -320, 110, 'vuist', HUID);
  } else if (pose === 'verbaasd') {
    s += mouw(78, -456, 160, -580, -16, JAS) + hand(160, -580, -70, 'open', HUID);
    s += mouw(-78, -456, -160, -580, 16, JAS) + hand(-160, -580, -110, 'open', HUID).replace('scale(0.9)', 'scale(0.9 -0.9)');
  } else {
    s += mouw(78, -456, 112, -300, -10, JAS) + hand(112, -300, 80, 'vuist', HUID);
    s += mouw(-78, -456, -110, -330, 10, JAS) + boekje(-122, -310, 10) + hand(-110, -330, 100, 'vuist', HUID);
  }
  return s;
}

// ------------------------------------------------------------------ K · De collega (bronnen)
// Oudere rechercheur: grijs haar en baard, rond brilletje, wit overhemd met opgerolde mouwen, olijfgroen gilet,
// donkerrode das, een map met bronnen onder de arm. Hij controleert elk feit.
function Kfig(o) {
  const { pose, kijk, mondType, open } = o;
  const GILET = '#5E6440', GILETD = '#454A2E', HEMD = '#ECE7DC', BROEK = '#4E453E', HUID = '#B9805A', GRIJS = '#C9C4BA', DAS = '#7A2E2A';
  let s = '';
  s += [-30, 30].map(x => `<path d="M ${x} -230 L ${x} -22" stroke="${K.inkt}" stroke-width="44" stroke-linecap="round"/><path d="M ${x} -230 L ${x} -22" stroke="${BROEK}" stroke-width="34" stroke-linecap="round"/>`).join('');
  s += [-1, 1].map(z => `<g transform="translate(${z * 30} 0) scale(${z} 1)"><path d="M -18 0 Q -20 -26 6 -26 Q 40 -24 44 -4 Q 44 0 38 0 Z" fill="#1E1E24" stroke="${K.inkt}" stroke-width="6" stroke-linejoin="round"/></g>`).join('');
  // overhemd (lijf) en gilet
  const hemd = c => `<path d="M -92 -440 Q 0 -458 92 -440 Q 112 -330 100 -226 Q 0 -212 -100 -226 Q -112 -330 -92 -440 Z" fill="${c}"/>`;
  s += cel(hemd, HEMD, '#CFC8BA', null, { dx: 10, dy: 8, omtrek: 5 });
  s += `<path d="M 0 -446 L -12 -420 L -6 -300 L 0 -286 L 6 -300 L 12 -420 Z" fill="${DAS}" stroke="${K.inkt}" stroke-width="4" stroke-linejoin="round"/>`;
  const gilet = c => `<path d="M -92 -436 L -24 -436 L 0 -330 L 24 -436 L 92 -436 Q 110 -330 100 -226 Q 0 -212 -100 -226 Q -110 -330 -92 -436 Z" fill="${c}"/>`;
  s += cel(gilet, GILET, GILETD, null, { dx: 10, dy: 8, omtrek: 5 });
  s += [-300, -268, -236].map(y => `<circle cx="0" cy="${y}" r="6" fill="#C9962E" stroke="${K.inkt}" stroke-width="3"/>`).join('');
  s += `<rect x="40" y="-390" width="36" height="8" fill="${GILETD}"/><path d="M 52 -390 Q 40 -360 20 -352" fill="none" stroke="#C9962E" stroke-width="3"/>`;
  // hals en hoofd
  s += `<rect x="-22" y="-476" width="44" height="36" fill="${HUID}" stroke="${K.inkt}" stroke-width="5"/>`;
  const hoofd = c => `<ellipse cx="0" cy="-534" rx="56" ry="60" fill="${c}"/>`;
  s += cel(hoofd, HUID, meng(HUID, '#000000', 0.15), null, { dx: 8, dy: 6, omtrek: 5 });
  s += `<ellipse cx="-58" cy="-532" rx="10" ry="15" fill="${HUID}" stroke="${K.inkt}" stroke-width="4"/><ellipse cx="58" cy="-532" rx="10" ry="15" fill="${HUID}" stroke="${K.inkt}" stroke-width="4"/>`;
  // grijs haar aan de zijkant, kale kruin, baard
  s += `<path d="M -58 -540 Q -64 -590 -30 -598 Q -40 -570 -46 -540 Z M 58 -540 Q 64 -590 30 -598 Q 40 -570 46 -540 Z" fill="${GRIJS}" stroke="${K.inkt}" stroke-width="4" stroke-linejoin="round"/>`;
  s += glans('M -24 -584 Q -6 -592 14 -588', 6, 0.35);
  s += `<path d="M -54 -530 Q -56 -476 0 -470 Q 56 -476 54 -530 Q 44 -500 20 -500 Q 0 -492 -20 -500 Q -44 -500 -54 -530 Z" fill="${GRIJS}" stroke="${K.inkt}" stroke-width="4" stroke-linejoin="round"/>`;
  const br = pose === 'verbaasd' ? 10 : pose === 'wijst' ? 3 : 0;
  s += wenkbrauw(-24, -566, 30, -4, br, GRIJS, 9) + wenkbrauw(24, -566, 30, pose === 'wijst' ? -14 : 4, pose === 'wijst' ? br + 4 : br, GRIJS, 9);
  s += ogen(0, -544, 24, kijk, open, 10);
  s += [-24, 24].map(x => `<circle cx="${x}" cy="-544" r="19" fill="#CFE3EA" fill-opacity="0.25" stroke="${K.inkt}" stroke-width="5"/>`).join('') + `<path d="M -6 -546 Q 0 -552 6 -546" fill="none" stroke="${K.inkt}" stroke-width="4"/>`;
  s += `<path d="M 0 -538 Q 10 -518 0 -514" fill="none" stroke="${meng(HUID, '#000000', 0.35)}" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M -26 -506 Q 0 -516 26 -506" fill="none" stroke="${GRIJS}" stroke-width="10" stroke-linecap="round"/>`;
  s += mond(0, -496, 22, mondType === 'glim' ? 'dicht' : mondType === 'open' ? 'half' : mondType);
  // map met bronnen
  const map = (x, y, hoek) => `<g transform="translate(${x} ${y}) rotate(${hoek})"><rect x="-50" y="-64" width="100" height="128" rx="4" fill="#D9B970" stroke="${K.inkt}" stroke-width="5"/><path d="M -50 -64 L -14 -64 L -6 -74 L 20 -74 L 26 -64" fill="#D9B970" stroke="${K.inkt}" stroke-width="5" stroke-linejoin="round"/>` +
    `<rect x="-36" y="-40" width="72" height="22" fill="#F4EFE4" stroke="${K.inkt}" stroke-width="3"/><text x="0" y="-23" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="15" fill="${K.inkt}">SOURCES</text>` +
    `<path d="M 50 -50 L 58 -46 L 58 60 L 50 64" fill="#F4EFE4" stroke="${K.inkt}" stroke-width="3"/></g>`;
  // armen: opgerolde mouwen (hemd) en onderarmen
  const onderarm = (sx, sy, hx, hy, buig) => { const mx = sx + (hx - sx) * 0.55, my = sy + (hy - sy) * 0.55;
    return mouw(sx, sy, mx, my, buig / 2, HEMD, 32) + `<circle cx="${mx}" cy="${my}" r="19" fill="${HEMD}" stroke="${K.inkt}" stroke-width="5"/>` + arm(mx, my, hx, hy, buig / 2, 30, K.inkt) + arm(mx, my, hx, hy, buig / 2, 20, HUID); };
  if (pose === 'wijst') {
    s += onderarm(-86, -424, -206, -520, 16) + hand(-206, -520, hoekVan(-86, -424, -206, -520) + 8, 'wijs', HUID);
    s += onderarm(86, -424, 124, -290, -12) + hand(124, -300, 70, 'vuist', HUID) + map(150, -300, 6);
  } else if (pose === 'verbaasd') {
    s += onderarm(86, -424, 170, -556, -16) + hand(170, -556, -70, 'open', HUID);
    s += onderarm(-86, -424, -170, -556, 16) + hand(-170, -556, -110, 'open', HUID).replace('scale(0.9)', 'scale(0.9 -0.9)');
  } else {
    s += onderarm(86, -424, 124, -290, -12) + hand(124, -300, 70, 'vuist', HUID) + map(150, -300, 6);
    s += onderarm(-86, -424, -122, -280, 12) + hand(-122, -280, 110, 'vuist', HUID);
  }
  return s;
}

const ONTWERPEN = {
  A: { naam: 'Vraagteken', teken: A, kleuren: [K.rood, K.roodDiep, K.inkt, K.huid], regel: 'Een rood vraagteken, want het kanaal gaat over "waarom". Hij zoekt alles uit met zijn loep.' },
  B: { naam: 'Memo', teken: B, kleuren: [K.memo, K.memoDiep, K.inkt, K.rood], regel: 'Een geel plakbriefje met een rode pen. Hij zet de rode krabbels en de bron zelf in beeld.' },
  C: { naam: 'Ekster', teken: C, kleuren: [K.zwart, K.wit, K.blauw, K.rood], regel: 'Een nieuwsgierige ekster die gewone dingen verzamelt, met een rode tas en een notitieboekje.' },
  D: { naam: 'Peertje', teken: D, kleuren: ['#FFF5D2', K.geel, '#C4BFB5', K.inkt], regel: 'Een gloeilamp die oplicht als hij iets ontdekt: het aha-moment van elke short.' },
  E: { naam: 'Robot', teken: E, kleuren: ['#3E9A94', '#DDEFEA', K.signaal, K.inkt], regel: 'Een archiefrobot: zijn lijf is een kast met een lade vol bronnen, die openschiet bij een ontdekking.' },
  F: { naam: 'Mol', teken: F, kleuren: ['#6F5D55', '#F3A0A2', K.geel, K.inkt], regel: 'Een mol met mijnhelm en bril die de geschiedenis van gewone dingen opgraaft.' },
  G: { naam: 'Opa Klok', teken: G, kleuren: ['#9A5B34', K.messing, K.wit, K.inkt], regel: 'De oudste bewoner van Waaromdorp. In zijn kast zit de tijdmachine: zwaait de slinger, dan reist het duo terug in de tijd.' },
  H: { naam: 'Professor Globe', teken: H, kleuren: ['#4E9CC4', '#8CC36A', K.messing, K.rood], regel: 'Conservator van het Museum van Gewone Dingen. Weet waar alles vandaan komt en toont de echte voorwerpen.' },
  I: { naam: 'Krantje', teken: I, kleuren: ['#F3EEE2', '#44506B', '#A8693C', K.signaal], regel: 'De krantenjongen van Waaromdorp. Brengt aan het begin van elke video de vraag van de dag.' },
  J: { naam: 'De rechercheur', teken: J, kleuren: ['#B98E55', '#2C3142', '#9C4632', '#E7B48E'], regel: 'Hoofdpersoon. Elk alledaags ding is een dossier; zij vraagt door tot het klopt. Droog en scherp.' },
  K: { naam: 'De collega', teken: Kfig, kleuren: ['#5E6440', '#ECE7DC', '#7A2E2A', '#C9C4BA'], regel: 'Oudere rechercheur met de map vol bronnen. Hij controleert elk feit voordat het dossier dicht gaat.' },
};

// Kleding per video (Andries wo 16 dec 2026: "peertje en vraagteken moeten ook per video een passende outfit erbij hebben.
// Dus voor de rest blijft het hetzelfde"). Een klein stuk kleding bovenop het vaste ontwerp, in de eigen tekenstijl.
const KLEDING = {
  // kerstmuts voor Peertje: zit schuin op de bol (top van het glas op y -548)
  kerstmuts: () => `<g transform="rotate(-10 0 -540)">`
    + `<path d="M -96 -512 Q -86 -596 6 -628 Q 62 -644 118 -604 Q 88 -596 76 -570 Q 70 -546 92 -512 Z" fill="#000000" fill-opacity="0.2" transform="translate(8 8)"/>`
    + `<path d="M -96 -512 Q -86 -596 6 -628 Q 62 -644 118 -604 Q 88 -596 76 -570 Q 70 -546 92 -512 Z" fill="${K.signaal}" stroke="${K.inkt}" stroke-width="${LIJN}" stroke-linejoin="round"/>`
    + `<path d="M -60 -556 Q -44 -600 6 -616" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" stroke-opacity="0.45"/>`
    + `<rect x="-112" y="-536" width="222" height="50" rx="25" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN}"/>`
    + `<circle cx="122" cy="-604" r="27" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN}"/></g>`,
  // sjaal voor het Vraagteken: om de steel, met een slip die naar beneden hangt
  sjaal: () => `<path d="M 40 -262 Q 70 -200 56 -150 L 96 -146 Q 106 -204 78 -258 Z" fill="#2F7D5B" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + `<path d="M 62 -196 L 96 -192 M 58 -172 L 98 -168" stroke="#FFFDF7" stroke-width="7"/>`
    + `<rect x="-52" y="-282" width="136" height="44" rx="22" fill="#2F7D5B" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}"/>`
    + `<path d="M -22 -280 L -22 -240 M 16 -282 L 16 -238 M 54 -280 L 54 -240" stroke="#FFFDF7" stroke-width="7"/>`,
  // kapiteinspet voor Peertje (zee-onderwerpen): witte bol, blauwe band, zwarte klep en een gouden anker
  kapiteinspet: () => `<g transform="rotate(-6 0 -540)">`
    + `<path d="M -104 -560 Q -112 -628 0 -640 Q 112 -628 104 -560 Z" fill="#000000" fill-opacity="0.2" transform="translate(8 8)"/>`
    + `<path d="M -104 -560 Q -112 -628 0 -640 Q 112 -628 104 -560 Z" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN}" stroke-linejoin="round"/>`
    + `<path d="M -70 -606 Q -30 -628 20 -626" fill="none" stroke="#C9D3DC" stroke-width="12" stroke-linecap="round"/>`
    + `<rect x="-100" y="-566" width="200" height="40" rx="8" fill="#2D4A7A" stroke="${K.inkt}" stroke-width="${LIJN}"/>`
    + `<path d="M -96 -528 Q 0 -500 96 -528 Q 60 -506 0 -504 Q -60 -506 -96 -528 Z" fill="${K.inkt}" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + `<circle cx="0" cy="-560" r="17" fill="${K.geel}" stroke="${K.inkt}" stroke-width="5"/>`
    + `<path d="M 0 -570 L 0 -550 M -9 -556 Q 0 -546 9 -556 M -6 -566 L 6 -566" fill="none" stroke="${K.inkt}" stroke-width="4" stroke-linecap="round"/></g>`,
  // matrozenhalsdoek voor het Vraagteken: blauw met witte streepjes, om de steel geknoopt
  halsdoek: () => `<path d="M -40 -256 L 72 -256 L 16 -160 Z" fill="#2D4A7A" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + `<path d="M -22 -240 L 54 -240 M -8 -216 L 40 -216" stroke="#FFFDF7" stroke-width="7" stroke-linecap="round"/>`
    + `<rect x="-56" y="-284" width="144" height="40" rx="20" fill="#2D4A7A" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}"/>`
    + `<path d="M -42 -264 L 74 -264" stroke="#FFFDF7" stroke-width="6" stroke-linecap="round"/>`
    + `<ellipse cx="16" cy="-254" rx="20" ry="16" fill="#2D4A7A" stroke="${K.inkt}" stroke-width="${LIJN * 0.7}"/>`,
  // gebreide wintermuts met pompon voor Peertje (sneeuw, winter)
  wintermuts: () => `<g transform="rotate(-5 0 -540)">`
    + `<path d="M -100 -540 Q -104 -640 0 -650 Q 104 -640 100 -540 Z" fill="#000000" fill-opacity="0.2" transform="translate(8 8)"/>`
    + `<path d="M -100 -540 Q -104 -640 0 -650 Q 104 -640 100 -540 Z" fill="#2F7D5B" stroke="${K.inkt}" stroke-width="${LIJN}" stroke-linejoin="round"/>`
    + `<path d="M -60 -560 L -60 -620 M -20 -556 L -20 -640 M 20 -556 L 20 -640 M 60 -560 L 60 -620" stroke="#24624A" stroke-width="8" stroke-linecap="round"/>`
    + `<rect x="-108" y="-560" width="216" height="44" rx="14" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN}"/>`
    + `<path d="M -90 -538 L 90 -538" stroke="#D9432B" stroke-width="8" stroke-dasharray="14 12"/>`
    + `<circle cx="0" cy="-664" r="30" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN}"/><circle cx="-9" cy="-673" r="8" fill="#FFFFFF"/></g>`,
  // douchemuts voor Peertje (badkamer): bolle plastic muts met elastiek en stipjes
  douchemuts: () => `<g transform="rotate(-4 0 -540)">`
    + `<path d="M -112 -536 Q -128 -650 0 -660 Q 128 -650 112 -536 Q 0 -512 -112 -536 Z" fill="#000000" fill-opacity="0.2" transform="translate(8 8)"/>`
    + `<path d="M -112 -536 Q -128 -650 0 -660 Q 128 -650 112 -536 Q 0 -512 -112 -536 Z" fill="#9FD3E6" stroke="${K.inkt}" stroke-width="${LIJN}" stroke-linejoin="round"/>`
    + `<path d="M -112 -536 Q -104 -520 -92 -536 Q -80 -520 -68 -536 Q -56 -520 -44 -536 Q -32 -520 -20 -536 Q -8 -520 4 -536 Q 16 -520 28 -536 Q 40 -520 52 -536 Q 64 -520 76 -536 Q 88 -520 100 -536 Q 106 -526 112 -536" fill="none" stroke="${K.inkt}" stroke-width="6" stroke-linejoin="round"/>`
    + [[-56, -600], [0, -628], [52, -596], [-14, -572], [70, -560], [-80, -566]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#FFFDF7"/>`).join('')
    + `<path d="M -70 -620 Q -36 -646 6 -646" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" stroke-opacity="0.6"/></g>`,
  // handdoek om de nek van het Vraagteken (badkamer): wit met blauwe strepen, twee hangende slippen
  handdoek: () => `<path d="M -40 -262 L -56 -150 L -14 -146 L -6 -256 Z" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + `<path d="M 46 -262 L 64 -150 L 104 -156 L 82 -258 Z" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + `<path d="M -50 -176 L -12 -172 M 60 -178 L 98 -182" stroke="#4E8FB8" stroke-width="9"/>`
    + `<rect x="-60" y="-288" width="152" height="46" rx="23" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}"/>`
    + `<path d="M -40 -266 L 74 -266" stroke="#4E8FB8" stroke-width="8" stroke-linecap="round"/>`,
  // strooien zonnehoed voor Peertje (buiten, lucht en zon)
  zonnehoed: () => `<g transform="rotate(-6 0 -540)">`
    + `<ellipse cx="8" cy="-534" rx="168" ry="34" fill="#000000" fill-opacity="0.2"/>`
    + `<ellipse cx="0" cy="-542" rx="168" ry="34" fill="#E8C66A" stroke="${K.inkt}" stroke-width="${LIJN}"/>`
    + `<path d="M -92 -548 Q -96 -640 0 -646 Q 96 -640 92 -548 Z" fill="#E8C66A" stroke="${K.inkt}" stroke-width="${LIJN}" stroke-linejoin="round"/>`
    + `<path d="M -92 -572 Q 0 -556 92 -572 L 92 -548 Q 0 -532 -92 -548 Z" fill="#D9432B" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + `<path d="M -60 -600 L 60 -600 M -70 -624 L 50 -624 M -130 -536 L 130 -536" stroke="#C9A24C" stroke-width="5" stroke-linecap="round"/></g>`,
  // feesthoedje voor Peertje (oud en nieuw): puntmuts met strepen en een kwastje
  feesthoed: () => `<g transform="rotate(10 0 -540)">`
    + `<path d="M -66 -548 L 0 -720 L 66 -548 Z" fill="#000000" fill-opacity="0.2" transform="translate(8 6)"/>`
    + `<path d="M -66 -548 L 0 -720 L 66 -548 Z" fill="#7A5CC9" stroke="${K.inkt}" stroke-width="${LIJN}" stroke-linejoin="round"/>`
    + `<path d="M -40 -600 L 40 -590 M -22 -648 L 22 -642" stroke="#F2C230" stroke-width="12" stroke-linecap="round"/>`
    + [[-30, -572], [26, -570], [0, -618]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#FFFDF7"/>`).join('')
    + `<path d="M -70 -548 Q 0 -530 70 -548" fill="none" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linecap="round"/>`
    + [0, 1, 2, 3, 4].map(i => `<path d="M 0 -722 L ${-22 + i * 11} -752" stroke="${['#D9432B', '#F2C230', '#4E9A4A', '#4E8FB8', '#D9432B'][i]}" stroke-width="7" stroke-linecap="round"/>`).join('') + `</g>`,
  // vlinderstrik voor het Vraagteken (feest): rood met witte stippen
  strik: () => `<path d="M 16 -258 L -40 -288 L -40 -226 Z" fill="#D9432B" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + `<path d="M 16 -258 L 72 -288 L 72 -226 Z" fill="#D9432B" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + [[-24, -270], [-24, -246], [56, -270], [56, -246]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#FFFDF7"/>`).join('')
    + `<rect x="4" y="-270" width="24" height="24" rx="6" fill="#A8301E" stroke="${K.inkt}" stroke-width="${LIJN * 0.7}"/>`,
  // lauwerkrans voor Peertje (Rome)
  lauwerkrans: () => { let g = `<path d="M -104 -560 Q 0 -640 104 -560" fill="none" stroke="#6E8F3A" stroke-width="10" stroke-linecap="round"/>`;
    for (let i = 0; i < 6; i++) for (const z of [-1, 1]) { const u = (i + 0.5) / 6, x = z * (104 - u * 96), y = -560 - Math.sin(u * Math.PI / 2) * 74, a = z * (-40 + u * 60);
      g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="24" ry="11" transform="rotate(${a.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#7FA344" stroke="${K.inkt}" stroke-width="5"/>`; }
    return `<g transform="translate(0 44) scale(1.08 1)">` + g + `<circle cx="0" cy="-636" r="10" fill="#F2C230" stroke="${K.inkt}" stroke-width="5"/></g>`; },
  // toga-sjerp voor het Vraagteken (Rome): witte doek over de schouder met een rode zoom
  toga: () => `<path d="M -50 -280 Q 20 -250 86 -150 L 52 -132 Q 0 -220 -60 -240 Z" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="${LIJN * 0.8}" stroke-linejoin="round"/>`
    + `<path d="M -54 -262 Q 14 -236 70 -142" fill="none" stroke="#A8301E" stroke-width="9" stroke-linecap="round"/>`
    + `<circle cx="-40" cy="-262" r="12" fill="#F2C230" stroke="${K.inkt}" stroke-width="5"/>`,
  // kikkermuts voor Peertje (schrikkeljaar: leap)
  kikkermuts: () => `<g transform="rotate(-4 0 -540)">`
    + `<path d="M -104 -536 Q -108 -628 0 -634 Q 108 -628 104 -536 Z" fill="#000000" fill-opacity="0.2" transform="translate(8 8)"/>`
    + `<path d="M -104 -536 Q -108 -628 0 -634 Q 108 -628 104 -536 Z" fill="#5FAE5A" stroke="${K.inkt}" stroke-width="${LIJN}" stroke-linejoin="round"/>`
    + [-50, 50].map(x => `<circle cx="${x}" cy="-640" r="30" fill="#5FAE5A" stroke="${K.inkt}" stroke-width="${LIJN}"/><circle cx="${x}" cy="-642" r="17" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="5"/><circle cx="${x + 3}" cy="-640" r="8" fill="${K.inkt}"/>`).join('')
    + `<path d="M -40 -572 Q 0 -548 40 -572" fill="none" stroke="${K.inkt}" stroke-width="7" stroke-linecap="round"/>`
    + `<path d="M -108 -540 Q 0 -516 108 -540" fill="none" stroke="#3F7F3B" stroke-width="12" stroke-linecap="round"/></g>`,
  // stopwatch aan een koord om de nek van het Vraagteken (tijd)
  stopwatch: () => `<path d="M -40 -276 Q 16 -214 72 -276" fill="none" stroke="#D9432B" stroke-width="8" stroke-linecap="round"/>`
    + `<rect x="8" y="-234" width="16" height="14" rx="3" fill="#C9962E" stroke="${K.inkt}" stroke-width="5"/>`
    + `<circle cx="16" cy="-190" r="32" fill="#C9962E" stroke="${K.inkt}" stroke-width="${LIJN * 0.7}"/><circle cx="16" cy="-190" r="23" fill="#FFFDF7" stroke="${K.inkt}" stroke-width="4"/>`
    + `<path d="M 16 -190 L 16 -206 M 16 -190 L 28 -184" stroke="${K.inkt}" stroke-width="5" stroke-linecap="round"/>`,
  // sterrenkijkershoed voor Peertje (de week: zeven hemellichten)
  sterrenhoed: () => `<g transform="rotate(-8 0 -540)">`
    + `<ellipse cx="6" cy="-536" rx="140" ry="28" fill="#000000" fill-opacity="0.2"/>`
    + `<ellipse cx="0" cy="-544" rx="140" ry="28" fill="#2D3A7A" stroke="${K.inkt}" stroke-width="${LIJN}"/>`
    + `<path d="M -76 -552 Q -30 -640 20 -700 Q 34 -716 44 -700 L 76 -552 Z" fill="#2D3A7A" stroke="${K.inkt}" stroke-width="${LIJN}" stroke-linejoin="round"/>`
    + `<path d="M -10 -620 a 16 16 0 1 0 14 -22 a 12 12 0 1 1 -14 22 Z" fill="#F2C230"/>`
    + [[30, -660, 9], [40, -590, 11], [-40, -580, 8]].map(([x, y, r]) => `<path d="M ${x} ${y - r} L ${x + r * 0.3} ${y - r * 0.3} L ${x + r} ${y} L ${x + r * 0.3} ${y + r * 0.3} L ${x} ${y + r} L ${x - r * 0.3} ${y + r * 0.3} L ${x - r} ${y} L ${x - r * 0.3} ${y - r * 0.3} Z" fill="#F2C230"/>`).join('') + `</g>`,
  // maanhanger aan een ketting voor het Vraagteken
  maanhanger: () => `<path d="M -40 -276 Q 16 -220 72 -276" fill="none" stroke="#C9962E" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 10"/>`
    + `<path d="M 30 -232 A 26 26 0 1 0 30 -184 A 20 20 0 1 1 30 -232 Z" fill="#F2C230" stroke="${K.inkt}" stroke-width="5" stroke-linejoin="round"/>`,
  // verrekijker aan een band om de nek van het Vraagteken (buiten kijken)
  verrekijker: () => `<path d="M -40 -276 Q 16 -200 72 -276" fill="none" stroke="#6E4627" stroke-width="10" stroke-linecap="round"/>`
    + `<rect x="-8" y="-214" width="32" height="44" rx="10" fill="#3A3A44" stroke="${K.inkt}" stroke-width="${LIJN * 0.7}"/>`
    + `<rect x="28" y="-214" width="32" height="44" rx="10" fill="#3A3A44" stroke="${K.inkt}" stroke-width="${LIJN * 0.7}"/>`
    + `<rect x="18" y="-202" width="16" height="16" fill="#3A3A44" stroke="${K.inkt}" stroke-width="5"/>`
    + `<circle cx="8" cy="-178" r="11" fill="#9FD3E6" stroke="${K.inkt}" stroke-width="5"/><circle cx="44" cy="-178" r="11" fill="#9FD3E6" stroke="${K.inkt}" stroke-width="5"/>`,
};

function teken(code, { x = 0, y = 0, s = 1, pose = 'rust', kijk = null, mond: mondType = 'glim', knipper = 0, spiegel = false, aan = undefined, kleding = null } = {}) {
  const O = ONTWERPEN[code];
  if (!O) throw new Error('onbekend ontwerp ' + code);
  const k = kijk || (pose === 'wijst' ? [0.75, -0.55] : pose === 'verbaasd' ? [0, -0.35] : [0.2, 0.1]);
  const mt = pose === 'verbaasd' && mondType === 'glim' ? 'o' : mondType;
  // het lijf buigt mee met de houding: wijzen = iets naar de kant leunen, verbaasd = sprongetje en rekken
  const houding = pose === 'wijst' ? `rotate(4 0 0)` : pose === 'verbaasd' ? `translate(0 -18) scale(0.97 1.04)` : '';
  return `<g transform="translate(${x} ${y}) scale(${spiegel ? -s : s} ${s})"><g transform="${houding}">${O.teken({ pose, kijk: k, mondType: mt, open: 1 - knipper, aan })}${kleding && KLEDING[kleding] ? KLEDING[kleding]() : ''}</g></g>`;
}

module.exports = { teken, ONTWERPEN, K, KLEDING };
