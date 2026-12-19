// Decors voor stijl 3 (kanaal 1, vanaf YS40): het duo staat in een omgeving die het hele beeld vult.
// Aanleiding: Andries, za 14 nov 2026 ±14:49: een variatie op een voorbeeldkanaal "kwa achtergronden en samenvoegen
// van dingen". Wat we overnemen is de aanpak (figuren in een omgeving, losse dingen in de scène, wijd en dichtbij),
// niet het beeld: alles hier is eigen tekenwerk, in de lijn en kleuren van de figuren.
//
// Elk decor is 1080 × 1920 met 60 px extra rondom (voor de camerabeweging), heeft de vloer op y = 1470 en in het
// midden een VLAK (140..940 × 670..1000) waarop de short zijn onderwerp tekent: een prikbord, een schoolbord, een
// perkamentrol, een vel patroonpapier, een scorebord of een
// reclamebord. short.cjs tekent elk decor één keer vooraf en gebruikt het daarna als afbeelding.
//
//   const D = require('./decor.cjs');  D.svg('klas')  → volledige <svg> (1200 × 2040, viewBox -60 -60 1200 2040)
//   D.VLAK = { x: 140, y: 670, w: 800, h: 330 };  D.INKT[naam] = kleur voor tekst op het vlak

const I = '#16161A', L = 7;
const VLAK = { x: 140, y: 670, w: 800, h: 330 };
const o = (w = L) => `stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

const houtVloer = (kleur, naad) => {
  let s = `<rect x="-60" y="1470" width="1200" height="520" fill="${kleur}"/>`;
  for (let i = -8; i <= 8; i++) s += `<path d="M ${540 + i * 90} 1470 L ${540 + i * 260} 1990" stroke="${naad}" stroke-width="5"/>`;
  for (const y of [1540, 1640, 1780]) s += `<path d="M -60 ${y} L 1140 ${y}" stroke="${naad}" stroke-width="4" opacity="0.6"/>`;
  return s + `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
};
const lijst = (x, y, w, h, vul, inhoud) => `<g><rect x="${x + 6}" y="${y + 8}" width="${w}" height="${h}" rx="6" fill="#000" opacity="0.18"/>` +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#8A5A34" ${o(6)}/><rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 24}" fill="${vul}" ${o(4)}/>${inhoud}</g>`;

// ------------------------------------------------------------------ kamer: het kantoortje van het duo, met een prikbord
function kamer() {
  let s = `<rect x="-60" y="-60" width="1200" height="1530" fill="#79C2D6"/>`;
  for (let x = -60; x < 1140; x += 120) s += `<rect x="${x}" y="-60" width="60" height="1530" fill="#70B9CE"/>`;
  s += `<rect x="-60" y="1424" width="1200" height="46" fill="#F4EEDF" ${o(5)}/>`;
  s += houtVloer('#C98A4F', '#AE733A');
  s += `<ellipse cx="540" cy="1650" rx="500" ry="130" fill="#2F7E86" ${o(6)}/><ellipse cx="540" cy="1650" rx="430" ry="100" fill="none" stroke="#F4EEDF" stroke-width="8" stroke-dasharray="26 22"/>`;
  // prikbord
  s += `<rect x="126" y="660" width="844" height="374" rx="16" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="16" fill="#8A5A34" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="6" fill="#FBF6EA" ${o(4)}/>`;
  s += [[160, 690, '#D9432B'], [920, 690, '#F2C230'], [160, 980, '#2F7D5B'], [920, 980, '#D9432B']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" ${o(4)}/>`).join('');
  // lijstjes: een vraagteken en een uitroepteken
  s += lijst(14, 1130, 104, 130, '#FBF6EA', `<text x="66" y="1228" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="84" fill="#D9432B">?</text>`);
  s += lijst(968, 1110, 104, 130, '#FBF6EA', `<text x="1020" y="1208" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="84" fill="#F2C230" stroke="${I}" stroke-width="3">!</text>`);
  // plant rechts
  s += `<path d="M 1010 1500 Q 960 1380 1000 1300 Q 1030 1390 1024 1500 Z M 1030 1500 Q 1090 1400 1070 1310 Q 1020 1400 1020 1500 Z M 1016 1500 Q 1010 1350 1040 1270 Q 1062 1380 1036 1500 Z" fill="#2F7D5B" ${o(5)}/>`;
  s += `<path d="M 972 1500 L 1076 1500 L 1062 1590 L 986 1590 Z" fill="#E8962E" ${o(6)}/>`;
  // staande lamp links
  s += `<path d="M 60 1560 L 60 1330" ${o(9)}/><ellipse cx="60" cy="1566" rx="44" ry="12" fill="${I}"/><path d="M 14 1340 L 106 1340 L 88 1270 L 32 1270 Z" fill="#F2C230" ${o(6)}/>`;
  return s;
}

// ------------------------------------------------------------------ klas: een ouderwets klaslokaal met een schoolbord
function klas() {
  let s = `<rect x="-60" y="-60" width="1200" height="1530" fill="#F1E0AE"/>`;
  s += `<rect x="-60" y="1200" width="1200" height="270" fill="#7FA37A"/><path d="M -60 1200 L 1140 1200" ${o(6)}/>`;
  for (let x = -40; x < 1140; x += 110) s += `<path d="M ${x} 1206 L ${x} 1464" stroke="#6C9068" stroke-width="5"/>`;
  s += houtVloer('#B98552', '#9C6C3F');
  // schoolbord met krijtbakje
  s += `<rect x="126" y="660" width="844" height="374" rx="14" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="14" fill="#8A5A34" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="4" fill="#22302B" ${o(4)}/>`;
  s += `<path d="M 170 700 Q 300 690 420 704" stroke="#FFFFFF" stroke-width="10" opacity="0.06" fill="none"/><path d="M 600 960 Q 760 950 900 968" stroke="#FFFFFF" stroke-width="14" opacity="0.05" fill="none"/>`;
  s += `<rect x="150" y="1020" width="780" height="20" rx="4" fill="#6E4627" ${o(5)}/><rect x="720" y="1008" width="60" height="14" rx="5" fill="#FBF6EA" ${o(3)}/><rect x="800" y="1008" width="44" height="14" rx="5" fill="#F2C230" ${o(3)}/>`;
  // wereldbol links
  s += `<path d="M 50 1560 L 50 1500" ${o(8)}/><ellipse cx="50" cy="1566" rx="46" ry="12" fill="${I}"/><circle cx="50" cy="1440" r="62" fill="#5BA8C9" ${o(6)}/>`;
  s += `<path d="M 20 1410 Q 40 1390 62 1408 Q 70 1430 48 1446 Q 24 1440 20 1410 Z M 60 1460 Q 84 1452 92 1470 Q 76 1492 60 1484 Z" fill="#2F7D5B" ${o(3)}/><path d="M 2 1400 A 70 70 0 0 0 98 1484" fill="none" ${o(5)}/>`;
  // stapel boeken rechts
  s += [['#D9432B', 0], ['#2F7E86', 1], ['#F2C230', 2]].map(([c, i]) => `<rect x="${964 + (i % 2) * 10}" y="${1548 - i * 34}" width="110" height="32" rx="5" fill="${c}" ${o(5)}/><path d="M ${976 + (i % 2) * 10} ${1556 - i * 34} L ${976 + (i % 2) * 10} ${1572 - i * 34}" stroke="#FBF6EA" stroke-width="5"/>`).join('');
  s += `<circle cx="1020" cy="1456" r="26" fill="#D9432B" ${o(5)}/><path d="M 1020 1432 Q 1026 1416 1040 1414" fill="none" ${o(5)}/>`;
  return s;
}

// ------------------------------------------------------------------ rome: zuilen, heuvels en een perkamentrol
function rome() {
  let s = `<defs><linearGradient id="lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6C56F"/><stop offset="1" stop-color="#FDEFC9"/></linearGradient></defs>`;
  s += `<rect x="-60" y="-60" width="1200" height="1530" fill="url(#lucht)"/><circle cx="860" cy="1150" r="120" fill="#FFF3C4" opacity="0.9"/>`;
  s += `<path d="M -60 1340 Q 200 1200 460 1320 Q 700 1220 1140 1330 L 1140 1470 L -60 1470 Z" fill="#D8B26B" ${o(5)}/>`;
  s += `<path d="M -60 1400 Q 300 1330 620 1400 Q 900 1350 1140 1410 L 1140 1470 L -60 1470 Z" fill="#C79A50" ${o(5)}/>`;
  s += [[200, 1330, 1], [262, 1356, 0.7], [830, 1318, 0.9]].map(([x, y, k]) => `<path d="M ${x} ${y} Q ${x - 26 * k} ${y - 90 * k} ${x} ${y - 190 * k} Q ${x + 26 * k} ${y - 90 * k} ${x} ${y} Z" fill="#2F6B4F" ${o(5)}/>`).join('');
  // stenen vloer
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#E4D2AD"/>`;
  for (let i = -6; i <= 6; i++) s += `<path d="M ${540 + i * 130} 1470 L ${540 + i * 330} 1990" stroke="#C9B48A" stroke-width="5"/>`;
  for (const y of [1530, 1620, 1760]) s += `<path d="M -60 ${y} L 1140 ${y}" stroke="#C9B48A" stroke-width="5"/>`;
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // zuilen
  const zuil = x => `<rect x="${x - 46}" y="700" width="92" height="770" fill="#F4EEDF" ${o(6)}/>` + [-22, 0, 22].map(d => `<path d="M ${x + d} 716 L ${x + d} 1454" stroke="#D9D2C4" stroke-width="7"/>`).join('') +
    `<rect x="${x - 62}" y="660" width="124" height="44" rx="8" fill="#F4EEDF" ${o(6)}/><rect x="${x - 70}" y="1440" width="140" height="40" rx="6" fill="#F4EEDF" ${o(6)}/>`;
  s += zuil(44) + zuil(1036);
  // perkamentrol
  s += `<rect x="150" y="682" width="796" height="336" rx="8" fill="#000" opacity="0.18"/>`;
  s += `<rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" fill="#F3E4BC" ${o(5)}/>`;
  s += [118, 918].map(x => `<rect x="${x}" y="652" width="44" height="366" rx="22" fill="#E2CD98" ${o(6)}/><ellipse cx="${x + 22}" cy="660" rx="15" ry="6" fill="#C9B078"/>`).join('');
  s += `<path d="M 190 716 L 300 716 M 780 964 L 890 964" stroke="#D9C692" stroke-width="6" stroke-linecap="round"/>`;
  return s;
}

// ------------------------------------------------------------------ atelier: een kleermakerij uit de 19e eeuw, met een vel patroonpapier
function atelier() {
  let s = `<rect x="-60" y="-60" width="1200" height="1530" fill="#A9C3A0"/>`;
  for (let x = -60; x < 1140; x += 100) s += `<rect x="${x}" y="-60" width="34" height="1300" fill="#9DB894"/>`;
  s += `<rect x="-60" y="1210" width="1200" height="260" fill="#B07A4A"/><path d="M -60 1210 L 1140 1210" ${o(6)}/>`;
  for (let x = -10; x < 1140; x += 150) s += `<rect x="${x}" y="1244" width="110" height="190" rx="6" fill="none" stroke="#96643A" stroke-width="6"/>`;
  s += houtVloer('#C9A26B', '#AD8650');
  // rail met knijpers en een vel patroonpapier
  s += `<rect x="104" y="628" width="872" height="26" rx="10" fill="#8A5A34" ${o(6)}/>`;
  s += `<rect x="150" y="684" width="800" height="330" fill="#000" opacity="0.18"/>`;
  s += `<rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" fill="#FBF6EA" ${o(5)}/>`;
  s += [230, 540, 850].map(x => `<rect x="${x - 15}" y="640" width="30" height="52" rx="6" fill="#E8962E" ${o(4)}/><circle cx="${x}" cy="654" r="5" fill="${I}"/>`).join('');
  s += `<path d="M 160 980 L 250 980 M 160 980 L 160 900" stroke="#D9D2C4" stroke-width="5" stroke-dasharray="14 10" fill="none"/><path d="M 920 690 L 830 690 M 920 690 L 920 770" stroke="#D9D2C4" stroke-width="5" stroke-dasharray="14 10" fill="none"/>`;
  // plank met rollen stof (rechts) en klosjes garen (links)
  s += `<rect x="946" y="1168" width="150" height="18" rx="4" fill="#6E4627" ${o(5)}/>`;
  s += [[984, '#3F5E8C'], [1040, '#35517B'], [1012, '#3F5E8C', 1]].map(([x, c, boven]) => `<circle cx="${x}" cy="${boven ? 1094 : 1140}" r="28" fill="${c}" ${o(5)}/><circle cx="${x}" cy="${boven ? 1094 : 1140}" r="8" fill="#FBF6EA" ${o(3)}/>`).join('');
  s += `<rect x="-16" y="1168" width="140" height="18" rx="4" fill="#6E4627" ${o(5)}/>`;
  s += [[20, '#D9432B'], [62, '#F2C230'], [104, '#2F7E86']].map(([x, c]) => `<rect x="${x - 16}" y="1118" width="32" height="50" rx="5" fill="${c}" ${o(4)}/><rect x="${x - 20}" y="1110" width="40" height="10" rx="3" fill="#F4EEDF" ${o(3)}/><rect x="${x - 20}" y="1162" width="40" height="10" rx="3" fill="#F4EEDF" ${o(3)}/>`).join('');
  // paspop links
  s += `<path d="M 46 1560 L 46 1470" ${o(9)}/><ellipse cx="46" cy="1566" rx="46" ry="12" fill="${I}"/>`;
  s += `<path d="M 6 1320 Q 46 1296 86 1320 L 96 1400 Q 80 1440 90 1474 L 2 1474 Q 12 1440 -4 1400 Z" fill="#F4EEDF" ${o(6)}/><rect x="34" y="1290" width="24" height="26" rx="6" fill="#8A5A34" ${o(5)}/>`;
  s += `<path d="M 46 1326 L 46 1470" stroke="#D9D2C4" stroke-width="5" stroke-dasharray="12 9"/>`;
  // krat met gevouwen broeken rechts
  s += [0, 1, 2].map(i => `<rect x="${972 + (i % 2) * 8}" y="${1482 - i * 26}" width="104" height="26" rx="6" fill="${i === 1 ? '#35517B' : '#3F5E8C'}" ${o(5)}/>`).join('');
  s += `<path d="M 956 1508 L 1096 1508 L 1086 1592 L 966 1592 Z" fill="#8A5A34" ${o(6)}/><path d="M 962 1548 L 1090 1548" stroke="#6E4627" stroke-width="6"/>`;
  return s;
}

// ------------------------------------------------------------------ baan: een tennisbaan op gras, met een scorebord
function baan() {
  let s = `<rect x="-60" y="-60" width="1200" height="1200" fill="#BFE3F0"/>`;
  s += [[190, 520, 1], [880, 470, 0.8]].map(([x, y, k]) => `<g fill="#FFFFFF" opacity="0.9"><ellipse cx="${x}" cy="${y}" rx="${90 * k}" ry="${30 * k}"/><ellipse cx="${x - 40 * k}" cy="${y - 22 * k}" rx="${46 * k}" ry="${28 * k}"/><ellipse cx="${x + 30 * k}" cy="${y - 26 * k}" rx="${54 * k}" ry="${32 * k}"/></g>`).join('');
  // heg achter de baan
  s += `<path d="M -60 1100 Q 60 1060 180 1096 Q 300 1056 420 1094 Q 540 1058 660 1094 Q 780 1056 900 1096 Q 1020 1060 1140 1100 L 1140 1470 L -60 1470 Z" fill="#2F6B4F" ${o(6)}/>`;
  for (let x = -20; x < 1140; x += 96) s += `<path d="M ${x} 1180 q 18 -22 36 0 M ${x + 46} 1300 q 18 -22 36 0" fill="none" stroke="#255A41" stroke-width="6" stroke-linecap="round"/>`;
  // gras met maaibanen en lijnen
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#5FA85B"/>`;
  for (let i = -4; i < 4; i += 2) s += `<path d="M ${540 + i * 100} 1470 L ${540 + (i + 1) * 100} 1470 L ${540 + (i + 1) * 300} 1990 L ${540 + i * 300} 1990 Z" fill="#57A054"/>`;
  s += `<path d="M -60 1760 L 1140 1760 M 540 1470 L 540 1760" stroke="#F4F1E6" stroke-width="12" fill="none"/><path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // net
  s += `<rect x="-60" y="1352" width="1200" height="118" fill="#16161A" opacity="0.28"/>`;
  for (let x = -40; x < 1140; x += 44) s += `<path d="M ${x} 1352 L ${x} 1470" stroke="#16161A" stroke-width="3" opacity="0.35"/>`;
  for (const y of [1392, 1430]) s += `<path d="M -60 ${y} L 1140 ${y}" stroke="#16161A" stroke-width="3" opacity="0.35"/>`;
  s += `<rect x="-60" y="1338" width="1200" height="20" fill="#F4F1E6" ${o(5)}/>`;
  // scorebord op palen
  s += [250, 830].map(x => `<rect x="${x - 12}" y="1016" width="24" height="110" fill="#8A5A34" ${o(5)}/>`).join('');
  s += `<rect x="126" y="660" width="844" height="374" rx="14" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="14" fill="#F4EEDF" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="4" fill="#1F4D3A" ${o(4)}/>`;
  s += [[152, 660], [928, 660], [152, 1010], [928, 1010]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${I}"/>`).join('');
  // scheidsrechtersstoel links
  s += `<path d="M 8 1590 L 30 1290 M 96 1590 L 74 1290 M 16 1490 L 88 1490 M 22 1400 L 82 1400" fill="none" ${o(8)}/><rect x="14" y="1250" width="76" height="46" rx="6" fill="#F4EEDF" ${o(6)}/><rect x="14" y="1190" width="76" height="60" rx="6" fill="#D9432B" ${o(6)}/>`;
  // bankje rechts met handdoek
  s += `<rect x="960" y="1520" width="130" height="18" rx="5" fill="#8A5A34" ${o(5)}/><path d="M 976 1538 L 976 1590 M 1074 1538 L 1074 1590" ${o(8)}/><path d="M 1010 1520 L 1060 1520 L 1060 1566 Q 1035 1574 1010 1566 Z" fill="#F4EEDF" ${o(5)}/><path d="M 1010 1540 L 1060 1540" stroke="#2F7E86" stroke-width="6"/>`;
  return s;
}

