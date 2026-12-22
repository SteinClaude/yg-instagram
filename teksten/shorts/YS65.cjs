// YS65 — Why is the sky blue?
// Reeks B · Everyday Things. VORM 3 (haak in de eerste seconde, kort, lus) en STIJL 3 (Andries za 14 nov 2026 ±20:43:
// "stijl OK stijl 3"): het vaste duo in getekende decors. Met watermerk (Andries zo 15 nov 2026 ±12:50 en ±13:26).
// Onderwerp: Andries do 3 dec 2026 ±20:27 ("Mix, 3 kerst + 4 (Recommended)"; za 19 dec de blauwe lucht). Script: scriptakkoord
// voor de hele week 13–19 dec, Andries za 5 dec 2026 ±19:08: "Eh, ik geef op heel de weekvoorraad het scriptakkoord."
// Decor green (veel lucht); alles getekend in de stijl van het duo. Geen knipmaskers in de tekeningen (YS60).
// Bronnen (uitgezocht za 5 dec 2026, zinnen nagelezen op de pagina's): NASA Space Place; Scientific American (2003);
// NOAA National Weather Service (Flagstaff); Science News (2005).
// Niet gezegd: "violet wordt hoog in de atmosfeer geabsorbeerd"; "ogen zien geen violet"; "de lucht is blauw door stof of
// water"; dat zonsondergangen op Mars gewoon blauw zijn (NASA: "blue-gray"; wij zeggen "bluish").
const NASA = 'NASA Space Place';
const SCI = 'Scientific American';
const NWS = 'NOAA Weather Service';

const I = '#16161A', GEEL = '#F2C230', ROOD = '#D9432B', GROEN = '#4E9A4A', BLAUW = '#4E8FB8', PAARS = '#7A5CC9', ORANJE = '#E8822E';
const VLAK = '#FBF7EC', GRIJS = '#8A8F99', PAPIER = '#FFFDF5';
const KLEUREN = [ROOD, ORANJE, GEEL, GROEN, BLAUW, PAARS];
const klem = x => Math.max(0, Math.min(1, x));
const pop = (h, start, d = 0.3) => h.veer(h.klem((h.t - start) / d));
const zicht = (h, start, d = 0.12) => h.klem((h.t - start) / d).toFixed(3);
const sch = (x, y, q, inhoud) => `<g transform="translate(${x} ${y}) scale(${(0.6 + 0.4 * q).toFixed(3)}) translate(${-x} ${-y})" opacity="${Math.min(1, q * 3).toFixed(3)}">${inhoud}</g>`;
const label = (x, y, tekst, kleur, op = 1, grootte = 40) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="${grootte}" fill="${kleur}" letter-spacing="2" opacity="${op}">${tekst}</text>`;
// Doorzichtigheid op een losse lijn altijd met stroke-opacity (opacity op een lijn liet resvg vastlopen, YS50).
const tag = (x, y, tekst, kleur, op = 1, grootte = 30) => { const w = tekst.length * grootte * 0.62 + 28;
  return `<g opacity="${op}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - grootte * 0.95).toFixed(1)}" width="${w.toFixed(1)}" height="${(grootte * 1.35).toFixed(1)}" rx="10" fill="${VLAK}" stroke="${I}" stroke-width="4"/>${label(x, y, tekst, kleur, 1, grootte)}</g>`; };
const f1 = x => (+x).toFixed(1);
const band = (d, w = 15, kleur = I) => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bonk = (x, y, p, r = 46) => { if (p <= 0 || p >= 1) return ''; const q = Math.sin(p * Math.PI), pts = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 0.45 : 1) * r * (0.5 + 0.7 * q); pts.push(`${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`); }
  return `<path d="M ${pts.join(' L ')} Z" fill="${GEEL}" fill-opacity="${q.toFixed(3)}" stroke="${I}" stroke-width="6" stroke-opacity="${q.toFixed(3)}" stroke-linejoin="round"/>`; };
const glinster = (x, y, r, q) => { if (q <= 0) return ''; const k = r * Math.min(1, q), d = `M ${f1(x)} ${f1(y - k)} Q ${f1(x + k * 0.18)} ${f1(y - k * 0.18)} ${f1(x + k)} ${f1(y)} Q ${f1(x + k * 0.18)} ${f1(y + k * 0.18)} ${f1(x)} ${f1(y + k)} Q ${f1(x - k * 0.18)} ${f1(y + k * 0.18)} ${f1(x - k)} ${f1(y)} Q ${f1(x - k * 0.18)} ${f1(y - k * 0.18)} ${f1(x)} ${f1(y - k)} Z`;
  return `<path d="${d}" fill="${GEEL}" stroke="${I}" stroke-width="5" stroke-linejoin="round" opacity="${Math.min(1, q * 2).toFixed(3)}"/>`; };

// ---------------------------------------------------------------- onderdelen (het vlak: x 140–940, y 670–1000)
const zon = (x, y, r, t, kleur = GEEL) => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + t * 0.4; return band(`M ${f1(x + Math.cos(a) * (r + 12))} ${f1(y + Math.sin(a) * (r + 12))} L ${f1(x + Math.cos(a) * (r + 32))} ${f1(y + Math.sin(a) * (r + 32))}`, 8, kleur); }).join('')
  + `<circle cx="${x}" cy="${y}" r="${r}" fill="${kleur}" stroke="${I}" stroke-width="7"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.25)}" fill="#FFFFFF" fill-opacity="0.6"/>`;
