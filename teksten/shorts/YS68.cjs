// YS68 — Why do we put a tree inside at Christmas? (kerstweek, di 22 dec 2026)
// Gedeelde instellingen, besluiten en tekenregels: teksten/shorts/_kerst.cjs. Decor kerstkamer.
// Bronnen (uitgezocht zo 6 dec 2026, zinnen nagelezen op de pagina's): National Geographic (Amy McKeever, 2020);
// Texas A&M Stories (Troy Bickham, 2022); Royal Museums Greenwich.
// Niet gezegd: dat Luther de kaarsjes bedacht; de "eerste boom" van Riga of Tallinn; 1846 voor de prent. De koninklijke familie
// staat er als eigen getekende poppetjes met een kroontje, niet als portret; geen afbeelding van de echte prent.
const K = require('./_kerst.cjs');
const { I, ROOD, GROEN, BLAUW, GEEL, PAPIER, GOUD, klem, f1, pop, zicht, sch, label, tag, band, bonk, glinster, boompje, kroon } = K;
const NG = 'National Geographic', TAMU = 'Texas A&M', RMG = 'Royal Museums Greenwich';

const huisje = (x, y, s, binnen = '') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M -150 120 L -150 -40 L 0 -150 L 150 -40 L 150 120 Z" fill="#F7E9CF" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><path d="M -175 -26 L 0 -170 L 175 -26" fill="none" stroke="${ROOD}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>${binnen}</g>`;
const poppetje = (x, y, s, kleur, kroontje = false) => `<circle cx="${f1(x)}" cy="${f1(y - 70 * s)}" r="${f1(22 * s)}" fill="#F2D2B0" stroke="${I}" stroke-width="${f1(5 * s)}"/><path d="M ${f1(x - 30 * s)} ${f1(y)} Q ${f1(x - 30 * s)} ${f1(y - 44 * s)} ${f1(x)} ${f1(y - 46 * s)} Q ${f1(x + 30 * s)} ${f1(y - 44 * s)} ${f1(x + 30 * s)} ${f1(y)} Z" fill="${kleur}" stroke="${I}" stroke-width="${f1(5 * s)}"/>` + (kroontje ? kroon(x, y - 100 * s, 0.45 * s) : '');
// de prent: familie rond een boom (eigen tekening)
const prent = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><g transform="translate(0 -110) scale(0.5)">${boompje(0, 0, 1, { kaarsen: true, t: 0 })}</g>${poppetje(-110, 50, 1, '#7A5CC9', true)}${poppetje(110, 50, 1, '#2B2F36', true)}${poppetje(-56, 50, 0.6, BLAUW)}${poppetje(60, 50, 0.6, ROOD)}</g>`;
const blad = (x, y, w, h, kop, inhoud, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})"><rect x="${f1(x - w / 2 + 6)}" y="${f1(y - h / 2 + 8)}" width="${w}" height="${h}" fill="#000" opacity="0.15"/><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${w}" height="${h}" fill="${PAPIER}" stroke="${I}" stroke-width="6"/>`
  + `<text x="${x}" y="${f1(y - h / 2 + 40)}" text-anchor="middle" font-family="Instrument Sans" font-weight="700" font-size="30" fill="${I}">${kop}</text><path d="M ${f1(x - w / 2 + 20)} ${f1(y - h / 2 + 54)} L ${f1(x + w / 2 - 20)} ${f1(y - h / 2 + 54)}" stroke="${I}" stroke-width="4"/>${inhoud}</g>`;
// kaartje van de streek: Duitsland rechts, Frankrijk links, de Elzas ertussen
const kaart = (h, grens) => { const gx = 540 + grens;
  let g = `<path d="M 180 720 Q 300 700 ${gx - 30} 730 Q ${gx - 70} 840 ${gx - 20} 970 L 180 970 Z" fill="#E8D6A8" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
  g += `<path d="M ${gx - 30} 730 Q 760 700 900 740 L 900 970 L ${gx - 20} 970 Q ${gx - 70} 840 ${gx - 30} 730 Z" fill="#C9DDB5" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
  g += `<path d="M 520 760 Q 560 780 570 850 Q 560 920 520 950 Q 480 900 490 830 Q 495 780 520 760 Z" fill="${ROOD}" fill-opacity="0.35" stroke="${ROOD}" stroke-width="6"/>`;
  return g; };