// ------------------------------------------------------------------ straat: een straat in de vroege ochtend, met een bushalte en een reclamebord
function straat() {
  let s = `<defs><linearGradient id="ochtend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D3E8"/><stop offset="1" stop-color="#F8D9A8"/></linearGradient></defs>`;
  s += `<rect x="-60" y="-60" width="1200" height="1300" fill="url(#ochtend)"/><circle cx="930" cy="1120" r="110" fill="#FFE7A8" opacity="0.9"/>`;
  // huizen achter de stoep
  for (const [x, w, h, c] of [[-60, 230, 300, '#D98E6A'], [170, 190, 380, '#C7B08A'], [360, 250, 250, '#9DB894'], [610, 210, 330, '#D9A85C'], [820, 320, 280, '#B9897A']]) {
    s += `<rect x="${x}" y="${1190 - h}" width="${w}" height="${h}" fill="${c}" ${o(5)}/><rect x="${x}" y="${1190 - h}" width="${w}" height="22" fill="#000" opacity="0.12"/>`;
    for (let yy = 1190 - h + 50; yy < 1150; yy += 80) for (let xx = x + 28; xx < x + w - 50; xx += 70) s += `<rect x="${xx}" y="${yy}" width="34" height="42" rx="4" fill="#FFF3C4" opacity="0.85" ${o(3)}/>`;
  }
  // stoep, weg en stoeprand
  s += `<rect x="-60" y="1190" width="1200" height="64" fill="#D9D2C4"/><path d="M -60 1190 L 1140 1190" ${o(5)}/>`;
  s += `<rect x="-60" y="1254" width="1200" height="190" fill="#5B5E66"/><path d="M -60 1254 L 1140 1254" ${o(5)}/>`;
  for (let x = -40; x < 1140; x += 140) s += `<rect x="${x}" y="1342" width="80" height="12" rx="4" fill="#F4F1E6" opacity="0.85"/>`;
  s += `<rect x="-60" y="1444" width="1200" height="26" fill="#B9B6AA" ${o(5)}/>`;
  // voorste stoep waar het duo staat
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#E4DDCF"/>`;
  for (let i = -6; i <= 6; i++) s += `<path d="M ${540 + i * 130} 1470 L ${540 + i * 330} 1990" stroke="#CFC6B4" stroke-width="5"/>`;
  for (const y of [1540, 1630, 1770]) s += `<path d="M -60 ${y} L 1140 ${y}" stroke="#CFC6B4" stroke-width="5"/>`;
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // reclamebord op palen
  s += [250, 830].map(x => `<rect x="${x - 12}" y="1016" width="24" height="180" fill="#6E4627" ${o(5)}/>`).join('');
  s += `<rect x="126" y="660" width="844" height="374" rx="14" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="14" fill="#F4EEDF" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="4" fill="#FBF6EA" ${o(4)}/>`;
  // bushalte rechts
  s += `<path d="M 1040 1600 L 1040 1250" ${o(10)}/><ellipse cx="1040" cy="1604" rx="40" ry="10" fill="${I}"/>`;
  s += `<rect x="984" y="1166" width="112" height="100" rx="12" fill="#2F7E86" ${o(6)}/><text x="1040" y="1232" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="40" fill="#FFFFFF">BUS</text>`;
  // brandkraan links
  s += `<rect x="30" y="1500" width="56" height="96" rx="10" fill="#D9432B" ${o(6)}/><rect x="20" y="1520" width="76" height="18" rx="6" fill="#D9432B" ${o(5)}/><path d="M 30 1500 Q 58 1462 86 1500 Z" fill="#D9432B" ${o(5)}/>`;
  return s;
}

// ------------------------------------------------------------------ green: een golfbaan met heuvels, een vlag en een houten bord
function green() {
  let s = `<rect x="-60" y="-60" width="1200" height="1300" fill="#BFE3F0"/>`;
  s += [[230, 470, 1], [860, 540, 0.85]].map(([x, y, k]) => `<g fill="#FFFFFF" opacity="0.9"><ellipse cx="${x}" cy="${y}" rx="${90 * k}" ry="${30 * k}"/><ellipse cx="${x - 40 * k}" cy="${y - 22 * k}" rx="${46 * k}" ry="${28 * k}"/><ellipse cx="${x + 30 * k}" cy="${y - 26 * k}" rx="${54 * k}" ry="${32 * k}"/></g>`).join('');
  // heuvels in de verte
  s += `<path d="M -60 1200 Q 160 1060 380 1160 Q 600 1040 820 1150 Q 980 1080 1140 1140 L 1140 1480 L -60 1480 Z" fill="#7DB86A" ${o(5)}/>`;
  s += `<path d="M -60 1300 Q 240 1220 520 1290 Q 800 1230 1140 1300 L 1140 1480 L -60 1480 Z" fill="#69A85A" ${o(5)}/>`;
  // bomen
  for (const [x, y, k] of [[60, 1150, 1], [990, 1130, 0.9], [1080, 1170, 0.7]]) s += `<rect x="${x - 8 * k}" y="${y}" width="${16 * k}" height="${70 * k}" fill="#8A5A34" ${o(4)}/><circle cx="${x}" cy="${y - 20 * k}" r="${48 * k}" fill="#3F8A4F" ${o(5)}/>`;
  // zandbak
  s += `<ellipse cx="900" cy="1420" rx="150" ry="34" fill="#EAD8A4" ${o(5)}/>`;
  // de green met de vlag
  s += `<ellipse cx="200" cy="1440" rx="210" ry="44" fill="#8FD17A" ${o(5)}/><ellipse cx="230" cy="1442" rx="22" ry="7" fill="${I}"/>`;
  s += `<path d="M 230 1442 L 230 1250" ${o(6)}/><path d="M 233 1252 L 312 1276 L 233 1300 Z" fill="#D9432B" ${o(5)}/>`;
  // voorgrond: fairway met maaibanen
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#5FA85B"/>`;
  for (let i = -4; i < 4; i += 2) s += `<path d="M ${540 + i * 100} 1470 L ${540 + (i + 1) * 100} 1470 L ${540 + (i + 1) * 300} 1990 L ${540 + i * 300} 1990 Z" fill="#57A054"/>`;
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // houten bord op palen
  s += [250, 830].map(x => `<rect x="${x - 12}" y="1016" width="24" height="200" fill="#6E4627" ${o(5)}/>`).join('');
  s += `<rect x="126" y="660" width="844" height="374" rx="14" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="14" fill="#8A5A34" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="4" fill="#FBF6EA" ${o(4)}/>`;
  s += [[152, 660], [928, 660], [152, 1010], [928, 1010]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${I}"/>`).join('');
  // tas met clubs rechts
  s += `<path d="M 1012 1300 L 1000 1180 M 1040 1300 L 1046 1170 M 1066 1300 L 1086 1186" ${o(6)}/><path d="M 990 1176 l 22 -8 M 1040 1166 l 20 0 M 1080 1182 l 22 6" ${o(10)}/>`;
  s += `<rect x="990" y="1290" width="96" height="300" rx="22" fill="#2F7E86" ${o(6)}/><path d="M 990 1360 L 1086 1360" stroke="#F4F1E6" stroke-width="8"/>`;
  return s;
}

// ------------------------------------------------------------------ haven: kade met zee, een zeilbootje en een vuurtoren (YS46)
function haven() {
  let s = `<rect x="-60" y="-60" width="1200" height="1300" fill="#CDE8F2"/>`;
  s += [[250, 460, 1], [880, 520, 0.8]].map(([x, y, k]) => `<g fill="#FFFFFF" opacity="0.9"><ellipse cx="${x}" cy="${y}" rx="${90 * k}" ry="${30 * k}"/><ellipse cx="${x - 40 * k}" cy="${y - 22 * k}" rx="${46 * k}" ry="${28 * k}"/><ellipse cx="${x + 30 * k}" cy="${y - 26 * k}" rx="${54 * k}" ry="${32 * k}"/></g>`).join('');
  // meeuwen
  s += [[180, 600], [240, 570], [900, 640]].map(([x, y]) => `<path d="M ${x - 18} ${y} q 9 -12 18 0 q 9 -12 18 0" fill="none" ${o(4)}/>`).join('');
  // zee tot aan de horizon
  s += `<rect x="-60" y="1160" width="1200" height="330" fill="#3E8FB0"/><path d="M -60 1160 L 1140 1160" ${o(5)}/>`;
  for (const [y, d] of [[1210, 0], [1270, 60], [1340, 20], [1410, 90]]) for (let x = -60 + d; x < 1140; x += 180) s += `<path d="M ${x} ${y} q 20 -14 40 0 q 20 -14 40 0" fill="none" stroke="#DDF1F7" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
  // vuurtoren links in de verte
  s += `<path d="M 40 1170 L 52 1040 L 88 1040 L 100 1170 Z" fill="#FFFFFF" ${o(5)}/><path d="M 46 1110 L 94 1110 L 92 1080 L 48 1080 Z" fill="#D9432B"/><rect x="50" y="1010" width="40" height="30" fill="#F2C230" ${o(5)}/><path d="M 44 1010 L 70 986 L 96 1010 Z" fill="#D9432B" ${o(5)}/>`;
  // zeilbootje rechts in de verte
  s += `<path d="M 930 1190 L 1060 1190 L 1040 1216 L 950 1216 Z" fill="#8A5A34" ${o(5)}/><path d="M 995 1188 L 995 1060" ${o(5)}/><path d="M 999 1066 L 1052 1180 L 999 1180 Z" fill="#FFFFFF" ${o(4)}/><path d="M 991 1080 L 950 1180 L 991 1180 Z" fill="#F4F1E6" ${o(4)}/>`;
  // kade: houten planken met meerpalen
  s += houtVloer('#B98A5A', '#8A5A34');
  s += [70, 1010].map(x => `<rect x="${x - 26}" y="1400" width="52" height="110" rx="10" fill="#6E4627" ${o(6)}/><rect x="${x - 32}" y="1392" width="64" height="20" rx="8" fill="#16161A"/>`).join('');
  s += `<path d="M 96 1440 Q 160 1470 220 1450" fill="none" stroke="#D9B98A" stroke-width="10" stroke-linecap="round"/>`;
  // houten bord op palen
  s += [250, 830].map(x => `<rect x="${x - 12}" y="1016" width="24" height="200" fill="#6E4627" ${o(5)}/>`).join('');
  s += `<rect x="126" y="660" width="844" height="374" rx="14" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="14" fill="#2F5E86" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="4" fill="#FBF6EA" ${o(4)}/>`;
  s += [[152, 660], [928, 660], [152, 1010], [928, 1010]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#F4F1E6"/>`).join('');
  // reddingsboei aan het bord
  s += `<circle cx="1010" cy="900" r="52" fill="none" stroke="#D9432B" stroke-width="26"/><circle cx="1010" cy="900" r="52" fill="none" stroke="#FFFFFF" stroke-width="26" stroke-dasharray="20 62"/><circle cx="1010" cy="900" r="66" fill="none" ${o(4)}/><circle cx="1010" cy="900" r="38" fill="none" ${o(4)}/>`;
  return s;
}

