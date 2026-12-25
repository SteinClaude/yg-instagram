// De cijfers van Instagram: volgers per account, en likes en reacties per geplaatste post.
//
// Besluit van Andries, wo 23 dec 2026 (EVA-11): "Eerst wat al kan (Recommended)". Volgers, likes en reacties,
// met de sleutels die er al zijn; het script probeert ook of weergaven lukken.
// Andries, vr 25 dec 2026 (EVA-21), op de vraag of het aan mag: "1keer per dag is genoeg".
//
// Dit draait in een eigen stap van .github/workflows/plaatsen.yml, ná het plaatsen en ná het bewaren van het
// logboek. Het raakt planning.json, gedaan.json, status.json en sleutel.json niet aan, plaatst nooit iets en
// eindigt altijd goed: gaat het lezen mis, dan heeft het plaatsen daar geen last van.
//
// De map en de logboeken van Actions zijn OPENBAAR. In cijfers.json en in het logboek staan daarom alleen het
// label uit src/accounts.cjs, getallen, en het id van een post zoals het al in gedaan.json staat. Nooit een
// naam, een accountnummer, een link of de letterlijke foutmelding van Instagram (die noemt soms het nummer):
// van een fout blijft alleen de code over. Een post die de automaat niet plaatste, telt alleen mee in `posts`.
'use strict';
const fs = require('fs'), path = require('path');
const IG = require('./instagram.cjs');
const T = require('./accounts.cjs');

const WORTEL = path.join(__dirname, '..');
const BESTAND = path.join(WORTEL, 'cijfers.json');
const GEDAAN = path.join(WORTEL, 'gedaan.json');

const VANAF_UUR = 20;             // één keer per dag: de eerste start vanaf acht uur 's avonds (de vaste start van 20:05)
const TE_OUD_UUR = 28;            // viel die start een avond uit, dan leest de eerste start daarna
const DAGEN = 90;                 // zoveel dagstanden van de volgers blijven staan
const POSTS = 50;                 // zoveel posts per account per keer
const WEERGAVEN = 25;             // van zoveel posts vragen we ook de weergaven (één vraag per post)
const WACHT_MS = 20000;           // langer wachten we niet op één antwoord

const leesJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const geheel = n => (Number.isInteger(n) && n >= 0 ? n : null);
const moment = (d = new Date()) => {
  const p = new Intl.DateTimeFormat('nl-NL', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
    .formatToParts(d).reduce((a, x) => (a[x.type] = x.value, a), {});
  return { dag: `${p.year}-${p.month}-${p.day}`, tekst: `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}` };
};

// Eén keer per dag. Nog nooit gelezen: meteen.
function magLezen(laatste, nu) {
  const toen = Date.parse(laatste || '');
  if (!Number.isFinite(toen) || toen > nu.getTime()) return true;
  const a = moment(new Date(toen)), b = moment(nu);
  if (a.dag === b.dag) return false;
  return Number(b.tekst.slice(11, 13)) >= VANAF_UUR || nu - toen >= TE_OUD_UUR * 3600e3;
}

// Alleen de code van een fout, nooit de tekst.
function foutCode(e) {
  const m = /\(code (\d+)(?:\/(\d+))?\)/.exec(String(e && e.message));
  return m ? `Instagram weigerde (code ${m[1]}${m[2] ? `/${m[2]}` : ''})` : 'geen antwoord van Instagram';
}
function vraag(pad, velden) {
  let klok;
  const grens = new Promise((_, nee) => { klok = setTimeout(() => nee(new Error('te lang gewacht')), WACHT_MS); });
  return Promise.race([IG.api(pad, velden), grens]).finally(() => clearTimeout(klok));
}

async function leesAccount(geheim, oud, bekend, nu) {
  const profiel = await vraag(`/${geheim.id}`, { fields: 'followers_count,media_count', access_token: geheim.token });
  const volgers = geheel(profiel.followers_count);
  if (volgers === null) return { ...oud, fout: 'Instagram gaf geen aantal volgers' };
  const dagen = (Array.isArray(oud.dagen) ? oud.dagen : []).filter(d => d && d.dag !== nu.dag);
  dagen.push({ dag: nu.dag, tijd: nu.tekst.slice(11), volgers });
  const uit = { gelezen: nu.tekst, volgers, posts: geheel(profiel.media_count), dagen: dagen.slice(-DAGEN), items: Array.isArray(oud.items) ? oud.items : [], weergaven: oud.weergaven || null, fout: null };

  // Per post. Lukt dit niet, dan blijven de volgers van hierboven gewoon staan.
  try {
    const { data } = await vraag(`/${geheim.id}/media`, { fields: 'id,like_count,comments_count', limit: POSTS, access_token: geheim.token });
    const eigen = (Array.isArray(data) ? data : []).filter(m => m && bekend.has(String(m.id)));
    const vorige = new Map(uit.items.map(i => [i.id, i]));
    uit.items = eigen.map(m => ({ media: String(m.id), id: bekend.get(String(m.id)), likes: geheel(m.like_count), reacties: geheel(m.comments_count) }));
    uit.weergaven = null;
    for (const i of uit.items.slice(0, WEERGAVEN)) {
      try {
        const r = await vraag(`/${i.media}/insights`, { metric: 'views', access_token: geheim.token });
        const w = r.data && r.data[0];
        const n = geheel(w && w.total_value ? w.total_value.value : w && w.values && w.values[0] ? w.values[0].value : undefined);
        if (n !== null) { i.weergaven = n; uit.weergaven = 'ja'; }
      } catch (e) {
        // Geen recht op weergaven geldt voor het hele account: dan vragen we de rest niet meer.
        if (uit.weergaven !== 'ja') { uit.weergaven = `nee: ${foutCode(e)}`; break; }
        const was = vorige.get(i.id); if (was && Number.isInteger(was.weergaven)) i.weergaven = was.weergaven;
      }
    }
    for (const i of uit.items) delete i.media;
  } catch (e) { uit.fout = `likes en reacties: ${foutCode(e)}`; }
  return uit;
}

async function lees({ env = process.env, altijd = false, nu = new Date() } = {}) {
  const geheimen = T.leesGeheimen(env), oud = leesJson(BESTAND) || {}, tijd = moment(nu);
  if (!altijd && !magLezen(oud.moment, nu)) { console.log('cijfers: vandaag al gelezen, of nog geen acht uur; deze keer niet'); return false; }
  const logboek = (leesJson(GEDAAN) || {}).items || [];
  const bekend = new Map(logboek.filter(i => i && i.mediaId && i.id).map(i => [String(i.mediaId), i.id]));
  const uit = { uitleg: 'Volgers per account, likes en reacties per post. Gelezen door src/cijfers.cjs. Zonder namen, nummers en links.', moment: nu.toISOString(), gelezen: tijd.tekst, accounts: { ...(oud.accounts || {}) } };
  let goed = 0;
  for (const a of T.ACCOUNTS) {
    const g = geheimen[a.naam];
    if (!g || !g.token || !g.id) continue;
    const was = uit.accounts[a.naam] || {};
    try {
      const n = await leesAccount(g, was, bekend, tijd);
      uit.accounts[a.naam] = { naam: a.label, ...n };
      if (n.gelezen === tijd.tekst) goed++;
      console.log(`cijfers: ${a.label} ${n.gelezen === tijd.tekst ? `gelezen, ${n.items.length} posts, weergaven ${n.weergaven || 'niet gevraagd'}` : 'niet gelezen'}${n.fout ? ` (${n.fout})` : ''}`);
    } catch (e) {
      uit.accounts[a.naam] = { ...was, naam: a.label, fout: foutCode(e) };
      console.log(`cijfers: ${a.label} niet gelezen (${foutCode(e)})`);
    }
  }
  if (!goed && !Object.keys(uit.accounts).length) { console.log('cijfers: geen account ingesteld'); return false; }
  if (!goed) uit.moment = oud.moment || null;                  // niets gelezen: de volgende start probeert het opnieuw
  fs.writeFileSync(`${BESTAND}.tmp`, JSON.stringify(uit, null, 1) + '\n');
  fs.renameSync(`${BESTAND}.tmp`, BESTAND);
  return true;
}

module.exports = { lees, magLezen, foutCode };
if (require.main === module) {
  lees({ altijd: process.argv.includes('--nu') })
    .catch(() => console.log('cijfers: niet gelukt; het plaatsen heeft hier geen last van'))
    .finally(() => process.exit(0));
}
