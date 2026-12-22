// YS76 — Why does a week have seven days?
// Nieuwe duo-stijl (stijl OK Andries za 19 dec 2026 19:47). Weekvoorraad ma 28 dec – zo 3 jan (Andries za 19 dec 2026:
// "Ja, weekvoorraad"). Voor zo 3 januari 2027, de eerste volle week van het jaar begint.
// Opening met een verrassend feit: zaterdag, zondag en maandag dragen de namen van Saturnus, de zon en de maan. Het
// museum is de thuisbasis; het duo reist met de tijdmachine naar Babylon en naar Rome, en terug.
// Outfit: sterrenkijkershoed en maanhanger.
// Bronnen (uitgezocht en nagelezen za 19 dec 2026): Royal Museums Greenwich (Alan Longstaff, "Calendars from around
// the world", 2005); Astronomy (Kristin Heineman, uit The Conversation, 25 jan 2024).
// Niet gezegd: dat de Babyloniërs de dagen naar de planeten noemden (de namen kwamen later); dat de week alleen uit
// Babylon komt; dat Constantijn de week uitvond. Dinsdag t/m vrijdag: in het Engels Germaanse goden, niet de planeten.
const DS = require('./duostijl.cjs');
const { cel, I, GEEL, f1, klem, tag, label, band, pijl, bonk, pop, zicht, sch, ellD, ster } = DS;
const RMG = 'Royal Museums Greenwich';
const AST = 'Astronomy / The Conversation';
const ROOD = '#D9432B', BLAUW = '#4E8FB8', GROEN = '#4E9A4A', PAARS = '#7A5CC9', ORANJE = '#E8873A', PAPIER = '#FFFDF7';
const NACHT = '#1F2750', KLEI = '#C9A27A', KLEID = '#A07B52';

// ---------------------------------------------------------------- hemellichten (rond x,y, straal r)
const zon = (x, y, r, t = 0) => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + t * 0.4; return band(`M ${f1(x + Math.cos(a) * r * 1.25)} ${f1(y + Math.sin(a) * r * 1.25)} L ${f1(x + Math.cos(a) * r * 1.7)} ${f1(y + Math.sin(a) * r * 1.7)}`, Math.max(5, r * 0.2), GEEL); }).join('')
  + cel(ellD(x, y, r, r), x, y, GEEL, '#C99A1C', 8);
const maan = (x, y, r) => cel(`M ${f1(x)} ${f1(y - r)} A ${f1(r)} ${f1(r)} 0 1 0 ${f1(x)} ${f1(y + r)} A ${f1(r * 0.6)} ${f1(r)} 0 0 1 ${f1(x)} ${f1(y - r)} Z`, x - r * 0.4, y, '#F4E6B0', '#D8C27A', 8);
const planeet = (x, y, r, kleur) => cel(ellD(x, y, r, r), x, y, kleur, DS.donker(kleur), 8) + `<circle cx="${f1(x - r * 0.35)}" cy="${f1(y - r * 0.35)}" r="${f1(r * 0.22)}" fill="#FFFFFF" fill-opacity="0.5"/>`;
const saturnus = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${f1(r * 1.9)}" ry="${f1(r * 0.55)}" fill="none" stroke="${I}" stroke-width="${f1(r * 0.42)}" transform="rotate(-18 ${x} ${y})"/>`
  + `<ellipse cx="${x}" cy="${y}" rx="${f1(r * 1.9)}" ry="${f1(r * 0.55)}" fill="none" stroke="#D9B86A" stroke-width="${f1(r * 0.22)}" transform="rotate(-18 ${x} ${y})"/>` + planeet(x, y, r, '#E2C47A')
  + `<path d="M ${f1(x - r * 1.0)} ${f1(y + r * 0.05)} A ${f1(r * 1.9)} ${f1(r * 0.55)} -18 0 0 ${f1(x + r * 1.0)} ${f1(y - r * 0.6)}" fill="none" stroke="#D9B86A" stroke-width="${f1(r * 0.22)}"/>`;
