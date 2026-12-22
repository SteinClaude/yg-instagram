// YS59P — PROEFVERSIE van YS59 (Why is Santa red?) met een kwaliteitsupgrade rond het duo (wo 16 dec 2026).
// Opdracht Andries wo 16 dec 2026 (gesproken): "de poppetjes houden we echt wel hetzelfde, maar alles daaromheen even upgraden",
// beter script, beter informatief deel, betere graphics en weergave. Dit is een proef: geen pakket, niets ingepland.
// Wat anders is dan YS59: (1) strakker script: twee vulscènes eruit; (2) een tijdlijnband onder het uitlegvlak die tijdens
// het verhaal meegroeit (1830s, 1869, 1920s, 1931) zodat de kijker steeds ziet waar we zijn; (3) elke bron als vaste feitenkaart
// met jaartal in plaats van alleen een balkje. Poppetjes, stemmen, decors en tekst van de bronnen blijven gelijk.
const B = require('./YS59.cjs');
const I = '#16161A', ROOD = '#D9432B', GRIJS = '#8A8F99', VLAK = '#FBF7EC';
const klem = x => Math.max(0, Math.min(1, x)), f1 = x => (+x).toFixed(1);
// scène (index in het geknipte script) -> hoeveel punten van de tijdlijn al gehaald zijn
const PUNTEN = [['1830s', 215], ['1869', 415], ['1920s', 625], ['1931', 835]];
const tijdlijn = (h, n, nieuw) => {
  if (n <= 0) return '';
  const y = 1022, aan = klem(h.t / 0.3);
  let g = `<g opacity="${aan.toFixed(3)}"><rect x="150" y="${y - 18}" width="780" height="36" rx="12" fill="${VLAK}" fill-opacity="0.94" stroke="${I}" stroke-width="5"/>`;
  g += `<path d="M 190 ${y} L 890 ${y}" stroke="${GRIJS}" stroke-width="6" stroke-linecap="round" stroke-opacity="0.45"/>`;
  const klaar = PUNTEN[Math.min(n, 4) - 1][1];
  g += `<path d="M 190 ${y} L ${klaar} ${y}" stroke="${ROOD}" stroke-width="8" stroke-linecap="round"/>`;
  PUNTEN.forEach(([t, x], i) => {
    const gehaald = i < n, nu = i === n - 1, puls = nu ? 1 + 0.18 * Math.sin(h.t * 6) : 1;
    g += `<circle cx="${x}" cy="${y}" r="${f1(9 * puls)}" fill="${gehaald ? ROOD : VLAK}" stroke="${I}" stroke-width="4"/>`
      + `<text x="${x + 16}" y="${y + 7}" text-anchor="start" font-family="IBM Plex Mono" font-weight="700" font-size="20" fill="${gehaald ? I : GRIJS}">${t}</text>`; });
  return g + '</g>'; };
// welke scènes (uit YS59) krijgen welk aantal punten; de rest blijft schoon
const NAAR = { 4: 1, 5: 2, 7: 3, 8: 3, 10: 4, 11: 4 };
const VERVALT = new Set([3, 9]);   // twee vulscènes: "So they did make him red!" en "And then came Coca-Cola?"
const scenes = [];
B.scenes.forEach((s, i) => {
  if (VERVALT.has(i)) return;
  const n = NAAR[i] || 0, oud = s.teken;
  scenes.push({ ...s, teken: h => oud(h) + tijdlijn(h, n) });
});
module.exports = { ...B, code: 'YS59P', map: '2026-12-16-YS59P-santa-proef', nummer: 'No. 59', scenes };