// ================================================================== Waaromdorp (do 19 nov 2026)
// Nieuwe plekken voor de wereld van kanaal 1 (Andries do 19 nov 2026 ±20:16: "waaromdorp met museum en tijdreizen").
// Geen dorpsnaam in beeld: die kiest Andries eerst (en we zoeken na of hij nog niet bestaat).
const steen = (y0, kleur, voeg) => {
  let s = `<rect x="-60" y="${y0}" width="1200" height="${1980 - y0}" fill="${kleur}"/>`;
  for (let r = 0, y = y0 + 6; y < 1990; r++, y += 26 + r * 6) {
    const h = 22 + r * 6, w = 60 + r * 14;
    for (let x = -60 - (r % 2) * w / 2; x < 1140; x += w) s += `<rect x="${x + 4}" y="${y}" width="${w - 8}" height="${h - 4}" rx="${6 + r}" fill="${voeg}" opacity="0.35"/>`;
  }
  return s + `<path d="M -60 ${y0} L 1140 ${y0}" ${o()}/>`;
};

// ------------------------------------------------------------------ plein: het dorpsplein met de klokkentoren
function plein() {
  let s = `<defs><linearGradient id="avondlucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC9E6"/><stop offset="1" stop-color="#FCE3B0"/></linearGradient></defs>`;
  s += `<rect x="-60" y="-60" width="1200" height="1600" fill="url(#avondlucht)"/>`;
  s += [[180, 300, 1], [900, 380, 0.8]].map(([x, y, k]) => `<g fill="#FFFFFF" opacity="0.85"><ellipse cx="${x}" cy="${y}" rx="${90 * k}" ry="${28 * k}"/><ellipse cx="${x - 36 * k}" cy="${y - 20 * k}" rx="${44 * k}" ry="${26 * k}"/><ellipse cx="${x + 30 * k}" cy="${y - 24 * k}" rx="${52 * k}" ry="${30 * k}"/></g>`).join('');
  // klokkentoren in het midden, boven het bord uit
  s += `<rect x="420" y="250" width="240" height="1000" fill="#C98A5A" ${o()}/><rect x="420" y="250" width="40" height="1000" fill="#000" opacity="0.08"/>`;
  s += `<path d="M 400 254 L 540 110 L 680 254 Z" fill="#D9432B" ${o()}/><path d="M 540 110 L 540 64" ${o(6)}/><path d="M 540 70 L 590 84 L 540 98 Z" fill="#F2C230" ${o(4)}/>`;
  s += `<circle cx="540" cy="390" r="92" fill="#C9962E" ${o()}/><circle cx="540" cy="390" r="76" fill="#FFFDF7" ${o(5)}/>`;
  s += Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M ${540 + Math.sin(a) * 66} ${390 - Math.cos(a) * 66} L ${540 + Math.sin(a) * (i % 3 ? 58 : 50)} ${390 - Math.cos(a) * (i % 3 ? 58 : 50)}" stroke="${I}" stroke-width="${i % 3 ? 3 : 6}" stroke-linecap="round"/>`; }).join('');
  s += `<path d="M 540 390 L 540 336 M 540 390 L 578 404" stroke="${I}" stroke-width="9" stroke-linecap="round"/><circle cx="540" cy="390" r="8" fill="${I}"/>`;
  s += `<rect x="500" y="520" width="80" height="110" rx="40" fill="#3A2416" ${o(5)}/>`;
  // huizen links en rechts, met puntgevels
  const huis = (x, w, h, c, dak) => { let t = `<rect x="${x}" y="${1250 - h}" width="${w}" height="${h}" fill="${c}" ${o(6)}/>`;
    t += `<path d="M ${x - 10} ${1254 - h} L ${x + w / 2} ${1150 - h} L ${x + w + 10} ${1254 - h} Z" fill="${dak}" ${o(6)}/>`;
    for (let yy = 1250 - h + 40; yy < 1200; yy += 90) for (let xx = x + 24; xx < x + w - 50; xx += 64) t += `<rect x="${xx}" y="${yy}" width="36" height="48" rx="4" fill="#FFF3C4" ${o(4)}/><path d="M ${xx + 18} ${yy} L ${xx + 18} ${yy + 48}" stroke="${I}" stroke-width="3"/>`;
    return t; };
  s += huis(-60, 220, 520, '#9DB894', '#6E4627') + huis(160, 200, 420, '#E3B35C', '#A9311E') + huis(700, 200, 460, '#D98E6A', '#2F5E86') + huis(900, 240, 540, '#B7A6D6', '#6E4627');
  // straatlantaarns
  s += [90, 990].map(x => `<rect x="${x - 7}" y="1180" width="14" height="300" fill="${I}"/><rect x="${x - 26}" y="1130" width="52" height="60" rx="8" fill="#FFE7A8" ${o(5)}/><path d="M ${x - 32} 1130 L ${x} 1104 L ${x + 32} 1130 Z" fill="${I}"/>`).join('');
  // keien
  s += steen(1470, '#C9BFAF', '#8C8273');
  // mededelingenbord van het dorp
  s += [250, 830].map(x => `<rect x="${x - 12}" y="1016" width="24" height="200" fill="#6E4627" ${o(5)}/>`).join('');
  s += `<rect x="126" y="660" width="844" height="374" rx="14" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="14" fill="#6E4627" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="4" fill="#FBF6EA" ${o(4)}/>`;
  s += `<path d="M 100 650 L 540 600 L 980 650" fill="#A9311E" ${o(6)}/>`;
  return s;
}

// ------------------------------------------------------------------ museum: het Museum van Gewone Dingen
function museum() {
  let s = `<rect x="-60" y="-60" width="1200" height="1600" fill="#E9DFC9"/>`;
  s += `<rect x="-60" y="-60" width="1200" height="180" fill="#D8CCB1"/><path d="M -60 120 L 1140 120" ${o(6)}/>`;
  // zuilen
  const zuil = x => `<rect x="${x - 44}" y="150" width="88" height="1300" fill="#F4EFE4" ${o(6)}/>` + [-24, 0, 24].map(d => `<path d="M ${x + d} 180 L ${x + d} 1420" stroke="#D6CCB8" stroke-width="6"/>`).join('') +
    `<rect x="${x - 60}" y="126" width="120" height="40" rx="6" fill="#F4EFE4" ${o(6)}/><rect x="${x - 60}" y="1420" width="120" height="50" rx="6" fill="#F4EFE4" ${o(6)}/>`;
  s += zuil(40) + zuil(1040);
  // banier boven het bord
  s += `<rect x="300" y="250" width="480" height="96" rx="8" fill="#A9311E" ${o()}/><text x="540" y="315" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="46" fill="#FFFDF7" letter-spacing="8">MUSEUM</text>`;
  s += `<path d="M 300 346 L 330 380 L 360 346 M 720 346 L 750 380 L 780 346" fill="#A9311E" ${o(5)}/>`;
  // vitrines met voorwerpen
  const vitrine = (x, inhoud) => `<rect x="${x - 70}" y="1250" width="140" height="220" fill="#7A4B2A" ${o(6)}/><rect x="${x - 80}" y="1236" width="160" height="22" rx="4" fill="#5A3519" ${o(5)}/>` +
    `<rect x="${x - 66}" y="1060" width="132" height="176" fill="#CFE3EA" fill-opacity="0.45" ${o(6)}/>${inhoud}<path d="M ${x - 46} 1080 L ${x - 46} 1150" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.7"/>`;
  s += vitrine(190, `<path d="M 170 1236 Q 150 1180 172 1140 L 208 1140 Q 230 1180 210 1236 Z" fill="#2F5E86" ${o(5)}/><path d="M 172 1140 Q 190 1120 208 1140" fill="none" ${o(5)}/>`);
  s += vitrine(890, `<rect x="850" y="1170" width="80" height="60" rx="8" fill="#16161A"/><path d="M 846 1160 Q 890 1120 934 1160" fill="none" stroke="#16161A" stroke-width="14" stroke-linecap="round"/><circle cx="890" cy="1200" r="18" fill="#F4F1E6" ${o(4)}/>`);
  // fluwelen koord
  s += [330, 750].map(x => `<rect x="${x - 8}" y="1330" width="16" height="140" fill="#C9962E" ${o(5)}/><circle cx="${x}" cy="1326" r="16" fill="#C9962E" ${o(5)}/>`).join('') + `<path d="M 330 1340 Q 540 1420 750 1340" fill="none" stroke="#A9311E" stroke-width="16" stroke-linecap="round"/>`;
  // dambordvloer van marmer
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#F4EFE4"/>`;
  for (let r = 0; r < 6; r++) for (let c = -6; c < 7; c++) if ((r + c) % 2 === 0) {
    const y1 = 1470 + r * r * 14 + r * 40, y2 = 1470 + (r + 1) * (r + 1) * 14 + (r + 1) * 40, k1 = 1 + r * 0.45, k2 = 1 + (r + 1) * 0.45;
    s += `<path d="M ${540 + c * 90 * k1} ${y1} L ${540 + (c + 1) * 90 * k1} ${y1} L ${540 + (c + 1) * 90 * k2} ${y2} L ${540 + c * 90 * k2} ${y2} Z" fill="#3E4A5C" opacity="0.85"/>`;
  }
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // het bord: een groot schilderij in een gouden lijst
  s += `<rect x="126" y="660" width="844" height="374" rx="10" fill="#000" opacity="0.2"/>`;
  s += `<rect x="112" y="642" width="856" height="386" rx="10" fill="#C9962E" ${o()}/><rect x="124" y="654" width="832" height="362" rx="6" fill="none" stroke="#F2D27A" stroke-width="6"/>`;
  s += `<rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="4" fill="#FBF6EA" ${o(4)}/>`;
  s += `<rect x="470" y="1040" width="140" height="34" rx="4" fill="#F4EFE4" ${o(4)}/><path d="M 490 1057 L 590 1057" stroke="#A8A196" stroke-width="5"/>`;
  return s;
}