// een golfje (verstrooid licht) van (x, y) in richting a, lengte L, golflengte gl
const golf = (x, y, a, L, gl, kleur, op = 1, w = 7) => { let d = ''; const n = Math.max(8, Math.round(L / 6));
  for (let i = 0; i <= n; i++) { const s = i / n * L, z = Math.sin(s / gl * Math.PI * 2) * 9; const px = x + Math.cos(a) * s - Math.sin(a) * z, py = y + Math.sin(a) * s + Math.cos(a) * z; d += (i ? ' L ' : 'M ') + f1(px) + ' ' + f1(py); }
  return `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="${(+op).toFixed(3)}"/>`; };
// een luchtmolecuul: twee bolletjes aan elkaar
const molecuul = (x, y, s = 1, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})"><circle cx="-11" cy="0" r="15" fill="#DDE6F0" stroke="${I}" stroke-width="5"/><circle cx="11" cy="0" r="15" fill="#DDE6F0" stroke="${I}" stroke-width="5"/><circle cx="-15" cy="-5" r="4" fill="#FFFFFF"/></g>`;
// lucht als vlak met een kleur
const lucht = (kleur, extra = '') => `<rect x="150" y="680" width="780" height="310" rx="14" fill="${kleur}" stroke="${I}" stroke-width="7"/>${extra}`;
// verstrooiing: een witte straal die bij een molecuul in gekleurde golfjes uiteenspat
function verstrooi(h, mx, my, q, kleuren) {
  let g = golf(170, my - 20, Math.atan2(20, mx - 170), Math.hypot(mx - 170, 20) - 20, 40, '#FFFFFF', 1, 12);
  g += molecuul(mx, my, 1.2, h.t * 40);
  kleuren.forEach(([kleur, n], k) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + k * 0.4 + h.t * 0.3, L = (40 + q * (70 + 100 * Math.cos(a) ** 2)) * (kleur === BLAUW ? 1 : 0.6);
    if (q > 0) g += golf(mx + Math.cos(a) * 30, my + Math.sin(a) * 30, a, L, kleur === BLAUW ? 22 : 40, kleur, Math.min(1, q * 2)); } });
  return g; }

