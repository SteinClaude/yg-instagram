// YS79 — Why do coins have ridged edges?
// Nieuwe uitleg (Andries zo 20 dec 2026 ±12:45: "Goed, maak af" op proef YS77): museum → zoom het schilderij in →
// schermvullende getekende verhaalscènes met het duo erin → terug naar het museum.
// Opening met een verrassend feit: mensen schoren het zilver van hun munten.
// Outfit: verrekijker (het Vraagteken) en lauwerkrans (Peertje, zoals op een munt).
// Bronnen (gelezen zo 20 dec 2026): Royal Mint Museum, "Charles II" en "Isaac Newton, Warden and Master of the Royal
// Mint 1696-1727"; University of Oxford, Newton & the Mint ("The Great Recoinage").
// Niet gezegd: dat Newton de geribbelde rand uitvond (die is er sinds 1662); executies of vermommingen; waarom de
// ribbels er nu nog zijn; dat geknipt zilver werd omgesmolten.
const DS = require('./duostijl.cjs');
const V = require('./verhaal-dingen.cjs');
const { cel, glans, I, GEEL, f1, klem, tag, band, pop, zicht, sch, ellD } = DS;
const { kamer, tafel, kaars, mens, ballon, bord, glinster, nacht, ROOD, WIT, HOUT, HOUTD, HOUTL } = V;
const RMM = 'Royal Mint Museum', OX = 'University of Oxford';
const ZILVER = '#D9DCE2', ZILVERD = '#A9AEB8', STEEN = '#8C8478', STEEND = '#6E675C';

// ---------------------------------------------------------------- onderdelen
// munt van voren; hap = hoek (0..1) die eraf geknipt is; ribbels aan de rand
const munt = (x, y, r, { ribbel = false, hap = 0, draai = 0, kleur = ZILVER } = {}) => {
  let d = ''; const n = 48;
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, gek = hap > 0 && a > 0.3 && a < 0.3 + hap * 1.6, rr = r * (gek ? 0.86 : 1) + (ribbel && !gek ? (i % 2 ? 3 : -3) : 0);
    d += `${i ? 'L' : 'M'} ${f1(x + Math.cos(a + draai) * rr)} ${f1(y + Math.sin(a + draai) * rr)} `; }
  return cel(d + 'Z', x, y, kleur, ZILVERD, 9) + `<circle cx="${x}" cy="${y}" r="${f1(r * 0.72)}" fill="none" stroke="${ZILVERD}" stroke-width="${f1(r * 0.06)}"/>`
    + `<path d="M ${f1(x - r * 0.3)} ${f1(y + r * 0.3)} Q ${f1(x - r * 0.4)} ${f1(y - r * 0.3)} ${f1(x + r * 0.1)} ${f1(y - r * 0.4)} Q ${f1(x + r * 0.3)} ${f1(y - r * 0.1)} ${f1(x + r * 0.1)} ${f1(y + r * 0.1)} L ${f1(x + r * 0.25)} ${f1(y + r * 0.35)} Z" fill="${ZILVERD}"/>`
    + glans(`M ${f1(x - r * 0.6)} ${f1(y - r * 0.3)} Q ${f1(x - r * 0.5)} ${f1(y - r * 0.6)} ${f1(x - r * 0.2)} ${f1(y - r * 0.7)}`, f1(r * 0.08), 0.7); };
