// Gedeelde tekenhulp voor de verhaalscènes (nieuwe uitleg, Andries zo 20 dec 2026: "Goed, maak af" op proef YS77).
// Schermvullende, rijk getekende scènes: lucht met zon en wolken, mensen uit elke tijd met kleding en hoofddeksel,
// binnenruimtes (muur, vloer, raam, lamp), tafels en kleine dingen. Alles in de inktstijl van het duo (cel, glans).
'use strict';
const { cel, glans, I, GEEL, f1, klem, band, ellD, tag } = require('./duostijl.cjs');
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
const kamer = (t, { muur = '#E9D8B8', muurD = '#D6C29C', vloer = HOUT, vloerY = 1560, raam = [180, 620, 240, 340], lucht: buiten = '#9CCDEA' } = {}) => {
  let g = `<rect x="-200" y="-200" width="${W + 400}" height="${vloerY + 200}" fill="${muur}"/>`;
  for (let x = -40; x < W + 80; x += 120) g += `<path d="M ${x} 380 L ${x} ${vloerY - 220}" stroke="${muurD}" stroke-width="5" stroke-opacity="0.5"/>`;
  g += `<rect x="-200" y="${vloerY - 220}" width="${W + 400}" height="220" fill="${muurD}"/><path d="M -200 ${vloerY - 220} L ${W + 200} ${vloerY - 220}" stroke="${I}" stroke-width="8"/>`;
  for (let x = -20; x < W + 80; x += 180) g += `<rect x="${x + 20}" y="${vloerY - 190}" width="140" height="150" rx="6" fill="none" stroke="${I}" stroke-width="4" stroke-opacity="0.3"/>`;
  if (raam) { const [rx, ry, rw, rh] = raam;
    g += `<path d="M ${rx} ${ry} L ${rx + rw} ${ry} L ${rx + rw + 260} ${vloerY + 200} L ${rx + 60} ${vloerY + 200} Z" fill="#FFF4C8" fill-opacity="0.22"/>`;
    g += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${buiten}" stroke="${I}" stroke-width="10"/><path d="M ${rx + rw / 2} ${ry} L ${rx + rw / 2} ${ry + rh} M ${rx} ${ry + rh / 2} L ${rx + rw} ${ry + rh / 2}" stroke="${HOUTD}" stroke-width="12"/>`
      + `<rect x="${rx - 16}" y="${ry + rh}" width="${rw + 32}" height="20" fill="${HOUTL}" stroke="${I}" stroke-width="6"/>` + glans(`M ${rx + 24} ${ry + 30} L ${rx + 60} ${ry + 70}`, 8, 0.7); }
  g += `<rect x="-200" y="${vloerY}" width="${W + 400}" height="${H - vloerY + 200}" fill="${vloer}"/>`;
  for (let k = 0; k < 6; k++) { const yy = vloerY + 20 + k * k * 14; g += `<path d="M -200 ${yy} L ${W + 200} ${yy}" stroke="${HOUTD}" stroke-width="${3 + k}" stroke-opacity="0.6"/>`; }
  return g + `<path d="M -200 ${vloerY} L ${W + 200} ${vloerY}" stroke="${I}" stroke-width="8"/>`; };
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
const mens = (x, y, s, o = {}) => {
  const { armL = 10, armR = -10, t = 0, kijk = 1, mond = 'lach', lopen = 0, baard = false, hoofd = 'pet', huid = HUID, haar = '#6B4226', hoofdKleur = '#24304A',
    romp = WIT, rompD = '#D9D6E2', been = '#2D4A7A', streep = null, jurk = false, knopen = false, kraag = false, cape = null, mouw = null, inHand = null } = o;
  const ademen = Math.sin(t * 3 + x) * 3, zw = Math.sin(t * 7) * 22 * lopen, hop = Math.abs(Math.sin(t * 7)) * 8 * lopen;
  const arm = (sx, a, kant) => { const r = (a + (kant < 0 ? zw : -zw) * 0.6) * Math.PI / 180, ex = sx + Math.sin(r) * 120 * kant, ey = -250 + Math.cos(r) * 120;
    return band(`M ${sx} -250 L ${f1(ex)} ${f1(ey)}`, 36, I) + band(`M ${sx} -250 L ${f1(ex)} ${f1(ey)}`, 24, mouw || romp) + `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="20" fill="${huid[0]}" stroke="${I}" stroke-width="6"/>`
      + (inHand && kant > 0 ? `<g transform="translate(${f1(ex)} ${f1(ey)})">${inHand}</g>` : ''); };
  let g = `<g transform="translate(${f1(x)} ${f1(y - hop)}) scale(${s})"><ellipse cx="0" cy="${f1(4 + hop)}" rx="96" ry="18" fill="${I}" fill-opacity="0.22"/>`;
  if (cape) g += cel(`M -70 ${-270 + ademen} Q -120 -100 -96 -20 L 96 -20 Q 120 -100 70 ${-270 + ademen} Z`, 0, -140, cape, '#00000033', 10);
  const beenS = (bx, a) => { const r = a * Math.PI / 180, ex = bx + Math.sin(r) * 150, ey = -150 + Math.cos(r) * 150;
    return band(`M ${bx} -150 L ${f1(ex)} ${f1(ey)}`, 38, I) + band(`M ${bx} -150 L ${f1(ex)} ${f1(ey)}`, 26, been) + cel(`M ${f1(ex - 22)} ${f1(ey - 8)} L ${f1(ex + 24)} ${f1(ey - 8)} L ${f1(ex + 28)} ${f1(ey + 8)} L ${f1(ex - 22)} ${f1(ey + 8)} Z`, ex, ey, '#3A2A1E', '#2A1E14', 8); };
  if (!jurk) g += beenS(-28, -6 + zw) + beenS(28, 6 - zw);
  else g += beenS(-24, -3 + zw * 0.4) + beenS(24, 3 - zw * 0.4) + cel(`M -60 ${-160 + ademen} L 60 ${-160 + ademen} L 96 -16 Q 0 4 -96 -16 Z`, 0, -90, romp, rompD, 12);
  const rp = `M -64 ${-140 + ademen} Q -74 ${-272 + ademen} 0 ${-282 + ademen} Q 74 ${-272 + ademen} 64 ${-140 + ademen} Z`;
  g += cel(rp, 0, -210, romp, rompD, 12);
  if (streep) for (let k = 0; k < 4; k++) g += `<path d="M -66 ${-250 + k * 30 + ademen} L 66 ${-250 + k * 30 + ademen}" stroke="${streep}" stroke-width="11"/>`;
  if (knopen) g += [0, 1, 2].map(k => `<circle cx="0" cy="${-240 + k * 34 + ademen}" r="7" fill="${GEEL}" stroke="${I}" stroke-width="3"/>`).join('');
  if (kraag) g += `<path d="M -36 ${-280 + ademen} Q 0 ${-246 + ademen} 36 ${-280 + ademen} Q 0 ${-262 + ademen} -36 ${-280 + ademen} Z" fill="${WIT}" stroke="${I}" stroke-width="5"/>`;
  g += `<path d="M -40 ${-150 + ademen} Q 0 ${-166 + ademen} 40 ${-150 + ademen}" fill="none" stroke="#000000" stroke-opacity="0.15" stroke-width="18"/>`;
  g += arm(-58, armL, -1) + arm(58, armR, 1);
  const hy = -342 + ademen;
  g += cel(ellD(0, hy, 66, 68), 0, hy, huid[0], huid[1], 12) + `<ellipse cx="-66" cy="${hy + 4}" rx="14" ry="20" fill="${huid[0]}" stroke="${I}" stroke-width="6"/><ellipse cx="66" cy="${hy + 4}" rx="14" ry="20" fill="${huid[0]}" stroke="${I}" stroke-width="6"/>`;
  if (haar && hoofd !== 'hoofddoek' && hoofd !== 'pruik') g += `<path d="M -58 ${hy - 30} Q -40 ${hy - 52} -20 ${hy - 40} Q 0 ${hy - 56} 24 ${hy - 40} Q 44 ${hy - 52} 60 ${hy - 28}" fill="${haar}" stroke="${I}" stroke-width="5"/>`;
  g += `<path d="M ${-34 + kijk * 6} ${hy - 24} l 22 -4 M ${12 + kijk * 6} ${hy - 28} l 22 4" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
  g += `<circle cx="${-22 + kijk * 8}" cy="${hy - 6}" r="8" fill="${I}"/><circle cx="${22 + kijk * 8}" cy="${hy - 6}" r="8" fill="${I}"/><circle cx="${-19 + kijk * 8}" cy="${hy - 9}" r="3" fill="#FFFFFF"/><circle cx="${25 + kijk * 8}" cy="${hy - 9}" r="3" fill="#FFFFFF"/>`;
  g += `<path d="M ${kijk * 6} ${hy - 2} q 10 14 -2 18" fill="none" stroke="${huid[1]}" stroke-width="6" stroke-linecap="round"/>`;
  g += `<circle cx="-42" cy="${hy + 18}" r="12" fill="#E88A7A" fill-opacity="0.5"/><circle cx="42" cy="${hy + 18}" r="12" fill="#E88A7A" fill-opacity="0.5"/>`;
  if (baard) g += cel(`M -58 ${hy + 6} Q -50 ${hy + 76} 0 ${hy + 82} Q 50 ${hy + 76} 58 ${hy + 6} Q 30 ${hy + 34} 0 ${hy + 30} Q -30 ${hy + 34} -58 ${hy + 6} Z`, 0, hy + 44, baard === true ? '#8A5A34' : baard, '#00000033', 8);
  g += mond === 'roep' ? `<ellipse cx="${kijk * 6}" cy="${hy + 34}" rx="18" ry="22" fill="${I}"/><ellipse cx="${kijk * 6}" cy="${hy + 42}" rx="10" ry="8" fill="${ROOD}"/>`
    : mond === 'o' ? `<ellipse cx="${kijk * 6}" cy="${hy + 34}" rx="11" ry="14" fill="${I}"/>`
    : `<path d="M -18 ${hy + 30} Q ${kijk * 4} ${hy + 48} 18 ${hy + 30}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
  const hk = hoofdKleur;
  if (hoofd === 'pet') g += cel(`M -68 ${hy - 34} Q -62 ${hy - 94} 0 ${hy - 98} Q 62 ${hy - 94} 68 ${hy - 34} Z`, 0, hy - 60, hk, '#151C2E', 10) + `<path d="M -72 ${hy - 34} L 78 ${hy - 34}" stroke="${I}" stroke-width="14" stroke-linecap="round"/>`;
  if (hoofd === 'jas') g += cel(`M -96 ${hy - 40} Q 0 ${hy - 150} 96 ${hy - 40} Q 0 ${hy - 70} -96 ${hy - 40} Z`, 0, hy - 70, '#1E2638', '#11161F', 10) + `<circle cx="0" cy="${hy - 86}" r="11" fill="${GEEL}" stroke="${I}" stroke-width="4"/>`;
  if (hoofd === 'helm') g += cel(`M -72 ${hy - 10} Q -76 ${hy - 104} 0 ${hy - 108} Q 76 ${hy - 104} 72 ${hy - 10} L 52 ${hy - 10} L 52 ${hy - 40} L -52 ${hy - 40} L -52 ${hy - 10} Z`, 0, hy - 60, '#C9A04A', '#9A7A2E', 10)
    + cel(`M -20 ${hy - 104} Q 0 ${hy - 190} 60 ${hy - 150} Q 20 ${hy - 140} 20 ${hy - 104} Z`, 10, hy - 140, ROOD, '#A8301E', 8);
  if (hoofd === 'hoofddoek') g += cel(`M -74 ${hy + 50} L -70 ${hy - 40} Q 0 ${hy - 120} 70 ${hy - 40} L 74 ${hy + 50} L 50 ${hy + 50} L 48 ${hy - 20} L -48 ${hy - 20} L -50 ${hy + 50} Z`, 0, hy - 20, '#F4E3B0', '#D9C27E', 10)
    + [0, 1, 2].map(k => `<path d="M -70 ${hy - 10 + k * 22} L -50 ${hy - 10 + k * 22} M 50 ${hy - 10 + k * 22} L 70 ${hy - 10 + k * 22}" stroke="${BLAUW}" stroke-width="8"/>`).join('');
  if (hoofd === 'kroon') g += cel(`M -50 ${hy - 50} L -56 ${hy - 120} L -26 ${hy - 90} L 0 ${hy - 130} L 26 ${hy - 90} L 56 ${hy - 120} L 50 ${hy - 50} Z`, 0, hy - 85, GEEL, '#C99A1C', 8) + `<circle cx="0" cy="${hy - 74}" r="9" fill="${ROOD}"/>`;
  if (hoofd === 'hogehoed') g += cel(`M -46 ${hy - 44} L -42 ${hy - 170} L 42 ${hy - 170} L 46 ${hy - 44} Z`, 0, hy - 110, hk, '#151C2E', 10) + `<path d="M -80 ${hy - 44} L 80 ${hy - 44}" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M -44 ${hy - 66} L 44 ${hy - 66}" stroke="${ROOD}" stroke-width="10"/>`;
  if (hoofd === 'brandweer') g += cel(`M -100 ${hy - 30} Q -80 ${hy - 50} -66 ${hy - 50} Q -60 ${hy - 120} 0 ${hy - 124} Q 60 ${hy - 120} 66 ${hy - 50} Q 80 ${hy - 50} 110 ${hy - 26} Q 40 ${hy - 40} 0 ${hy - 40} Q -40 ${hy - 40} -100 ${hy - 30} Z`, 0, hy - 70, ROOD, '#A8301E', 10)
    + cel(`M -18 ${hy - 120} L 18 ${hy - 120} L 22 ${hy - 70} L -22 ${hy - 70} Z`, 0, hy - 95, GEEL, '#C99A1C', 6);
  if (hoofd === 'muts') g += cel(`M -66 ${hy - 36} Q -60 ${hy - 110} 0 ${hy - 112} Q 60 ${hy - 110} 66 ${hy - 36} Z`, 0, hy - 70, hk, '#00000033', 10) + `<circle cx="0" cy="${hy - 118}" r="18" fill="${WIT}" stroke="${I}" stroke-width="6"/>`;
  if (hoofd === 'pruik') g += cel(`M -84 ${hy + 60} Q -96 ${hy - 110} 0 ${hy - 104} Q 96 ${hy - 110} 84 ${hy + 60} Q 70 ${hy + 20} 58 ${hy - 30} Q 0 ${hy - 70} -58 ${hy - 30} Q -70 ${hy + 20} -84 ${hy + 60} Z`, 0, hy - 30, '#EDE7DA', '#CFC6B4', 10)
    + [-74, 74].map(cx => [0, 1, 2].map(k => `<circle cx="${cx}" cy="${hy + 0 + k * 26}" r="13" fill="#EDE7DA" stroke="${I}" stroke-width="4"/>`).join('')).join('');
  return g + '</g>'; };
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

module.exports = { W, H, ROOD, BLAUW, WIT, HOUT, HOUTD, HOUTL, ZON, HUID, HUID2, HUID3, lucht, nacht, kamer, tafel, kaars, mens, ballon, bord, veer, glinster };