// ---------------------------------------------------------------- scènes
// 1 · haak: een vraagteken in een blauwe lucht, de zon erbij
const haak = h => { const b = klem(h.t / 0.8);
  const kleur = `rgb(${Math.round(250 - 160 * b)},${Math.round(250 - 70 * b)},${Math.round(250 - 20 * b)})`;
  return sch(540, 840, pop(h, 0, 0.3), lucht(kleur, zon(260, 760, 46, h.t) + label(640, 900, '?', '#FFFFFF', 1, 220)))
    + tag(860, 700, 'BLUE?', BLAUW, zicht(h, h.op('blue', 0.6), 0.2), 32); };
// 2 · lucht verstrooit blauw licht het meest
const meest = h => { const q = klem((h.t - h.op('scatters', 0.6)) / 1.0);
  return lucht('#EAF4FB', verstrooi(h, 560, 840, q, [[BLAUW, 8], [ROOD, 2]])) + tag(860, 700, 'BLUE MOST', BLAUW, zicht(h, h.op('most', 1.6), 0.2), 28); };
// 4 · zonlicht heeft alle kleuren; luchtmoleculen kaatsen een deel alle kanten op
const kleuren = h => { const tc = h.op('colors', 0.8), u = klem((h.t - tc + 0.3) / 0.6), tm = h.op('molecules', 2.0);
  let g = lucht('#EAF4FB') + zon(230, 840, 50, h.t);
  KLEUREN.forEach((k, i) => { const y = 800 + i * 16; g += `<path d="M 300 840 L ${f1(300 + 300 * u)} ${f1(840 + (y - 840) * u * 2)}" stroke="${k}" stroke-width="12" stroke-linecap="round"/>`; });
  for (let i = 0; i < 6; i++) g += sch(700 + (i % 3) * 80, 760 + Math.floor(i / 3) * 120, pop(h, tm - 0.2 + 0.08 * i, 0.3), molecuul(700 + (i % 3) * 80, 760 + Math.floor(i / 3) * 120, 1, h.t * 50 + i * 40));
  return g + tag(300, 1062, 'ALL COLORS', I, zicht(h, tc, 0.2), 28) + tag(780, 1062, 'AIR MOLECULES', I, zicht(h, tm, 0.2), 24); };
// 5 · blauw wordt bijna tien keer zo sterk verstrooid als rood
const tien = h => { const u = h.zacht(klem((h.t - h.op('ten', 1.6) + 0.4) / 0.9));
  let g = lucht('#F4F8FB');
  g += golf(200, 780, 0, 300, 22, BLAUW, 1, 9) + golf(200, 920, 0, 300, 50, ROOD, 1, 9);
  g += `<rect x="560" y="${f1(840 - 120 * u)}" width="110" height="${f1(120 * u + 30)}" rx="10" fill="${BLAUW}" stroke="${I}" stroke-width="6"/>`;
  g += `<rect x="740" y="${f1(870 - 12 * u)}" width="110" height="${f1(12 * u + 4)}" rx="4" fill="${ROOD}" stroke="${I}" stroke-width="6"/>`;
  g += `<path d="M 540 874 L 880 874" stroke="${I}" stroke-width="6"/>` + label(615, 960, 'BLUE', BLAUW, 1, 26) + label(795, 960, 'RED', ROOD, 1, 26);
  return g + tag(860, 700, '~10x MORE', BLAUW, zicht(h, h.op('ten', 1.6), 0.2), 28); };
// 7 · violet nog meer, maar in zonlicht zit minder violet dan blauw
const violet = h => { const t1 = h.op('even', 0.8), t2 = h.op('less', 2.4);
  let g = lucht('#F4F8FB') + zon(230, 840, 44, h.t);
  const pot = (x, kleur, n, naam) => { let s = `<path d="M ${x - 90} 760 L ${x - 76} 970 L ${x + 76} 970 L ${x + 90} 760" fill="#FFFFFF" fill-opacity="0.6" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`;
    for (let i = 0; i < n; i++) s += `<circle cx="${f1(x - 54 + (i % 5) * 27)}" cy="${f1(950 - Math.floor(i / 5) * 27)}" r="11" fill="${kleur}" stroke="${I}" stroke-width="4"/>`;
    return s + label(x, 745, naam, kleur, 1, 24); };
  const q = klem((h.t - t2) / 0.6);
  g += pot(520, PAARS, Math.round(4 + 1 * q), 'VIOLET') + pot(760, BLAUW, Math.round(4 + 11 * q), 'BLUE');
  return g + tag(500, 1062, 'SCATTERS MORE', PAARS, zicht(h, t1, 0.2), 22) + tag(800, 1062, 'MORE BLUE', BLAUW, zicht(h, t2 + 0.3, 0.2), 28); };
