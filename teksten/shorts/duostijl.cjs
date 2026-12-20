// De nieuwe duo-stijl als hulpmiddel voor elk script (stijl OK Andries za 19 dec 2026 19:47: "stijl OK, Beide OK YS63").
// Wat de stijl inhoudt (uitgewerkt in YS63): het museum is de vaste thuisbasis en het duo reist naar de plek van het
// verhaal; de mond volgt de stem (mond 2); memoblok B; bronbalk in inkt met geel; de vitrines in het museum tonen per
// scène iets dat bij het onderwerp past; de camera schuift in op het uitlegvlak; elke video een eigen outfit.
// Gebruik: const DS = require('./duostijl.cjs'); module.exports = DS.zetOm(script, { thuis, kast, kleding }).
'use strict';
const I = '#16161A', GEEL = '#F2C230';
const f1 = x => (+x).toFixed(1);
const klem = x => Math.max(0, Math.min(1, x));
const donker = (c, f = 0.72) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
// tekenstijl van het duo zonder knipmasker: inktrand, schaduwkleur, daarop de basiskleur iets kleiner naar linksboven
const cel = (d, cx, cy, basis, diep = donker(basis), rand = 12) => `<path d="${d}" fill="${I}" stroke="${I}" stroke-width="${rand}" stroke-linejoin="round"/><path d="${d}" fill="${diep}"/>`
  + `<path d="${d}" fill="${basis}" transform="translate(${f1(cx - 4)} ${f1(cy - 5)}) scale(0.9) translate(${f1(-cx)} ${f1(-cy)})"/>`;
const glans = (d, w = 6, o = 0.6) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w}" stroke-linecap="round" stroke-opacity="${o}"/>`;
const ster = (x, y, r, q) => { if (q <= 0 || q >= 1) return ''; const k = r * Math.sin(q * Math.PI);
  return `<path d="M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z" fill="${GEEL}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`; };
// een vitrine van het museumdecor (glas x−66..x+66, y 1060..1236): het voorwerp springt er zacht in en zweeft licht
const vitrine = (t, x, ding) => { const veer = u => 1 - Math.pow(1 - u, 3) * Math.cos(u * 4.5), q = veer(klem((t - 0.15) / 0.35));
  const zw = 3 * Math.sin(t * 2.2 + x * 0.01), dr = 2.5 * Math.sin(t * 1.5 + x * 0.02);
  return `<rect x="${x - 66}" y="1060" width="132" height="176" fill="#E4EEF0" stroke="${I}" stroke-width="6"/>`
    + `<ellipse cx="${x}" cy="1222" rx="${f1(46 - zw)}" ry="8" fill="${I}" fill-opacity="0.16"/>`
    + `<g transform="translate(${x} ${f1(1150 + zw)}) rotate(${dr.toFixed(2)}) scale(${(0.78 * (0.55 + 0.45 * q)).toFixed(3)})" opacity="${Math.min(1, q * 2).toFixed(3)}">${ding()}</g>`
    + ster(x + 40, 1092, 16, klem((t - 0.3) / 0.5))
    + `<path d="M ${x - 46} 1080 L ${x - 46} 1150" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-opacity="0.7"/>`; };