// munt op zijn kant: rand met ribbels of letters
const rand = (x, y, w, h, schuif, { letters = false } = {}) => { let g = cel(`M ${x - w / 2} ${y - h / 2} L ${x + w / 2} ${y - h / 2} L ${x + w / 2} ${y + h / 2} L ${x - w / 2} ${y + h / 2} Z`, x, y, ZILVER, ZILVERD, 10);
  if (!letters) for (let k = -w / 2 + ((schuif % 24) + 24) % 24; k < w / 2; k += 24) g += `<path d="M ${f1(x + k)} ${y - h / 2 + 8} L ${f1(x + k)} ${y + h / 2 - 8}" stroke="${ZILVERD}" stroke-width="8"/>`;
  else { const tekst = 'DECUS ET TUTAMEN · DECUS ET TUTAMEN · ', b = tekst.length * 38; g += `<clipPath id="rnd"><rect x="${x - w / 2 + 6}" y="${y - h / 2}" width="${w - 12}" height="${h}"/></clipPath><g clip-path="url(#rnd)"><text x="${f1(x - w / 2 - ((schuif % b) + b) % b)}" y="${y + 20}" font-family="IBM Plex Mono" font-weight="700" font-size="60" fill="#6E7380" letter-spacing="2">${tekst}${tekst}${tekst}</text></g>`; }
  return g + glans(`M ${x - w / 2 + 20} ${y - h / 2 + 16} L ${x + w / 2 - 20} ${y - h / 2 + 16}`, 7, 0.6); };
const schaar = (x, y, s, open) => `<g transform="translate(${x} ${y}) scale(${s})"><g transform="rotate(${f1(-open * 18)})">` + cel('M 0 0 L 160 -14 L 160 6 Z', 80, -4, '#C9CED6', '#8E949E', 8) + `<circle cx="-50" cy="-30" r="34" fill="none" stroke="${I}" stroke-width="18"/><circle cx="-50" cy="-30" r="34" fill="none" stroke="${ROOD}" stroke-width="8"/><path d="M 0 0 L -26 -16" stroke="${I}" stroke-width="16"/></g>`
  + `<g transform="rotate(${f1(open * 18)})">` + cel('M 0 0 L 160 14 L 160 -6 Z', 80, 4, '#C9CED6', '#8E949E', 8) + `<circle cx="-50" cy="30" r="34" fill="none" stroke="${I}" stroke-width="18"/><circle cx="-50" cy="30" r="34" fill="none" stroke="${ROOD}" stroke-width="8"/><path d="M 0 0 L -26 16" stroke="${I}" stroke-width="16"/></g><circle cx="0" cy="0" r="10" fill="${I}"/></g>`;
const hoop = (x, y, n) => { let g = ''; for (let k = 0; k < n; k++) { const a = k * 2.4, r = Math.sqrt(k) * 14; g += `<path d="M ${f1(x + Math.cos(a) * r * 1.6)} ${f1(y - k * 1.6 + Math.sin(a) * r * 0.4)} q 14 -10 28 0" fill="none" stroke="${ZILVERD}" stroke-width="9" stroke-linecap="round"/><path d="M ${f1(x + Math.cos(a) * r * 1.6)} ${f1(y - k * 1.6 + Math.sin(a) * r * 0.4)} q 14 -10 28 0" fill="none" stroke="${ZILVER}" stroke-width="5" stroke-linecap="round"/>`; } return g; };
// schroefpers van de munt: zware balk die draait, stempel die neerkomt (p: 0 boven .. 1 onder)
const pers = (x, y, p, t) => { const dy = 70 * p, a = Math.sin(t * 2.4) * 30;
  let g = cel(`M ${x - 240} ${y} L ${x + 240} ${y} L ${x + 240} ${y + 60} L ${x - 240} ${y + 60} Z`, x, y + 30, '#5A5F66', '#3E4248', 12);
  g += cel(`M ${x - 220} ${y} L ${x - 160} ${y} L ${x - 160} ${y - 560} L ${x - 220} ${y - 560} Z`, x - 190, y - 280, '#5A5F66', '#3E4248', 12) + cel(`M ${x + 160} ${y} L ${x + 220} ${y} L ${x + 220} ${y - 560} L ${x + 160} ${y - 560} Z`, x + 190, y - 280, '#5A5F66', '#3E4248', 12);
  g += cel(`M ${x - 240} ${y - 620} L ${x + 240} ${y - 620} L ${x + 240} ${y - 540} L ${x - 240} ${y - 540} Z`, x, y - 580, '#5A5F66', '#3E4248', 12);
  g += `<path d="M ${x} ${y - 640} L ${x} ${y - 300 + dy}" stroke="${I}" stroke-width="44"/><path d="M ${x} ${y - 640} L ${x} ${y - 300 + dy}" stroke="#8E949E" stroke-width="28"/>`;
  for (let k = 0; k < 7; k++) g += `<path d="M ${x - 22} ${y - 600 + k * 40} L ${x + 22} ${y - 584 + k * 40}" stroke="#5A5F66" stroke-width="6"/>`;
  g += `<g transform="translate(${x} ${y - 660}) scale(${Math.cos(a * Math.PI / 180).toFixed(3)} 1)"><path d="M -380 0 L 380 0" stroke="${I}" stroke-width="34" stroke-linecap="round"/><path d="M -380 0 L 380 0" stroke="${HOUTL}" stroke-width="20" stroke-linecap="round"/><circle cx="-390" cy="0" r="40" fill="#5A5F66" stroke="${I}" stroke-width="8"/><circle cx="390" cy="0" r="40" fill="#5A5F66" stroke="${I}" stroke-width="8"/></g>`;
  g += cel(`M ${x - 60} ${y - 300 + dy} L ${x + 60} ${y - 300 + dy} L ${x + 50} ${y - 230 + dy} L ${x - 50} ${y - 230 + dy} Z`, x, y - 265 + dy, '#8E949E', '#5A5F66', 10);
  return g; };

