// YK02 — voorstellen nieuw kanaallogo (kanaal 1): de figuren uit de shorts in een rondje. Op vraag van Andries (zo 29 nov 2026 ±18:05:
// "logo van kanaal verbeteren ook straks"). Vervangt na keuze en pakket OK de profielfoto van YK01 (rood rondje met vraagteken).
//   node pakketten/2026-11-29-YK02-kanaallogo/bron/maak-logo.cjs  → keuze.jpg en logo-A/B/C.png in de pakketmap
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..', '..');
const { Resvg } = require(R + '/node_modules/@resvg/resvg-js');
const sharp = require(R + '/node_modules/sharp');
const F = require(R + '/gereedschap/figuur.cjs');
const K = F.K;
const fontDir = R + '/gereedschap/short/fonts';
const fontFiles = fs.readdirSync(fontDir).filter(f => f.endsWith('.ttf')).map(f => path.join(fontDir, f));
const render = (svg, w) => new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Instrument Sans' }, fitTo: { mode: 'width', value: w } }).render().asPng();
const UIT = path.join(__dirname, '..');

const stralen = (cx, cy, r1, r2, n, kleur, dik, op = 1) => Array.from({ length: n }, (_, i) => { const a = (i + 0.5) * 2 * Math.PI / n;
  return `<path d="M ${(cx + Math.cos(a) * r1).toFixed(1)} ${(cy + Math.sin(a) * r1).toFixed(1)} L ${(cx + Math.cos(a) * r2).toFixed(1)} ${(cy + Math.sin(a) * r2).toFixed(1)}" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" stroke-opacity="${op}"/>`; }).join('');
const zon = (cx, cy, r, n, kleur) => { let d = ''; for (let i = 0; i < n; i++) { const a1 = i * 2 * Math.PI / n, a2 = (i + 0.5) * 2 * Math.PI / n;
  d += `<path d="M ${cx} ${cy} L ${(cx + Math.cos(a1) * r).toFixed(1)} ${(cy + Math.sin(a1) * r).toFixed(1)} L ${(cx + Math.cos(a2) * r).toFixed(1)} ${(cy + Math.sin(a2) * r).toFixed(1)} Z" fill="${kleur}"/>`; } return d; };

// Elk logo: 800 × 800, YouTube snijdt het rond. Alles belangrijks binnen de cirkel.
const LOGOS = {
  A: { naam: 'Vraagteken op geel', regel: 'Het rode vraagteken uit de shorts, met zijn loep, op een gele zon. Blijft ook heel klein goed leesbaar.',
    svg: () => `<rect width="800" height="800" fill="${K.geel}"/>${zon(400, 400, 600, 24, '#F6D35E')}`
      + `<ellipse cx="400" cy="724" rx="160" ry="26" fill="${K.inkt}" fill-opacity="0.14"/>`
      + F.teken('A', { x: 388, y: 722, s: 1.08, pose: 'rust' }) },
  B: { naam: 'Het duo', regel: 'Het vraagteken en Peertje samen: de vraag en het antwoord, zoals in elke short.',
    svg: () => `<rect width="800" height="800" fill="#EFEAE0"/><circle cx="400" cy="400" r="380" fill="#F7F1E2"/>`
      + `<circle cx="545" cy="330" r="190" fill="${K.geel}" fill-opacity="0.35"/>`
      + `<ellipse cx="400" cy="705" rx="300" ry="26" fill="${K.inkt}" fill-opacity="0.12"/>`
      + F.teken('A', { x: 255, y: 700, s: 0.86, pose: 'rust' }) + F.teken('D', { x: 555, y: 700, s: 0.86, pose: 'verbaasd', aan: 1 }) },
  C: { naam: 'Aha-moment', regel: 'Het vraagteken ontdekt iets: gloed en stralen achter hem, op donkerblauw. Valt op in een lichte lijst.',
    svg: () => `<rect width="800" height="800" fill="#23253A"/><circle cx="400" cy="370" r="300" fill="${K.geel}" fill-opacity="0.16"/><circle cx="400" cy="370" r="215" fill="${K.geel}" fill-opacity="0.22"/>`
      + stralen(400, 370, 300, 360, 16, K.geel, 16, 0.9)
      + F.teken('A', { x: 392, y: 722, s: 1.0, pose: 'verbaasd' }) },
};

(async () => {
  const rondje = async (code, w) => { const png = render(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">${LOGOS[code].svg()}</svg>`, w);
    const masker = Buffer.from(`<svg width="${w}" height="${w}"><circle cx="${w / 2}" cy="${w / 2}" r="${w / 2}" fill="#fff"/></svg>`);
    return sharp(png).composite([{ input: masker, blend: 'dest-in' }]).png().toBuffer(); };
  for (const c of Object.keys(LOGOS)) fs.writeFileSync(path.join(UIT, `logo-${c}.png`), render(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">${LOGOS[c].svg()}</svg>`, 800));
  // keuzeblad: per voorstel groot (360), zoals in Studio (98) en zoals naast een reactie (40)
  const W = 1580, H = 760, lagen = [];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#EFEAE0"/>`
    + `<text x="60" y="78" font-family="IBM Plex Mono" font-weight="700" font-size="30" fill="${K.signaal}">KANAALLOGO · DRIE VOORSTELLEN</text>`
    + `<text x="60" y="122" font-family="IBM Plex Mono" font-size="22" fill="${K.grijs}">groot · in Studio (98 px) · naast een reactie (40 px) · nu: rood rondje met vraagteken</text>`;
  const kol = [60, 570, 1080];
  Object.keys(LOGOS).forEach((c, i) => { const x = kol[i];
    s += `<text x="${x}" y="190" font-family="Instrument Sans" font-weight="700" font-size="40" fill="${K.inkt}">${c} · ${LOGOS[c].naam}</text>`;
    const woorden = LOGOS[c].regel.split(' '); let r = '', regels = [];
    for (const wd of woorden) { if ((r + ' ' + wd).trim().length > 36) { regels.push(r.trim()); r = wd; } else r += ' ' + wd; } regels.push(r.trim());
    regels.forEach((rg, j) => s += `<text x="${x}" y="${640 + j * 30}" font-family="IBM Plex Mono" font-size="20" fill="${K.grijs}">${rg}</text>`);
    lagen.push({ c, w: 360, left: x, top: 220 }, { c, w: 98, left: x + 380, top: 300 }, { c, w: 40, left: x + 380, top: 430 });
  });
  s += `</svg>`;
  const comp = [];
  for (const l of lagen) comp.push({ input: await rondje(l.c, l.w), left: l.left, top: l.top });
  await sharp(render(s, W)).composite(comp).jpeg({ quality: 90 }).toFile(path.join(UIT, 'keuze.jpg'));
  console.log('keuze.jpg');
})();