// zetOm: een bestaand duo-script in de nieuwe stijl zetten.
//  thuis:   indexen van scènes die in het museum spelen (de rest blijft op de plek van het verhaal)
//  kast:    { index: [voorwerpA, voorwerpB] } voor museumscènes (functies die een voorwerp rond 0,0 tekenen, bodem op y 70)
//  kleding: { vraag, antwoord } (namen uit KLEDING in gereedschap/figuur.cjs)
//  pas:     { index: { velden } } vervangt velden van een scène (index in het oude script)
//  weg:     [index..] scènes die vervallen (index in het oude script)
//  thuis en kast tellen in de nieuwe volgorde, na pas en weg.
function zetOm(script, { thuis = [], kast = {}, kleding = {}, pas = {}, weg = [], extra = {} } = {}) {
  const T = new Set(thuis);
  const lijst = script.scenes.map((s0, i) => ({ ...s0, ...(pas[i] || {}) })).filter((_, i) => !weg.includes(i));
  const scenes = lijst.map((s0, i) => {
    const s = { ...s0, kaartStijl: 'memo', bronKleur: 'inkt' };
    const vorigThuis = i > 0 && T.has(i - 1), nuThuis = T.has(i);
    if (nuThuis) s.decor = 'museum';
    // reizen: overgang met een masker als het duo van plek wisselt
    if (i > 0 && vorigThuis !== nuThuis) s.in = 'masker';
    // verhaalscènes (Andries zo 20 dec 2026): vanuit het museum zoomt de camera het bord in, en er weer uit
    if (s.verhaal && i > 0 && vorigThuis) s.in = 'bord';
    if (nuThuis && i > 0 && lijst[i - 1].verhaal) s.in = 'uitbord';
    if (s.verhaal && i > 0 && !vorigThuis && !s.in) s.in = 'flits';
    if (nuThuis && s.shot !== 'dichtbij') {
      if (s.bron) s.bronY = 580;   // tussen het memoblok en het schilderij, vrij van de vitrines
      s.camera = { ...(s.camera || {}), zoom: s.camera && s.camera.zoom && s.camera.zoom[0] > s.camera.zoom[1] ? [1.07, 1.0] : [1.0, 1.07], midden: [540, 840] };
      const k = kast[i], oud = s.teken;
      if (k) s.teken = h => vitrine(h.t, 190, k[0]) + vitrine(h.t, 890, k[1]) + oud(h);
    }
    return s;
  });
  const duo = { ...script.duo, vraag: { ...script.duo.vraag, ...(kleding.vraag ? { kleding: kleding.vraag } : {}) }, antwoord: { ...script.duo.antwoord, ...(kleding.antwoord ? { kleding: kleding.antwoord } : {}) } };
  return { ...script, mond: 2, kerstDecor: false, duo, scenes, ...extra };
}

// ---------------------------------------------------------------- tekenhulp voor nieuwe scripts (zoals in YS63)
const VLAK = '#FBF7EC';
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
const tag = (x, y, tekst, kleur, op = 1, grootte = 30) => { const w = tekst.length * grootte * 0.62 + 28;
  return `<g opacity="${op}"><rect x="${f1(x - w / 2)}" y="${f1(y - grootte * 0.95)}" width="${f1(w)}" height="${f1(grootte * 1.35)}" rx="10" fill="${VLAK}" stroke="${I}" stroke-width="4"/>${label(x, y, tekst, kleur, 1, grootte)}</g>`; };
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pijl = (x1, y1, x2, y2, kleur = I, op = 1, dik = 7) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 22;
  return `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" stroke-opacity="${op}"/>`
    + `<path d="M ${x2} ${y2} L ${f1(x2 - k * Math.cos(a - 0.5))} ${f1(y2 - k * Math.sin(a - 0.5))} L ${f1(x2 - k * Math.cos(a + 0.5))} ${f1(y2 - k * Math.sin(a + 0.5))} Z" fill="${kleur}" fill-opacity="${op}"/>`; };
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const ellD = (cx, cy, rx, ry) => `M ${f1(cx - rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A ${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
// basis van elk duo-script (stemmen, duo, stijl); per script komen code, map, pakket en scènes erbij
const BASIS = {
  versie: 2, mond: 2, vorm: 3, lus: 0.5, stijl: 3, watermerk: true, stemPlafond: 1500,
  stem: { stem: 'am_fenrir', tempo: 1.1 },
  stemmen: { vraag: { dienst: 'elevenlabs', stem: 'FGY2WhTYpPnrIDTdsKH5', naam: 'Laura', tempo: 1.12 }, antwoord: { dienst: 'elevenlabs', stem: 'TX3LPaxmHKxFdv7VOQHJ', naam: 'Liam', tempo: 1.12 } },
  duo: { vloer: 1590, vraag: { code: 'A', x: 285, spiegel: false, fase: 0.4 }, antwoord: { code: 'D', x: 785, spiegel: true, fase: 1.9 } },
};

module.exports = { zetOm, cel, glans, donker, vitrine, I, GEEL, VLAK, f1, klem, label, tag, band, pijl, bonk, pop, zicht, sch, ellD, ster, BASIS };