// 1 · haak: een boom binnen in een huis
const haak = h => sch(540, 860, pop(h, 0, 0.3), huisje(540, 880, 0.75, `<g transform="translate(0 -110) scale(0.65)">${boompje(0, 0, 1, { lampjes: 1, t: h.t })}</g>`)) + tag(820, 700, 'INSIDE?', ROOD, zicht(h, h.op('inside', 0.7), 0.2), 28);
// 2 · een koninklijke prent maakte het mode
const trendy = h => sch(540, 840, pop(h, h.op('royal', 0.5), 0.3), `<rect x="380" y="700" width="320" height="280" rx="10" fill="#B8891C" stroke="${I}" stroke-width="8"/><rect x="400" y="720" width="280" height="240" fill="${PAPIER}" stroke="${I}" stroke-width="5"/>` + prent(540, 880, 0.75))
  + glinster(730, 740, 26, klem((h.t - h.op('trendy', 1.6)) / 0.3)) + tag(820, 1062, 'TRENDY!', ROOD, zicht(h, h.op('trendy', 1.6), 0.2), 30);
// 4 · versierde bomen begonnen in de jaren 1500 in de Elzas
const elzas = h => kaart(h, 0) + sch(520, 850, pop(h, h.op('Alsace', 2.2), 0.3), `<g transform="translate(520 790) scale(0.3)">${boompje(0, 0, 1)}</g>`) + tag(520, 1062, 'ALSACE', ROOD, zicht(h, h.op('Alsace', 2.2), 0.2), 30) + tag(300, 700, '1500s', I, zicht(h, h.op('1500s', 1.2), 0.2), 30);
// 5 · toen Duits land, nu Frankrijk
const grens = h => { const tn = h.op('Today', 1.6), u = h.zacht(klem((h.t - tn) / 0.8));
  let g = kaart(h, -120 + 220 * u);
  g += label(300, 860, 'FRANCE', I, 1, 32) + label(780, 860, 'GERMANY', I, 1, 32);
  return g + tag(300, 1062, 'THEN: GERMAN', I, zicht(h, h.op('German', 0.8), 0.2), 26) + tag(780, 1062, 'NOW: FRANCE', ROOD, zicht(h, tn + 0.4, 0.2), 26); };
// 7 · 1848: een Londense krant met de familie van koningin Victoria rond een boom
const krant = h => sch(540, 850, pop(h, h.op('newspaper', 0.8), 0.3), blad(540, 845, 420, 290, 'LONDON NEWS', prent(540, 925, 0.85), -2)) + tag(250, 700, '1848', I, zicht(h, h.op('1848', 0.3), 0.2), 30) + tag(830, 700, 'QUEEN VICTORIA', ROOD, zicht(h, h.op('Victoria', 2.0), 0.2), 22);
// 8 · haar man, prins Albert, was Duits
const albert = h => sch(540, 900, pop(h, h.op('Albert', 0.8), 0.3), poppetje(540, 960, 2.2, '#2B2F36', true)) + sch(760, 860, pop(h, h.op('German', 1.6), 0.3), `<g transform="translate(760 760) scale(0.45)">${boompje(0, 0, 1)}</g>`) + tag(300, 1062, 'PRINCE ALBERT', I, zicht(h, h.op('Albert', 0.8), 0.2), 26) + tag(780, 1062, 'GERMAN', ROOD, zicht(h, h.op('German', 1.6), 0.2), 30);
// 10 · 1850: een Amerikaans tijdschrift drukte dezelfde prent
const tijdschrift = h => { const q = h.zacht(klem((h.t - h.op('magazine', 1.0)) / 0.6));
  return blad(400, 845, 330, 260, 'LONDON', prent(400, 925, 0.65), -3) + `<g opacity="${q.toFixed(3)}" transform="translate(${f1(120 * (1 - q))} 0)">${blad(680, 845, 330, 260, 'AMERICA', prent(680, 925, 0.65), 3)}</g>`
    + tag(780, 1062, '1850', ROOD, zicht(h, h.op('1850', 0.4), 0.2), 30) + tag(400, 1062, 'SAME PICTURE', I, zicht(h, h.op('same', 2.0), 0.2), 26); };