// 8 · en onze ogen zijn gevoeliger voor blauw
const oog = h => { const q = klem((h.t - h.op('sensitive', 1.0)) / 0.6), k = h.t * 2;
  let g = lucht('#BFE0F5');
  g += `<path d="M 330 840 Q 540 690 750 840 Q 540 990 330 840 Z" fill="#FFFFFF" stroke="${I}" stroke-width="10"/>`;
  g += `<circle cx="${f1(540 + Math.sin(k) * 10)}" cy="840" r="78" fill="${BLAUW}" stroke="${I}" stroke-width="8"/><circle cx="${f1(540 + Math.sin(k) * 10)}" cy="840" r="34" fill="${I}"/><circle cx="${f1(518 + Math.sin(k) * 10)}" cy="816" r="13" fill="#FFFFFF"/>`;
  g += [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + (i - 2) * 0.35; return band(`M ${f1(540 + Math.cos(a) * 140)} ${f1(800 + Math.sin(a) * 110)} L ${f1(540 + Math.cos(a) * 172)} ${f1(800 + Math.sin(a) * 140)}`, 9); }).join('');
  if (q > 0) g += [[250, 760], [830, 760], [250, 930], [830, 930]].map(([x, y], i) => golf(x - 40, y, 0, 80, 22, BLAUW, q, 8)).join('');
  return g + tag(860, 1062, 'MORE SENSITIVE', BLAUW, zicht(h, h.op('sensitive', 1.0), 0.2), 26); };
// 10 · bij zonsondergang gaat het licht door veel meer lucht; het blauw wordt eruit verstrooid
const ondergang = h => { const u = h.zacht(klem((h.t - h.op('crosses', 0.6)) / 1.6));
  let g = lucht('#F9D9A8');
  g += `<path d="M 150 990 Q 540 860 930 990 Z" fill="${GROEN}" stroke="${I}" stroke-width="7"/>`;
  g += `<path d="M 150 990 Q 540 730 930 990 Q 540 860 150 990 Z" fill="#9FD3E6" fill-opacity="0.55"/>`;
  g += zon(800, 900, 36, h.t, ORANJE) + `<ellipse cx="235" cy="938" rx="26" ry="16" fill="#FFFFFF" stroke="${I}" stroke-width="6"/><circle cx="229" cy="938" r="8" fill="${I}"/>`;
  g += `<path d="M 762 902 Q 520 880 268 934" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="${f1(560 * u)} 900"/>`;
  for (let i = 0; i < 5; i++) { const x = 700 - i * 95; if (u > (i + 1) / 6) g += golf(x, 893 - 2 * i, -Math.PI / 2 - 0.4 + 0.2 * i, 90, 22, BLAUW, 1, 7); }
  return g + tag(300, 700, 'MORE AIR', I, zicht(h, h.op('air', 1.2), 0.2), 28) + tag(860, 700, 'BLUE OUT', BLAUW, zicht(h, h.op('scattered', 2.6), 0.2), 28); };