// ------------------------------------------------------------------ tijdmachine: de kamer achter de wijzerplaat van de klokkentoren
function tijdmachine() {
  let s = `<rect x="-60" y="-60" width="1200" height="1600" fill="#2E2240"/>`;
  s += `<circle cx="540" cy="500" r="620" fill="#4A3566" opacity="0.6"/>`;
  // tandwielen aan de muur
  const wiel = (x, y, r, t, kleur) => { let p = '';
    for (let i = 0; i < t; i++) { const a = i * 2 * Math.PI / t; p += `<rect x="${-r * 0.16}" y="${-r - r * 0.2}" width="${r * 0.32}" height="${r * 0.36}" rx="4" fill="${kleur}" ${o(5)} transform="translate(${x} ${y}) rotate(${a * 180 / Math.PI})"/>`; }
    return p + `<circle cx="${x}" cy="${y}" r="${r}" fill="${kleur}" ${o(6)}/><circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="#2E2240" ${o(5)}/><circle cx="${x}" cy="${y}" r="${r * 0.18}" fill="${kleur}" ${o(5)}/>`; };
  s += wiel(60, 300, 150, 14, '#C9962E') + wiel(1030, 420, 120, 12, '#B07A45') + wiel(200, 1250, 110, 10, '#B07A45') + wiel(930, 1180, 140, 14, '#C9962E');
  // koperen buizen
  s += `<path d="M -60 560 L 180 560 Q 220 560 220 600 L 220 640" fill="none" stroke="${I}" stroke-width="30"/><path d="M -60 560 L 180 560 Q 220 560 220 600 L 220 640" fill="none" stroke="#C97A3E" stroke-width="18"/>`;
  s += `<path d="M 1140 620 L 900 620 Q 860 620 860 660" fill="none" stroke="${I}" stroke-width="30"/><path d="M 1140 620 L 900 620 Q 860 620 860 660" fill="none" stroke="#C97A3E" stroke-width="18"/>`;
  // de wijzerplaat van de toren, van binnen gezien, met lichtstralen
  s += `<circle cx="540" cy="330" r="200" fill="#FCE3B0" opacity="0.18"/><circle cx="540" cy="330" r="150" fill="#3B2C52" ${o()}/>`;
  s += Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M ${540 + Math.sin(a) * 120} ${330 - Math.cos(a) * 120} L ${540 + Math.sin(a) * 140} ${330 - Math.cos(a) * 140}" stroke="#F2C230" stroke-width="8" stroke-linecap="round"/>`; }).join('');
  s += `<path d="M 540 330 L 540 220 M 540 330 L 470 380" stroke="#F2C230" stroke-width="12" stroke-linecap="round"/><circle cx="540" cy="330" r="14" fill="#F2C230" ${o(4)}/>`;
  // metalen vloer met klinknagels
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#6B6478"/>`;
  for (let x = -60; x < 1140; x += 200) s += `<path d="M ${x} 1470 L ${x - 120} 1990" stroke="#4E4858" stroke-width="5"/>`;
  for (const y of [1560, 1700, 1880]) { s += `<path d="M -60 ${y} L 1140 ${y}" stroke="#4E4858" stroke-width="5"/>`; for (let x = -40; x < 1140; x += 100) s += `<circle cx="${x}" cy="${y - 14}" r="5" fill="#8C8598"/>`; }
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // hendel
  s += `<rect x="1000" y="1380" width="90" height="90" rx="10" fill="#4E4858" ${o(6)}/><path d="M 1045 1400 L 1010 1290" stroke="${I}" stroke-width="18" stroke-linecap="round"/><path d="M 1045 1400 L 1010 1290" stroke="#C4BFB5" stroke-width="8" stroke-linecap="round"/><circle cx="1008" cy="1282" r="22" fill="#D9432B" ${o(5)}/>`;
  // het bord: een scherm met een koperen rand (bestemming en jaartal)
  s += `<rect x="126" y="660" width="844" height="374" rx="30" fill="#000" opacity="0.3"/>`;
  s += `<rect x="112" y="642" width="856" height="386" rx="30" fill="#C9962E" ${o()}/>` + [[140, 670], [940, 670], [140, 1000], [940, 1000]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#F2D27A" ${o(3)}/>`).join('');
  s += `<rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="16" fill="#1E2A2E" ${o(4)}/>`;
  s += Array.from({ length: 10 }, (_, i) => `<path d="M ${VLAK.x + 10} ${VLAK.y + 20 + i * 32} L ${VLAK.x + VLAK.w - 10} ${VLAK.y + 20 + i * 32}" stroke="#8FE3C9" stroke-width="2" opacity="0.08"/>`).join('');
  return s;
}

// ------------------------------------------------------------------ bureau: het recherchebureau (volwassener: gedempte kleuren, lamplicht)
// Andries do 19 nov 2026 ±20:35: "Rechercheurs (Recommended)". Het vlak is een prikbord met foto's en rode touwtjes.
function bureau() {
  let s = `<defs><radialGradient id="lamp" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stop-color="#F6D9A0" stop-opacity="0.35"/><stop offset="1" stop-color="#F6D9A0" stop-opacity="0"/></radialGradient></defs>`;
  s += `<rect x="-60" y="-60" width="1200" height="1600" fill="#2F4A4C"/>`;
  s += Array.from({ length: 14 }, (_, i) => `<rect x="${-60 + i * 90}" y="-60" width="44" height="1600" fill="#000" opacity="0.05"/>`).join('');
  // raam met jaloezieën en lichtstrepen
  s += `<rect x="640" y="140" width="380" height="420" fill="#1C2B33" ${o()}/>` + Array.from({ length: 12 }, (_, i) => `<rect x="650" y="${152 + i * 34}" width="360" height="16" fill="#D9C89A" opacity="0.85"/>`).join('');
  s += `<path d="M 640 560 L 300 1470 L 700 1470 L 1020 560 Z" fill="#F6D9A0" opacity="0.06"/>`;
  // dossierkasten links
  s += [0, 1].map(k => `<rect x="${-40 + k * 130}" y="1060" width="120" height="410" fill="#5D6B5E" ${o(6)}/>` + [1100, 1230, 1360].map(y => `<rect x="${-28 + k * 130}" y="${y}" width="96" height="110" rx="4" fill="#6E7D6F" ${o(4)}/><rect x="${2 + k * 130}" y="${y + 20}" width="36" height="12" rx="4" fill="#C9C4BA" ${o(3)}/>`).join('')).join('');
  // bureau met lamp rechts
  s += `<rect x="760" y="1250" width="380" height="40" fill="#5A3B26" ${o(6)}/><rect x="780" y="1290" width="30" height="180" fill="#4A3020" ${o(5)}/><rect x="1080" y="1290" width="30" height="180" fill="#4A3020" ${o(5)}/>`;
  s += `<path d="M 900 1250 L 900 1150 L 960 1100" fill="none" ${o(8)}/><path d="M 930 1080 L 1010 1060 L 1000 1130 Z" fill="#2F5E3A" ${o(5)}/><ellipse cx="960" cy="1250" rx="40" ry="10" fill="#16161A"/>`;
  s += `<rect x="820" y="1222" width="70" height="28" rx="3" fill="#D9B970" ${o(4)}/><rect x="1040" y="1210" width="34" height="40" rx="4" fill="#E9E4DA" ${o(4)}/>`;
  s += `<rect x="-60" y="-60" width="1200" height="1600" fill="url(#lamp)"/>`;
  // vloer: donker hout
  s += houtVloer('#5A3B26', '#432B1B');
  // prikbord (het vlak) met foto's, kaartjes en rode touwtjes
  s += `<rect x="126" y="660" width="844" height="374" rx="8" fill="#000" opacity="0.3"/>`;
  s += `<rect x="112" y="642" width="856" height="386" rx="8" fill="#6E4627" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="2" fill="#C8A577" ${o(4)}/>`;
  s += Array.from({ length: 40 }, (_, i) => `<circle cx="${VLAK.x + 20 + (i * 97) % (VLAK.w - 40)}" cy="${VLAK.y + 20 + (i * 61) % (VLAK.h - 40)}" r="2.5" fill="#A88457"/>`).join('');
  // kleine papiertjes in de hoeken, zodat het midden vrij blijft voor het onderwerp
  const kaartje = (x, y, r, c = '#F4EFE4') => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 34}" y="${y - 24}" width="68" height="48" fill="${c}" ${o(3)}/><path d="M ${x - 22} ${y - 6} L ${x + 22} ${y - 6} M ${x - 22} ${y + 6} L ${x + 10} ${y + 6}" stroke="#A8A196" stroke-width="3"/></g><circle cx="${x}" cy="${y - 20}" r="6" fill="#D9432B" ${o(2)}/>`;
  s += kaartje(190, 712, -6) + kaartje(890, 712, 5) + kaartje(196, 958, 4, '#E8D8B8') + kaartje(884, 956, -5, '#E8D8B8');
  s += `<path d="M 190 692 L 890 692 M 196 938 L 884 936" fill="none" stroke="#B3261E" stroke-width="3" opacity="0.8"/>`;
  s += `<rect x="440" y="1040" width="200" height="34" rx="4" fill="#E9E4DA" ${o(4)}/><text x="540" y="1064" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="20" fill="#16161A" letter-spacing="3">CASE FILE</text>`;
  return s;
}

// ------------------------------------------------------------------ boerderij: wei met schuur, silo, hek en hooibalen (YS54)
// Andries zo 29 nov 2026: "ik wil dat het momemnt dat het over het onderwerp gaat de  animatie naar een boederij gaat".
// Geen bord: het midden (het VLAK) is open land, zodat de tekeningen van de short in de wei zelf staan.
function boerderij() {
  let s = `<rect x="-60" y="-60" width="1200" height="1300" fill="#CFE9F5"/>`;
  s += [[260, 600, 1], [860, 640, 0.85], [560, 560, 0.6]].map(([x, y, k]) => `<g fill="#FFFFFF" opacity="0.92"><ellipse cx="${x}" cy="${y}" rx="${90 * k}" ry="${30 * k}"/><ellipse cx="${x - 40 * k}" cy="${y - 22 * k}" rx="${46 * k}" ry="${28 * k}"/><ellipse cx="${x + 30 * k}" cy="${y - 26 * k}" rx="${54 * k}" ry="${32 * k}"/></g>`).join('');
  // heuvels en akkers in de verte
  s += `<path d="M -60 1010 Q 200 930 460 990 Q 720 920 980 980 Q 1060 960 1140 975 L 1140 1480 L -60 1480 Z" fill="#9CCB7B" ${o(5)}/>`;
  s += `<path d="M -60 1110 Q 300 1060 620 1100 Q 900 1070 1140 1100 L 1140 1480 L -60 1480 Z" fill="#B7D46E" ${o(5)}/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M ${-40 + i * 140} 1480 Q ${10 + i * 140} 1290 ${80 + i * 132} 1108" fill="none" stroke="#A3C25E" stroke-width="6"/>`;
  // schuur links
  s += `<path d="M -60 1300 L -60 900 L 90 790 L 240 900 L 240 1300 Z" fill="#C2452F" ${o()}/>`;
  s += `<path d="M -60 900 L 90 790 L 240 900" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linejoin="round"/>`;
  s += `<rect x="20" y="1100" width="140" height="200" fill="#8E2E20" ${o(5)}/><path d="M 20 1100 L 160 1300 M 160 1100 L 20 1300" stroke="#FFFFFF" stroke-width="8"/><rect x="20" y="1100" width="140" height="200" fill="none" stroke="#FFFFFF" stroke-width="8"/>`;
  s += `<rect x="60" y="940" width="60" height="60" fill="#F7E3B0" ${o(5)}/><path d="M 90 940 L 90 1000 M 60 970 L 120 970" ${o(4)}/>`;
  // silo rechts
  s += `<rect x="930" y="820" width="130" height="480" fill="#D8DCE0" ${o()}/><path d="M 930 820 Q 995 740 1060 820" fill="#B9C3CC" ${o()}/>`;
  for (const y of [900, 990, 1080, 1170, 1260]) s += `<path d="M 930 ${y} L 1060 ${y}" stroke="#16161A" stroke-width="4" opacity="0.35"/>`;
  // koe in de verte
  s += `<g transform="translate(760 1150) scale(0.55)"><rect x="-90" y="-50" width="180" height="90" rx="40" fill="#FFFFFF" ${o(6)}/><path d="M -40 -40 C -20 -10 10 -30 0 10 C -30 20 -50 0 -40 -40 Z" fill="#16161A"/>`
    + `<rect x="-70" y="30" width="18" height="60" fill="#FFFFFF" ${o(5)}/><rect x="50" y="30" width="18" height="60" fill="#FFFFFF" ${o(5)}/><ellipse cx="110" cy="-50" rx="44" ry="38" fill="#FFFFFF" ${o(6)}/><ellipse cx="128" cy="-30" rx="26" ry="18" fill="#F2B8B0" ${o(4)}/></g>`;
  // hek
  s += [-20, 160, 340, 520, 700, 880, 1060].map(x => `<rect x="${x - 9}" y="1330" width="18" height="120" fill="#8A5A34" ${o(4)}/>`).join('');
  s += `<rect x="-60" y="1350" width="1200" height="16" fill="#A8743F" ${o(4)}/><rect x="-60" y="1400" width="1200" height="16" fill="#A8743F" ${o(4)}/>`;
  // voorgrond: erf met stro
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#C9A86A"/>`;
  for (let i = 0; i < 40; i++) { const x = (i * 197) % 1180 - 50, y = 1500 + (i * 83) % 470, r = (i * 37) % 180;
    s += `<path d="M ${x - 14} ${y} L ${x + 14} ${y}" stroke="#E5C98A" stroke-width="5" stroke-linecap="round" transform="rotate(${r} ${x} ${y})"/>`; }
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // hooibalen op het erf
  for (const [x, y, k] of [[110, 1460, 1], [990, 1450, 0.9]]) s += `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-80" y="-60" width="160" height="110" rx="16" fill="#E2C46E" ${o(6)}/><path d="M -40 -60 L -40 50 M 40 -60 L 40 50" stroke="#9C6B2E" stroke-width="7"/></g>`;
  return s;
}

