// Beweging voor shorts versie 2 (opdracht Eva, 2 nov 19:45): tekst die woord voor woord binnenveert met nadruk op het
// sleutelwoord, een camera die over de hele scène beweegt (langzaam inzoomen, stoten, schudden) en snelle overgangen
// tussen scènes (zweep, flits, masker, omhoog, zoom). Alles is SVG; short.cjs tekent en codeert.
//
//   const B = require('./short/beweging.cjs')({ FONT, maat, esc, K, W, H, woorden, breek });
//   B.kin('Why does a stop sign have *eight* sides?', { y: 400, g: 104, t, start: 0.1 })   -> { svg, hoogte, eind }
//   B.camera(t, duur, { zoom: [1, 1.05], stoot: [0.4], schud: [0.4] })                    -> transform-tekst
//   B.overgang('zweep', e, vorigeSvg, huidigeSvg)                                          -> svg
'use strict';

module.exports = function ({ FONT, maat, esc, K, W, H, woorden, breek }) {
  const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const uit = x => { x = klem(x); return 1 - Math.pow(1 - x, 3); };
  const zacht = x => { x = klem(x); return x * x * (3 - 2 * x); };
  // veer met doorschieten (back-out): komt iets voorbij zijn plek en zakt terug
  const veer = (x, s = 1.9) => { x = klem(x); const c3 = s + 1; return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };

  // ------------------------------------------------------------ kinetische tekst
  // *woord* = sleutelwoord. nadruk 'kleur' (signaalrood, kleine stoot) of 'balk' (gele markeerbalk die eronder groeit).
  // weg: tijd waarop de woorden er snel weer uit vliegen (voor een scène die met een nieuwe zin verdergaat).
  // Woordtijden van de stem op de woorden van de kop leggen. Gelijke woorden (zonder hoofdletters en leestekens) krijgen
  // de tijd waarop ze gezegd worden, iets eerder (beeld net voor geluid voelt strak); woorden die niet gezegd worden
  // (een # in plaats van "this symbol") vallen ertussen. Lijkt minder dan 40% op de zin, dan geen sync (null).
  const kaal = w => String(w).toLowerCase().replace(/[^a-z0-9#']/g, '');
  // venster: hoe ver vooruit in de gesproken zin een woord van de kop gezocht wordt (stijl 3: de hele zin, omdat
  // de figuren meer zeggen dan er in de kop staat)
  function syncTijden(kop, gesproken, venster = 5) {
    const uitk = new Array(kop.length).fill(null); let j = 0, raak = 0;
    kop.forEach((w, i) => { const k = kaal(w); if (!k) return;
      for (let m = j; m < Math.min(gesproken.length, j + venster); m++) if (kaal(gesproken[m].w) === k) { uitk[i] = gesproken[m].start - 0.06; j = m + 1; raak++; return; } });
    if (raak < Math.max(1, kop.length * 0.4)) return null;
    for (let i = 0; i < kop.length; i++) if (uitk[i] == null) {
      let a = i - 1; while (a >= 0 && uitk[a] == null) a--;
      let b = i + 1; while (b < kop.length && uitk[b] == null) b++;
      const ta = a >= 0 ? uitk[a] : null, tb = b < kop.length ? uitk[b] : null;
      uitk[i] = ta != null && tb != null ? ta + (tb - ta) * (i - a) / (b - a) : ta != null ? ta + 0.14 * (i - a) : Math.max(0, tb - 0.14 * (b - i));
    }
    for (let i = 0; i < uitk.length; i++) uitk[i] = Math.max(i ? uitk[i - 1] + 0.04 : 0, uitk[i]);
    return uitk;
  }

  function kin(tekst, o = {}) {
    const { x = 100, y, g = 96, max = 880, t, start = 0, stap = 0.085, duurW = 0.36, gewicht = 'bold',
      kleur = K.inkt, accent = K.signaal, midden = false, regelHoogte = 1.1, nadruk = 'kleur', balk = K.geel, weg = null, stijl = 1, sync = null, venster = 5 } = o;
    // Stijl 2 (proef ma 9 nov 2026): een markeerstift die onder het sleutelwoord doorhaalt nadat het is geland (op donker
    // papier een rode onderstreping) en een lichte drukschaduw onder de letters.
    const markeer = stijl >= 2 && nadruk === 'kleur', donker = kleur !== K.inkt;
    const font = gewicht === 'bold' ? FONT.bold : gewicht === 'mono' ? FONT.mono : FONT.regular;
    const fam = gewicht === 'mono' ? 'IBM Plex Mono' : 'Instrument Sans', fw = gewicht === 'regular' ? 400 : 700;
    const regels = breek(tekst, g, max, font), sp = maat(font, ' ', g);
    const tijden = sync ? syncTijden(regels.flat().map(z => z.w), sync, venster) : null;
    let svg = '', i = 0;
    const wegP = weg == null ? 0 : uit((t - weg) / 0.28);
    regels.forEach((r, ri) => {
      const breedte = r.reduce((a, z, j) => a + maat(font, z.w, g) + (j ? sp : 0), 0);
      let cx0 = midden ? (W - breedte) / 2 : x;
      const by = y + g * 0.82 + ri * g * regelHoogte;
      for (let j = 0; j < r.length; j++) {
        const z = r[j], wb = maat(font, z.w, g), ts = tijden ? tijden[i] : start + i * stap, u = (t - ts) / duurW;
        const acc = z.stukken.some(s => s.accent);
        if (u > 0 && wegP < 1) {
          const p = veer(u), op = klem(u * 2.6) * (1 - wegP);
          const na = Math.max(0, t - ts - duurW);
          const stoot = acc && nadruk === 'kleur' ? 0.14 * Math.exp(-na * 6) * klem(u) : 0;
          const sc = (0.5 + 0.5 * p) * (1 + stoot);
          const dy = (1 - p) * 60 - wegP * 90, cx = cx0 + wb / 2, cy = by - g * 0.32;
          let w = '';
          if (acc && nadruk === 'balk') {
            const bw = uit((t - ts - 0.1) / 0.3);
            if (bw > 0) w += `<rect x="${(cx0 - 12).toFixed(1)}" y="${(by - g * 0.8).toFixed(1)}" width="${((wb + 24) * bw).toFixed(1)}" height="${(g * 1.0).toFixed(1)}" rx="8" fill="${balk}"/>`;
          }
          if (acc && markeer) {
            if (api.opname && !(j > 0 && r[j - 1].stukken.some(s => s.accent))) api.opname(api.sceneStart + ts + duurW * 0.55, 'streep');
            const mw = uit((t - ts - duurW * 0.55) / 0.24);
            if (mw > 0) {
              const verder = j < r.length - 1 && r[j + 1].stukken.some(s => s.accent);
              const x0 = cx0 - 10, x1 = cx0 + wb + (verder ? sp : 10), xe = x0 + (x1 - x0) * mw;
              if (donker) w += `<rect x="${x0.toFixed(1)}" y="${(by + g * 0.1).toFixed(1)}" width="${(xe - x0).toFixed(1)}" height="${(g * 0.09).toFixed(1)}" rx="${(g * 0.045).toFixed(1)}" fill="${K.signaal}"/>`;
              else { const yb = by - g * 0.4, yo = by + g * 0.07;
                w += `<polygon points="${x0.toFixed(1)},${(yb + 5).toFixed(1)} ${xe.toFixed(1)},${yb.toFixed(1)} ${(xe + 4).toFixed(1)},${(yo - 3).toFixed(1)} ${(x0 - 3).toFixed(1)},${yo.toFixed(1)}" fill="${K.geel}" opacity="0.62"/>`; }
            }
          }
          if (stijl >= 2) w += `<text x="${(cx0 + g * 0.035).toFixed(1)}" y="${(by + g * 0.05).toFixed(1)}" font-family="${fam}" font-weight="${fw}" font-size="${g}" fill="#000000" opacity="${donker ? 0.35 : 0.11}" xml:space="preserve">${esc(z.w)}</text>`;
          const spans = z.stukken.map(st => `<tspan fill="${st.accent ? (nadruk === 'balk' ? kleur : accent) : kleur}">${esc(st.s)}</tspan>`).join('');
          w += `<text x="${cx0.toFixed(1)}" y="${by.toFixed(1)}" font-family="${fam}" font-weight="${fw}" font-size="${g}" xml:space="preserve">${spans}</text>`;
          svg += `<g opacity="${op.toFixed(3)}" transform="translate(${cx.toFixed(1)} ${(cy + dy).toFixed(1)}) scale(${sc.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})">${w}</g>`;
        }
        cx0 += wb + sp; i++;
      }
    });
    return { svg, hoogte: regels.length * g * regelHoogte, eind: start + Math.max(0, i - 1) * stap + duurW, woorden: i };
  }

  // ------------------------------------------------------------ camera
  // zoom [van, naar] over de scène, pan [[x,y] van, [x,y] naar] in pixels, draai [van, naar] in graden,
  // stoot: tijden waarop de camera kort naar voren schiet, schud: tijden waarop hij kort trilt (bij een klap).
  function camera(t, duur, c = {}) {
    const [z0, z1] = c.zoom || [1, 1.045];
    const p = zacht(t / duur);
    let z = z0 + (z1 - z0) * p, dx = 0, dy = 0, d = 0;
    if (c.pan) { dx = c.pan[0][0] + (c.pan[1][0] - c.pan[0][0]) * p; dy = c.pan[0][1] + (c.pan[1][1] - c.pan[0][1]) * p; }
    if (c.draai) d = c.draai[0] + (c.draai[1] - c.draai[0]) * p;
    for (const ts of c.stoot || []) if (t >= ts) z += 0.07 * Math.exp(-(t - ts) * 7) * klem((t - ts) / 0.05);
    for (const ts of c.schud || []) if (t >= ts) { const a = 16 * Math.exp(-(t - ts) * 9); dx += a * Math.sin((t - ts) * 73); dy += a * Math.cos((t - ts) * 61); }
    if (c.drift != null) {   // stijl 2: een camera die licht ademt, alsof hij uit de hand filmt (op de absolute tijd: loopt door over scènes)
      const T = c.drift; dx += 3.2 * Math.sin(T * 0.83) + 1.6 * Math.sin(T * 2.11 + 1); dy += 2.6 * Math.sin(T * 0.61 + 2) + 1.4 * Math.sin(T * 1.73); d += 0.14 * Math.sin(T * 0.47 + 0.5);
    }
    const [mx, my] = c.midden || [540, 860];
    return `translate(${(mx + dx).toFixed(2)} ${(my + dy).toFixed(2)}) rotate(${d.toFixed(3)}) scale(${z.toFixed(4)}) translate(${-mx} ${-my})`;
  }

  // ------------------------------------------------------------ overgangen
  const OVERGANG_DUUR = 0.3;
  function overgang(soort, e, vorige, huidige, n = 0) {
    const s = Math.sin(Math.PI * klem(e)), id = 'ov' + n;
    // aan het begin en eind van een zweep is de vervaging 0: dan geen filter (een filter van 0 px over een groep met
    // iets buiten beeld laat resvg vastlopen). Ook binnen een zweep of op: een <g opacity> die deels buiten beeld valt,
    // of een element met filter op schaal 0, laat resvg crashen (YS13, YS14): sla zulke elementen in het script over.
    // Kanaal 2: een foto met sterke zoom (± 2,5×, ver buiten beeld) in een zweep of op crasht ook (YH02): gebruik
    // bij zulke scènes flits, masker of zoom.
    if ((soort === 'zweep' || soort === 'op') && s < 0.02) return e < 0.5 ? vorige : huidige;
    // Het filtergebied ligt vast op het hele beeld plus een rand (userSpaceOnUse). Een gebied in procenten van de inhoud
    // liet resvg vastlopen als die inhoud bijna buiten beeld stond en knipmaskers bevatte (YS55 beeld 864, YS56 beeld 667).
    const gebied = `filterUnits="userSpaceOnUse" x="-200" y="-200" width="${W + 400}" height="${H + 400}"`;
    if (soort === 'zweep') {
      return `<defs><filter id="${id}" ${gebied}><feGaussianBlur stdDeviation="${(70 * s).toFixed(1)} 0"/></filter></defs>` +
        `<g filter="url(#${id})"><g transform="translate(${(-W * e).toFixed(1)} 0)">${vorige}</g><g transform="translate(${(W * (1 - e)).toFixed(1)} 0)">${huidige}</g></g>`;
    }
    if (soort === 'op') {
      return `<defs><filter id="${id}" ${gebied}><feGaussianBlur stdDeviation="0 ${(70 * s).toFixed(1)}"/></filter></defs>` +
        `<g filter="url(#${id})"><g transform="translate(0 ${(-H * e).toFixed(1)})">${vorige}</g><g transform="translate(0 ${(H * (1 - e)).toFixed(1)})">${huidige}</g></g>`;
    }
    if (soort === 'masker') {
      return `${vorige}<defs><clipPath id="${id}"><circle cx="540" cy="900" r="${(1300 * e).toFixed(1)}"/></clipPath></defs><g clip-path="url(#${id})">${huidige}</g>`;
    }
    if (soort === 'zoom') {
      // de nieuwe scène staat er volledig onder (geen zwarte randen); de vorige vliegt naar voren en vervaagt
      const zv = 1 + 0.7 * e;
      return `${huidige}<g opacity="${(1 - e).toFixed(3)}" transform="translate(540 900) scale(${zv.toFixed(3)}) translate(-540 -900)">${vorige}</g>`;
    }
    // flits (standaard): de nieuwe scène met een witte flits erover die wegebt
    return `${huidige}<rect width="${W}" height="${H}" fill="#FFFFFF" opacity="${(1 - e).toFixed(3)}"/>`;
  }

  // ------------------------------------------------------------ diepte
  // Gedeelde defs: schaduw voor getekende voorwerpen, licht van linksboven, vignet aan de randen.
  const DEFS = `<defs>
<filter id="sch" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="22" stdDeviation="26" flood-color="#000000" flood-opacity="0.30"/></filter>
<filter id="schKlein" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#000000" flood-opacity="0.25"/></filter>
<radialGradient id="licht" cx="0.18" cy="0.12" r="0.9"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<radialGradient id="vignet" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.38"/></radialGradient>
</defs>`;

  // ------------------------------------------------------------ krabbels (stijl 2)
  // Met de hand getekende aantekeningen in signaalrood die zichzelf tekenen, zoals een onderzoeker op een dossier doet:
  //   krabbel.cirkel(cx, cy, rx, ry, { t, start })   een lus die iets omcirkelt (iets meer dan één ronde)
  //   krabbel.pijl(x1, y1, x2, y2, { t, start })     een gebogen pijl naar iets toe
  //   krabbel.streep(x1, y, x2, { t, start })        een onderstreping met een kleine golf
  const dPad = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const lengte = pts => pts.reduce((a, p, i) => i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
  const lijn = (pts, p, kleur, dikte) => { const L = lengte(pts);
    return `<path d="${dPad(pts)}" fill="none" stroke="${kleur}" stroke-width="${dikte}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${L.toFixed(1)} ${(L + 10).toFixed(1)}" stroke-dashoffset="${(L * (1 - p)).toFixed(1)}"/>`; };
  const krabbel = {
    cirkel(cx, cy, rx, ry, { t, start = 0, duur = 0.5, kleur = K.signaal, dikte = 15, draai = -6 } = {}) {
      if (api.opname) api.opname(api.sceneStart + start, 'kras');
      const p = uit((t - start) / duur); if (p <= 0) return '';
      const n = 72, rond = 1.13, a0 = -Math.PI * 0.62, pts = [];
      for (let i = 0; i <= n; i++) { const f = i / n, a = a0 + rond * 2 * Math.PI * f, r = 1 + 0.035 * Math.sin(f * 9) + 0.07 * f;
        pts.push([cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)]); }
      return `<g transform="rotate(${draai} ${cx} ${cy})">${lijn(pts, p, kleur, dikte)}</g>`;
    },
    pijl(x1, y1, x2, y2, { t, start = 0, duur = 0.4, kleur = K.signaal, dikte = 13, bocht = 0.28 } = {}) {
      if (api.opname) api.opname(api.sceneStart + start, 'kras');
      const p = uit((t - start) / duur); if (p <= 0) return '';
      const mx = (x1 + x2) / 2 - (y2 - y1) * bocht, my = (y1 + y2) / 2 + (x2 - x1) * bocht, pts = [];
      for (let i = 0; i <= 30; i++) { const f = i / 30; pts.push([(1 - f) ** 2 * x1 + 2 * (1 - f) * f * mx + f * f * x2, (1 - f) ** 2 * y1 + 2 * (1 - f) * f * my + f * f * y2]); }
      let s = lijn(pts, p, kleur, dikte);
      const q = klem((p - 0.8) / 0.2);
      if (q > 0) { const [ax, ay] = pts[28], h = Math.atan2(y2 - ay, x2 - ax), k = 34 * q;
        s += `<path d="M ${(x2 - k * Math.cos(h - 0.5)).toFixed(1)} ${(y2 - k * Math.sin(h - 0.5)).toFixed(1)} L ${x2} ${y2} L ${(x2 - k * Math.cos(h + 0.5)).toFixed(1)} ${(y2 - k * Math.sin(h + 0.5)).toFixed(1)}" fill="none" stroke="${kleur}" stroke-width="${dikte}" stroke-linecap="round" stroke-linejoin="round"/>`; }
      return s;
    },
    streep(x1, y, x2, { t, start = 0, duur = 0.35, kleur = K.signaal, dikte = 13 } = {}) {
      if (api.opname) api.opname(api.sceneStart + start, 'streep');
      const p = uit((t - start) / duur); if (p <= 0) return '';
      const pts = []; for (let i = 0; i <= 24; i++) { const f = i / 24; pts.push([x1 + (x2 - x1) * f, y + 5 * Math.sin(f * 7) - 6 * f]); }
      return lijn(pts, p, kleur, dikte);
    },
  };

  const api = { kin, camera, overgang, krabbel, OVERGANG_DUUR, DEFS, veer, klem, uit, zacht, sceneStart: 0, opname: null };
  return api;
};