// 11 · rood en oranje komen erdoor; op Mars kleuren zonsondergangen blauwig
const mars = h => { const tm = h.op('Mars', 1.8), q = klem((h.t - tm) / 0.5);
  let g = `<rect x="150" y="680" width="380" height="310" rx="14" fill="${ORANJE}" stroke="${I}" stroke-width="7"/><rect x="150" y="680" width="380" height="140" rx="14" fill="#F2A65A"/>`
    + `<path d="M 150 950 L 530 950 L 530 990 L 150 990 Z" fill="${GROEN}" stroke="${I}" stroke-width="6"/>` + zon(340, 902, 38, h.t, ROOD) + label(340, 760, 'EARTH', I, 1, 30);
  if (q > 0) g += `<g opacity="${q.toFixed(3)}"><rect x="550" y="680" width="380" height="310" rx="14" fill="#C9805A" stroke="${I}" stroke-width="7"/>`
    + `<circle cx="740" cy="880" r="82" fill="#8FB5D0" fill-opacity="0.7"/><circle cx="740" cy="900" r="34" fill="#F4F1E6" stroke="${I}" stroke-width="6"/>`
    + `<path d="M 550 950 L 930 950 L 930 990 L 550 990 Z" fill="#A0522D" stroke="${I}" stroke-width="6"/>` + label(740, 760, 'MARS', I, 1, 30) + `</g>`;
  return g + tag(340, 1062, 'RED + ORANGE', ROOD, zicht(h, h.op('Reds', 0.3), 0.2), 24) + tag(760, 1062, 'BLUISH', BLAUW, zicht(h, h.op('bluish', 2.8), 0.2), 28); };
// 12 · slot: de blauwe lucht, verstrooid licht
const slot = h => { const q = klem((h.t - 0.2) / 1.0), tb = h.op('blue', 2.4);
  return lucht('#8FC4E8', verstrooi(h, 560, 840, q, [[BLAUW, 8], [ROOD, 2]])) + glinster(860, 760, 24, klem((h.t - tb) / 0.3)) + tag(860, 700, 'BLUE MOST', BLAUW, zicht(h, tb, 0.2), 28); };

