// Gedeelde tekenhulp voor de verhaalscènes (nieuwe uitleg, Andries zo 20 dec 2026: "Goed, maak af" op proef YS77).
// Schermvullende, rijk getekende scènes: lucht met zon en wolken, mensen uit elke tijd met kleding en hoofddeksel,
// binnenruimtes (muur, vloer, raam, lamp), tafels en kleine dingen. Alles in de inktstijl van het duo (cel, glans).
'use strict';
const { cel, glans, I, GEEL, f1, klem, band, ellD, tag } = require('./duostijl.cjs');
const donker = (c, f = 0.72) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
const W = 1080, H = 1920;
const ROOD = '#D9432B', BLAUW = '#4E8FB8', WIT = '#FFFDF7', HOUT = '#9A6A3E', HOUTD = '#6E4627', HOUTL = '#C28C55', ZON = '#FFE08A';
const HUID = ['#F2C29B', '#D99C72'], HUID2 = ['#C68A5E', '#A06A42'], HUID3 = ['#8D5A3B', '#6E4329'];

let uid = 0;
// lucht met verloop, zon met gloed, drijvende wolken en vogels
const lucht = (t, { boven = '#7DBDE6', onder = '#FBE6BC', zon = [860, 640], vogels = true, wolken = true } = {}) => {
  const id = 'vl' + (uid++ % 1000);
  let g = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${boven}"/><stop offset="0.75" stop-color="${onder}"/></linearGradient>`
    + `<radialGradient id="${id}z"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95"/><stop offset="0.25" stop-color="${ZON}" stop-opacity="0.8"/><stop offset="1" stop-color="${ZON}" stop-opacity="0"/></radialGradient></defs>`
    + `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="url(#${id})"/>`;
  if (zon) g += `<circle cx="${zon[0]}" cy="${zon[1]}" r="260" fill="url(#${id}z)"/><circle cx="${zon[0]}" cy="${zon[1]}" r="62" fill="#FFF4C8" stroke="#F2C230" stroke-width="6"/>`;
  if (wolken) [[150, 520, 1.1], [700, 430, 0.85], [420, 760, 0.7], [980, 820, 0.6]].forEach(([x, y, s], i) => { const xx = ((x - t * 22 * (i + 1)) % 1500 + 1500) % 1500 - 210;
    g += `<g transform="translate(${f1(xx)} ${y}) scale(${s})"><path d="M -150 40 Q -160 -14 -96 -20 Q -80 -86 -10 -70 Q 40 -112 100 -60 Q 170 -64 166 40 Z" fill="#FFFFFF"/>`
      + `<path d="M -150 40 Q -60 8 20 30 Q 100 6 166 40 Z" fill="#DCE8F2"/><path d="M -150 40 L 166 40" stroke="#C9D9E6" stroke-width="8" stroke-linecap="round"/></g>`; });
  if (vogels) g += [0, 1, 2].map(i => { const x = ((t * (90 + i * 25) + i * 330) % 1400) - 160, y = 600 + (i % 3) * 110 + Math.sin(t * 2 + i) * 24, v = Math.sin(t * 10 + i * 2) * 16;
    return `<path d="M ${f1(x - 36)} ${f1(y - v)} Q ${f1(x - 16)} ${f1(y - 24)} ${f1(x)} ${f1(y)} Q ${f1(x + 16)} ${f1(y - 24)} ${f1(x + 36)} ${f1(y - v)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`; }).join('');
  return g; };