// ---------------------------------------------------------------- museumscènes
const bordje = h => `<rect x="140" y="670" width="800" height="330" fill="#EDE3CC"/>` + munt(380, 835, 120, { ribbel: true, draai: h.t * 0.3 }) + munt(700, 835, 120, { hap: 0.6 }) + schaar(820, 760, 0.6, 0.3 + 0.3 * Math.sin(h.t * 4));
const haak = h => sch(540, 835, pop(h, 0, 0.3), bordje(h)) + tag(700, 990, 'CLIPPED!', ROOD, zicht(h, h.op('shave', 1.0), 0.2), 30);
const slot = h => `<rect x="140" y="670" width="800" height="330" fill="#EDE3CC"/>` + rand(540, 835, 700, 150, h.t * 120) + glinster(860, 740, 26, (h.t % 1.4) / 1.4);

// ---------------------------------------------------------------- verhaalscènes
// 1 · bij kaarslicht knipt een boef randjes van zilveren munten
const knippen = h => { const k = Math.floor(h.t / 0.6), u = (h.t % 0.6) / 0.6, open = u < 0.5 ? 1 - u * 2 : (u - 0.5) * 2;
  let g = kamer(h.t, { muur: '#5A4A3E', muurD: '#4A3C32', vloer: '#4A3A2A', raam: [760, 560, 200, 280], lucht: '#26305A' }) + `<rect x="-200" y="-200" width="1480" height="2400" fill="#0A0A1A" fill-opacity="0.35"/>`;
  g += tafel(540, 1420, 700, { kleed: null }) + kaars(820, 1414, h.t, 1.2);
  g += `<circle cx="820" cy="1300" r="420" fill="#FFE08A" fill-opacity="0.12"/>`;
  for (let i = 0; i < 4; i++) g += munt(330 + i * 70, 1390 - (i % 2) * 6, 34, { hap: i < k ? 0.5 : 0 });
  g += hoop(640, 1400, Math.min(40, 4 + k * 5));
  g += munt(560, 1250, 70, { hap: open < 0.2 ? 0.5 : 0 }) + schaar(470, 1250, 0.9, open);
  g += mens(260, 1780, 1.12, { t: h.t, hoofd: 'muts', hoofdKleur: '#3A2A1E', romp: '#4A3C32', rompD: '#2E241C', armL: 30, armR: 90, kijk: 1, baard: '#3A2A1E', uitdr: open < 0.3 ? 'grijns' : 'streng' });
  return g + tag(560, 1100, 'SHAVED!', ROOD, zicht(h, h.op('clipped', 0.8), 0.2), 44); };
