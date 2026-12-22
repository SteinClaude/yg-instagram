// Openingsbeeld voor format A "Waarom is dit zo?" (MANON-7, Andries ma 21 dec 2026 ±20:35: "A Waarom is dit zo? (Recommended)").
// Het eerste beeld moet zonder geluid al vertellen waar de short over gaat (Noor-kaart veel views, via Eva 21 dec):
// het ding groot in beeld, de vraag in grote letters erboven, allebei al zichtbaar op het allereerste beeld.
// Het Vraagteken stelt de vraag hardop; het duo staat klein onderaan in het beeld.
// Gebruik in een script: const opener = require('./opener-a.cjs');
//   scenes: [ opener({ vraag: 'Why is a hoop *10 feet* high?', stem: 'Why is a basketball hoop ten feet high?', ding: h => mijnDing(h) }), ... ]
'use strict';
const DS = require('./duostijl.cjs');
const { I, GEEL, f1 } = DS;

// zonnestralen achter het ding: draaien langzaam, zodat het beeld meteen leeft
const stralen = (t, kleurA, kleurB) => {
  let g = `<rect x="-200" y="-200" width="1480" height="2400" fill="${kleurA}"/>`;
  const n = 18, r = 1700, cx = 540, cy = 1180, d = t * 6;
  for (let k = 0; k < n; k++) {
    const a0 = (k * 360 / n + d) * Math.PI / 180, a1 = ((k + 0.5) * 360 / n + d) * Math.PI / 180;
    g += `<path d="M ${cx} ${cy} L ${f1(cx + r * Math.cos(a0))} ${f1(cy + r * Math.sin(a0))} L ${f1(cx + r * Math.cos(a1))} ${f1(cy + r * Math.sin(a1))} Z" fill="${kleurB}"/>`;
  }
  return g + `<circle cx="${cx}" cy="${cy}" r="430" fill="#FFFFFF" fill-opacity="0.35"/>`;
};

module.exports = function opener({ vraag, stem, ding, kleur = ['#FBE7A8', '#F6D676'], schaal = 1, geluid, duoPlek, ...rest }) {
  return {
    wie: 'vraag', verhaal: true, kaartH: 360, duur: 1.0, stem, stemStart: 0.05,
    duoPlek: duoPlek || { x: 540, y: 1900, s: 0.5 },
    camera: { zoom: [1.0, 1.05], midden: [540, 1180] },
    geluid: geluid || [[0.03, 'klap', 0.5], [-0.5, 'whoosh', 0.35]],
    teken: h => {
      const bob = 10 * Math.sin(h.t * 2.4), dr = 2 * Math.sin(h.t * 1.7);
      return stralen(h.t, kleur[0], kleur[1])
        + `<ellipse cx="540" cy="1560" rx="${f1(300 - bob)}" ry="34" fill="${I}" fill-opacity="0.14"/>`
        + `<g transform="translate(540 ${f1(1180 + bob)}) rotate(${dr.toFixed(2)}) scale(${schaal})">${ding(h)}</g>`;
    },
    // de vraag staat er vanaf het eerste beeld helemaal (start ver vóór 0, geen koppeling aan de stem)
    tekst: h => h.kin(vraag, { y: 205, g: 100, t: h.t, start: -10, sync: null, midden: true }).svg,
    ...rest,
  };
};
module.exports.GEEL = GEEL;