// 11 · daarna werd het een gewone traditie in gezinnen
const overal = h => [0, 1, 2, 3].map(i => sch(250 + i * 190, 880, pop(h, 0.2 + i * 0.2, 0.3), huisje(250 + i * 190, 900, 0.42, `<g transform="translate(0 -96) scale(0.55)">${boompje(0, 0, 1, { lampjes: 1, t: h.t + i })}</g>`))).join('') + tag(540, 1062, 'FAMILY TRADITION', GROEN, zicht(h, h.op('tradition', 2.0), 0.2), 26);
// 12 · slot
const slot = h => sch(540, 860, pop(h, 0.1, 0.3), huisje(540, 880, 0.75, `<g transform="translate(0 -110) scale(0.65)">${boompje(0, 0, 1, { lampjes: 1, t: h.t })}</g>`)) + sch(800, 760, pop(h, h.op('royal', 1.6), 0.3), kroon(800, 760, 1.2)) + glinster(300, 760, 24, klem((h.t - h.op('trendy', 2.4)) / 0.3));

module.exports = {
  ...K.basis('YS68', '2026-12-22-YS68-kerstboom', 'No. 68', 'CHRISTMAS TREE'),
  pakket: {
    dag: 'dinsdag 22 december 2026', tijd: '20:00',
    gelezen: 'zo 6 dec 2026',
    titel: 'Why do we put a tree inside at Christmas?',
    intro: 'The Christmas tree as we know it was born in the Alsace region in the 16th century; the region was considered German territory at the time and is now part of France. In 1848, a London newspaper showed Queen Victoria, her German husband Prince Albert and their children around a Christmas tree. In 1850, an American magazine published an engraving of Victoria and her tree, and it became a mainstream family practice there too.',
    feiten: ['"the Christmas tree as we know it was born in the Alsace region during the 16th century." (National Geographic)',
      '"Now part of France, the region was considered German territory at the time." (National Geographic)',
      '"an 1848 issue of the London Illustrated News depicted Victoria with her German husband and children" (Texas A&M Stories)',
      '"Prince Albert, is credited with popularising Christmas trees in Britain." (Royal Museums Greenwich)',
      '"in 1850, Godey\'s published an engraving of Victoria and her Christmas tree." (Texas A&M Stories)'],
    bronnen: [['National Geographic, Amy McKeever, "Why do we have Christmas trees? The surprising history behind this holiday tradition." (December 18, 2020)', 'https://www.nationalgeographic.com/travel/article/christmas-tree-customs'],
      ['Texas A&M Stories, Troy Bickham, "The Christmas Tree Is A Tradition Older Than Christmas" (December 15, 2022)', 'https://stories.tamu.edu/news/2022/12/15/the-christmas-tree-is-a-tradition-older-than-christmas/'],
      ['Royal Museums Greenwich, "Victorian Christmas"', 'https://www.rmg.co.uk/stories/royal-history/victorian-christmas']],
    hashtags: '#Shorts #christmas #christmastree #history',
    tags: 'why do we have christmas trees, christmas tree, christmas tree history, alsace, queen victoria, prince albert, 1848, christmas traditions, why things are the way they are, shorts',
    md: [['National Geographic, Amy McKeever (18 dec 2020; gelezen 6 dec 2026)', 'https://www.nationalgeographic.com/travel/article/christmas-tree-customs',
      ['"the Christmas tree as we know it was born in the Alsace region during the 16th century." Daarom: "Decorated trees started in the 1500s, in a region called Alsace."',
        '"(Now part of France, the region was considered German territory at the time.)" Daarom: "Back then it counted as German land. Today it\'s part of France!"',
        '"In 1848, Queen Victoria and her husband Prince Albert (another German transplant) captured the imaginations" (met de prent in de Illustrated London News).']],
      ['Texas A&M Stories, Troy Bickham (15 dec 2022; gelezen 6 dec 2026)', 'https://stories.tamu.edu/news/2022/12/15/the-christmas-tree-is-a-tradition-older-than-christmas/',
      ['"an 1848 issue of the London Illustrated News depicted Victoria with her German husband and children" Daarom: "In 1848, a London newspaper showed Queen Victoria\'s family around a tree."',
        '"it became a mainstream middle-class practice when, in 1850, Godey\'s published an engraving of Victoria and her Christmas tree." Daarom: "In 1850, an American magazine printed the same picture." en "a normal family tradition".']],
      ['Royal Museums Greenwich, "Victorian Christmas" (gelezen 6 dec 2026)', 'https://www.rmg.co.uk/stories/royal-history/victorian-christmas',
      ['"Prince Albert, is credited with popularising Christmas trees in Britain." Daarom: "Her husband, Prince Albert, was German."']]],
    niet: '- Niet gezegd: dat Luther de kaarsjes bedacht (bronnen: "supposedly"); dat de eerste boom in Riga of Tallinn stond; 1846 voor de prent. De familie is getekend als eenvoudige poppetjes met een kroontje, geen portret en geen afbeelding van de echte prent. Huisjes, bomen, kaartje (geen echte grens), kranten, decor en figuren zijn eigen tekenwerk.',
  },
  scenes: [
    { wie: 'vraag', decor: 'kerstkamer', duur: 1.0, stem: 'Why do we put a tree inside at Christmas?', stemStart: 0.05, camera: { zoom: [1, 1.06], stoot: [0.15] }, geluid: [[0.12, 'klap'], [0.12, 'boem', 0.6], ['inside', 'ding', 0.45]],
      teken: h => haak(h) + h.kin('A tree *inside*?', { y: 300, g: 112, t: h.t, start: 0, stap: 0.07 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'Because a royal picture made it trendy!', bron: TAMU, bronStart: 'royal', bronY: 1128, camera: { zoom: [1, 1.05], stoot: ['trendy'] }, geluid: [[0.1, 'whoosh', 0.35], ['royal', 'pop', 0.45], ['trendy', 'boem', 0.55]],
      teken: h => trendy(h) + h.kin('A *royal* picture!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'kerstkamer', shot: 'dichtbij', duur: 1.0, stem: 'A picture?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('A *picture*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'Decorated trees started in the 1500s, in a region called Alsace.', in: 'zweep', bron: NG, bronStart: '1500s', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['1500s', 'tik', 0.45], ['Alsace', 'pop', 0.5]],
      teken: h => elzas(h) + h.kin('*Alsace*, 1500s.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: "Back then it counted as German land. Today it's part of France!", pose: { antwoord: 'verbaasd' }, bron: NG, bronStart: 'German', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['France'] }, geluid: [['German', 'tik', 0.45], ['France', 'boem', 0.55]],
      teken: h => grens(h) + h.kin('Now in *France*!', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'kerstkamer', shot: 'dichtbij', duur: 1.0, stem: 'So how did the rest of the world get it?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('And the *world*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: "In 1848, a London newspaper showed Queen Victoria's family around a tree.", in: 'zweep', bron: TAMU, bronStart: '1848', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['newspaper', 'pop', 0.45], ['Victoria', 'ding', 0.5]],
      teken: h => krant(h) + h.kin('*1848*, London.', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'Her husband, Prince Albert, was German.', bron: RMG, bronStart: 'Albert', bronY: 1128, camera: { zoom: [1.02, 1.05] }, geluid: [['Albert', 'pop', 0.45], ['German', 'tik', 0.5]],
      teken: h => albert(h) + h.kin('Albert was *German*.', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'vraag', decor: 'kerstkamer', shot: 'dichtbij', duur: 1.0, stem: 'And America?', pose: { vraag: 'verbaasd' }, camera: { zoom: [1, 1.04] }, geluid: [[0.02, 'klap', 0.4]],
      teken: h => h.kin('And *America*?', { y: 300, g: 112, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'In 1850, an American magazine printed the same picture.', in: 'zweep', bron: TAMU, bronStart: '1850', bronY: 1128, camera: { zoom: [1, 1.04] }, geluid: [[0.2, 'whoosh', 0.4], ['magazine', 'pop', 0.45], ['same', 'ding', 0.5]],
      teken: h => tijdschrift(h) + h.kin('The *same* picture!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'After that, it became a normal family tradition!', pose: { antwoord: 'verbaasd' }, bron: TAMU, bronStart: 'family', bronY: 1128, camera: { zoom: [1.02, 1.05], stoot: ['tradition'] }, geluid: [['After', 'tik', 0.4], ['tradition', 'boem', 0.55]],
      teken: h => overal(h) + h.kin('A family *tradition*!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
    { wie: 'antwoord', decor: 'kerstkamer', duur: 1.0, stem: 'So we bring a tree inside because a royal picture made it trendy!', in: 'zweep', bron: TAMU, bronStart: 'royal', bronY: 1128, camera: { zoom: [1.03, 1.0] }, geluid: [[0.2, 'whoosh', 0.4], ['trendy', 'ding', 0.55], [-0.6, 'stijg', 0.5]],
      teken: h => slot(h) + h.kin('A *royal* picture!', { y: 300, g: 108, t: h.t, start: 0.05 }).svg },
  ],
};