// 2 · beetje bij beetje groeit de hoop zilver
const stapel = h => { const n = Math.floor(8 + h.t * 26);
  let g = kamer(h.t, { muur: '#5A4A3E', muurD: '#4A3C32', vloer: '#4A3A2A', raam: null }) + `<rect x="-200" y="-200" width="1480" height="2400" fill="#0A0A1A" fill-opacity="0.35"/>` + tafel(540, 1420, 760, { kleed: null }) + kaars(200, 1414, h.t, 1.1);
  g += `<g transform="translate(560 1400) scale(2.6) translate(-560 -1400)">${hoop(560, 1400, Math.min(120, n))}</g>`;
  for (let i = 0; i < 3; i++) { const q = ((h.t * 0.8 + i / 3) % 1); g += `<path d="M ${f1(500 + i * 50)} ${f1(900 + 480 * q)} q 14 -10 28 0" fill="none" stroke="${ZILVER}" stroke-width="8" stroke-linecap="round" opacity="${(1 - q * 0.3).toFixed(2)}"/>`; }
  g += mens(150, 1800, 0.95, { t: h.t, hoofd: 'muts', hoofdKleur: '#3A2A1E', romp: '#4A3C32', rompD: '#2E241C', kijk: 1, baard: '#3A2A1E', uitdr: h.t > 1.2 ? 'lach' : 'grijns', gebaar: 'klap' });
  return g + glinster(700, 1200, 34, (h.t % 1.2) / 1.2) + glinster(440, 1260, 26, ((h.t + 0.5) % 1.2) / 1.2); };
// 3 · 1662: de schroefpers in de munt slaat nieuwe munten
const munthuis = h => { const p = Math.max(0, Math.sin(h.t * 3.2)) ** 3;
  let g = kamer(h.t, { muur: '#C9B896', muurD: '#B3A07C', vloer: '#7A6A58', raam: [800, 520, 200, 300] });
  g += pers(520, 1560, p, h.t);
  for (let i = 0; i < 6; i++) { const q = ((h.t * 0.7 + i / 6) % 1); g += munt(800 + i * 6, 1560 - 30 * q + i * 4, 36, { ribbel: true }); }
  g += munt(520, 1540 - 6 * (1 - p), 50, { ribbel: p > 0.6 || h.t > 1 });
  g += mens(150, 1800, 1.0, { t: h.t, hoofd: 'geen', haar: '#8A5A34', romp: '#E8DFC8', rompD: '#C9BEA0', armL: 150, armR: 150, kijk: 1, uitdr: p > 0.5 ? 'streng' : 'grijns' });
  g += mens(900, 1800, 1.0, { t: h.t + 1, hoofd: 'geen', haar: '#3A2A1E', romp: '#E8DFC8', rompD: '#C9BEA0', armL: 150, armR: 150, kijk: -1, haarStijl: 'krul', uitdr: p > 0.5 ? 'streng' : 'lach' });
  return g + tag(520, 760, '1662', I, zicht(h, h.op('1662', 0.4), 0.2), 56); };
// 4 · de nieuwe rand: een geknipte munt valt meteen op
const ribbels = h => { const r = h.op('see', 1.6);
  let g = kamer(h.t, { muur: '#E9D8B8', raam: null }) + `<rect x="-200" y="900" width="1480" height="900" fill="#2E2A3A"/>`;
  g += rand(540, 820, 880, 220, h.t * 160);
  g += munt(330, 1340, 190, { ribbel: true, draai: h.t * 0.6 });
  const q = klem((h.t - r) / 0.3);
  g += munt(780, 1340, 190, { ribbel: true, hap: 0.5, draai: -0.3 });
  if (q > 0) g += `<g opacity="${q.toFixed(3)}"><circle cx="880" cy="1260" r="${f1(70 + 20 * q)}" fill="none" stroke="${ROOD}" stroke-width="16"/><path d="M 820 1200 L 940 1320 M 940 1200 L 820 1320" stroke="${ROOD}" stroke-width="16" stroke-linecap="round"/></g>`;
  return g + tag(540, 640, 'MILLED EDGE', I, zicht(h, h.op('edge', 0.6), 0.2), 44); };