// nachtlucht met twinkelende sterren
const nacht = (t, { boven = '#141B3A', onder = '#3B3F78', maan = [820, 640] } = {}) => { const id = 'vn' + (uid++ % 1000);
  let g = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${boven}"/><stop offset="1" stop-color="${onder}"/></linearGradient></defs><rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="url(#${id})"/>`;
  for (let k = 0; k < 40; k++) { const x = (k * 263) % 1080, y = 420 + (k * 157) % 900, o = (0.35 + 0.65 * Math.abs(Math.sin(t * 2 + k))).toFixed(2), r = 3 + (k % 3) * 2;
    g += `<path d="M ${x} ${y - r * 2} L ${x + r * 0.5} ${y - r * 0.5} L ${x + r * 2} ${y} L ${x + r * 0.5} ${y + r * 0.5} L ${x} ${y + r * 2} L ${x - r * 0.5} ${y + r * 0.5} L ${x - r * 2} ${y} L ${x - r * 0.5} ${y - r * 0.5} Z" fill="#FFF4C8" opacity="${o}"/>`; }
  if (maan) g += `<circle cx="${maan[0]}" cy="${maan[1]}" r="130" fill="#FFF4C8" fill-opacity="0.12"/><circle cx="${maan[0]}" cy="${maan[1]}" r="58" fill="#FFF4C8" stroke="#E8D79A" stroke-width="6"/>`;
  return g; };
// binnenmuur met lambrisering, vloer met planken en een raam met lichtbundel
const kamer = (t, { muur = '#E9D8B8', muurD = '#D6C29C', vloer = HOUT, vloerY = 1560, raam = [180, 620, 240, 340], lucht: buiten = '#9CCDEA', deco = true } = {}) => {
  let g = `<rect x="-200" y="-200" width="${W + 400}" height="${vloerY + 200}" fill="${muur}"/>`;
  for (let r = 0; r < 16; r++) for (let c = 0; c < 10; c++) g += `<path d="M ${c * 120 + (r % 2) * 60} ${400 + r * 70} l 8 -10 l 8 10 l -8 10 Z" fill="${muurD}" fill-opacity="0.55"/>`;
  for (let x = -40; x < W + 80; x += 120) g += `<path d="M ${x} 380 L ${x} ${vloerY - 220}" stroke="${muurD}" stroke-width="5" stroke-opacity="0.5"/>`;
  g += `<rect x="-200" y="${vloerY - 220}" width="${W + 400}" height="220" fill="${muurD}"/><path d="M -200 ${vloerY - 220} L ${W + 200} ${vloerY - 220}" stroke="${I}" stroke-width="8"/>`;
  for (let x = -20; x < W + 80; x += 180) g += `<rect x="${x + 20}" y="${vloerY - 190}" width="140" height="150" rx="6" fill="none" stroke="${I}" stroke-width="4" stroke-opacity="0.3"/>`;
  if (raam) { const [rx, ry, rw, rh] = raam;
    g += `<path d="M ${rx} ${ry} L ${rx + rw} ${ry} L ${rx + rw + 260} ${vloerY + 200} L ${rx + 60} ${vloerY + 200} Z" fill="#FFF4C8" fill-opacity="0.22"/>`;
    g += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${buiten}" stroke="${I}" stroke-width="10"/><path d="M ${rx + rw / 2} ${ry} L ${rx + rw / 2} ${ry + rh} M ${rx} ${ry + rh / 2} L ${rx + rw} ${ry + rh / 2}" stroke="${HOUTD}" stroke-width="12"/>`
      + `<rect x="${rx - 16}" y="${ry + rh}" width="${rw + 32}" height="20" fill="${HOUTL}" stroke="${I}" stroke-width="6"/>` + glans(`M ${rx + 24} ${ry + 30} L ${rx + 60} ${ry + 70}`, 8, 0.7);
    // gordijnen en stofjes in de lichtbundel
    g += cel(`M ${rx - 40} ${ry - 30} L ${rx + 14} ${ry - 30} Q ${rx + 4} ${ry + rh / 2} ${rx + 20 + Math.sin(t * 1.3) * 4} ${ry + rh + 30} L ${rx - 40} ${ry + rh + 30} Z`, rx - 14, ry + rh / 2, '#B8564A', '#8E3E34', 8)
      + cel(`M ${rx + rw + 40} ${ry - 30} L ${rx + rw - 14} ${ry - 30} Q ${rx + rw - 4} ${ry + rh / 2} ${rx + rw - 20 + Math.sin(t * 1.3 + 1) * 4} ${ry + rh + 30} L ${rx + rw + 40} ${ry + rh + 30} Z`, rx + rw + 14, ry + rh / 2, '#B8564A', '#8E3E34', 8)
      + `<path d="M ${rx - 60} ${ry - 34} L ${rx + rw + 60} ${ry - 34}" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M ${rx - 60} ${ry - 34} L ${rx + rw + 60} ${ry - 34}" stroke="${HOUTL}" stroke-width="6" stroke-linecap="round"/>`;
    for (let k = 0; k < 14; k++) { const u = ((t * 0.08 + k * 0.071) % 1), px = rx + 30 + ((k * 97) % (rw + 160)) + u * 120, py = ry + rh + 40 + ((k * 173) % 600) - u * 160;
      g += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${k % 3 + 2}" fill="#FFF8DC" fill-opacity="${(0.35 + 0.35 * Math.sin(t * 2 + k)).toFixed(2)}"/>`; } }
  if (deco) { const dx = raam && raam[0] < 540 ? 820 : 250;
    // schilderijtje met landschap
    g += `<g transform="translate(${dx} 640) rotate(${f1(Math.sin(t * 0.7) * 0.6)})"><path d="M -30 -110 L 0 -150 L 30 -110" fill="none" stroke="${I}" stroke-width="4"/><circle cx="0" cy="-150" r="6" fill="${GEEL}" stroke="${I}" stroke-width="3"/>`
      + cel('M -110 -100 L 110 -100 L 110 70 L -110 70 Z', 0, -15, '#C9A04A', '#9A7A2E', 10) + `<rect x="-88" y="-80" width="176" height="130" fill="#9CCDEA"/><path d="M -88 10 Q -30 -40 20 0 Q 60 -30 88 -6 L 88 50 L -88 50 Z" fill="#7AAE68"/><path d="M -88 30 Q 0 0 88 30 L 88 50 L -88 50 Z" fill="#5E9454"/><circle cx="50" cy="-50" r="14" fill="#FFE08A"/>`
      + `<rect x="-88" y="-80" width="176" height="130" fill="none" stroke="${I}" stroke-width="5"/></g>`;
    // plank met boeken, pot en plantje
    g += `<g transform="translate(${dx} 930)">` + cel('M -140 0 L 140 0 L 140 22 L -140 22 Z', 0, 11, HOUTL, HOUTD, 8) + `<path d="M -110 22 L -100 60 M 110 22 L 100 60" stroke="${I}" stroke-width="10" stroke-linecap="round"/>`
      + [['#7A2E22', -120, 96], ['#2E4A7A', -92, 110], ['#3F7A4E', -66, 88], ['#C9A04A', -42, 100]].map(([k, bx, h]) => cel(`M ${bx} 0 L ${bx + 24} 0 L ${bx + 24} ${-h} L ${bx} ${-h} Z`, bx + 12, -h / 2, k, donker(k, 0.7), 6) + `<path d="M ${bx + 4} ${-h + 14} L ${bx + 20} ${-h + 14}" stroke="${GEEL}" stroke-width="4"/>`).join('')
      + cel('M 0 0 Q -10 -50 10 -60 L 50 -60 Q 70 -50 60 0 Z', 30, -30, '#D9E4E8', '#A9BAC2', 8) + `<path d="M 6 -60 L 54 -60" stroke="${I}" stroke-width="10"/>` + glans('M 14 -44 L 14 -14', 5, 0.7)
      + cel('M 84 0 L 124 0 L 118 -40 L 90 -40 Z', 104, -20, '#C96A4E', '#9A4A34', 6)
      + [[-24, -80], [0, -96], [24, -78], [-10, -70], [12, -66]].map(([lx, ly], i) => `<path d="M 104 -40 Q ${104 + lx * 0.4} ${ly * 0.6} ${104 + lx + Math.sin(t * 1.6 + i) * 3} ${ly}" fill="none" stroke="#3F7A4E" stroke-width="7" stroke-linecap="round"/><ellipse cx="${f1(104 + lx + Math.sin(t * 1.6 + i) * 3)}" cy="${ly}" rx="10" ry="6" fill="#5E9454" stroke="${I}" stroke-width="3"/>`).join('') + '</g>'; }
  g += `<rect x="-200" y="${vloerY}" width="${W + 400}" height="${H - vloerY + 200}" fill="${vloer}"/>`;
  for (let k = 0; k < 6; k++) { const yy = vloerY + 20 + k * k * 14; g += `<path d="M -200 ${yy} L ${W + 200} ${yy}" stroke="${HOUTD}" stroke-width="${3 + k}" stroke-opacity="0.6"/>`; }
  return g + `<path d="M -200 ${vloerY} L ${W + 200} ${vloerY}" stroke="${I}" stroke-width="8"/>`; };
// graspollen en bloemetjes die wiegen, op een strook van y0 tot y1
const gras = (t, y0, y1, { n = 26, kleur = '#5E9454', bloem = true, zaad = 7 } = {}) => { let g = '';
  for (let k = 0; k < n; k++) { const x = ((k * 263 + zaad * 97) % 1280) - 100, y = y0 + ((k * 131 + zaad * 31) % Math.max(1, y1 - y0)), w = Math.sin(t * 1.8 + k) * 6, sc = 0.7 + (y - y0) / Math.max(1, y1 - y0) * 0.6;
    g += `<g transform="translate(${x} ${y}) scale(${sc.toFixed(2)})">` + [-14, -4, 6, 16].map((dx, i) => `<path d="M ${dx * 0.5} 0 Q ${dx} -20 ${f1(dx * 1.4 + w)} ${-34 - (i % 2) * 10}" fill="none" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M ${dx * 0.5} 0 Q ${dx} -20 ${f1(dx * 1.4 + w)} ${-34 - (i % 2) * 10}" fill="none" stroke="${kleur}" stroke-width="4" stroke-linecap="round"/>`).join('');
    if (bloem && k % 3 === 0) { const kl = ['#F2F2F2', '#F2C230', '#E87A9A', '#9A7AD9'][k % 4]; g += `<g transform="translate(${f1(18 + w)} -52)">` + [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-9" rx="6" ry="9" fill="${kl}" stroke="${I}" stroke-width="2.5" transform="rotate(${a})"/>`).join('') + `<circle r="5" fill="${GEEL}" stroke="${I}" stroke-width="2.5"/></g>`; }
    g += '</g>'; }
  return g; };
// een tafel met kleed (bovenblad op y)
const tafel = (x, y, w, { kleed = '#F7F2E6', rand = '#C9A0A0' } = {}) => cel(`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2 + 20} ${y + 40} L ${x - w / 2 - 20} ${y + 40} Z`, x, y + 20, HOUTL, HOUTD, 10)
  + `<path d="M ${x - w / 2 + 30} ${y + 40} L ${x - w / 2 + 40} ${y + 260} M ${x + w / 2 - 30} ${y + 40} L ${x + w / 2 - 40} ${y + 260}" stroke="${I}" stroke-width="26" stroke-linecap="round"/><path d="M ${x - w / 2 + 30} ${y + 40} L ${x - w / 2 + 40} ${y + 256} M ${x + w / 2 - 30} ${y + 40} L ${x + w / 2 - 40} ${y + 256}" stroke="${HOUT}" stroke-width="14" stroke-linecap="round"/>`
  + (kleed ? cel(`M ${x - w / 2 - 10} ${y - 6} L ${x + w / 2 + 10} ${y - 6} L ${x + w / 2 + 24} ${y + 90} Q ${x} ${y + 110} ${x - w / 2 - 24} ${y + 90} Z`, x, y + 40, kleed, rand, 10) : '');
// kaarsje met flakkerende vlam
const kaars = (x, y, t, s = 1) => { const f = 1 + Math.sin(t * 13) * 0.08 + Math.sin(t * 7) * 0.05;
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-120" r="70" fill="${ZON}" fill-opacity="0.22"/>` + cel('M -16 0 L 16 0 L 16 -90 L -16 -90 Z', 0, -45, WIT, '#E2DCCB', 8)
    + `<path d="M 0 -90 L 0 -102" stroke="${I}" stroke-width="5"/><g transform="translate(0 -104) scale(1 ${f.toFixed(3)})"><path d="M 0 -40 Q 16 -12 0 4 Q -16 -12 0 -40 Z" fill="#F59A2E" stroke="${I}" stroke-width="4"/><path d="M 0 -22 Q 7 -8 0 0 Q -7 -8 0 -22 Z" fill="#FFE9A8"/></g></g>`; };

// Mensen uit elke tijd. Voeten op (x, y); s = schaal; armen als hoeken in graden (0 = omlaag, 90 = opzij naar voren).
// kleding: { romp, rompD, been, streep, jurk (lange rok), cape } · hoofd: 'pet' | 'jas' (officiershoed) | 'helm' (Romeins)
// | 'hoofddoek' (Egyptisch) | 'kroon' | 'hogehoed' | 'brandweer' | 'muts' | 'pruik' | 'geen'; haar, baard, huid, lopen 0..1
// Uitdrukkingen (Andries ma 21 dec ±12:40: "betere uitdruking betere beweging meer details").
// oog: open | wijd | half | blij (^^) · brauw: optillen (negatief = hoger) · tilt: binnenkant omlaag (+, boos) of omhoog (-, bezorgd)
const UITDR = {
  blij: { oog: 'open', brauw: 0, tilt: 0, mond: 'lach' },
  grijns: { oog: 'blij', brauw: -5, tilt: 0, mond: 'grijns' },
  lach: { oog: 'blij', brauw: -7, tilt: -2, mond: 'lachopen', schud: true },
  verbaasd: { oog: 'wijd', brauw: -13, tilt: -2, mond: 'o', tekens: 'verbaasd' },
  schrik: { oog: 'wijd', brauw: -12, tilt: -7, mond: 'o', tekens: 'zweet', leun: -4 },
  denk: { oog: 'half', brauw: -2, tilt: 0, scheef: true, mond: 'hmm', omhoog: true },
  trots: { oog: 'blij', brauw: -6, tilt: 0, mond: 'grijns', leun: -4 },
  streng: { oog: 'half', brauw: 5, tilt: 8, mond: 'plat' },
  roep: { oog: 'wijd', brauw: -2, tilt: 7, mond: 'roep', leun: 6 },
  idee: { oog: 'wijd', brauw: -10, tilt: 0, mond: 'grijns', tekens: 'idee' },
};
// Gebaren: zetten de armen (hoek, elleboog) per beeld; t laat ze bewegen.
const GEBAAR = {
  zwaai: (t) => ({ armR: 145 + Math.sin(t * 9) * 6, buigR: 30 + Math.sin(t * 9) * 26 }),
  wijs: (t) => ({ armR: 96 + Math.sin(t * 5) * 4, buigR: -4 }),
  juich: (t) => ({ armL: 158 + Math.sin(t * 8) * 10, armR: 158 + Math.sin(t * 8 + 0.5) * 10, buigL: 8, buigR: 8, hop: Math.abs(Math.sin(t * 8)) * 16 }),
  denk: (t) => ({ armR: 10, buigR: 190 + Math.sin(t * 2) * 3, armL: 22, buigL: 228 }),
  schouders: (t) => ({ armL: 44, armR: 44, buigL: 76 + Math.sin(t * 3) * 6, buigR: 76 + Math.sin(t * 3) * 6, schouder: 8 }),
  klap: (t) => { const k = Math.abs(Math.sin(t * 9)); return { armL: 26, armR: 26, buigL: 178 + 22 * k, buigR: 178 + 22 * k }; },
  handenzij: (t) => ({ armL: 28, armR: 28, buigL: 150, buigR: 150 }),
  toon: (t) => ({ armR: 112 + Math.sin(t * 3) * 6, buigR: -30, armL: 18 }),
};
const mens = (x, y, s0, o = {}) => { const s = s0 * 1.14;
  const { t = 0, kijk = 1, mond = 'lach', lopen = 0, baard = false, hoofd = 'pet', huid = HUID, haar = '#6B4226', hoofdKleur = '#24304A',
    romp = WIT, rompD = null, been = '#2D4A7A', streep = null, jurk = false, knopen = false, kraag = false, cape = null, mouw = null, inHand = null,
    haarStijl = 'kort', riem = !jurk, schort = null, praat = false, schoen = '#3A2A1E', gebaar = null, leven = true, wimpers = null, sproet = false } = o;
  let { armL = 10, armR = -10, buigL = null, buigR = null } = o;
  const fase = x * 0.013 + y * 0.007, stap = t * 7 + fase, iris = o.iris || ["#6B4226", "#3F6E9A", "#4E7A3E", "#5A3A22"][Math.abs(Math.round(x * 7 + y * 3)) % 4];
  // uitdrukking: gegeven, of afgeleid van de mond; 'blij' krijgt af en toe een brede grijns en opgetrokken wenkbrauwen
  let u = o.uitdr || (mond === 'o' ? 'verbaasd' : mond === 'roep' ? 'roep' : 'blij');
  const cyc = ((t + fase * 5) % 5.6 + 5.6) % 5.6;
  if (!o.uitdr && u === 'blij' && leven && cyc > 3.6 && cyc < 4.7 && !praat) u = 'grijns';
  const U = UITDR[u] || UITDR.blij;
  // gebaar zet de armen
  const gb = gebaar && GEBAAR[gebaar] ? GEBAAR[gebaar](t + fase) : {};
  if (gb.armL !== undefined) armL = gb.armL; if (gb.armR !== undefined) armR = gb.armR;
  if (gb.buigL !== undefined) buigL = gb.buigL; if (gb.buigR !== undefined) buigR = gb.buigR;
  // levendigheid: armen wiegen zacht mee, praten = handgebaar, gewicht verplaatsen, hoofd kantelt
  if (leven && !lopen) { if (gebaar === null) { armL += Math.sin(t * 1.7 + fase) * 4; armR += Math.sin(t * 1.9 + fase + 1) * 4; }
    if (praat && !gebaar && armR < 125) { armR += 10 + Math.sin(t * 3.4 + fase) * 16; buigR = (buigR ?? 20) + 18 + Math.sin(t * 3.4 + fase) * 14; }
    if (praat && !gebaar && armL < 80) { armL += 14 + Math.sin(t * 2.9 + fase + 2) * 12; buigL = (buigL ?? 20) + 30 + Math.sin(t * 2.9 + fase + 2) * 14; } }
  const ademen = Math.sin(t * 3 + fase) * 3, zw = Math.sin(stap) * 24 * lopen;
  const hop = Math.abs(Math.sin(stap)) * 9 * lopen + (gb.hop || 0) + (U.schud ? Math.abs(Math.sin(t * 12)) * 4 : 0), kant = kijk >= 0 ? 1 : -1;
  const wieg = leven && !lopen ? Math.sin(t * 1.25 + fase) * 6 : 0;
  const leun = (lopen ? 6 * lopen : 0) + (U.leun || 0) + (leven ? Math.sin(t * 0.9 + fase) * 1.4 : 0);
  const rD = rompD || donker(romp, 0.8), mw = mouw || romp, mD = donker(mw, 0.8), sch = gb.schouder || 0;
  const knik = Math.sin(t * 2.1 + fase) * 2.5 + (u === 'roep' ? Math.sin(t * 9) * 2 : 0) + (U.scheef ? 7 * kant : 0) + (u === 'lach' ? Math.sin(t * 12) * 2 : 0) + (leven ? Math.sin(t * 0.7 + fase) * 3 : 0) + (praat ? Math.sin(t * 5.5 + fase) * 3 : 0);
  // arm met elleboog: bovenarm 68, onderarm 62; a = hoek vanaf omlaag (graden), buig = extra hoek in de elleboog
  const arm = (sx, a, kant2, buig, lang = 62) => { const aa = a + (kant2 < 0 ? zw : -zw) * 0.7, b = buig ?? (aa > 60 ? 26 : 12 + Math.sin(t * 2 + sx) * 4);
    const r1 = aa * Math.PI / 180, r2 = (aa + b) * Math.PI / 180, sy = -252 + ademen - sch;
    const ex = sx + Math.sin(r1) * 68 * kant2, ey = sy + Math.cos(r1) * 68, hx = ex + Math.sin(r2) * lang * kant2, hy2 = ey + Math.cos(r2) * lang;
    const p1 = `M ${sx} ${f1(sy)} L ${f1(ex)} ${f1(ey)}`, p2 = `M ${f1(ex)} ${f1(ey)} L ${f1(hx)} ${f1(hy2)}`;
    const cx2 = ex + (hx - ex) * 0.72, cy2 = ey + (hy2 - ey) * 0.72;
    let g = band(p1, 40, I) + band(p2, 36, I) + band(p1, 28, mw) + band(p2, 24, mw) + band(`M ${f1(sx + 4 * kant2)} ${f1(sy + 6)} L ${f1(ex + 4 * kant2)} ${f1(ey)}`, 8, mD)
      + `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="5" fill="${mD}"/>`;
    g += band(`M ${f1(cx2)} ${f1(cy2)} L ${f1(hx)} ${f1(hy2)}`, 26, huid[0]) + band(`M ${f1(cx2 - 6)} ${f1(cy2 - 2)} L ${f1(cx2 + 6)} ${f1(cy2 + 2)}`, 30, I) + band(`M ${f1(cx2 - 6)} ${f1(cy2 - 2)} L ${f1(cx2 + 6)} ${f1(cy2 + 2)}`, 22, mD);
    const dx = (hx - ex) / lang, dy = (hy2 - ey) / lang, hc = [hx + dx * 6, hy2 + dy * 6], rot = -Math.atan2(dx, dy) * 180 / Math.PI;
    g += `<ellipse cx="${f1(hc[0])}" cy="${f1(hc[1])}" rx="19" ry="21" fill="${huid[0]}" stroke="${I}" stroke-width="6" transform="rotate(${f1(rot)} ${f1(hc[0])} ${f1(hc[1])})"/>`
      + `<ellipse cx="${f1(hx - dy * 15 * kant2)}" cy="${f1(hy2 + dx * 15 * kant2)}" rx="7" ry="11" fill="${huid[0]}" stroke="${I}" stroke-width="5" transform="rotate(${f1(rot + 30 * kant2)} ${f1(hx - dy * 15 * kant2)} ${f1(hy2 + dx * 15 * kant2)})"/>`
      + `<g transform="rotate(${f1(rot)} ${f1(hc[0])} ${f1(hc[1])})"><path d="M ${f1(hc[0] - 8)} ${f1(hc[1] + 8)} l 0 10 M ${f1(hc[0])} ${f1(hc[1] + 10)} l 0 10 M ${f1(hc[0] + 8)} ${f1(hc[1] + 8)} l 0 10" stroke="${huid[1]}" stroke-width="3" stroke-linecap="round"/></g>`;
    if (inHand && kant2 > 0) g += `<g transform="translate(${f1(hc[0])} ${f1(hc[1])})">${inHand}</g>`;
    return g; };
  // been met knie: dij 78, scheen 74; schoen wijst in de kijkrichting
  const beenS = (bx, a, ph) => { const kn = lopen ? Math.max(0, Math.sin(stap + ph)) * 34 * lopen : 4, r1 = a * Math.PI / 180, r2 = (a - kn) * Math.PI / 180;
    const kx = bx + Math.sin(r1) * 78, ky = -150 + Math.cos(r1) * 78, vx = kx + Math.sin(r2) * 74, vy = ky + Math.cos(r2) * 74;
    const p = `M ${bx} -150 L ${f1(kx)} ${f1(ky)} L ${f1(vx)} ${f1(vy)}`;
    let g = `<path d="${p}" fill="none" stroke="${I}" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/><path d="${p}" fill="none" stroke="${been}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="M ${f1(bx - 6)} -142 L ${f1(kx - 6)} ${f1(ky)}" stroke="${donker(been, 0.78)}" stroke-width="8" stroke-linecap="round"/>`
      + `<path d="M ${f1(vx - 15)} ${f1(vy - 18)} L ${f1(vx + 15)} ${f1(vy - 18)}" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
    const sx2 = vx + 4 * kant;
    g += cel(`M ${f1(sx2 - 24 * kant)} ${f1(vy - 14)} Q ${f1(sx2 + 6 * kant)} ${f1(vy - 20)} ${f1(sx2 + 34 * kant)} ${f1(vy - 2)} Q ${f1(sx2 + 40 * kant)} ${f1(vy + 12)} ${f1(sx2 + 26 * kant)} ${f1(vy + 14)} L ${f1(sx2 - 26 * kant)} ${f1(vy + 14)} Z`, sx2 + 6 * kant, vy, schoen, donker(schoen, 0.7), 8)
      + `<path d="M ${f1(sx2 - 26 * kant)} ${f1(vy + 12)} L ${f1(sx2 + 30 * kant)} ${f1(vy + 12)}" stroke="${I}" stroke-width="6"/>` + glans(`M ${f1(sx2 + 6 * kant)} ${f1(vy - 10)} q ${10 * kant} 0 ${16 * kant} 6`, 4, 0.6)
      + `<path d="M ${f1(sx2 - 6 * kant)} ${f1(vy - 14)} l ${f1(8 * kant)} 6 M ${f1(sx2 + 2 * kant)} ${f1(vy - 16)} l ${f1(8 * kant)} 6" stroke="${WIT}" stroke-width="3" stroke-linecap="round" stroke-opacity="0.8"/>`;
    return g; };
  let g = `<g transform="translate(${f1(x)} ${f1(y - hop)}) scale(${s})"><ellipse cx="0" cy="${f1(6 + hop)}" rx="${f1(98 - hop * 2)}" ry="16" fill="${I}" fill-opacity="0.22"/>`;
  const hy = -346 + ademen - sch * 0.6;
  if (cape) g += cel(`M -72 ${-272 + ademen} Q -130 -100 -104 -16 Q 0 ${-4 + Math.sin(t * 3) * 6} 104 -16 Q 130 -100 72 ${-272 + ademen} Z`, 0, -140, cape, donker(cape, 0.7), 10);
  if (!jurk) g += beenS(-26, -4 + zw, 0) + beenS(26, 4 - zw, Math.PI);
  else { g += beenS(-22, -2 + zw * 0.4, 0) + beenS(22, 2 - zw * 0.4, Math.PI);
    const z = Math.sin(t * 3 + fase) * 4 + wieg * 0.8;
    g += cel(`M -58 ${-168 + ademen} L 58 ${-168 + ademen} Q 84 -80 ${100 + z} -14 Q 50 0 0 -6 Q -50 0 ${-100 + z} -14 Q -84 -80 -58 ${-168 + ademen} Z`, 0, -90, romp, rD, 12);
    g += [-50, -16, 18, 52].map(k => `<path d="M ${k * 0.5} ${-150 + ademen} Q ${k * 0.9 + z} -80 ${k * 1.5 + z} -16" fill="none" stroke="${rD}" stroke-width="6" stroke-linecap="round"/>`).join('')
      + `<path d="M ${-98 + z} -18 Q 0 4 ${98 + z} -18" fill="none" stroke="${GEEL}" stroke-width="8" stroke-opacity="0.8"/>`; }
  // bovenlijf leunt en verplaatst zijn gewicht (draait om de heup)
  g += `<g transform="translate(${f1(wieg)} 0) rotate(${f1(leun * kant)} 0 -150)">`;
  // lang haar achter het hoofd
  { const hz = Math.sin(t * 2.2 + fase) * 6; if (haarStijl === 'lang' && hoofd !== 'hoofddoek' && hoofd !== 'pruik') g += cel(`M -74 ${hy - 20} Q ${-98 + hz} ${hy + 90} ${-70 + hz} ${hy + 124} Q 0 ${hy + 136} ${70 + hz} ${hy + 124} Q ${98 + hz} ${hy + 90} 74 ${hy - 20} Z`, 0, hy + 50, haar, donker(haar, 0.75), 10); }
  // romp met taille, plooien, kraag en riem
  const rp = `M -62 ${-150 + ademen} Q -70 ${-210 + ademen} -76 ${-262 + ademen - sch} Q -40 ${-292 + ademen - sch} 0 ${-290 + ademen} Q 40 ${-292 + ademen - sch} 76 ${-262 + ademen - sch} Q 70 ${-210 + ademen} 62 ${-150 + ademen} Q 0 ${-140 + ademen} -62 ${-150 + ademen} Z`;
  g += cel(rp, 0, -215, romp, rD, 12);
  if (streep) for (let k = 0; k < 4; k++) g += `<path d="M ${-70 + k * 2} ${-254 + k * 28 + ademen} Q 0 ${-246 + k * 28 + ademen} ${70 - k * 2} ${-254 + k * 28 + ademen}" fill="none" stroke="${streep}" stroke-width="11"/>`;
  if (schort) g += cel(`M -44 ${-230 + ademen} L 44 ${-230 + ademen} L 54 -40 L -54 -40 Z`, 0, -140, schort, donker(schort, 0.8), 8);
  g += `<path d="M ${-30 * kant} ${-200 + ademen} q ${12 * kant} 14 ${4 * kant} 30" fill="none" stroke="${rD}" stroke-width="5" stroke-linecap="round"/>`;
  // borstzakje met naad
  if (!streep && !knopen && !schort && !jurk) g += `<path d="M ${18 * kant} ${-250 + ademen} L ${48 * kant} ${-250 + ademen} L ${46 * kant} ${-222 + ademen} Q ${33 * kant} ${-216 + ademen} ${20 * kant} ${-222 + ademen} Z" fill="${rD}" fill-opacity="0.35" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`
    + `<path d="M ${18 * kant} ${-242 + ademen} L ${48 * kant} ${-242 + ademen}" stroke="${I}" stroke-width="3" stroke-dasharray="5 4"/>`;
  else g += `<path d="M ${36 * kant} ${-236 + ademen} q ${-8 * kant} 12 ${2 * kant} 24" fill="none" stroke="${rD}" stroke-width="5" stroke-linecap="round"/>`;
  if (knopen) g += [0, 1, 2, 3].map(k => `<circle cx="0" cy="${-252 + k * 28 + ademen}" r="6.5" fill="${GEEL}" stroke="${I}" stroke-width="3"/>`).join('') + `<path d="M 0 ${-280 + ademen} L 0 ${-156 + ademen}" stroke="${rD}" stroke-width="4"/>`;
  if (riem) g += `<path d="M -64 ${-162 + ademen} Q 0 ${-152 + ademen} 64 ${-162 + ademen}" fill="none" stroke="${I}" stroke-width="20"/><path d="M -62 ${-162 + ademen} Q 0 ${-152 + ademen} 62 ${-162 + ademen}" fill="none" stroke="#5A3A22" stroke-width="12"/>`
    + `<rect x="-12" y="${f1(-168 + ademen)}" width="24" height="18" rx="3" fill="none" stroke="${GEEL}" stroke-width="5"/>`;
  // hals en kraag
  g += `<rect x="-18" y="${f1(hy + 50)}" width="36" height="30" fill="${huid[1]}" stroke="${I}" stroke-width="6"/><rect x="-15" y="${f1(hy + 53)}" width="30" height="10" fill="${donker(huid[1], 0.85)}"/>`;
  g += kraag ? `<path d="M -40 ${-286 + ademen} L -4 ${-252 + ademen} L -8 ${-288 + ademen} Z M 40 ${-286 + ademen} L 4 ${-252 + ademen} L 8 ${-288 + ademen} Z" fill="${WIT}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`
    : `<path d="M -30 ${-288 + ademen} Q 0 ${-262 + ademen} 30 ${-288 + ademen}" fill="none" stroke="${rD}" stroke-width="7" stroke-linecap="round"/>`;
  g += arm(-62, armL, -1, buigL) + (gebaar === 'denk' ? '' : arm(62, armR, 1, buigR));
  // hoofd (knikt, kantelt, kijkt rond)
  g += `<g transform="rotate(${f1(knik)} 0 ${f1(hy + 60)})">`;
  g += `<ellipse cx="-68" cy="${f1(hy + 6)}" rx="15" ry="21" fill="${huid[0]}" stroke="${I}" stroke-width="6"/><ellipse cx="68" cy="${f1(hy + 6)}" rx="15" ry="21" fill="${huid[0]}" stroke="${I}" stroke-width="6"/>`
    + `<path d="M -70 ${f1(hy)} q -6 8 0 14 M 70 ${f1(hy)} q 6 8 0 14" fill="none" stroke="${huid[1]}" stroke-width="4" stroke-linecap="round"/>`;
  g += cel(`M 0 ${f1(hy - 70)} Q 66 ${f1(hy - 70)} 68 ${f1(hy - 4)} Q 66 ${f1(hy + 62)} 0 ${f1(hy + 66)} Q -66 ${f1(hy + 62)} -68 ${f1(hy - 4)} Q -66 ${f1(hy - 70)} 0 ${f1(hy - 70)} Z`, 0, hy, huid[0], huid[1], 12);
  g += glans(`M -36 ${f1(hy - 40)} Q -20 ${f1(hy - 52)} 0 ${f1(hy - 50)}`, 6, 0.35) + `<path d="M -10 ${f1(hy + 58)} q 10 5 20 0" fill="none" stroke="${huid[1]}" stroke-width="4" stroke-linecap="round"/>`;
  const bedekt = ['hoofddoek', 'pruik', 'helm', 'brandweer', 'muts', 'pet', 'jas', 'hogehoed'].includes(hoofd);
  if (haar && hoofd !== 'hoofddoek' && hoofd !== 'pruik' && haarStijl !== 'kaal') {
    if (haarStijl === 'krul' && !bedekt) g += [-52, -30, -8, 14, 36, 56].map((cx, i) => `<circle cx="${cx}" cy="${f1(hy - 52 + Math.abs(cx) * 0.18 - (i % 2) * 6)}" r="20" fill="${haar}" stroke="${I}" stroke-width="5"/>`).join('');
    else if (haarStijl === 'knot' && !bedekt) g += `<circle cx="0" cy="${f1(hy - 80)}" r="26" fill="${haar}" stroke="${I}" stroke-width="6"/>` + cel(`M -66 ${f1(hy - 10)} Q -70 ${f1(hy - 74)} 0 ${f1(hy - 72)} Q 70 ${f1(hy - 74)} 66 ${f1(hy - 10)} Q 40 ${f1(hy - 46)} 0 ${f1(hy - 44)} Q -40 ${f1(hy - 46)} -66 ${f1(hy - 10)} Z`, 0, hy - 50, haar, donker(haar, 0.75), 8);
    else g += cel(`M -66 ${f1(hy - 6)} Q -72 ${f1(hy - 76)} 0 ${f1(hy - 74)} Q 72 ${f1(hy - 76)} 66 ${f1(hy - 6)} Q 56 ${f1(hy - 36)} 30 ${f1(hy - 42)} Q 12 ${f1(hy - 30)} -4 ${f1(hy - 44)} Q -30 ${f1(hy - 34)} -50 ${f1(hy - 40)} Q -60 ${f1(hy - 26)} -66 ${f1(hy - 6)} Z`, 0, hy - 44, haar, donker(haar, 0.75), 8)
      + glans(`M -30 ${f1(hy - 64)} Q -6 ${f1(hy - 72)} 18 ${f1(hy - 66)}`, 5, 0.35)
      + `<path d="M -40 ${f1(hy - 58)} q 14 4 22 14 M 6 ${f1(hy - 62)} q 12 6 18 18 M 36 ${f1(hy - 56)} q 8 6 10 16" fill="none" stroke="${donker(haar, 0.6)}" stroke-width="4" stroke-linecap="round"/>`
      + (bedekt ? `<path d="M -64 ${f1(hy - 20)} L -62 ${f1(hy + 8)} M 64 ${f1(hy - 20)} L 62 ${f1(hy + 8)}" stroke="${haar}" stroke-width="10" stroke-linecap="round"/>` : ''); }
  // ogen: knipperen, rondkijken, en de vorm van de uitdrukking
  const knip = ((t + fase * 7) % 3.4) < 0.11 && U.oog !== 'blij';
  const blik = leven && (((t + fase * 3) % 4.6 + 4.6) % 4.6) > 2.9 && (((t + fase * 3) % 4.6 + 4.6) % 4.6) < 3.6;
  const ox = blik ? -kijk * 3 : kijk * 7, oy = U.omhoog ? -6 : blik ? -2 : 0;
  const vrouw = wimpers ?? (jurk || haarStijl === 'lang' || haarStijl === 'knot');
  for (const ex of [-24, 24]) { const cy = hy - 6;
    if (knip) g += `<path d="M ${ex - 13 + ox * 0.4} ${f1(hy - 4)} q 13 7 26 0" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
    else if (U.oog === 'blij') g += `<path d="M ${f1(ex - 13)} ${f1(cy + 4)} Q ${f1(ex)} ${f1(cy - 14)} ${f1(ex + 13)} ${f1(cy + 4)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
    else { const w = U.oog === 'wijd', rx = w ? 15 : 13, ry = w ? 19 : 16, pr = w ? 6.5 : 8;
      g += `<ellipse cx="${f1(ex + ox * 0.4)}" cy="${f1(cy)}" rx="${rx}" ry="${ry}" fill="#FFFFFF" stroke="${I}" stroke-width="5"/><circle cx="${f1(ex + ox)}" cy="${f1(cy + 2 + oy)}" r="${f1(pr + 3)}" fill="${iris}"/><circle cx="${f1(ex + ox)}" cy="${f1(cy + 2 + oy)}" r="${f1(pr - 2)}" fill="${I}"/><circle cx="${f1(ex + ox + 3)}" cy="${f1(cy - 2 + oy)}" r="3" fill="#FFFFFF"/><circle cx="${f1(ex + ox - 3)}" cy="${f1(cy + 6 + oy)}" r="1.6" fill="#FFFFFF"/>`
        + `<path d="M ${f1(ex - rx + ox * 0.4)} ${f1(cy - 3)} Q ${f1(ex + ox * 0.4)} ${f1(cy - ry - 4)} ${f1(ex + rx + ox * 0.4)} ${f1(cy - 3)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
      if (U.oog === 'half') g += `<path d="M ${f1(ex - 16 + ox * 0.4)} ${f1(cy)} Q ${f1(ex + ox * 0.4)} ${f1(cy - 34)} ${f1(ex + 16 + ox * 0.4)} ${f1(cy)} L ${f1(ex + 16 + ox * 0.4)} ${f1(cy - 24)} L ${f1(ex - 16 + ox * 0.4)} ${f1(cy - 24)} Z" fill="${huid[0]}"/>`
        + `<path d="M ${f1(ex - 15 + ox * 0.4)} ${f1(cy - 1)} Q ${f1(ex + ox * 0.4)} ${f1(cy - 6)} ${f1(ex + 15 + ox * 0.4)} ${f1(cy - 1)}" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`; }
    if (vrouw && !knip) { const bu = ex < 0 ? -1 : 1; g += `<path d="M ${f1(ex + bu * 12 + ox * 0.4)} ${f1(cy - 10)} l ${bu * 8} -6 M ${f1(ex + bu * 14 + ox * 0.4)} ${f1(cy - 3)} l ${bu * 9} -2" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`; }
    // wenkbrauw: hoogte, scheefstand (boos/bezorgd) en één hoger bij denken
    const bin = ex < 0 ? 1 : -1, by = hy - 30 - (praat ? Math.max(0, Math.sin(t * 4 + fase)) * 4 : 0) + U.brauw + (U.scheef && ex * kant < 0 ? -9 : 0) + (blik ? -3 : 0);
    const xi = ex + bin * 15 + ox * 0.3, xo = ex - bin * 15 + ox * 0.3;
    g += `<path d="M ${f1(xo)} ${f1(by - U.tilt * 0.3)} Q ${f1(ex + ox * 0.3)} ${f1(by - 9)} ${f1(xi)} ${f1(by + U.tilt)}" fill="none" stroke="${haar && haarStijl !== 'kaal' ? donker(haar, 0.6) : I}" stroke-width="9" stroke-linecap="round"/>`; }
  g += `<path d="M ${f1(ox - 2)} ${f1(hy + 2)} q ${f1(12 * kant)} 16 ${f1(-2 * kant)} 20 q -6 1 -10 -2" fill="${huid[0]}" stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + glans(`M ${f1(ox + 3 * kant)} ${f1(hy + 8)} l ${f1(2 * kant)} 5`, 3, 0.7);
  const bl = U.oog === 'blij' ? 0.75 : 0.5;
  g += `<ellipse cx="-44" cy="${f1(hy + 22)}" rx="14" ry="9" fill="#E88A7A" fill-opacity="${bl}"/><ellipse cx="44" cy="${f1(hy + 22)}" rx="14" ry="9" fill="#E88A7A" fill-opacity="${bl}"/>`;
  if (sproet) g += [[-50, 14], [-40, 20], [-46, 26], [40, 20], [50, 14], [46, 26]].map(([a, b]) => `<circle cx="${a}" cy="${f1(hy + b)}" r="2.5" fill="${huid[1]}"/>`).join('');
  if (baard) { const bk = baard === true ? '#8A5A34' : baard; g += cel(`M -60 ${f1(hy + 4)} Q -56 ${f1(hy + 80)} 0 ${f1(hy + 90)} Q 56 ${f1(hy + 80)} 60 ${f1(hy + 4)} Q 34 ${f1(hy + 30)} 0 ${f1(hy + 28)} Q -34 ${f1(hy + 30)} -60 ${f1(hy + 4)} Z`, 0, hy + 46, bk, donker(bk, 0.72), 8)
    + [-30, -10, 10, 30].map(k => `<path d="M ${k} ${f1(hy + 46)} q ${k * 0.1} 16 ${k * 0.05} 28" fill="none" stroke="${donker(bk, 0.7)}" stroke-width="4" stroke-linecap="round"/>`).join(''); }
  // mond
  const mo = praat ? Math.abs(Math.sin(t * 11)) : 0, mx = ox * 0.6, my = hy + 36, md = U.mond;
  if (md === 'roep') g += `<path d="M ${f1(mx - 20)} ${f1(my - 8)} Q ${f1(mx)} ${f1(my - 14)} ${f1(mx + 20)} ${f1(my - 8)} Q ${f1(mx + 18)} ${f1(my + 26)} ${f1(mx)} ${f1(my + 28)} Q ${f1(mx - 18)} ${f1(my + 26)} ${f1(mx - 20)} ${f1(my - 8)} Z" fill="${I}"/><ellipse cx="${f1(mx)}" cy="${f1(my + 16)}" rx="11" ry="8" fill="${ROOD}"/><path d="M ${f1(mx - 14)} ${f1(my - 6)} L ${f1(mx + 14)} ${f1(my - 6)}" stroke="#FFFFFF" stroke-width="6"/>`;
  else if (md === 'o') g += `<ellipse cx="${f1(mx)}" cy="${f1(my + 4)}" rx="12" ry="${f1(16 + Math.sin(t * 6) * 1.5)}" fill="${I}"/><ellipse cx="${f1(mx)}" cy="${f1(my + 12)}" rx="7" ry="5" fill="${ROOD}"/>`;
  else if (mo > 0.15) g += `<path d="M ${f1(mx - 18)} ${f1(my - 4)} Q ${f1(mx)} ${f1(my - 6)} ${f1(mx + 18)} ${f1(my - 4)} Q ${f1(mx)} ${f1(my + 6 + 16 * mo)} ${f1(mx - 18)} ${f1(my - 4)} Z" fill="${I}"/><ellipse cx="${f1(mx)}" cy="${f1(my + 2 + 8 * mo)}" rx="8" ry="${f1(3 + 3 * mo)}" fill="${ROOD}"/>`;
  else if (md === 'grijns' || md === 'lachopen') { const o2 = md === 'lachopen' ? 6 + Math.abs(Math.sin(t * 12)) * 6 : 0;
    g += `<path d="M ${f1(mx - 26)} ${f1(my - 10)} Q ${f1(mx)} ${f1(my - 4)} ${f1(mx + 26)} ${f1(my - 10)} Q ${f1(mx + 22)} ${f1(my + 22 + o2)} ${f1(mx)} ${f1(my + 24 + o2)} Q ${f1(mx - 22)} ${f1(my + 22 + o2)} ${f1(mx - 26)} ${f1(my - 10)} Z" fill="${I}"/>`
      + `<path d="M ${f1(mx - 21)} ${f1(my - 7)} Q ${f1(mx)} ${f1(my - 2)} ${f1(mx + 21)} ${f1(my - 7)} L ${f1(mx + 19)} ${f1(my + 1)} Q ${f1(mx)} ${f1(my + 5)} ${f1(mx - 19)} ${f1(my + 1)} Z" fill="#FFFFFF"/>`
      + `<ellipse cx="${f1(mx)}" cy="${f1(my + 15 + o2 * 0.6)}" rx="11" ry="${f1(5 + o2 * 0.3)}" fill="${ROOD}"/>`; }
  else if (md === 'hmm') g += `<path d="M ${f1(mx - 16)} ${f1(my + 4)} Q ${f1(mx)} ${f1(my + 2)} ${f1(mx + 16)} ${f1(my - 6)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
  else if (md === 'plat') g += `<path d="M ${f1(mx - 18)} ${f1(my + 6)} Q ${f1(mx)} ${f1(my - 2)} ${f1(mx + 18)} ${f1(my + 6)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
  else g += `<path d="M ${f1(mx - 8)} ${f1(my + 14)} Q ${f1(mx)} ${f1(my + 18)} ${f1(mx + 8)} ${f1(my + 14)}" fill="none" stroke="${huid[1]}" stroke-width="4" stroke-linecap="round"/><path d="M ${f1(mx - 20)} ${f1(my - 6)} Q ${f1(mx)} ${f1(my + 14)} ${f1(mx + 20)} ${f1(my - 6)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M ${f1(mx - 23)} ${f1(my - 8)} l 5 4 M ${f1(mx + 23)} ${f1(my - 8)} l -5 4" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
  const hk = hoofdKleur;
  if (hoofd === 'pet') g += cel(`M -68 ${hy - 34} Q -62 ${hy - 94} 0 ${hy - 98} Q 62 ${hy - 94} 68 ${hy - 34} Z`, 0, hy - 60, hk, '#151C2E', 10) + `<path d="M -72 ${hy - 34} L 78 ${hy - 34}" stroke="${I}" stroke-width="14" stroke-linecap="round"/>`;
  if (hoofd === 'jas') g += cel(`M -96 ${hy - 40} Q 0 ${hy - 150} 96 ${hy - 40} Q 0 ${hy - 70} -96 ${hy - 40} Z`, 0, hy - 70, '#1E2638', '#11161F', 10) + `<circle cx="0" cy="${hy - 86}" r="11" fill="${GEEL}" stroke="${I}" stroke-width="4"/>`;
  if (hoofd === 'helm') g += cel(`M -72 ${hy - 10} Q -76 ${hy - 104} 0 ${hy - 108} Q 76 ${hy - 104} 72 ${hy - 10} L 52 ${hy - 10} L 52 ${hy - 40} L -52 ${hy - 40} L -52 ${hy - 10} Z`, 0, hy - 60, '#C9A04A', '#9A7A2E', 10)
    + cel(`M -20 ${hy - 104} Q 0 ${hy - 190} 60 ${hy - 150} Q 20 ${hy - 140} 20 ${hy - 104} Z`, 10, hy - 140, ROOD, '#A8301E', 8);
  if (hoofd === 'hoofddoek') g += cel(`M -74 ${hy + 50} L -70 ${hy - 40} Q 0 ${hy - 120} 70 ${hy - 40} L 74 ${hy + 50} L 50 ${hy + 50} L 48 ${hy - 20} L -48 ${hy - 20} L -50 ${hy + 50} Z`, 0, hy - 20, '#F4E3B0', '#D9C27E', 10)
    + [0, 1, 2].map(k => `<path d="M -70 ${hy - 10 + k * 22} L -50 ${hy - 10 + k * 22} M 50 ${hy - 10 + k * 22} L 70 ${hy - 10 + k * 22}" stroke="${BLAUW}" stroke-width="8"/>`).join('');
  if (hoofd === 'kroon') g += cel(`M -50 ${hy - 50} L -56 ${hy - 120} L -26 ${hy - 90} L 0 ${hy - 130} L 26 ${hy - 90} L 56 ${hy - 120} L 50 ${hy - 50} Z`, 0, hy - 85, GEEL, '#C99A1C', 8) + `<circle cx="0" cy="${hy - 74}" r="9" fill="${ROOD}"/>`
    + `<circle cx="-30" cy="${hy - 66}" r="5" fill="${BLAUW}"/><circle cx="30" cy="${hy - 66}" r="5" fill="${BLAUW}"/>` + glans(`M -40 ${hy - 104} l 6 30`, 4, 0.6);
  if (hoofd === 'hogehoed') g += cel(`M -46 ${hy - 44} L -42 ${hy - 170} L 42 ${hy - 170} L 46 ${hy - 44} Z`, 0, hy - 110, hk, '#151C2E', 10) + `<path d="M -80 ${hy - 44} L 80 ${hy - 44}" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M -44 ${hy - 66} L 44 ${hy - 66}" stroke="${ROOD}" stroke-width="10"/>`;
  if (hoofd === 'brandweer') g += cel(`M -100 ${hy - 30} Q -80 ${hy - 50} -66 ${hy - 50} Q -60 ${hy - 120} 0 ${hy - 124} Q 60 ${hy - 120} 66 ${hy - 50} Q 80 ${hy - 50} 110 ${hy - 26} Q 40 ${hy - 40} 0 ${hy - 40} Q -40 ${hy - 40} -100 ${hy - 30} Z`, 0, hy - 70, ROOD, '#A8301E', 10)
    + cel(`M -18 ${hy - 120} L 18 ${hy - 120} L 22 ${hy - 70} L -22 ${hy - 70} Z`, 0, hy - 95, GEEL, '#C99A1C', 6);
  if (hoofd === 'muts') g += cel(`M -66 ${hy - 36} Q -60 ${hy - 110} 0 ${hy - 112} Q 60 ${hy - 110} 66 ${hy - 36} Z`, 0, hy - 70, hk, '#00000033', 10) + `<circle cx="0" cy="${hy - 118}" r="18" fill="${WIT}" stroke="${I}" stroke-width="6"/>`;
  if (hoofd === 'pruik') g += cel(`M -84 ${hy + 60} Q -96 ${hy - 110} 0 ${hy - 104} Q 96 ${hy - 110} 84 ${hy + 60} Q 70 ${hy + 20} 58 ${hy - 30} Q 0 ${hy - 70} -58 ${hy - 30} Q -70 ${hy + 20} -84 ${hy + 60} Z`, 0, hy - 30, '#EDE7DA', '#CFC6B4', 10)
    + [-74, 74].map(cx => [0, 1, 2].map(k => `<circle cx="${cx}" cy="${hy + 0 + k * 26}" r="13" fill="#EDE7DA" stroke="${I}" stroke-width="4"/>`).join('')).join('');
  // tekens bij de uitdrukking
  const top = hoofd === 'hogehoed' ? hy - 200 : hoofd === 'helm' ? hy - 200 : hy - 150;
  if (U.tekens === 'verbaasd') { const p = 1 + Math.sin(t * 10) * 0.12;
    g += `<g transform="translate(0 ${f1(top)}) scale(${p.toFixed(3)})"><path d="M -70 10 l -26 -22 M 0 -6 l 0 -32 M 70 10 l 26 -22" stroke="${I}" stroke-width="9" stroke-linecap="round"/></g>`; }
  if (U.tekens === 'zweet') g += `<path d="M ${-72 * kant} ${f1(hy - 40 + (t * 30) % 20)} q -12 18 0 24 q 12 -6 0 -24 Z" fill="#9CCDEA" stroke="${I}" stroke-width="4"/>`;
  if (U.tekens === 'idee') { const p = 1 + Math.sin(t * 8) * 0.08;
    g += `<g transform="translate(${70 * kant} ${f1(top + 10)}) scale(${p.toFixed(3)})"><circle cx="0" cy="0" r="30" fill="${ZON}" stroke="${I}" stroke-width="6"/><path d="M -12 26 L 12 26 L 10 42 L -10 42 Z" fill="#B8BCC6" stroke="${I}" stroke-width="5"/>`
      + [0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return `<path d="M ${f1(Math.cos(r) * 40)} ${f1(Math.sin(r) * 40)} L ${f1(Math.cos(r) * 54)} ${f1(Math.sin(r) * 54)}" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`; }).join('') + glans('M -10 -14 q 6 -6 14 -4', 5, 0.8) + '</g>'; }
  g += '</g>';
  // hand bij de kin (denken) over het gezicht heen
  if (gebaar === 'denk') g += arm(62, armR, 1, buigR, 104);
  return g + '</g></g>'; };
// tekstballon met een kort woord
const ballon = (x, y, tekst, q, punt = [-60, 90], kleur = ROOD) => { if (q <= 0) return ''; const s = (0.5 + 0.5 * Math.min(1, q * 1.4)).toFixed(3), w = tekst.length * 46 + 80;
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${Math.min(1, q * 3).toFixed(3)}"><path d="M ${-w / 2} -60 L ${w / 2} -60 L ${w / 2} 50 L 20 50 L ${punt[0]} ${punt[1]} L -30 50 L ${-w / 2} 50 Z" fill="${WIT}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>`
    + `<text x="0" y="22" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="74" fill="${kleur}">${tekst}</text></g>`; };
// groot getal op een kaartje (met kleine onderschrift), springt in
const veer = q => { const x = klem(q); return 1 - Math.cos(x * Math.PI * 2.2) * Math.exp(-x * 5); };
const bord = (x, y, tekst, onder, q, { g: grootte = 120, w = null } = {}) => { if (q <= 0) return ''; const b = w || Math.max(240, String(tekst).length * grootte * 0.62 + 80);
  return `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * veer(q)).toFixed(3)})" opacity="${Math.min(1, q * 3).toFixed(3)}"><rect x="${-b / 2}" y="-84" width="${b}" height="168" rx="22" fill="${WIT}" stroke="${I}" stroke-width="8"/>`
    + `<text x="0" y="${grootte * 0.33}" text-anchor="middle" font-family="Archivo Black, Inter" font-weight="900" font-size="${grootte}" fill="${I}">${tekst}</text>`
    + (onder ? `<text x="0" y="118" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="34" fill="${I}" letter-spacing="3">${onder}</text>` : '') + '</g>'; };
// stofwolkjes / glinsters
const glinster = (x, y, r, q) => { if (q <= 0 || q >= 1) return ''; const k = r * Math.sin(q * Math.PI);
  return `<path d="M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z" fill="${GEEL}" stroke="${I}" stroke-width="4"/>`; };

module.exports = { W, H, ROOD, BLAUW, WIT, HOUT, HOUTD, HOUTL, ZON, HUID, HUID2, HUID3, lucht, nacht, kamer, gras, tafel, kaars, mens, ballon, bord, veer, glinster };