// de zeven, in de volgorde van de week (Royal Museums Greenwich, tabel 2)
const ZEVEN = [['SUN', 'SUN', (x, y, r, t) => zon(x, y, r * 0.8, t)], ['MON', 'MOON', (x, y, r) => maan(x, y, r)], ['TUE', 'MARS', (x, y, r) => planeet(x, y, r * 0.8, '#C8552E')],
  ['WED', 'MERCURY', (x, y, r) => planeet(x, y, r * 0.65, '#A9A39A')], ['THU', 'JUPITER', (x, y, r) => planeet(x, y, r, '#D9A066')], ['FRI', 'VENUS', (x, y, r) => planeet(x, y, r * 0.8, '#EED79A')],
  ['SAT', 'SATURN', (x, y, r) => saturnus(x, y, r * 0.7)]];
const nacht = () => `<rect x="150" y="680" width="780" height="315" fill="${NACHT}"/>` + [[190, 720], [300, 960], [420, 700], [640, 980], [860, 720], [900, 900], [560, 730], [240, 860]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#FFFFFF" fill-opacity="0.7"/>`).join('');
const kleitablet = (x, y, w, h) => cel(`M ${x - w / 2 + 20} ${y - h / 2} L ${x + w / 2 - 20} ${y - h / 2} Q ${x + w / 2} ${y - h / 2} ${x + w / 2} ${y - h / 2 + 20} L ${x + w / 2} ${y + h / 2 - 20} Q ${x + w / 2} ${y + h / 2} ${x + w / 2 - 20} ${y + h / 2} L ${x - w / 2 + 20} ${y + h / 2} Q ${x - w / 2} ${y + h / 2} ${x - w / 2} ${y + h / 2 - 20} L ${x - w / 2} ${y - h / 2 + 20} Q ${x - w / 2} ${y - h / 2} ${x - w / 2 + 20} ${y - h / 2} Z`, x, y, KLEI, KLEID, 12);
const spijker = (x, y, s = 1) => `<path d="M ${f1(x)} ${f1(y)} L ${f1(x + 14 * s)} ${f1(y - 7 * s)} L ${f1(x + 14 * s)} ${f1(y + 7 * s)} Z" fill="${KLEID}"/><path d="M ${f1(x + 12 * s)} ${f1(y)} L ${f1(x + 30 * s)} ${f1(y)}" stroke="${KLEID}" stroke-width="${f1(4 * s)}"/>`;

// ---------------------------------------------------------------- scènes (het vlak: x 140–940, y 670–1000)
// 1 · haak: Saturnus, de zon en de maan in de namen van drie dagen
const haak = h => { const D = [[260, 'SATURDAY', 6, h.op('Saturn', 1.2)], [540, 'SUNDAY', 0, h.op('Sun', 1.8)], [820, 'MONDAY', 1, h.op('Moon', 2.3)]];
  let g = '';
  D.forEach(([x, naam, i, t], k) => { const q = pop(h, t - 0.15, 0.35); g += sch(x, 820, q, ZEVEN[i][2](x, 820, 56, h.t)) + tag(x, 950, naam, I, zicht(h, 0.2 + k * 0.25, 0.2), 26); });
  return g; };
// 3 · vroeger zag men zeven bewegende lichten aan de hemel
const lichten = h => { let g = nacht(); const P = [[260, 800], [380, 900], [480, 760], [600, 880], [700, 760], [800, 900], [860, 790]];
  let n = 0;
  P.forEach(([x, y], i) => { const q = klem((h.t - 0.5 - i * 0.25) / 0.2); if (q > 0) n++; const fl = 0.7 + 0.3 * Math.sin(h.t * 5 + i);
    g += `<circle cx="${x}" cy="${y}" r="${f1(26 * q)}" fill="${GEEL}" fill-opacity="${(0.25 * q).toFixed(3)}"/><circle cx="${x}" cy="${y}" r="${f1(10 * q * fl)}" fill="#FFF6C8"/>`; });
  return g + tag(540, 720, String(n), ROOD, zicht(h, 0.5, 0.2), 50); };
// 4 · de zon, de maan en vijf planeten
const zevenRij = h => { let g = nacht();
  ZEVEN.forEach(([, naam, f], i) => { const x = 210 + i * 110, q = pop(h, 0.3 + i * 0.22, 0.3); g += sch(x, 820, q, f(x, 820, 38, h.t)) + `<g opacity="${zicht(h, 0.4 + i * 0.22, 0.2)}">${label(x, 930, naam, '#FFFDF7', 1, naam.length > 6 ? 16 : 20)}</g>`; });
  return g; };
// 5 · de Babyloniërs deelden hun maanden in weken van zeven dagen
const babylon = h => { let g = kleitablet(370, 840, 400, 300);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const q = klem((h.t - 0.4 - (r * 7 + c) * 0.04) / 0.15); if (q > 0) g += `<g opacity="${q.toFixed(3)}">${spijker(205 + c * 48, 745 + r * 62, 0.9)}</g>`; }
  const tw = h.op('seven', 1.6);
  g += `<rect x="190" y="716" width="345" height="58" rx="10" fill="none" stroke="${ROOD}" stroke-width="6" stroke-opacity="${zicht(h, tw, 0.2)}"/>`;
  // maanfasen
  [0, 1, 2, 3].forEach(i => { const x = 640 + i * 80, q = klem((h.t - 0.8 - i * 0.3) / 0.3);
    g += `<g opacity="${q.toFixed(3)}"><circle cx="${x}" cy="840" r="30" fill="#3A3A44" stroke="${I}" stroke-width="5"/><path d="M ${x} 810 A 30 30 0 0 ${i < 2 ? 1 : 0} ${x} 870 A ${f1(30 * Math.abs(1 - i * 0.66))} 30 0 0 ${i % 2 ? 0 : 1} ${x} 810 Z" fill="#F4E6B0"/></g>`; });
  return g + tag(750, 760, '7 DAYS', ROOD, zicht(h, tw, 0.2), 30) + tag(750, 930, 'BABYLON', I, zicht(h, h.op('Babylonians', 0.4), 0.2), 26); };