// 5 · letters op de rand: DECUS ET TUTAMEN
const letters = h => { let g = kamer(h.t, { muur: '#E9D8B8', raam: null }) + `<rect x="-200" y="900" width="1480" height="900" fill="#2E2A3A"/>`;
  g += rand(540, 1000, 1000, 200, h.t * 200, { letters: true });
  g += munt(540, 1450, 170, { ribbel: true, draai: h.t * 0.4 });
  return g + tag(540, 760, '"AN ORNAMENT AND A SAFEGUARD"', I, zicht(h, h.op('ornament', 1.2), 0.2), 30); };
// 6 · Newton (pruik) ondervraagt bij lamplicht een verdachte; aantekeningen
const newton = h => { const s = klem((h.t - 0.4) / 2), vq = h.op('questioned', 1.6);
  let g = kamer(h.t, { muur: '#B8A07C', muurD: '#A08864', vloer: '#6E5A44', raam: [790, 540, 200, 300], lucht: '#3B3F78' }) + tafel(540, 1440, 640, { kleed: '#7A2E22', rand: '#5A2018' }) + kaars(540, 1434, h.t, 1.0);
  for (let k = 0; k < 3; k++) g += `<g transform="translate(${400 + k * 8} ${1420 - k * 5}) rotate(${-6 + k * 4})">` + cel('M -80 -16 L 80 -16 L 80 16 L -80 16 Z', 0, 0, '#F7EFD8', '#E2D3A8', 6) + '</g>';
  g += `<path d="M 340 1404 L ${f1(340 + 130 * s)} 1404" stroke="${I}" stroke-width="4"/>`;
  g += mens(250, 1800, 1.12, { t: h.t, hoofd: 'pruik', romp: '#3A2A4A', rompD: '#2A1E36', kraag: true, armL: 20, armR: 100 + (h.t < vq ? Math.sin(h.t * 12) * 5 : 0), kijk: 1, uitdr: 'streng', praat: h.t > vq - 0.2, gebaar: h.t > vq ? 'wijs' : null });
  g += mens(830, 1800, 1.0, { t: h.t + 2, hoofd: 'muts', hoofdKleur: '#3A2A1E', romp: '#4A3C32', rompD: '#2E241C', armL: 40, armR: 40, kijk: -1, baard: '#3A2A1E', uitdr: h.t > vq ? 'schrik' : 'verbaasd', gebaar: h.t > vq + 0.3 ? 'schouders' : null });
  return g + tag(540, 760, '1696', I, zicht(h, h.op('1696', 0.4), 0.2), 56) + ballon(800, 1000, '?', klem((h.t - vq) / 0.3), [-30, 100]); };