// ------------------------------------------------------------------ winter: besneeuwd park met dennen, bankje en lantaarn (YS55)
// Zelfde idee als boerderij: geen bord, open ruimte in het midden voor de tekeningen van de short.
function winter() {
  let s = `<rect x="-60" y="-60" width="1200" height="1300" fill="#DCE7F0"/>`;
  s += [[240, 600, 1], [870, 640, 0.8]].map(([x, y, k]) => `<g fill="#F4F7FA" opacity="0.95"><ellipse cx="${x}" cy="${y}" rx="${100 * k}" ry="${34 * k}"/><ellipse cx="${x - 44 * k}" cy="${y - 24 * k}" rx="${52 * k}" ry="${30 * k}"/><ellipse cx="${x + 34 * k}" cy="${y - 28 * k}" rx="${60 * k}" ry="${34 * k}"/></g>`).join('');
  // besneeuwde heuvels in de verte
  s += `<path d="M -60 1040 Q 220 960 480 1020 Q 760 950 1140 1010 L 1140 1480 L -60 1480 Z" fill="#EEF3F7" ${o(5)}/>`;
  s += `<path d="M -60 1150 Q 320 1100 640 1140 Q 900 1110 1140 1140 L 1140 1480 L -60 1480 Z" fill="#F7FAFC" ${o(5)}/>`;
  // dennen met sneeuw
  const den = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-12" y="0" width="24" height="60" fill="#6E4627" ${o(5)}/>`
    + [[-110, 0, 110, 0, 0, -120], [-90, -80, 90, -80, 0, -200], [-66, -160, 66, -160, 0, -270]].map(([a, b, c, d, e, f]) => `<path d="M ${a} ${b} L ${c} ${d} L ${e} ${f} Z" fill="#2F6B4A" ${o(6)}/><path d="M ${a + 20} ${b - 6} Q ${e} ${b - 30} ${c - 20} ${d - 6} L ${e} ${f + 30} Z" fill="#FFFFFF" opacity="0.85"/>`).join('') + `</g>`;
  s += den(40, 1240, 1.15) + den(1030, 1220, 1.05) + den(170, 1180, 0.7) + den(910, 1170, 0.65);
  // lantaarn rechts, bankje links
  s += `<rect x="954" y="980" width="16" height="320" fill="#2B2F36" ${o(4)}/><path d="M 936 980 L 988 980 L 978 930 L 946 930 Z" fill="#F2D27A" ${o(5)}/><path d="M 940 930 L 962 906 L 984 930 Z" fill="#2B2F36" ${o(4)}/>`;
  s += `<rect x="40" y="1300" width="200" height="22" rx="6" fill="#8A5A34" ${o(5)}/><rect x="40" y="1262" width="200" height="22" rx="6" fill="#8A5A34" ${o(5)}/><path d="M 60 1322 L 60 1360 M 220 1322 L 220 1360" ${o(8)}/><path d="M 40 1262 Q 140 1246 240 1262" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>`;
  // voorgrond: sneeuw
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#F4F7FA"/>`;
  for (let i = 0; i < 24; i++) { const x = (i * 211) % 1180 - 50, y = 1520 + (i * 97) % 440; s += `<ellipse cx="${x}" cy="${y}" rx="${30 + (i % 3) * 14}" ry="6" fill="#DCE6EE"/>`; }
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // vallende sneeuw (stil in het decor)
  for (let i = 0; i < 46; i++) { const x = (i * 157) % 1180 - 50, y = (i * 211) % 1400 - 40; s += `<circle cx="${x}" cy="${y}" r="${4 + (i % 3) * 2}" fill="#FFFFFF" opacity="0.9"/>`; }
  return s;
}

// ------------------------------------------------------------------ bakkerij: middeleeuwse bakkerij met oven, broodplanken en meelzakken (YS56)
// Zelfde idee als boerderij en winter: geen bord, open muur in het midden voor de tekeningen van de short.
function bakkerij() {
  let s = `<rect x="-60" y="-60" width="1200" height="1540" fill="#EAD5AC"/>`;
  for (let i = 0; i < 30; i++) { const x = (i * 173) % 1180 - 50, y = (i * 271) % 1300; s += `<ellipse cx="${x}" cy="${y}" rx="${26 + (i % 4) * 10}" ry="${10 + (i % 3) * 4}" fill="#DFC796" opacity="0.6"/>`; }
  // vakwerk: balken langs de randen en bovenaan, het midden blijft vrij
  s += `<rect x="-60" y="460" width="1200" height="34" fill="#6E4627" ${o(6)}/>`;
  s += [-20, 1100].map(x => `<rect x="${x - 20}" y="-60" width="40" height="1540" fill="#6E4627" ${o(6)}/>`).join('');
  s += `<path d="M -20 494 L 200 280 M 1100 494 L 880 280" stroke="#6E4627" stroke-width="34" stroke-linecap="square"/><path d="M -20 494 L 200 280 M 1100 494 L 880 280" stroke="${I}" stroke-width="6" stroke-opacity="0.5"/>`;
  s += `<rect x="-60" y="240" width="1200" height="40" fill="#6E4627" ${o(6)}/>`;
  // hangende bundels droge kruiden en een rij pannen aan de bovenste balk
  s += [300, 420, 660, 780].map((x, i) => `<path d="M ${x} 280 L ${x} 340" ${o(4)}/>` + (i % 2 ? `<circle cx="${x}" cy="372" r="34" fill="#9A9A9A" ${o(5)}/><circle cx="${x}" cy="372" r="22" fill="#B9B9B9"/><path d="M ${x} 338 L ${x} 346" ${o(5)}/>` : `<path d="M ${x - 24} 340 L ${x + 24} 340 L ${x + 10} 410 L ${x - 10} 410 Z" fill="#7FA35A" ${o(5)}/>`)).join('');
  // broodoven links: bakstenen koepel met gloeiende opening
  s += `<path d="M -60 1470 L -60 980 Q 120 820 300 980 L 300 1470 Z" fill="#B8573A" ${o()}/>`;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) { const y = 1000 + r * 52, x = -50 + c * 62 + (r % 2) * 31; if (y > 1440) continue; s += `<rect x="${x}" y="${y}" width="54" height="22" rx="4" fill="#A34A30" opacity="0.7"/>`; }
  s += `<path d="M 40 1470 L 40 1250 Q 120 1170 200 1250 L 200 1470 Z" fill="#2A160E" ${o(6)}/><path d="M 60 1470 Q 80 1360 120 1400 Q 150 1330 180 1470 Z" fill="#F29A3E"/><path d="M 90 1470 Q 110 1410 130 1430 Q 145 1400 160 1470 Z" fill="#FFD45C"/>`;
  s += `<path d="M 230 1470 L 360 1060" stroke="${I}" stroke-width="22" stroke-linecap="round"/><path d="M 230 1470 L 360 1060" stroke="#B07A45" stroke-width="12" stroke-linecap="round"/><ellipse cx="370" cy="1020" rx="40" ry="56" fill="#C99A62" ${o(6)} transform="rotate(18 370 1020)"/>`;
  // broodplanken rechts
  const brood = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="46" ry="28" fill="#C98A3E" ${o(5)}/><path d="M -24 -10 Q -14 -20 -4 -10 M 0 -12 Q 10 -22 20 -12" fill="none" stroke="#8A5A24" stroke-width="5" stroke-linecap="round"/><path d="M -30 -14 Q -20 -24 -6 -24" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-opacity="0.5"/></g>`;
  for (const y of [900, 1080, 1260]) { s += `<rect x="830" y="${y}" width="320" height="22" fill="#8A5A34" ${o(5)}/>`; for (let i = 0; i < 3; i++) s += brood(880 + i * 96, y - 26, 0.9); }
  s += `<rect x="840" y="900" width="18" height="380" fill="#6E4627" ${o(4)}/>`;
  // meelzakken
  s += [[930, 1400], [1040, 1410]].map(([x, y]) => `<path d="M ${x - 60} ${y + 70} Q ${x - 70} ${y - 30} ${x - 30} ${y - 60} L ${x + 30} ${y - 60} Q ${x + 70} ${y - 30} ${x + 60} ${y + 70} Z" fill="#EFE6D2" ${o(6)}/><path d="M ${x - 30} ${y - 60} Q ${x} ${y - 80} ${x + 30} ${y - 60}" fill="none" ${o(6)}/>`).join('');
  // vloer: grote stenen tegels
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#C9B79A"/>`;
  for (let r = 0; r < 5; r++) { const y = 1470 + r * r * 16 + r * 50; s += `<path d="M -60 ${y} L 1140 ${y}" stroke="#A8957A" stroke-width="5"/>`; }
  for (let i = -6; i <= 6; i++) s += `<path d="M ${540 + i * 110} 1470 L ${540 + i * 300} 1990" stroke="#A8957A" stroke-width="5"/>`;
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // meelstof in de lucht
  for (let i = 0; i < 26; i++) { const x = (i * 149) % 1180 - 50, y = 560 + (i * 113) % 880; s += `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="#FFFFFF" opacity="0.7"/>`; }
  return s;
}

// ------------------------------------------------------------------ markt: middeleeuws marktplein met vakwerkhuizen en kramen (YS56)
function markt() {
  let s = `<rect x="-60" y="-60" width="1200" height="1540" fill="#BFE0EF"/>`;
  s += [[220, 520, 1], [880, 470, 0.8]].map(([x, y, k]) => `<g fill="#FFFFFF" opacity="0.9"><ellipse cx="${x}" cy="${y}" rx="${90 * k}" ry="${28 * k}"/><ellipse cx="${x - 36 * k}" cy="${y - 20 * k}" rx="${44 * k}" ry="${26 * k}"/><ellipse cx="${x + 30 * k}" cy="${y - 24 * k}" rx="${52 * k}" ry="${30 * k}"/></g>`).join('');
  // plein in de verte (de huizen staan erop)
  s += `<rect x="-60" y="1230" width="1200" height="250" fill="#D8CFC0"/><path d="M -60 1230 L 1140 1230" ${o(5)}/>`;
  for (let i = 0; i < 18; i++) s += `<ellipse cx="${(i * 131) % 1180 - 50}" cy="${1260 + (i * 47) % 190}" rx="22" ry="7" fill="#B9AF9F" opacity="0.6"/>`;
  // vakwerkhuizen links en rechts
  const huis = (x, w, h, c, dak) => { const top = 1300 - h; let t = `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}" ${o(6)}/>`;
    t += `<path d="M ${x - 14} ${top + 4} L ${x + w / 2} ${top - 120} L ${x + w + 14} ${top + 4} Z" fill="${dak}" ${o(6)}/>`;
    t += [x + 10, x + w - 10].map(xx => `<path d="M ${xx} ${top} L ${xx} 1300" stroke="#5A3519" stroke-width="12"/>`).join('') + `<path d="M ${x} ${top + h / 2} L ${x + w} ${top + h / 2}" stroke="#5A3519" stroke-width="12"/>`;
    t += `<path d="M ${x + 10} ${top} L ${x + w - 10} ${top + h / 2} M ${x + w - 10} ${top} L ${x + 10} ${top + h / 2}" stroke="#5A3519" stroke-width="8"/>`;
    for (let yy = top + h / 2 + 30; yy < 1240; yy += 100) t += `<rect x="${x + w / 2 - 26}" y="${yy}" width="52" height="64" rx="4" fill="#FFF3C4" ${o(4)}/><path d="M ${x + w / 2} ${yy} L ${x + w / 2} ${yy + 64}" stroke="${I}" stroke-width="3"/>`;
    return t; };
  s += huis(-60, 210, 600, '#F1E4C6', '#A9311E') + huis(150, 170, 480, '#E8D3A6', '#6E4627') + huis(760, 170, 500, '#EDDDB8', '#2F5E86') + huis(930, 210, 620, '#F1E4C6', '#A9311E');
  // marktkramen met gestreepte luifels
  const kraam = (x, k1, k2) => { let t = `<rect x="${x - 6}" y="1180" width="12" height="290" fill="#6E4627" ${o(4)}/><rect x="${x + 194}" y="1180" width="12" height="290" fill="#6E4627" ${o(4)}/>`;
    for (let i = 0; i < 5; i++) t += `<path d="M ${x - 20 + i * 48} 1180 L ${x + 28 + i * 48} 1180 L ${x + 28 + i * 48} 1240 Q ${x + 4 + i * 48} 1262 ${x - 20 + i * 48} 1240 Z" fill="${i % 2 ? k1 : k2}" ${o(4)}/>`;
    t += `<rect x="${x - 10}" y="1370" width="220" height="30" fill="#8A5A34" ${o(5)}/>`;
    return t; };
  s += kraam(30, '#D9432B', '#FBF6EA') + kraam(850, '#2F7D5B', '#FBF6EA');
  s += [[60, 1350, '#E8962E'], [110, 1352, '#D9432B'], [160, 1350, '#F2C230'], [880, 1352, '#7FA35A'], [930, 1350, '#C98A3E'], [980, 1352, '#7FA35A']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}" ${o(4)}/>`).join('');
  // waterput in de verte
  s += `<rect x="490" y="1180" width="100" height="80" fill="#9A9A9A" ${o(5)}/><path d="M 480 1180 L 600 1180 L 540 1110 Z" fill="#6E4627" ${o(5)}/><path d="M 500 1180 L 500 1140 M 580 1180 L 580 1140" ${o(5)}/>`;
  s += steen(1470, '#C9BFAF', '#8C8273');
  return s;
}