// 7 · de Joodse week: zeven dagen, de laatste is de sabbat
const sabbat = h => { let g = '';
  for (let i = 0; i < 7; i++) { const x = 205 + i * 112, q = pop(h, 0.4 + i * 0.18, 0.3), k = i === 6 ? GEEL : '#F2ECDF';
    g += sch(x, 840, q, cel(`M ${x - 46} 790 L ${x + 46} 790 L ${x + 46} 890 L ${x - 46} 890 Z`, x, 840, k, DS.donker(k), 8) + label(x, 860, String(i + 1), I, 1, 48)); }
  const ts = h.op('Sabbath', 2.2);
  g += bonk(877, 780, klem((h.t - ts) / 0.5), 34);
  return g + tag(877, 960, 'SABBATH', ROOD, zicht(h, ts, 0.2), 26) + tag(330, 720, 'JEWISH WEEK', I, zicht(h, h.op('Jewish', 0.6), 0.2), 24); };
// 8 · Constantijn, 321: zondag een vrije dag
const constantijn = h => { const tz = h.op('Sunday', 1.8);
  let g = cel(ellD(330, 840, 130, 130), 330, 840, '#E2B33C', '#B5862A', 14) + `<circle cx="330" cy="840" r="104" fill="none" stroke="#B5862A" stroke-width="6"/>`;
  g += `<path d="M 290 900 Q 270 820 300 780 Q 340 740 370 790 L 384 820 L 366 826 Q 380 880 360 900 Z" fill="#B5862A"/>` + `<path d="M 290 790 Q 330 740 376 784" fill="none" stroke="#7FA344" stroke-width="10" stroke-linecap="round"/>`;
  g += label(330, 960, 'CONSTANTINE', '#8A6418', 1, 18);
  ZEVEN.forEach(([dag], i) => { const x = 560 + (i % 4) * 92, y = i < 4 ? 790 : 890, zo = i === 0, q = pop(h, 0.5 + i * 0.12, 0.3);
    g += sch(x, y, q, cel(`M ${x - 40} ${y - 36} L ${x + 40} ${y - 36} L ${x + 40} ${y + 36} L ${x - 40} ${y + 36} Z`, x, y, zo ? GEEL : '#F2ECDF', zo ? '#C99A1C' : '#D3C8B2', 8) + label(x, y + 10, dag, I, 1, 24)); });
  return g + bonk(560, 750, klem((h.t - tz) / 0.5), 30) + tag(720, 720, '321', ROOD, zicht(h, h.op('321', 0.4), 0.2), 34); };