const VR = { munt: () => munt(0, 0, 54, { ribbel: true }), schaar: () => schaar(0, 0, 0.42, 0.4), geknipt: () => munt(0, 0, 54, { hap: 0.6 }), hoop: () => hoop(0, 40, 30) };

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS79',
  map: '2027-01-06-YS79-muntranden',
  nummer: 'No. 79',
  onderwerp: 'COIN EDGES',
  pakket: {
    dag: 'woensdag 6 januari 2027', tijd: '20:00',
    gelezen: 'zo 20 dec 2026',
    titel: 'Why do coins have ridged edges?',
    intro: 'Old coins were made of real silver and gold, and dishonest people shaved small amounts of metal from the edges: clipping. From February 1662, the Royal Mint struck coins with new machinery, which made security features possible: milled edges and edge lettering. These features also prevented coins from being clipped. Some edges carried the words DECUS ET TUTAMEN, "an ornament and a safeguard". In 1696 Isaac Newton became Warden of the Royal Mint, went after the "clippers and coiners", and even interviewed criminals and informers himself.',
    feiten: ['Clipping was "a dishonest process whereby a small amount of gold or silver was shaved from the edges" (Royal Mint Museum, "Charles II")',
      '"Installation of the new machinery was sufficiently advanced for production to begin in February 1662 on the gold coinage." (Royal Mint Museum)',
      'The machinery "enabled the introduction of important security features such as milling and edge lettering"; "these features also prevented the coinage from being clipped". (Royal Mint Museum)',
      '"the edge inscription DECUS ET TUTAMEN, which translates as \'an ornament and a safeguard.\'" (Royal Mint Museum)',
      '"Isaac Newton was appointed Warden of the Royal Mint in the spring of 1696"; "He is known to have himself conducted interviews with criminals and informers". (Royal Mint Museum, "Isaac Newton")',
      'Newton pursued "the \'clippers and coiners\' who were committing treason by defacing the coin of the realm". (University of Oxford, Newton & the Mint)'],
    bronnen: [['Royal Mint Museum, "Charles II" (British Monarchs)', 'https://www.royalmintmuseum.org.uk/journal/british-monarchs/charles-ii/'],
      ['Royal Mint Museum, "Isaac Newton, Warden and Master of the Royal Mint 1696-1727"', 'https://www.royalmintmuseum.org.uk/journal/people/isaac-newton/'],
      ['University of Oxford, Newton & the Mint, "The Great Recoinage"', 'https://newtonandthemint.history.ox.ac.uk/great-recoinage/the-great-recoinage']],
    hashtags: '#Shorts #coins #history #money',
    tags: 'coins, coin edges, ridged edges, milled edge, reeded edge, clipping, royal mint, isaac newton, silver, history, why things are the way they are, everyday history, shorts',
    md: [['Royal Mint Museum, "Charles II" (gelezen via hulpagent zo 20 dec 2026)', 'https://www.royalmintmuseum.org.uk/journal/british-monarchs/charles-ii/',
      ['"a dishonest process whereby a small amount of gold or silver was shaved from the edges". Daarom de opening en "Crooks shaved tiny bits off the edges".',
        '"production to begin in February 1662"; "new machinery". Daarom: "So from 1662, the Mint made coins with a machine."',
        '"important security features such as milling and edge lettering"; "these features also prevented the coinage from being clipped". Daarom: "a neat, ridged edge. Clip it, and everyone could see!"',
        '"the edge inscription DECUS ET TUTAMEN, which translates as \'an ornament and a safeguard.\'"']],
      ['Royal Mint Museum, "Isaac Newton, Warden and Master of the Royal Mint 1696-1727"', 'https://www.royalmintmuseum.org.uk/journal/people/isaac-newton/',
      ['"appointed Warden of the Royal Mint in the spring of 1696"; "conducted interviews with criminals and informers". Daarom: "In 1696, Isaac Newton joined the Mint, and questioned criminals himself!"']],
      ['University of Oxford, Newton & the Mint', 'https://newtonandthemint.history.ox.ac.uk/great-recoinage/the-great-recoinage',
      ['"the \'clippers and coiners\' who were committing treason"; machines "allowed for intricate stamps and milled edges which made coins more uniform and difficult to counterfeit".']]],
    niet: '- Niet gezegd: dat Newton de geribbelde rand uitvond (die bestond sinds 1662); executies, vermommingen of kroegen; waarom munten nu nog ribbels hebben (geen bron; we zeggen alleen dat veel munten ze nog hebben); dat het geknipte zilver werd omgesmolten. Munten, schaar, pers, figuren en decor zijn eigen tekenwerk; Newton is een eenvoudige figuur met pruik, niet naar een portret.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'People used to shave the silver off their coins!', stemStart: 0.05, bron: RMM, bronStart: 'shave', camera: { stoot: ['silver'] }, geluid: [[0.04, 'klap'], ['shave', 'kras', 0.5], ['coins', 'ding', 0.5]],
      teken: h => haak(h) + h.kin('They *shaved* coins!', { y: 300, g: 104, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'Shave a coin? Why would anyone do that?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('Shave a *coin*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Coins were made of real silver. So crooks clipped tiny bits off the edges.', bron: RMM, bronStart: 'clipped', duoPlek: { x: 830, y: 1880, s: 0.58 }, camera: { zoom: [1.0, 1.1], midden: [520, 1280], pan: [[20, 0], [-20, 0]] }, geluid: [['silver', 'ding', 0.4], ['clipped', 'kras', 0.5], ['edges', 'kras', 0.4]],
      teken: knippen, tekst: h => h.kin('*Clip*, clip, clip', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Bit by bit, a pile of silver grew.', in: 'flits', duoPlek: { x: 830, y: 1880, s: 0.58 }, camera: { zoom: [1.04, 1.12], midden: [560, 1350] }, geluid: [['pile', 'pop', 0.4], ['grew', 'stijg', 0.45]],
      teken: stapel, tekst: h => h.kin('A pile of *silver*', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'So from 1662, the Mint made coins with a big new machine.', in: 'zweep', bron: RMM, bronStart: '1662', duoPlek: { x: 540, y: 1900, s: 0.55 }, camera: { zoom: [1.0, 1.06], midden: [520, 1300], schud: [0.8, 1.8] }, geluid: [['1662', 'tik', 0.4], ['machine', 'boem', 0.55]],
      teken: munthuis, tekst: h => h.kin('*1662*: a machine', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'It gave every coin a neat, ridged edge. Clip one, and everyone could see!', in: 'flits', bron: RMM, bronStart: 'edge', duoPlek: { x: 540, y: 1920, s: 0.55 }, camera: { zoom: [1.0, 1.06], midden: [540, 1100], pan: [[-30, 0], [30, 0]] }, geluid: [['ridged', 'tik', 0.45], ['see', 'boem', 0.5]],
      teken: ribbels, tekst: h => h.kin('A *ridged* edge', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', verhaal: true, kaartH: 240, duur: 1.0, stem: 'And some edges had words on them?', duoPlek: { x: 540, y: 1920, s: 0.55 }, camera: { zoom: [1.06, 1.1], midden: [540, 1000] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => letters({ ...h, op: () => 9 }), tekst: h => h.kin('*Words* on the edge?', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'Yes! Decus et tutamen. That means: an ornament and a safeguard.', in: 'flits', bron: RMM, bronStart: 'ornament', duoPlek: { x: 540, y: 1920, s: 0.55 }, camera: { zoom: [1.0, 1.06], midden: [540, 1100] }, geluid: [['Decus', 'tik', 0.4], ['safeguard', 'ding', 0.5]],
      teken: letters, tekst: h => h.kin('*A safeguard*', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', verhaal: true, kaartH: 240, duur: 1.0, stem: 'In 1696, Isaac Newton joined the Mint. He went after clippers, and questioned criminals himself!', in: 'zweep', bron: RMM, bronStart: 'Newton', duoPlek: { x: 540, y: 1920, s: 0.52 }, camera: { zoom: [1.0, 1.07], midden: [540, 1300], draai: [-0.5, 0.5] }, geluid: [['1696', 'tik', 0.4], ['clippers', 'kras', 0.4], ['himself', 'boem', 0.5]],
      teken: newton, tekst: h => h.kin('*Newton* on the case', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'museum', duur: 1.0, stem: 'And the coins in my pocket?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => bordje(h) + h.kin('And *today*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Many still have those ridges. A little safeguard, from the days of silver clippers!', camera: { zoom: [1.07, 1.0] }, geluid: [['ridges', 'tik', 0.4], ['clippers', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Still *ridged*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 9, 10],
  kast: { 0: [VR.munt, VR.schaar], 10: [VR.geknipt, VR.hoop] },
  kleding: { vraag: 'verrekijker', antwoord: 'lauwerkrans' },
});