// ------------------------------------------------------------------ nacht: heuvels onder een sterrenhemel (YS57, de maan)
// Geen maan in het decor zelf: die tekent de short. Het midden blijft open hemel.
function nacht() {
  let s = `<defs><linearGradient id="nachtlucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141B36"/><stop offset="0.7" stop-color="#2E3B6B"/><stop offset="1" stop-color="#4A5A8C"/></linearGradient></defs>`;
  s += `<rect x="-60" y="-60" width="1200" height="1540" fill="url(#nachtlucht)"/>`;
  for (let i = 0; i < 80; i++) { const x = (i * 397 + i * i * 13) % 1180 - 50, y = (i * 563 + i * i * 29) % 1150 - 40, r = 2 + (i % 4);
    s += i % 9 === 0 ? `<path d="M ${x} ${y - 9} Q ${x + 1} ${y - 1} ${x + 9} ${y} Q ${x + 1} ${y + 1} ${x} ${y + 9} Q ${x - 1} ${y + 1} ${x - 9} ${y} Q ${x - 1} ${y - 1} ${x} ${y - 9} Z" fill="#FFF3C4"/>` : `<circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="#FFFFFF" opacity="${(0.5 + (i % 3) * 0.2).toFixed(2)}"/>`; }
  // heuvels in de verte, met huisjes en lichtjes
  s += `<path d="M -60 1230 Q 120 1150 300 1210 Q 480 1130 700 1200 Q 900 1140 1140 1190 L 1140 1480 L -60 1480 Z" fill="#26325A" ${o(5)}/>`;
  const huisje = (x, y) => `<rect x="${x - 26}" y="${y - 40}" width="52" height="40" fill="#1C2440" ${o(4)}/><path d="M ${x - 32} ${y - 38} L ${x} ${y - 64} L ${x + 32} ${y - 38} Z" fill="#1C2440" ${o(4)}/><rect x="${x - 8}" y="${y - 30}" width="16" height="16" fill="#FFD45C"/>`;
  s += huisje(120, 1196) + huisje(200, 1206) + huisje(880, 1170);
  s += `<path d="M -60 1330 Q 260 1270 560 1320 Q 860 1270 1140 1310 L 1140 1480 L -60 1480 Z" fill="#1E2A4A" ${o(5)}/>`;
  // boom rechts
  s += `<rect x="1000" y="1150" width="26" height="190" fill="#1A1E2E" ${o(4)}/>` + `<circle cx="1013" cy="1120" r="80" fill="#1F3A35" ${o(5)}/><circle cx="960" cy="1160" r="56" fill="#1F3A35" ${o(5)}/><circle cx="1066" cy="1166" r="56" fill="#1F3A35" ${o(5)}/>`;
  // voorgrond: donker gras
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#22382F"/>`;
  for (let i = 0; i < 30; i++) { const x = (i * 199) % 1180 - 50, y = 1500 + (i * 89) % 460; s += `<path d="M ${x} ${y} l 6 -18 l 6 18 M ${x + 14} ${y} l 5 -14 l 5 14" fill="none" stroke="#2F4C3E" stroke-width="5" stroke-linecap="round"/>`; }
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  return s;
}

// ------------------------------------------------------------------ savanne: warme lucht, lage zon, acacia's en goudgeel gras (YS58)
// Zelfde idee als boerderij: geen bord, open ruimte in het midden voor de tekeningen van de short; bomen aan de randen.
function savanne() {
  let s = `<defs><linearGradient id="savlucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD3E6"/><stop offset="0.55" stop-color="#F6E2B0"/><stop offset="1" stop-color="#F4C77E"/></linearGradient></defs>`;
  s += `<rect x="-60" y="-60" width="1200" height="1540" fill="url(#savlucht)"/>`;
  // lage zon en een paar wolkjes
  s += `<circle cx="800" cy="930" r="120" fill="#FBE3A0" opacity="0.6"/><circle cx="800" cy="930" r="86" fill="#F7C863" ${o(5)}/>`;
  s += [[230, 640, 0.9], [900, 600, 0.7]].map(([x, y, k]) => `<g fill="#FFFFFF" opacity="0.85"><ellipse cx="${x}" cy="${y}" rx="${90 * k}" ry="${26 * k}"/><ellipse cx="${x + 34 * k}" cy="${y - 20 * k}" rx="${50 * k}" ry="${26 * k}"/></g>`).join('');
  // vogeltjes
  s += [[420, 700], [460, 680], [640, 720]].map(([x, y]) => `<path d="M ${x - 14} ${y} Q ${x - 7} ${y - 8} ${x} ${y} Q ${x + 7} ${y - 8} ${x + 14} ${y}" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`).join('');
  // tafelberg en heuvels in de verte
  s += `<path d="M -60 1040 L 120 1040 Q 160 960 220 955 L 420 955 Q 470 960 500 1030 Q 700 1010 1140 1030 L 1140 1480 L -60 1480 Z" fill="#C98F52" ${o(5)}/>`;
  s += `<path d="M -60 1100 Q 260 1060 560 1095 Q 860 1065 1140 1090 L 1140 1480 L -60 1480 Z" fill="#E0B460" ${o(5)}/>`;
  for (let i = 0; i < 26; i++) { const x = (i * 173) % 1180 - 50, y = 1130 + (i * 61) % 300;
    s += `<path d="M ${x - 10} ${y} L ${x - 4} ${y - 22} M ${x} ${y} L ${x + 2} ${y - 28} M ${x + 10} ${y} L ${x + 8} ${y - 20}" stroke="#C79A42" stroke-width="5" stroke-linecap="round"/>`; }
  // acacia: platte kroon op een vertakte stam
  const tak = 'M -10 0 L -14 -150 Q -70 -210 -110 -230 M -10 -120 Q 40 -190 100 -225 M -12 -150 Q -10 -210 0 -240';
  const acacia = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">`
    + `<path d="${tak}" fill="none" stroke="${I}" stroke-width="30" stroke-linecap="round"/><path d="${tak}" fill="none" stroke="#6E4A2C" stroke-width="18" stroke-linecap="round"/>`
    + `<path d="M -230 -236 Q -200 -300 -90 -300 Q -40 -330 40 -306 Q 160 -316 220 -262 Q 240 -230 200 -224 L -200 -220 Q -250 -220 -230 -236 Z" fill="#6F8A3A" ${o(7)}/>`
    + `<path d="M -180 -250 Q -120 -282 -40 -276 Q 60 -292 160 -262" fill="none" stroke="#8FAA4E" stroke-width="10" stroke-linecap="round"/></g>`;
  s += acacia(90, 1180, 0.95) + acacia(1010, 1120, 0.7);
  // voorgrond: goudgeel gras
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#D9A848"/><path d="M -60 1470 L 1140 1470" ${o()}/>`;
  for (let i = 0; i < 36; i++) { const x = (i * 211) % 1180 - 50, y = 1520 + (i * 89) % 440;
    s += `<path d="M ${x - 12} ${y} Q ${x - 10} ${y - 26} ${x - 18} ${y - 40} M ${x} ${y} Q ${x + 2} ${y - 30} ${x + 4} ${y - 48} M ${x + 12} ${y} Q ${x + 14} ${y - 24} ${x + 22} ${y - 36}" fill="none" stroke="#B8862E" stroke-width="6" stroke-linecap="round"/>`; }
  return s;
}

// ------------------------------------------------------------------ badkamer: tegelwand, spiegel als vlak, bad met schuim (YS61)
function badkamer() {
  let s = `<rect x="-60" y="-60" width="1200" height="1530" fill="#DCEFF0"/>`;
  for (let x = -60; x < 1140; x += 96) s += `<path d="M ${x} -60 L ${x} 1470" stroke="#B9DADD" stroke-width="5"/>`;
  for (let y = -60; y < 1470; y += 96) s += `<path d="M -60 ${y} L 1140 ${y}" stroke="#B9DADD" stroke-width="5"/>`;
  s += `<rect x="-60" y="1100" width="1200" height="40" fill="#4E9AA6" ${o(5)}/>`;
  // tegelvloer
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#F4F1E6"/>`;
  for (let r = 0; r < 6; r++) for (let c = -6; c < 7; c++) if ((r + c) % 2 === 0) {
    const y1 = 1470 + r * r * 14 + r * 40, y2 = 1470 + (r + 1) * (r + 1) * 14 + (r + 1) * 40, k1 = 1 + r * 0.45, k2 = 1 + (r + 1) * 0.45;
    s += `<path d="M ${540 + c * 90 * k1} ${y1} L ${540 + (c + 1) * 90 * k1} ${y1} L ${540 + (c + 1) * 90 * k2} ${y2} L ${540 + c * 90 * k2} ${y2} Z" fill="#7FC1CB" opacity="0.8"/>`;
  }
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  // spiegel (het vlak) met een lamp erboven
  s += `<rect x="126" y="660" width="844" height="374" rx="30" fill="#000" opacity="0.18"/>`;
  s += `<rect x="112" y="642" width="856" height="386" rx="30" fill="#F4F1E6" ${o()}/>`;
  s += `<rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="18" fill="#EAF6F8" ${o(4)}/>`;
  s += `<path d="M 200 700 L 260 640 M 230 760 L 330 660" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.8"/>`;
  s += `<rect x="400" y="590" width="280" height="34" rx="17" fill="#F2D27A" ${o(5)}/>`;
  // bad links, met schuim en een eendje op de rand
  s += `<path d="M -60 1250 L 430 1250 Q 430 1440 300 1450 L -60 1450 Z" fill="#FFFFFF" ${o()}/>`;
  s += `<rect x="-60" y="1228" width="510" height="34" rx="17" fill="#FFFFFF" ${o()}/>`;
  s += [[60, 1210, 52], [150, 1196, 44], [240, 1212, 40], [320, 1204, 34], [0, 1218, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F7FBFC" ${o(5)}/>`).join('');
  s += `<path d="M 300 1450 L 290 1490 M 120 1450 L 110 1490" ${o(10)}/>`;
  s += `<ellipse cx="390" cy="1206" rx="34" ry="24" fill="#F2C230" ${o(5)}/><circle cx="404" cy="1172" r="18" fill="#F2C230" ${o(5)}/><path d="M 418 1172 L 438 1178 L 418 1184 Z" fill="#E8962E" ${o(3)}/><circle cx="406" cy="1166" r="3.5" fill="${I}"/>`;
  // handdoekstang rechts
  s += `<path d="M 860 1170 L 1060 1170" ${o(12)}/><path d="M 900 1170 L 900 1330 Q 960 1344 1020 1330 L 1020 1170 Z" fill="#E8573F" ${o(6)}/>`;
  s += `<path d="M 900 1300 Q 960 1314 1020 1300" fill="none" stroke="#FFFFFF" stroke-width="10"/>`;
  return s;
}

// ------------------------------------------------------------------ kerst: gedeelde onderdelen (kerstweek 20–26 dec; besluit Andries zo 6 dec 2026 ±00:13)
const KLEUR_BAL = ['#D9432B', '#F2C230', '#4E8FB8', '#F4F1E6', '#7A5CC9'];
// slinger van dennengroen met besjes en lampjes langs de bovenrand van een bord (x1..x2 op hoogte y)
const slinger = (x1, x2, y) => { let s = ''; const n = Math.round((x2 - x1) / 70);
  for (let i = 0; i < n; i++) { const a = x1 + i * (x2 - x1) / n, b = a + (x2 - x1) / n, m = (a + b) / 2;
    s += `<path d="M ${a} ${y} Q ${m} ${y + 38} ${b} ${y}" fill="none" stroke="${I}" stroke-width="30" stroke-linecap="round"/><path d="M ${a} ${y} Q ${m} ${y + 38} ${b} ${y}" fill="none" stroke="#2F6B4A" stroke-width="20" stroke-linecap="round"/>`;
    s += `<circle cx="${m}" cy="${y + 19}" r="9" fill="${KLEUR_BAL[i % KLEUR_BAL.length]}" ${o(4)}/>`; }
  for (let i = 0; i <= n; i++) { const a = x1 + i * (x2 - x1) / n; s += `<circle cx="${a}" cy="${y}" r="15" fill="#D9432B" ${o(4)}/><circle cx="${a - 4}" cy="${y - 4}" r="4" fill="#FFFFFF" opacity="0.7"/>`; }
  return s; };
// kerstboom met ballen, lampjes, ster en cadeaus (punt op x, y; k = schaal)
const kerstboom = (x, y, k, lampjes = true) => { let s = `<g transform="translate(${x} ${y}) scale(${k})">`;
  s += `<rect x="-26" y="640" width="52" height="70" fill="#6E4627" ${o(6)}/>`;
  const lagen = [[0, 230, 150], [150, 440, 210], [330, 650, 270]];
  for (const [top, voet, br] of lagen) s += `<path d="M 0 ${top} L ${br} ${voet} Q 0 ${voet + 34} ${-br} ${voet} Z" fill="#2F6B4A" ${o(7)}/><path d="M ${-br * 0.55} ${voet - 20} Q 0 ${voet + 8} ${br * 0.55} ${voet - 20}" fill="none" stroke="#3F8A5E" stroke-width="12" stroke-linecap="round"/>`;
  const ballen = [[-50, 190], [60, 200], [-110, 380], [20, 360], [120, 400], [-170, 590], [-60, 560], [70, 600], [180, 590]];
  ballen.forEach(([bx, by], i) => { s += `<circle cx="${bx}" cy="${by}" r="20" fill="${KLEUR_BAL[i % KLEUR_BAL.length]}" ${o(5)}/><circle cx="${bx - 6}" cy="${by - 6}" r="5" fill="#FFFFFF" opacity="0.7"/>`; });
  if (lampjes) [[-20, 120], [30, 260], [-80, 290], [90, 300], [-150, 480], [-10, 470], [150, 500], [-220, 630], [230, 640], [0, 640]].forEach(([lx, ly]) => { s += `<circle cx="${lx}" cy="${ly}" r="14" fill="#FFE27A" opacity="0.45"/><circle cx="${lx}" cy="${ly}" r="7" fill="#FFF3C4"/>`; });
  const ster = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 22 : 54; return `${(Math.cos(a) * r).toFixed(1)} ${(-10 + Math.sin(a) * r).toFixed(1)}`; });
  s += `<path d="M ${ster.join(' L ')} Z" fill="#F2C230" ${o(6)}/>`;
  return s + `</g>`; };