module.exports = {
  code: 'YS65',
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
  map: '2026-12-19-YS65-blauwe-lucht',
  nummer: 'No. 65',
  onderwerp: 'BLUE SKY',
  pakket: {
    dag: 'maandag 28 december 2026', tijd: '20:00',
    gelezen: 'za 5 dec 2026',
    titel: 'Why is the sky blue?',
    intro: 'Sunlight is a mix of all the colors. When it enters the air, tiny gas molecules scatter some of that light in all directions, and blue light, with its shorter waves, is scattered almost ten times as efficiently as red. Violet is scattered even a bit more, but more of the sunlight is blue than violet, and our eyes are more sensitive to blue, so the sky looks blue. At sunset, sunlight crosses much more air, the blue is scattered away, and reds and oranges get through. On Mars it works the other way around: the sky around the setting Sun turns blue-gray.',
    feiten: ['"Sunlight, which appears white to the human eye, is a mixture of all the colors of the rainbow." (Scientific American)',
      '"Blue is scattered more than other colors because it travels as shorter, smaller waves." (NASA Space Place)',
      '"blue light is scattered into other directions almost 10 times as efficiently as red light." (Scientific American)',
      '"Violet light is actually scattered even a bit more strongly than blue." "More of the sunlight entering the atmosphere is blue than violet, however" (Scientific American)',
      '"our eyes are somewhat more sensitive to blue light than to violet light, so the sky appears blue." (Scientific American)',
      'At sunset: "If the path is long enough, all the blue and violet light gets redirected out of your line of sight" (NOAA National Weather Service)',
      'On Mars, "as the Sun sets, the sky around the Sun begins to take on a blue-gray tone." (NASA Space Place)'],
    bronnen: [['NASA Space Place, "Why Is the Sky Blue?"', 'https://spaceplace.nasa.gov/blue-sky/en/'],
      ['Scientific American, Anthony D. Del Genio, "Why is the sky blue?" (April 7, 2003)', 'https://www.scientificamerican.com/article/why-is-the-sky-blue/'],
      ['NOAA National Weather Service, Flagstaff, "Why is the sky blue?"', 'https://www.weather.gov/fgz/SkyBlue'],
      ['Science News, Peter Weiss, "Why isn\'t the sky violet, Daddy?" (July 26, 2005)', 'https://www.sciencenews.org/article/why-isnt-sky-violet-daddy']],
    hashtags: '#Shorts #sky #science #physics',
    tags: 'why is the sky blue, blue sky, sky, sunlight, light, rayleigh scattering, sunset, mars, physics, everyday science, why things are the way they are, shorts',
    md: [['NASA Space Place, "Why Is the Sky Blue?" (gelezen 5 dec 2026)', 'https://spaceplace.nasa.gov/blue-sky/en/',
      ['"Blue is scattered more than other colors because it travels as shorter, smaller waves." Daarom: "air scatters blue light the most".',
        '"as the Sun sets, the sky around the Sun begins to take on a blue-gray tone." Het onderschrift spreekt van "the blue-tinted sky at sunset". Daarom: "on Mars, sunsets look bluish" (niet gewoon "blue").']],
      ['Scientific American, Anthony D. Del Genio (7 apr 2003; gelezen 5 dec 2026)', 'https://www.scientificamerican.com/article/why-is-the-sky-blue/',
      ['"Sunlight, which appears white to the human eye, is a mixture of all the colors of the rainbow." Daarom: "Sunlight has all the colors."',
        '"blue light is scattered into other directions almost 10 times as efficiently as red light." Daarom: "almost ten times as much as red".',
        '"Violet light is actually scattered even a bit more strongly than blue." en "More of the sunlight entering the atmosphere is blue than violet, however". Daarom: "Violet scatters even more! But sunlight has less violet than blue."',
        '"our eyes are somewhat more sensitive to blue light than to violet light, so the sky appears blue." Daarom: "our eyes are more sensitive to blue".']],
      ['NOAA National Weather Service, Flagstaff (gelezen 5 dec 2026)', 'https://www.weather.gov/fgz/SkyBlue',
      ['"If the path is long enough, all the blue and violet light gets redirected out of your line of sight". Daarom: "At sunset, light crosses much more air. The blue gets scattered away."',
        '"our eyes are more sensitive to blue light"']],
      ['Science News, Peter Weiss (26 jul 2005; gelezen 5 dec 2026)', 'https://www.sciencenews.org/article/why-isnt-sky-violet-daddy',
      ['Over het onderzoek van Glenn S. Smith: het verstrooide licht is volgens dit stuk ongeveer even sterk bij violet als bij blauw; de kleur komt dan vooral door hoe onze ogen het mengsel zien. Daarom leggen we in de video de nadruk op de ogen en zeggen we over het zonlicht alleen wat Scientific American zegt.']]],
    niet: '- Niet gezegd: "violet wordt hoog in de atmosfeer geabsorbeerd"; "ogen zien geen violet"; "de lucht is blauw door stof of water"; dat zonsondergangen op Mars gewoon blauw zijn (NASA: blue-gray). Het "bijna tien keer" komt uit Scientific American ("almost 10 times as efficiently"). Zon, golfjes, moleculen, potten, oog, decor en figuren zijn eigen tekenwerk; de staven en potten zijn geen meetwaarden.',
  },
  scenes: [
    { wie: 'vraag', decor: 'green', duur: 1.0, stem: 'Why is the sky blue?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['blue', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('Why *blue*?', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 1.0, stem: 'Because air scatters blue light the most!', bron: NASA, bronStart: 'scatters', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['most'] }, geluid: [[0.1, 'whoosh', 0.35], ['scatters', 'pop', 0.5], ['most', 'boem', 0.55]],
      teken: h => meest(h) + h.kin('Air scatters *blue*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'green', shot: 'dichtbij', duur: 1.0, stem: 'Scatters?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Scatters*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 1.0, stem: 'Sunlight has all the colors. Tiny air molecules bounce some of it around.', in: 'zweep', bron: SCI, bronStart: 'colors', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['colors', 'ding', 0.45], ['bounce', 'pop', 0.5]],
      teken: h => kleuren(h) + h.kin('All the *colors*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 1.0, stem: 'Blue light gets scattered almost ten times as much as red.', bron: SCI, bronStart: 'ten', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['ten'] }, geluid: [['Blue', 'tik', 0.4], ['ten', 'boem', 0.55], ['red', 'pop', 0.45]],
      teken: h => tien(h) + h.kin('Almost *10x*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'green', shot: 'dichtbij', duur: 1.0, stem: "Then why isn't the sky violet?", pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Why not *violet*?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 1.0, stem: 'Violet scatters even more! But sunlight has less violet than blue.', in: 'zweep', bron: SCI, bronStart: 'Violet', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['even', 'tik', 0.45], ['less', 'pop', 0.5]],
      teken: h => violet(h) + h.kin('Less *violet*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 1.0, stem: 'And our eyes are more sensitive to blue.', bron: SCI, bronStart: 'eyes', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['eyes', 'pop', 0.45], ['blue', 'ding', 0.5]],
      teken: h => oog(h) + h.kin('Eyes love *blue*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'green', shot: 'dichtbij', duur: 1.0, stem: 'So why are sunsets red?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('Red *sunsets*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 1.0, stem: 'At sunset, light crosses much more air. The blue gets scattered away.', in: 'zweep', bron: NWS, bronStart: 'air', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['air', 'stijg', 0.45], ['away', 'pop', 0.5]],
      teken: h => ondergang(h) + h.kin('Much more *air*.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 1.0, stem: 'Reds and oranges make it through. And on Mars, sunsets look bluish!', pose: { antwoord: 'verbaasd' }, bron: NASA, bronStart: 'Mars', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['Mars'] }, geluid: [['Reds', 'tik', 0.4], ['Mars', 'boem', 0.55], ['bluish', 'ding', 0.5]],
      teken: h => mars(h) + h.kin('Mars: *bluish*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'green', duur: 1.0, stem: 'So the sky is blue because air scatters blue light the most!', in: 'zweep', bron: NASA, bronStart: 'scatters', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['most', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('Air scatters *blue*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
};

// Nieuwe duo-stijl (stijl OK Andries za 19 dec 2026 19:47). Opening met een verrassend feit (Scientific American:
// "blue light is scattered into other directions almost 10 times as efficiently as red light"), het museum als
// thuisbasis, reis naar het park voor de uitleg, terug in het museum voor het slot. Outfit: zonnehoed en verrekijker.
{
  const DS = require('./duostijl.cjs'), V = require('./vitrine-dingen.cjs');
  module.exports = DS.zetOm(module.exports, {
    pas: {
      0: { wie: 'antwoord', stem: 'Air scatters blue light almost ten times more than red!', bron: SCI, bronStart: 'ten', bronY: 1128,
        camera: { zoom: [1, 1.06], stoot: ['ten'] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['ten', 'ding', 0.45]],
        teken: h => tien(h) + h.kin('Almost *10x*!', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
      1: { wie: 'vraag', shot: 'dichtbij', stem: 'Ten times? Is that why the sky is blue?', pose: { vraag: 'verbaasd' }, bron: undefined, bronStart: undefined,
        camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
        teken: h => h.kin('Why *blue*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
      4: { stem: 'Blue travels as shorter, smaller waves. So it scatters the most!', bron: NASA, bronStart: 'shorter',
        camera: { zoom: [1.02, 1.05], stoot: ['most'] }, geluid: [['shorter', 'pop', 0.45], ['most', 'ding', 0.5]],
        teken: h => meest(h) + h.kin('Short waves *scatter*!', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    },
    weg: [2],
    thuis: [0, 1, 10],
    kast: { 0: [V.zon, V.prisma], 10: [V.oog, V.regenboog] },
    kleding: { vraag: 'verrekijker', antwoord: 'zonnehoed' },
  });
}