// 10 · dinsdag t/m vrijdag: Tiw, Woden, Thor en Freya
const goden = h => { const G = [['TUE', 'TIW', 'MARS', h.op('Tiw', 1.6)], ['WED', 'WODEN', 'MERCURY', h.op('Woden', 2.0)], ['THU', 'THOR', 'JUPITER', h.op('Thor', 2.4)], ['FRI', 'FREYA', 'VENUS', h.op('Freya', 2.8)]];
  let g = '';
  G.forEach(([dag, god, pl, t], i) => { const x = 240 + i * 200, q = pop(h, t - 0.15, 0.3);
    g += sch(x, 840, q, cel(`M ${x - 86} 720 L ${x + 86} 720 L ${x + 86} 980 L ${x - 86} 980 Z`, x, 850, '#F2ECDF', '#D3C8B2', 10) + `<rect x="${x - 86}" y="720" width="172" height="60" fill="${PAARS}" stroke="${I}" stroke-width="6"/>`
      + label(x, 764, dag, PAPIER, 1, 32) + label(x, 860, god, I, 1, god.length > 4 ? 30 : 36) + label(x, 940, '= ' + pl, '#8A8F99', 1, 18)); });
  return g; };
// 12 · slot: de hele week, met boven elke dag zijn hemellicht
const slot = h => { let g = nacht();
  ZEVEN.forEach(([dag, , f], i) => { const x = 210 + i * 110, q = pop(h, 0.3 + i * 0.15, 0.3);
    g += sch(x, 800, q, f(x, 800, 34, h.t)) + `<g opacity="${zicht(h, 0.4 + i * 0.15, 0.2)}">${cel(`M ${x - 44} 880 L ${x + 44} 880 L ${x + 44} 950 L ${x - 44} 950 Z`, x, 915, '#F2ECDF', '#D3C8B2', 8)}${label(x, 926, dag, I, 1, 24)}</g>`; });
  return g + tag(540, 720, '7 SKY LIGHTS', ROOD, zicht(h, h.op('seven', 1.8), 0.2), 28); };

// ---------------------------------------------------------------- vitrines in het museum (rond 0,0; bodem op y 70)
const VR = {
  maan: () => maan(0, 0, 60),
  saturnus: () => saturnus(0, 0, 38),
  zon: () => zon(0, 0, 40, 0),
  tablet: () => kleitablet(0, 6, 110, 130) + [0, 1, 2, 3].map(r => [0, 1].map(c => spijker(-36 + c * 40, -30 + r * 30, 0.8)).join('')).join(''),
};