const cadeau = (x, y, w, h, kleur, lint) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${kleur}" ${o(6)}/><path d="M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h * 0.42} L ${x + w} ${y + h * 0.42}" stroke="${lint}" stroke-width="12"/><path d="M ${x + w / 2} ${y} Q ${x + w / 2 - 34} ${y - 34} ${x + w / 2 - 6} ${y - 4} Q ${x + w / 2 + 34} ${y - 34} ${x + w / 2 + 6} ${y - 4}" fill="${lint}" ${o(4)}/>`;
const krans = (x, y, r) => { let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${I}" stroke-width="${r * 0.62}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2F6B4A" stroke-width="${r * 0.46}"/>`;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${(r * 0.12).toFixed(1)}" fill="#D9432B" ${o(3)}/>`; }
  return s + `<path d="M ${x - r * 0.4} ${y + r * 1.05} L ${x} ${y + r * 0.8} L ${x + r * 0.4} ${y + r * 1.05} L ${x + r * 0.25} ${y + r * 0.7} L ${x - r * 0.25} ${y + r * 0.7} Z" fill="#D9432B" ${o(4)}/>`; };
// lampjessnoer tussen twee punten, doorhangend
const snoer = (x1, y1, x2, y2, zak, n) => { let s = `<path d="M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + zak * 2} ${x2} ${y2}" fill="none" stroke="${I}" stroke-width="4"/>`;
  for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) * (1 - t) * x1 + 2 * t * (1 - t) * (x1 + x2) / 2 + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * t * (1 - t) * ((y1 + y2) / 2 + zak * 2) + t * t * y2;
    s += `<circle cx="${x.toFixed(1)}" cy="${(y + 10).toFixed(1)}" r="16" fill="${KLEUR_BAL[i % 3 === 0 ? 2 : i % 3 === 1 ? 0 : 1]}" opacity="0.35"/><ellipse cx="${x.toFixed(1)}" cy="${(y + 10).toFixed(1)}" rx="7" ry="10" fill="${KLEUR_BAL[i % 3 === 0 ? 2 : i % 3 === 1 ? 0 : 1]}" ${o(3)}/>`; }
  return s; };

// ------------------------------------------------------------------ kerstkamer: woonkamer met kerstboom, open haard met kousen en een schilderij als vlak
function kerstkamer() {
  let s = `<rect x="-60" y="-60" width="1200" height="1530" fill="#F1E2C4"/>`;
  for (let x = -60; x < 1140; x += 80) s += `<rect x="${x}" y="-60" width="34" height="1530" fill="#EAD7B2"/>`;
  s += `<rect x="-60" y="1180" width="1200" height="290" fill="#A8362A"/><path d="M -60 1180 L 1140 1180" ${o(6)}/><rect x="-60" y="1172" width="1200" height="18" fill="#7E261D" ${o(4)}/>`;
  for (let x = -20; x < 1140; x += 150) s += `<rect x="${x}" y="1220" width="110" height="210" rx="8" fill="none" stroke="#8C2A20" stroke-width="6"/>`;
  s += houtVloer('#B97A45', '#9E6535');
  s += `<ellipse cx="540" cy="1660" rx="500" ry="130" fill="#B83A2E" ${o(6)}/><ellipse cx="540" cy="1660" rx="430" ry="100" fill="none" stroke="#F4EEDF" stroke-width="8" stroke-dasharray="26 22"/>`;
  // open haard onder het vlak, met vuur en kousen aan de schoorsteenmantel
  s += `<rect x="330" y="1120" width="420" height="350" fill="#C46A4A" ${o()}/>`;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) s += `<rect x="${336 + c * 70 + (r % 2) * 35}" y="${1128 + r * 48}" width="62" height="40" rx="4" fill="#B65C3E" opacity="0.8"/>`;
  s += `<path d="M 420 1470 L 420 1330 Q 540 1240 660 1330 L 660 1470 Z" fill="#2B1C17" ${o(6)}/>`;
  s += `<path d="M 470 1460 Q 450 1400 490 1360 Q 500 1400 515 1390 Q 520 1330 545 1300 Q 560 1360 580 1370 Q 590 1340 600 1330 Q 630 1400 610 1460 Z" fill="#F08A2C" ${o(5)}/><path d="M 505 1460 Q 500 1420 525 1395 Q 540 1420 550 1410 Q 565 1430 575 1460 Z" fill="#F7D046"/>`;
  s += `<rect x="455" y="1450" width="170" height="20" rx="8" fill="#6E4627" ${o(4)}/>`;
  s += `<rect x="300" y="1094" width="480" height="34" rx="6" fill="#7E4A2A" ${o(6)}/>`;
  const kous = (x, kleur) => `<path d="M ${x - 26} 1128 L ${x + 26} 1128 L ${x + 26} 1210 Q ${x + 30} 1246 ${x - 4} 1250 L ${x - 50} 1252 Q ${x - 76} 1250 ${x - 70} 1226 Q ${x - 62} 1206 ${x - 26} 1204 Z" fill="${kleur}" ${o(6)}/><rect x="${x - 32}" y="1124" width="64" height="30" rx="8" fill="#F4F1E6" ${o(5)}/>`;
  s += kous(405, '#D9432B') + kous(555, '#2F7D5B') + kous(705, '#D9432B');
  // het vlak: een schilderij in een houten lijst met een slinger erover
  s += `<rect x="126" y="660" width="844" height="374" rx="16" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="16" fill="#8A5A34" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="6" fill="#FBF6EA" ${o(4)}/>`;
  s += slinger(130, 950, 646);
  // kerstboom links, met cadeaus
  s += kerstboom(-5, 770, 0.95);
  s += cadeau(-40, 1400, 120, 80, '#4E8FB8', '#F2C230') + cadeau(90, 1420, 90, 60, '#F2C230', '#D9432B') + cadeau(150, 1380, 70, 100, '#D9432B', '#F4F1E6');
  // raam rechts met sneeuw en een krans eronder
  s += `<rect x="984" y="690" width="170" height="300" fill="#2E3B6B" ${o()}/><path d="M 984 840 L 1154 840 M 1069 690 L 1069 990" ${o(8)}/>`;
  for (let i = 0; i < 14; i++) s += `<circle cx="${1000 + (i * 47) % 140}" cy="${710 + (i * 83) % 270}" r="${4 + (i % 3) * 2}" fill="#FFFFFF" opacity="0.9"/>`;
  s += `<path d="M 984 990 L 1154 990" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round"/>`;
  s += krans(1060, 1100, 46);
  return s;
}

// ------------------------------------------------------------------ werkplaats: houten speelgoedwerkplaats met een grote lijst op een bord als vlak
function werkplaats() {
  let s = `<rect x="-60" y="-60" width="1200" height="1530" fill="#B9773F"/>`;
  for (let x = -60; x < 1140; x += 90) s += `<path d="M ${x} -60 L ${x} 1470" stroke="#9C6131" stroke-width="6"/>` + `<circle cx="${x + 20}" cy="${200 + (x * 7) % 900}" r="6" fill="#9C6131"/>`;
  s += `<rect x="-60" y="520" width="1200" height="44" fill="#7E4A2A" ${o(6)}/><rect x="-60" y="1110" width="1200" height="40" fill="#7E4A2A" ${o(6)}/>`;
  s += houtVloer('#8C5A33', '#74462A');
  // het vlak: verlanglijst op een bord, met punaises en lampjes erboven
  s += `<rect x="126" y="660" width="844" height="374" rx="16" fill="#000" opacity="0.22"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="16" fill="#6E4627" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="6" fill="#FBF3DD" ${o(4)}/>`;
  s += [[170, 696], [910, 696]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#D9432B" ${o(4)}/>`).join('');
  s += snoer(100, 640, 980, 640, 14, 12);
  // planken links met speelgoed
  s += `<rect x="-60" y="1210" width="190" height="20" fill="#7E4A2A" ${o(5)}/><rect x="-60" y="1340" width="190" height="20" fill="#7E4A2A" ${o(5)}/>`;
  s += [[-40, 1150, '#D9432B'], [10, 1150, '#4E8FB8'], [60, 1150, '#F2C230']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="48" height="60" rx="6" fill="${c}" ${o(5)}/>`).join('');
  s += `<circle cx="20" cy="1300" r="40" fill="#F2C230" ${o(6)}/><path d="M -20 1300 Q 20 1270 60 1300" fill="none" stroke="#D9432B" stroke-width="10"/>`;
  s += `<rect x="70" y="1278" width="54" height="62" rx="8" fill="#D9432B" ${o(5)}/><path d="M 70 1298 L 124 1298 M 70 1320 L 124 1320" stroke="#F4F1E6" stroke-width="6"/>`;
  // werkbank rechts met een houten treintje en een hamer
  s += `<rect x="900" y="1270" width="260" height="34" fill="#6E4627" ${o(6)}/><path d="M 930 1304 L 930 1470 M 1110 1304 L 1110 1470" ${o(14)}/>`;
  s += `<rect x="940" y="1214" width="70" height="50" rx="6" fill="#D9432B" ${o(5)}/><rect x="990" y="1186" width="24" height="32" fill="#2B2F36" ${o(4)}/><rect x="1016" y="1230" width="64" height="34" rx="6" fill="#4E8FB8" ${o(5)}/>`;
  s += [956, 994, 1032, 1066].map(x => `<circle cx="${x}" cy="${1266}" r="12" fill="#2B2F36" ${o(4)}/>`).join('');
  s += `<path d="M 1100 1262 L 1140 1200" ${o(10)}/><rect x="1120" y="1180" width="44" height="26" rx="4" fill="#8A8F99" ${o(5)}/>`;
  // lantaarn aan de balk rechts
  s += `<path d="M 1050 564 L 1050 700" ${o(5)}/><rect x="1020" y="700" width="60" height="80" rx="10" fill="#F2D27A" ${o(6)}/><path d="M 1014 700 L 1086 700 L 1050 676 Z" fill="#2B2F36" ${o(4)}/>`;
  // cadeaus op de voorgrond, links en rechts
  s += cadeau(-50, 1520, 130, 90, '#2F7D5B', '#D9432B') + cadeau(990, 1530, 120, 80, '#7A5CC9', '#F2C230') + cadeau(60, 1560, 80, 60, '#F2C230', '#4E8FB8');
  return s;
}

// ------------------------------------------------------------------ dorp: besneeuwd dorp met een kerstmarktbord als vlak, huisjes met lichtjes en een grote boom
function dorp() {
  let s = `<defs><linearGradient id="dorplucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6F93C2"/><stop offset="0.7" stop-color="#B9CDE6"/><stop offset="1" stop-color="#DCE6F2"/></linearGradient></defs>`;
  s += `<rect x="-60" y="-60" width="1200" height="1540" fill="url(#dorplucht)"/>`;
  const huis = (x, y, w, h, kleur) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${kleur}" ${o(6)}/>`
    + `<path d="M ${x - 18} ${y - h + 4} L ${x + w / 2} ${y - h - w * 0.55} L ${x + w + 18} ${y - h + 4} Z" fill="#6E4A3A" ${o(6)}/><path d="M ${x - 22} ${y - h + 2} L ${x + w / 2} ${y - h - w * 0.55 - 6} L ${x + w + 22} ${y - h + 2} Q ${x + w / 2} ${y - h - w * 0.2} ${x - 22} ${y - h + 2} Z" fill="#FFFFFF" ${o(5)}/>`
    + `<rect x="${x + w * 0.18}" y="${y - h * 0.72}" width="${w * 0.26}" height="${h * 0.26}" fill="#FFD45C" ${o(4)}/><rect x="${x + w * 0.58}" y="${y - h * 0.72}" width="${w * 0.26}" height="${h * 0.26}" fill="#FFD45C" ${o(4)}/>`
    + `<rect x="${x + w * 0.38}" y="${y - h * 0.36}" width="${w * 0.24}" height="${h * 0.36}" fill="#7E4A2A" ${o(4)}/>`;
  s += huis(-40, 1240, 170, 150, '#D9907A') + huis(150, 1220, 150, 140, '#E8C468') + huis(780, 1220, 150, 140, '#9DBF8E') + huis(950, 1240, 170, 150, '#C98A9E');
  s += krans(225, 1160, 18) + krans(855, 1160, 18);
  s += snoer(-60, 1030, 300, 1040, 20, 7) + snoer(780, 1040, 1140, 1030, 20, 7);
  // het vlak: kerstmarktbord tussen twee palen, met sneeuw erop en een slinger
  s += `<path d="M 130 1000 L 130 1300 M 950 1000 L 950 1300" ${o(22)}/><path d="M 130 1000 L 130 1300 M 950 1000 L 950 1300" stroke="#7E4A2A" stroke-width="12"/>`;
  s += `<rect x="126" y="660" width="844" height="374" rx="16" fill="#000" opacity="0.2"/>`;
  s += `<rect x="118" y="648" width="844" height="374" rx="16" fill="#8A5A34" ${o()}/><rect x="${VLAK.x}" y="${VLAK.y}" width="${VLAK.w}" height="${VLAK.h}" rx="6" fill="#FBF6EA" ${o(4)}/>`;
  s += `<path d="M 110 650 Q 180 610 300 632 Q 420 606 560 630 Q 700 604 820 628 Q 920 610 972 650 Z" fill="#FFFFFF" ${o(5)}/>`;
  // grote boom achter de rechterpaal, deels in beeld
  s += kerstboom(1080, 820, 0.85);
  // voorgrond: sneeuw, met een sneeuwpop links
  s += `<path d="M -60 1300 Q 300 1260 540 1290 Q 800 1260 1140 1290 L 1140 1480 L -60 1480 Z" fill="#F7FAFC" ${o(5)}/>`;
  s += `<rect x="-60" y="1470" width="1200" height="520" fill="#F4F7FA"/>`;
  for (let i = 0; i < 24; i++) { const x = (i * 211) % 1180 - 50, y = 1520 + (i * 97) % 440; s += `<ellipse cx="${x}" cy="${y}" rx="${30 + (i % 3) * 14}" ry="6" fill="#DCE6EE"/>`; }
  s += `<path d="M -60 1470 L 1140 1470" ${o()}/>`;
  s += `<circle cx="40" cy="1420" r="62" fill="#FFFFFF" ${o(6)}/><circle cx="40" cy="1326" r="44" fill="#FFFFFF" ${o(6)}/><path d="M 40 1330 L 76 1340 L 40 1346 Z" fill="#E8822E" ${o(3)}/><circle cx="28" cy="1314" r="5" fill="${I}"/><circle cx="52" cy="1314" r="5" fill="${I}"/><path d="M 4 1362 Q 40 1378 76 1362" fill="none" stroke="#D9432B" stroke-width="14" stroke-linecap="round"/>`;
  for (let i = 0; i < 40; i++) { const x = (i * 157) % 1180 - 50, y = (i * 211) % 1400 - 40; if (y > 620 && y < 1040 && x > 110 && x < 970) continue; s += `<circle cx="${x}" cy="${y}" r="${4 + (i % 3) * 2}" fill="#FFFFFF" opacity="0.9"/>`; }
  return s;
}


// ---------------------------------------------------------------- kerstversiering (opt-in, script.kerstDecor)
// Andries za 19 dec 2026 (sessie, getypt): "ik wil dat vanaf nu tot 2e kerst dag we de achtergrond ook kerst decor gaan
// toevoegen in deze periode dus kerstboom, versiering(lichtjes) kerst kransen ect." Een laag bovenop het gewone decor,
// buiten het VLAK en buiten de plek van de figuren. Decors die al kerst zijn (kerstkamer, werkplaats, dorp) blijven gelijk.
const KR = { groen: '#2F7D5B', groenD: '#1F5A40', rood: '#D9432B', geel: '#F2C230', blauw: '#4E8FB8', wit: '#FFFDF7', bruin: '#7A4B2A' };
const LAMP = [KR.rood, KR.geel, KR.blauw, '#5DBB63', '#F08A3C'];
const kLampje = (x, y, i, r = 9) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r * 2.2}" fill="${LAMP[i % 5]}" fill-opacity="0.22"/>`
  + `<ellipse cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" rx="${r * 0.8}" ry="${r}" fill="${LAMP[i % 5]}" ${o(4)}/><circle cx="${(x - r * 0.3).toFixed(1)}" cy="${(y - r * 0.2).toFixed(1)}" r="${(r * 0.28).toFixed(1)}" fill="#FFFFFF" fill-opacity="0.8"/>`;
// guirlande met lichtjes die in bogen hangt van x1 naar x2 op hoogte y
function kSlinger(x1, x2, y, bogen = 4, zak = 34) {
  const w = (x2 - x1) / bogen; let d = `M ${x1} ${y}`, s = '';
  for (let b = 0; b < bogen; b++) d += ` Q ${x1 + w * (b + 0.5)} ${y + zak * 2} ${x1 + w * (b + 1)} ${y}`;
  s += `<path d="${d}" fill="none" stroke="${I}" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${KR.groen}" stroke-width="20" stroke-linecap="round"/>`;
  s += `<path d="${d}" fill="none" stroke="${KR.groenD}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>`;
  let i = 0;
  for (let b = 0; b < bogen; b++) for (const u of [0.2, 0.5, 0.8]) { const x0 = x1 + w * b, xx = x0 + w * u, yy = y + 4 * zak * u * (1 - u) * 1 + 12; s += kLampje(xx, yy, i++); }
  for (let b = 0; b <= bogen; b++) s += kStrik(x1 + w * b, y);
  return s; }
const kStrik = (x, y) => `<path d="M ${x} ${y} Q ${x - 26} ${y - 22} ${x - 30} ${y + 2} Q ${x - 26} ${y + 18} ${x} ${y} Q ${x + 26} ${y - 22} ${x + 30} ${y + 2} Q ${x + 26} ${y + 18} ${x} ${y} Z" fill="${KR.rood}" ${o(5)}/>`
  + `<path d="M ${x - 4} ${y + 4} L ${x - 12} ${y + 30} M ${x + 4} ${y + 4} L ${x + 12} ${y + 30}" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M ${x - 4} ${y + 4} L ${x - 12} ${y + 30} M ${x + 4} ${y + 4} L ${x + 12} ${y + 30}" stroke="${KR.rood}" stroke-width="7" stroke-linecap="round"/>`
  + `<circle cx="${x}" cy="${y + 1}" r="7" fill="${KR.rood}" ${o(4)}/>`;
// kerstkrans met strik en besjes
function kKrans(x, y, r = 46) {
  let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${I}" stroke-width="${r * 0.62}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${KR.groen}" stroke-width="${r * 0.46}"/>`;
  for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7, xx = x + Math.cos(a) * r, yy = y + Math.sin(a) * r;
    s += `<path d="M ${(xx - 8).toFixed(1)} ${(yy - 3).toFixed(1)} L ${(xx + 8).toFixed(1)} ${(yy + 3).toFixed(1)}" stroke="${KR.groenD}" stroke-width="5" stroke-linecap="round"/>`; }
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.4; s += `<circle cx="${(x + Math.cos(a) * r * 1.08).toFixed(1)}" cy="${(y + Math.sin(a) * r * 1.08).toFixed(1)}" r="7" fill="${KR.rood}" ${o(3)}/>`; }
  return s + kStrik(x, y + r * 0.95); }
// kerstboom met lichtjes, ballen, piek en pakjes; voet op (x, y), hoogte h
function kBoom(x, y, h = 330, pakjes = true) {
  const k = h / 330; let s = `<ellipse cx="${x}" cy="${y + 4}" rx="${110 * k}" ry="${14 * k}" fill="${I}" fill-opacity="0.15"/>`;
  s += `<rect x="${x - 16 * k}" y="${y - 44 * k}" width="${32 * k}" height="${44 * k}" fill="${KR.bruin}" ${o(6)}/>`;
  const kLaag = (yy, w, hh) => `<path d="M ${x} ${yy - hh} L ${x + w} ${yy} Q ${x} ${yy + 16 * k} ${x - w} ${yy} Z" fill="${KR.groen}" ${o(7)}/>`
    + `<path d="M ${x} ${yy - hh} L ${x + w} ${yy} Q ${x + w * 0.4} ${yy + 10 * k} ${x + w * 0.15} ${yy + 6 * k} Z" fill="${KR.groenD}"/>`;
  s += kLaag(y - 40 * k, 100 * k, 120 * k) + kLaag(y - 120 * k, 80 * k, 110 * k) + kLaag(y - 195 * k, 58 * k, 100 * k);
  // lichtjessnoer in een spiraal
  let i = 0; for (const [yy, w] of [[y - 70 * k, 80], [y - 150 * k, 62], [y - 225 * k, 40]]) for (let j = -2; j <= 2; j++) s += kLampje(x + j * w * k * 0.42, yy + Math.abs(j) * -6 * k, i++, 7 * k);
  s += `<path d="M ${x} ${y - 318 * k} L ${x + 10 * k} ${y - 298 * k} L ${x + 32 * k} ${y - 296 * k} L ${x + 15 * k} ${y - 282 * k} L ${x + 21 * k} ${y - 260 * k} L ${x} ${y - 272 * k} L ${x - 21 * k} ${y - 260 * k} L ${x - 15 * k} ${y - 282 * k} L ${x - 32 * k} ${y - 296 * k} L ${x - 10 * k} ${y - 298 * k} Z" fill="${KR.geel}" ${o(5)}/>`;
  if (pakjes) [[-70, KR.rood, 52], [60, KR.blauw, 44], [-10, KR.geel, 36]].forEach(([dx, c, w]) => { const px = x + dx * k, ww = w * k;
    s += `<rect x="${px - ww / 2}" y="${y - ww * 0.85}" width="${ww}" height="${ww * 0.85}" rx="4" fill="${c}" ${o(5)}/><path d="M ${px} ${y - ww * 0.85} L ${px} ${y} M ${px - ww / 2} ${y - ww * 0.45} L ${px + ww / 2} ${y - ww * 0.45}" stroke="${KR.wit}" stroke-width="${6 * k}"/>`; });
  return s; }
// lichtjes op een bestaande dennenboom (driehoek van top tx,ty tot voet breedte w op hoogte h)
const kBoomLicht = (tx, ty, w, h, n = 3) => { let s = '', i = 0; for (let r = 1; r <= n; r++) { const yy = ty + h * r / (n + 0.6), ww = w * r / (n + 0.6) * 0.8;
  for (let j = -1; j <= 1; j++) s += kLampje(tx + j * ww * 0.6, yy - Math.abs(j) * 6, i++ + r, 9); } return s; };
const KERST = {
  klas: () => kSlinger(110, 970, 618, 4) + kKrans(62, 820) + kKrans(1018, 820) + kBoom(985, 1500, 340),
  museum: () => kSlinger(80, 1000, 612, 4) + kKrans(40, 860, 40) + kKrans(1040, 860, 40) + kBoom(36, 1490, 230, false) + kBoom(1044, 1490, 230, false),
  bureau: () => kSlinger(110, 970, 612, 4) + kKrans(1012, 800) + kBoom(110, 1060, 240, false),
  rome: () => kSlinger(60, 1020, 610, 4) + kKrans(40, 880, 40) + kKrans(1040, 880, 40),
  winter: () => kBoomLicht(30, 940, 140, 300) + kBoomLicht(1000, 930, 160, 340) + kKrans(960, 1050, 30),
};
const DECORS = { kamer, klas, rome, atelier, baan, straat, green, haven, plein, museum, tijdmachine, bureau, boerderij, winter, bakkerij, markt, nacht, savanne, badkamer, kerstkamer, werkplaats, dorp };
// kleur voor tekst en tekeningen op het vlak
const INKT = { kamer: '#16161A', klas: '#F4F1E6', rome: '#16161A', atelier: '#16161A', baan: '#F4F1E6', straat: '#16161A', green: '#16161A', haven: '#16161A', plein: '#16161A', museum: '#16161A', tijdmachine: '#8FE3C9', bureau: '#16161A', boerderij: '#16161A', winter: '#16161A', bakkerij: '#16161A', markt: '#16161A', nacht: '#F4F1E6', savanne: '#16161A', badkamer: '#16161A', kerstkamer: '#16161A', werkplaats: '#16161A', dorp: '#16161A' };
const svg = (naam, opt = {}) => { if (!DECORS[naam]) throw new Error('onbekend decor ' + naam);
  const extra = opt.kerst && KERST[naam] ? KERST[naam]() : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="2040" viewBox="-60 -60 1200 2040">${DECORS[naam]()}${extra}</svg>`; };

module.exports = { svg, VLAK, INKT, NAMEN: Object.keys(DECORS), KERSTNAMEN: Object.keys(KERST) };