module.exports = DS.zetOm({
  ...DS.BASIS,
  code: 'YS76',
  map: '2027-01-03-YS76-zeven-dagen',
  nummer: 'No. 76',
  onderwerp: 'SEVEN DAYS',
  pakket: {
    dag: 'zondag 3 januari 2027', tijd: '20:00',
    gelezen: 'za 19 dec 2026',
    titel: 'Why does a week have seven days?',
    intro: "Saturday, Sunday and Monday carry the names of Saturn, the Sun and the Moon. Long ago, people could see seven bodies moving across the sky: the Sun, the Moon, Mercury, Venus, Mars, Jupiter and Saturn. The Babylonians divided their lunar months into seven-day weeks, and the Jewish week has seven days too, ending with the Sabbath. Roman emperor Constantine made Sunday a public holiday in AD 321, and the seven-day week became official in Rome. In English, the days in between are named after gods: Tiw, Woden, Thor and Freya, who stand in for Mars, Mercury, Jupiter and Venus.",
    feiten: ['"Days of the week were named after objects in the solar system and the order comes from Mesopotamian astrology." (Royal Museums Greenwich, Alan Longstaff, 2005)',
      'The seven bodies: "the Sun, the Moon, Mercury, Venus, Mars, Jupiter and Saturn" (Astronomy / The Conversation, Kristin Heineman, 2024)',
      '"The Babylonians divided their lunar months into seven-day weeks" (Astronomy / The Conversation)',
      'In the Jewish calendar, days have numbers "except for the seventh day, Sabbath, which starts at sunset on Friday and ends at sunset on Saturday." (Royal Museums Greenwich)',
      '"Constantine instituted the seven-day week (with Sunday as the first day) that had been introduced by the Babylonians around 700 BCE." (Royal Museums Greenwich)',
      'Constantine "made Sunday a public holiday in A.D. 321." (Astronomy / The Conversation)',
      'English day names (Royal Museums Greenwich, table 2): Tuesday Mars/Tiw, Wednesday Mercury/Woden, Thursday Jupiter/Thor, Friday Venus/Freya, Saturday Saturn, Sunday Sun, Monday Moon.'],
    bronnen: [['Royal Museums Greenwich, Alan Longstaff, "Calendars from around the world" (National Maritime Museum, 2005)', 'https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf'],
      ['Astronomy, Kristin Heineman, "Why are there 7 days in a week? Thank the Babylonians" (from The Conversation, January 25, 2024)', 'https://www.astronomy.com/science/why-are-there-7-days-in-a-week-thank-the-babylonians/']],
    hashtags: '#Shorts #week #history #calendar',
    tags: 'why does a week have seven days, seven day week, days of the week, saturday, sunday, monday, babylonians, sabbath, constantine, history, why things are the way they are, shorts',
    md: [['Royal Museums Greenwich, Alan Longstaff, "Calendars from around the world" (2005; gelezen za 19 dec 2026)', 'https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf',
      ['"Days of the week were named after objects in the solar system and the order comes from Mesopotamian astrology." Plus tabel 2 (Sunday Sun, Monday Moon, Saturday Saturn; Tuesday Mars/Tiw, Wednesday Mercury/Woden, Thursday Jupiter/Thor, Friday Venus/Freya). Daarom de opening, "Tiw, Woden, Thor and Freya" en het slot.',
        '"Traditionally, days of the week have numbers rather than names, except for the seventh day, Sabbath, which starts at sunset on Friday and ends at sunset on Saturday." Daarom: "The Jewish week also has seven days, ending with the Sabbath."',
        '"Constantine instituted the seven-day week (with Sunday as the first day) that had been introduced by the Babylonians around 700 BCE." Daarom: "the seven-day week became official".']],
      ['Astronomy, Kristin Heineman (uit The Conversation, 25 jan 2024; gelezen za 19 dec 2026)', 'https://www.astronomy.com/science/why-are-there-7-days-in-a-week-thank-the-babylonians/',
      ['"The reason they adopted the number seven was that they observed seven celestial bodies" (de zon, de maan, Mercurius, Venus, Mars, Jupiter en Saturnus). Daarom: "people saw seven moving lights in the sky" en de rij van zeven.',
        '"The Babylonians divided their lunar months into seven-day weeks". Daarom: "The Babylonians split their months into seven-day weeks."',
        'Constantijn "made Sunday a public holiday in A.D. 321." Daarom: "In 321, Emperor Constantine made Sunday a day off".']]],
    niet: '- Niet gezegd: dat de Babyloniërs de dagen naar de planeten noemden (de namen kwamen later; RMG zegt alleen dat de volgorde uit de Mesopotamische astrologie komt); dat de week alleen uit Babylon komt (we noemen ook de Joodse week); dat Constantijn de week uitvond; een maancyclus van 27 dagen. Dinsdag t/m vrijdag dragen in het Engels de namen van goden, niet van de planeten zelf. Zon, maan, planeten, kleitablet, munt, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'Saturday, Sunday and Monday? Named after Saturn, the Sun and the Moon!', stemStart: 0.05, bron: RMG, bronStart: 'Saturn', camera: { stoot: ['Moon'] }, geluid: [[0.04, 'klap'], ['Saturn', 'pop', 0.45], ['Sun', 'pop', 0.45], ['Moon', 'boem', 0.6]],
      teken: h => haak(h) + h.kin('Days from the *sky*!', { y: 300, g: 104, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'vraag', decor: 'museum', shot: 'dichtbij', duur: 1.0, stem: 'The sky? What does the sky have to do with the week?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('The *sky*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'Come see! Long ago, people saw seven bodies moving across the sky.', bron: AST, bronStart: 'seven', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'whoosh', 0.5], ['seven', 'ding', 0.45]],
      teken: h => lichten(h) + h.kin('*Seven* lights.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'The Sun, the Moon, and five planets: Mercury, Venus, Mars, Jupiter and Saturn.', bron: AST, bronStart: 'Sun', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['Sun', 'pop', 0.4], ['Moon', 'pop', 0.4], ['Saturn', 'ding', 0.5]],
      teken: h => zevenRij(h) + h.kin('Sun, Moon, *5 planets*', { y: 300, g: 100, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'The Babylonians split their months into weeks of seven days.', bron: AST, bronStart: 'Babylonians', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['seven'] }, geluid: [['Babylonians', 'tik', 0.45], ['seven', 'boem', 0.55]],
      teken: h => babylon(h) + h.kin('*Babylon*: 7 days', { y: 300, g: 104, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'tijdmachine', shot: 'dichtbij', duur: 1.0, stem: 'Only the Babylonians?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Only* Babylon?', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'tijdmachine', duur: 1.0, stem: 'No! The Jewish week also has seven days, ending with the Sabbath.', in: 'zweep', bron: RMG, bronStart: 'Jewish', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.05, 'klap', 0.45], ['seven', 'tik', 0.45], ['Sabbath', 'ding', 0.5]],
      teken: h => sabbat(h) + h.kin('Day 7: *Sabbath*', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: 'In 321, Emperor Constantine made Sunday a day off, and the seven-day week became official.', in: 'masker', bron: AST, bronStart: '321', bronY: 1128, camera: { zoom: [1, 1.04], stoot: ['official'] }, geluid: [[0.05, 'whoosh', 0.5], ['Sunday', 'pop', 0.45], ['official', 'boem', 0.5]],
      teken: h => constantijn(h) + h.kin('Rome, *321*', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'rome', shot: 'dichtbij', duur: 1.0, stem: 'So where do Tuesday to Friday come from?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('*Tuesday*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'rome', duur: 1.0, stem: 'In English, gods took the planets\' places: Tiw, Woden, Thor and Freya!', in: 'zweep', bron: RMG, bronStart: 'Tiw', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [[0.05, 'klap', 0.45], ['Tiw', 'tik', 0.4], ['Thor', 'boem', 0.5], ['Freya', 'ding', 0.45]],
      teken: h => goden(h) + h.kin('*Gods* took over.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'museum', duur: 1.0, stem: 'So your week? It\'s the seven lights in the sky, one for every day!', bron: RMG, bronStart: 'seven', camera: { zoom: [1.07, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['seven', 'tik', 0.4], ['day', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('A week of *sky*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
}, {
  thuis: [0, 1, 10],
  kast: { 0: [VR.saturnus, VR.maan], 10: [VR.tablet, VR.zon] },
  kleding: { vraag: 'maanhanger', antwoord: 'sterrenhoed' },
});
