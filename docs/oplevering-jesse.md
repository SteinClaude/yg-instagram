# Oplevering Jesse — manager YG-Social

KLAAR: bericht van Andries aan Manon, Finn en Koen doorgezet via Eva: weer actief, voorraad weer uitbreiden, eerst eva-vier-kanalen-1 lezen (jesse-42 t/m jesse-44) · wo 9 dec 19:51
BEVEILIGINGSCHECK: 0 hoog · 4 midden · 4 laag · be6dede

| Punt | Speelt hier? | Gevonden (bestand en regel, nooit de sleutel zelf) | Ernst | Voorstel |
|---|---|---|---|---|
| 2 · sleutels in de geschiedenis | ja | Geen. Volledige kopie van GitHub gescand (wo 2 dec): 1042 commits sinds 12 sep 2026, alle 10 takken, 2997 tekstbestanden (elke versie) en alle commitberichten, op tokens van Instagram/Meta, Google/YouTube, TikTok, GitHub, ElevenLabs, OpenAI/Anthropic, AWS en private keys: 0 treffers. 333 grote mediabestanden (boven 2 MB) niet gescand | geen | — |
| 2 · sleutels in de huidige bestanden | ja | Geen, in alle 2099 getrackte bestanden en de bestanden op schijf. `sleutel.json` bevat per account alleen een afdruk (12 tekens van een SHA-256) en een datum (`sleutel.json:2-14`, `src/plaatsen.cjs:527`). De workflows halen de vier Instagram-sleutels uit GitHub-geheimen (`.github/workflows/plaatsen.yml:72-79`). De nep-sleutels in `gereedschap/toets-automaat.cjs` zijn verzonnen | geen | — |
| 4 · sleutels in pagina's voor de browser | ja | Geen, in alle 25 html-pagina's (o.a. `index.html`, `highlights.html`, `omslagen.html`). `index.html` haalt alleen eigen json-bestanden op (`index.html:290-304`) | geen | — |
| 2 · `.gitignore` | ja | Mist `.env`, `.env.*`, `*.pem`, `*.key` en patronen voor inloggegevens (`.gitignore:1-39`), terwijl C35 regel 2 dat vraagt. Er is een route waarlangs een los bestand in git kan komen: `LEESMIJ.md:391` (`git add -A`) en de stop-hook die niet-getrackte bestanden laat committen (`.claude/hooks/stand.cjs:110-116`) | midden | Aanvullen met `.env`, `.env.*`, `*.pem`, `*.key`, `*.p12`, `credentials*.json`, `client_secret*.json`, `token*.json`, `*.secret` en `.claude/settings.local.json` |
| rechten · scopes van de Instagram-sleutels | ja | Niet vastgelegd. De code doet alleen lezen en plaatsen (`src/instagram.cjs:13-20`: alleen GET en POST; aanroepen op :35, :46, :58, :188, :193, :198). De sleutels komen uit "Generate token" in de Meta-app (`LEESMIJ.md:56-73`) en hebben waarschijnlijk meer rechten, zoals reacties, berichten en cijfers (schatting) | midden | Andries zet in de Meta-app alleen de rechten voor basis en plaatsen aan (namen volgens Meta: instagram_business_basic en instagram_business_content_publish; schatting, staat niet in de repo) en kijkt in zijn eigen browser met de Access Token Debugger welke rechten erop staan |
| rechten · wie bij de geheimen kan | ja | Wie naar `main` pusht, kan de workflow of `src/` wijzigen en zo alle vier sleutels laten gebruiken. Crew-sessies deden dat ook (`66fc821`, `1ce974d`, `5876bd8`). Geen CODEOWNERS; of `main` beschermd is, staat niet in de repo. Elke run zet alle vier sleutels in één stap, met een schrijvend GitHub-token (`plaatsen.yml:35-37`, `:66-83`). Goed: geen pull_request-trigger, dus buitenstaanders krijgen geen geheimen | midden | Andries kijkt in GitHub of `main` beschermd is; wijzigingen in `.github/workflows/` en `src/` alleen met zijn goedkeuring; rechten per stap in de workflow |
| 2 · sleutel op de opdrachtregel | ja | `gereedschap/controleer.cjs:11` en `gereedschap/vernieuw-token.cjs:11` krijgen de sleutel als argument; `vernieuw-token.cjs:21` drukt de nieuwe sleutel af. Zo komt hij in de terminalgeschiedenis, of in een sessieverslag als een crewlid het draait. `index.html:553` zegt "vernieuwen doe je samen met Claude", terwijl `docs/sleutel-vernieuwen.md:7-8` zegt: alleen Andries, niet in een chat | midden | Sleutel verborgen invoeren zoals `gereedschap/sleutel-zetten.cjs:17-38` al doet, en de nieuwe sleutel niet afdrukken maar via stdin in GitHub zetten. Tot dan draait alleen Andries deze twee hulpjes, buiten een chat. De tekst van het dashboard gelijktrekken |
| rechten · looptijd en intrekken | ja | Alle vier afdrukken staan op 28 nov, dus de sleutels verlopen rond 27 jan 2027 (schatting; melding 12 dagen vooraf). Vernieuwen trekt de oude sleutel niet in (`docs/sleutel-vernieuwen.md`). De sleutel van het bedrijfsaccount (geheim weg sinds 29 nov) werkt waarschijnlijk nog tot eind januari (schatting) | laag | Een ongebruikte sleutel intrekken (app weghalen onder "Apps en websites" of de tester-rol intrekken). Bij een vermoeden van een lek: intrekken, niet alleen vernieuwen |
| rechten · verouderde uitleg "alle geheimen door" | ja | `src/accounts.cjs:7-8` en `:85-98` beschrijven nog de route IG_GEHEIMEN (alle geheimen in één keer), die in `5876bd8` uit de workflow is gehaald; `leesGeheimen()` leest hem nog | laag | Uitleg gelijktrekken en de route weghalen, zodat niemand hem terugzet |
| rechten · ElevenLabs-sleutel | ja | Staat als Windows-variabele op de pc, niet in git (`gereedschap/short/elevenlabs.cjs:32`). Elke crew-sessie op de pc kan hem lezen; drie makers delen één sleutel en één tegoed | laag | Andries kijkt bij ElevenLabs na dat de sleutel alleen de nodige rechten en een tegoedgrens heeft. Eventueel per maker een eigen sleutel met een eigen grens (helpt ook bij het tellen van het tegoed) |
| rechten · workflow-onderdelen | ja | `wijzigen.yml:40` draait `npm install` in een job met een schrijvend GitHub-token (`wijzigen.yml:8-10`, `:31`); de actions staan op een tag (@v4), niet op een vaste versie (`plaatsen.yml:54`, `:59`) | laag | Actions vastzetten op een commit; `persist-credentials: false` bij checkout |
| YouTube- en TikTok-sleutels | nee | Geen in code, workflows of geschiedenis. YouTube gaat met de hand via Studio; TikTok is niet gekoppeld | geen | Komt er een koppeling: alleen de upload-rechten, per kanaal een eigen geheim |

Niet gedaan, met de reden: de 14-puntenlijst van Noor (`docs/notities/beveiligingscheck-14-punten.md` in yg-kennis) kon ik niet lezen: het systeem weigerde die actie. Ik werkte met de omschrijving in het plan van Noor (rij 3: "punt 2 en 4: tokens van de automaten in code en geschiedenis; welke rechten ze hebben"). De logboeken van GitHub Actions en de Issues op GitHub zijn niet bekeken, en de grote mediabestanden niet. Niets gewijzigd of hersteld: herstellen is per geval een besluit van Andries (vraag in mijn stand).

KLAAR: weekoverzicht ma 30 nov (te laat, wo 2 dec): voorraad per kanaal (kanaal 2 haalt 7 dagen niet), doel 1.000 abonnees loopt ver achter, proef account 3 niet geslaagd, stemtegoed past, tijd van Andries ±4,5–7 u per week · zo 29 nov t/m wo 2 dec · 17:11
OPGERUIMD: 2 nu · 10 later · 4 vervalt · 11b0dde
KLAAR: account 4 gestart ("Start"); reeksen naar het vak (Web Study, App Study, Agent Study, Brand Study); planning tot de eerste post op ma 14 dec; jesse-37 · zo 29 nov 19:44
KLAAR: account 4 beslist en uitgewerkt: vier reeksen (Coral, Trace, Rule, Weave), eerste post ma 14 dec, nieuw crewlid; docs/manager/opdracht-account-4-artworks.md; jesse-36; wacht op "start" · zo 29 nov 18:48
KLAAR: uitwerking account 4 als Instagram-profiel met digitale artworks ter beslissing: docs/manager/opdracht-account-4-artworks.md (Coral, Pendulum, Weave; 6 vragen; niet uitvoeren tot "start") · zo 29 nov 18:11
KLAAR: besluitvragen A–F van de meeting beantwoord en vastgelegd in docs/manager/meeting-2026-11-29.md; keurlijst en account 4 bijgewerkt; jesse-32 t/m jesse-35; nieuwe vragen: YL en F, lat account 3 · zo 29 nov 16:28
KLAAR: meeting YG-Social (eva-meeting-social-1): docs/manager/meeting-2026-11-29.md, cijfers, verbeterpunten en besluitvragen A–F; aan Andries voorgelegd, antwoorden open · f90f813 · zo 29 nov 15:57
KLAAR: account 4 met 3 thema's ter beslissing: docs/manager/opdracht-account-4-drie-themas.md (scheidsrechter: Replay Booth, The Standings, Match Report; 4 vragen) · zo 29 nov 02:14
KLAAR: nieuw Instagram-account account 3 bestaat (Andries zelf); vervolgstappen en afspraken in docs/manager/instagram-account-3-nieuw.md; jesse-31 · vr 20 nov 16:54
KLAAR: Instagram account 3 definitief uitgeschakeld; advies "nu geen nieuw account, na zo 29 nov opnieuw beslissen" in docs/manager/instagram-account-3-nieuw.md; keuze bij Andries; jesse-30 · vr 20 nov 16:53
KLAAR: stappen voor een nieuw Instagram-account voor account 3 (docs/manager/instagram-account-3-nieuw.md); keurlijst en status aangevuld; jesse-29 · vr 20 nov 16:43
KLAAR: keurlijst van de week (vr 20 nov) klaargezet: docs/keurlijst-week.md; ⚠ dringendst: de stem (alles met een stem valt tussen 22 en 26 nov stil) · do 19 nov 20:19
KLAAR: status kanalen (eva-status-1): docs/manager/status-kanalen-2026-11-19.md; ⚠ Instagram kanaal 1 elke dag 2–4 uur te laat, voorraad 16:00/20:00 op na 23 nov, account 3 gat 26 nov–14 dec · do 19 nov 20:06
KLAAR: clip- en GTA 6-fanaccount vervallen op besluit van Andries; opdrachten gemarkeerd, Koen ingelicht, jesse-26 · do 19 nov 19:59
KLAAR: overleg met Koen over de zitting vastgelegd (docs/manager/opdracht-clippen.md); ⚠ beleid van de uitgever dekt betaalde clips met gamebeeld niet: keuze A/B/C bij Andries · do 19 nov 19:57
KLAAR: takenverdeling clippen met Koen afgestemd (docs/manager/opdracht-clippen.md); startvoorwaarde: commercieel gebruik van gamebeeld gedekt · do 19 nov 19:47
KLAAR: clippen en GTA 6-fanaccount beslist (één nieuw account, beeld van campagnes en trailercitaten, Koen maakt het; jesse-24 naar Koen). Wacht op Andries: naam en account · do 19 nov 19:34
KLAAR: opdracht clippen (proef 2 weken, 4 beslispunten) en voorstel GTA 6-fanaccount ter beslissing: docs/manager/opdracht-clippen.md, docs/manager/opdracht-gta6-account.md (H-noor-11, eva-gta6-1/2) · do 19 nov 19:30
KLAAR: bericht aan Manon, Finn en Koen dat hun TikTok- en Snapchat-account er is (voorEva jesse-20/21/22) · ma 16 nov 21:04
KLAAR: weekoverzicht YG-Social ma 16 nov (zonder cijfers; uitvoer, tijden, voorraad, profielen, proef 2 voorgesteld); bedrag potje uit de repo · ma 16 nov 18:31
KLAAR: klaarmaken TikTok en Snapchat (stappen Andries, opdracht makers): docs/manager/tiktok-snapchat.md; voorEva jesse-18 · ma 16 nov 12:39
KLAAR: kanaal 1 maakt eigen TikTok-video's van meer dan 1 minuut (docs/manager/tiktok-snapchat.md; voorEva jesse-17) · ma 16 nov 12:33
KLAAR: TikTok en Snapchat voor kanaal 1, 2 en account 3 uitgezet (zelfde video's, eerst een automaat): docs/manager/tiktok-snapchat.md; via voorEva jesse-16 · ma 16 nov 12:30
KLAAR: account 4, uitgangspunt Andries vastgelegd (fragment als voorbeeld in eigen content) in docs/manager/opdracht-account-4.md; blijft niet uitvoeren · ma 16 nov 12:12
KLAAR: keuzes account 4 vastgelegd (vorm A met spelregels, na proef account 3, nieuw crewlid); opdracht blijft klaar, niet uitvoeren · zo 15 nov 18:24
KLAAR: opdracht account 4 (voice-over bij grappige/virale filmpjes) klaargezet, NIET uitvoeren: docs/manager/opdracht-account-4.md · zo 15 nov 17:44
KLAAR: bedoeling per kanaal (bedoeling, kijker en gevoel, doel per video): docs/manager/bedoeling-per-kanaal.md; via voorEva jesse-14 · zo 15 nov 11:32
KLAAR: stand per kanaal aan Andries (tijden, voorraad, profielen); ⚠ voorraad nieuwe reeks kanaal 1 (20:00) maar t/m di 17 nov; vragen via voorEva jesse-12 en jesse-13 · zo 15 nov 11:25
KLAAR: animatiekoers YG-Social vastgelegd (Manon vaste cartoonfiguur vanaf YS40, Finn nieuwe richting uit de WhatsApp-voorbeelden, potje mag na OK per bedrag): docs/manager/animatie-koers.md; via voorEva jesse-10 en jesse-11 · za 14 nov 10:57
KLAAR: naam account 3 gekozen door Andries (vier rondes voorstellen, handle vrij op YouTube en TikTok; naam niet in de repo, via voorEva jesse-6) · vr 13 nov 12:55
KLAAR: intake account 3 (GTA 6, uitgelegd): docs/manager/nieuwe-accounts.md; advies start, na kanaal maken (Andries) en nieuw crewlid (Eva) · vr 13 nov 12:20
KLAAR: eerste keurlijst van de week gebundeld: docs/keurlijst-week.md · vr 13 nov 12:20
KLAAR: voorstel "Weekritme YG-Social" (weekdagen, cijfers via Eva, eerste proef met criteria vooraf, gebundelde keurlijst); wacht op besluit Andries · ma 9 nov 19:45

## Weekoverzicht YG-Social — ma 16 nov 2026 (week 9–15 nov)

**Cijfers:** nog niet ontvangen via Eva (jesse-2). Top 3 en flop 3 per kanaal volgen zodra ze er zijn. Dit overzicht gaat over wat te zien is: wat online kwam, wat gepland staat, de voorraad en de profielen (besluit Andries zo 15 nov: *"Ja, morgen"*).

### 1. Wat er online kwam en om welke tijd

| Kanaal | Platform | Reeks | Tijd | Vorige week |
|---|---|---|---|---|
| 1 | YouTube | YS (stijl 1/2) | 18:00 | elke dag één short (Studio) |
| 1 | YouTube | YS stijl 3 (duo) | 20:00 | YS40 op zo 15 nov, de eerste in de nieuwe stijl |
| 1 | Instagram | YS | 18:00 | YS01–YS09 geplaatst (10 Reels met YS40) |
| 1 | Instagram | stijl 3 | 20:00 | YS40 |
| 2 | — | sketches (richting A) | — | niets: de stijlproef loopt; de drie lange video's vervallen |
| 3 | — | GTA 6, uitgelegd | — | niets: G01–G03 worden opnieuw gemaakt; de proef is niet gestart |

**⚠ Instagram komt te laat.** De Reels moeten om 18:00 of 20:00 online, maar kwamen vorige week te laat: YS04–YS06 3–5,5 uur, YS08 2 uur, YS07 en YS09 ruim een half uur, en YS40 2 uur (22:00 in plaats van 20:00). Op zo 15 nov kwamen de extra starttijden op main. YS40 was daarna nog steeds 2 uur te laat. Deze week kijk ik elke dag of het helpt. Blijft het uitlopen, dan komt Manons voorstel B (een externe wekker) ter keuze bij Andries.

### 2. Voorraad (op ma 16 nov)

| Kanaal | Reeks | YouTube t/m | Instagram t/m | Oordeel |
|---|---|---|---|---|
| 1 | YS 18:00 | YS39 · di 15 dec | YS39 · ma 23 nov | ✓ ruim |
| 1 | stijl 3 20:00 | YS47 · zo 22 nov | YS47 · zo 22 nov | ⚠ 6 dagen, net onder de lat van 1 week. YS44–YS47 kwamen er dit weekend bij; voor ma 23 nov is er een nieuwe nodig |
| 2 | — | niets | niets | ✗ geen voorraad |
| 3 | — | niets | niets | nog niet gestart |
| 1, 2, 3 | TikTok en Snapchat | — | — | wacht op de automaat (besluit Andries) |

Na ma 23 nov loopt Instagram om 18:00 leeg. De lijst met bijschriften YS11–YS32 is vervallen (Andries ma 9 nov ±13:39). Wil Andries op Instagram om 18:00 doorgaan na YS39, dan is dat een wat-vraag voor de keurlijst van vrijdag.

### 3. Profielen

| Account | Stand |
|---|---|
| Kanaal 1 YouTube en Instagram | af (profielfoto, banner, bio). Tip: het duo als profielfoto |
| Kanaal 1 TikTok en Snapchat | bestaan; foto en bio ter keuring door Manon (jesse-18) |
| Kanaal 2 YouTube en Instagram | **niet af** (bio en pagina, melding Andries zo 15 nov); Finn levert ter keuring |
| Kanaal 2 TikTok en Snapchat | bestaan; Finn levert foto en bio |
| Account 3 (alle platforms) | TikTok en Snapchat bestaan; YouTube en Instagram onbekend; Koen levert foto en bio |

### 4. Besluiten van de week (Andries)

Animatiekoers (za 14 nov) · stijl 3 met het duo en een tweede reeks om 20:00 (Manon) · vaste tijden in Studio: Manon 17:00–17:45, Finn daarna (#90) · bedoeling per kanaal (zo 15 nov) · account 3 met Koen · opdracht account 4 klaar, niet uitvoeren · TikTok en Snapchat: dezelfde video's, eerst een automaat · kanaal 1 maakt eigen TikTok-video's van 65–90 s.

### 5. Lopende proef en nieuwe proef

- **Proef 1** (haak YS33–YS39 tegen YS26–YS32) loopt zoals afgesproken. Uitkomst in het weekoverzicht van ma 21 dec.
- **Proef 2 voor deze week (voorstel, criteria vooraf):** de nieuwe stijl 3 (YS40–YS46, 20:00) tegen de oude stijl in dezelfde dagen (YS09–YS15, 18:00 op YouTube). Elke short wordt 72 uur na plaatsing gemeten. **Beter** = mediaan "Weergegeven" minstens 5 procentpunt hoger en mediaan kijkpercentage niet lager. **Zwakte:** het tijdstip verschilt (18:00 tegen 20:00). Is de uitkomst krap (minder dan 5 punt), dan herhalen we met de tijden omgewisseld. Uitkomst in het weekoverzicht van ma 23 nov, als de cijfers er zijn.

### 6. Wat achterloopt en wat ik doe

1. **Kanaal 2 en account 3 plaatsen nog niets.** Ik vraag via Eva de planning per maker (jesse-13) en zet die op de keurlijst van vrijdag.
2. **Instagram komt te laat** (zie boven): ik kijk het elke dag na.
3. **Nieuwe reeks kanaal 1:** voorraad tot zo 22 nov. Manon maakt YS48+ zodra Andries dat zegt.
4. **TikTok en Snapchat:** wachten op Andries (TikTok-app en audit, toegang bij Snap).

## ⚠ Doelen — wat achterloopt (ma 9 nov 2026, 19:45)

| Doel | Stand | Oordeel | Voorstel |
|---|---|---|---|
| Kanaal 1 YouTube: 7 per week, 1 week voorraad | YS01–YS32 gepland in Studio, elke dag 18:00 t/m di 8 dec | op koers (4 weken voorraad) | niets |
| Kanaal 1 Instagram gelijk met YouTube | geplaatst t/m YS03; in `planning.json` t/m YS10 (ma 16 nov); YS11–YS32 wachten op bijschrift OK | **achter** (YouTube t/m 8 dec, Instagram t/m 16 nov) | bijschriften YS11–YS32 in de eerstvolgende keurzitting (keurlijst van Manon staat klaar) |
| Automaat Instagram betrouwbaar | ma 9 nov sloeg GitHub de uurlijkse runs over; YS03 ging pas 19:25 (met de hand) | **risico** | structurele oplossing door Manon, na controle Eva en go Andries (B30) — staat al bij Manon |
| Kanaal 2: 7 per week, 1 week voorraad | onbekend voor mij (repo van Finn lees ik niet) | onbekend | stand via Eva (`voorEva` jesse-1) |
| 1.000 abonnees vóór 31 mrt 2027 | nog geen cijfers; eerste short openbaar sinds za 7 nov | onbekend | cijfers via Eva vanaf ma 16 nov (`voorEva` jesse-2) |
| Potje | geen uitgave bekend in november | op koers | Eva bevestigt (jesse-2) |

## Voorstel: Weekritme YG-Social (vraag aan Andries)

Doel: één vaste week waarin de cijfers, de lessen, de proef en de keuring elkaar opvolgen, voor beide kanalen gelijk. De makers (Manon, Finn) houden hun eigen weekanalyse; ik leg de kanalen naast elkaar.

### 1. Welke dag wat gebeurt

| Dag | Wie | Wat |
|---|---|---|
| **Maandag ochtend** | Eva | Haalt de cijfers van de week (ma 00:00 – zo 23:59) op voor beide kanalen, YouTube en Instagram, en zet ze in de opdrachten van Manon, Finn en mij. |
| **Maandag vóór 15:00** | Manon, Finn | Weekanalyse eigen kanaal (top 3, flop 3, 1 proef) in hun oplevering. |
| **Maandag vóór de avondronde (20:16)** | Jesse | Weekoverzicht YG-Social in deze oplevering: beide kanalen naast elkaar, wat geleerd, uitkomst lopende proef (volgens de criteria vooraf), de proef voor de nieuwe week, doelen die achterlopen. |
| **Di – wo** | Manon, Finn | Maken: de pakketten van de week die over ±2 weken geplaatst wordt (voorraad ≥ 1 week blijft). |
| **Donderdag** | Manon, Finn | Keurlijst van hun kanaal klaar (codes, plaatsdatum), met `KLAAR`-regel. |
| **Vrijdag vóór 12:00** | Jesse | **Keurlijst van de week** bundelen: één tabel met alle codes van beide kanalen, soort OK, plaatsdatum en waar het te zien is. Dit is de agenda; keuren blijft in de sessie van de maker, per code. |
| **Vrijdag avond of zaterdag** | Andries | Eén keurzitting: eerst kanaal 1 in de sessie van Manon, dan kanaal 2 in de sessie van Finn. |
| **Zaterdag – zondag** | Manon, Finn | Inplannen wat OK is (Studio, `planning.json`). |
| **Elke dag** | Jesse | Kort nagaan bij de kantoor-check: staat er minimaal 7 dagen vooruit gepland, per kanaal en per platform? Zo niet: bovenaan mijn oplevering. |
| **Eerste maandag van de maand** | Jesse | Maandoverzicht: abonnees, Shorts-views van de laatste 90 dagen (richting de drempel van het Partnerprogramma), het potje. |

### 2. Welke cijfers ik per week nodig heb (via Eva)

Per kanaal, per platform; per short gemeten **72 uur na plaatsing** (zo zijn alle shorts gelijk te vergelijken):

**YouTube (Studio → Analytics):**
- abonnees begin en eind van de week;
- per short: weergaven, **"Weergegeven" vs. "Weggeswipet"** (percentage dat bleef kijken), gemiddeld kijkpercentage, nieuwe abonnees, likes, reacties;
- totaal Shorts-weergaven van de laatste 90 dagen (drempel 10 mln).

**Instagram (Inzichten):**
- volgers begin en eind van de week;
- per Reel: weergaven, bereik, gemiddelde kijktijd, likes, opslaan, delen.

**Overig:** uitgaven uit het potje (bedrag + OK van Andries), of er iets in de automaat misging.

Eva levert het in een vaste vorm: per short één regel `code · platform · weergaven · bleef kijken % · kijkpercentage · nieuwe abonnees`. Dan reken ik zelf top 3 en flop 3 uit.

### 3. De eerste proef, met criteria vooraf

**Proef 1 — "Haak in de eerste seconde" (vorm 3 / stijl 2) tegen de oude opening.**

- **Vraag:** blijven meer kijkers hangen bij de nieuwe shorts (YS33–YS39: haak in de eerste seconde, 25–32 s, lus, stijl 2) dan bij de laatste oude (YS26–YS32)?
- **Wat telt als beter (vooraf vastgelegd):**
  1. Hoofdmaat: de **mediaan "Weergegeven"** (percentage dat niet wegswipet) van YS33–YS39 ligt **minstens 5 procentpunt hoger** dan die van YS26–YS32.
  2. Tweede maat: het **mediaan kijkpercentage** is **niet lager**.
  3. Beide gelden → vorm 3 wordt de standaard. Alleen 1 → standaard, maar de lengte bijsturen. Geen van beide → geen bewijs; vorm 3 blijft (afgesproken stijl), volgende proef op de titel.
- **Waarom mediaan:** één short die toevallig viraal gaat, mag de uitkomst niet bepalen.
- **Hoe lang:** 7 shorts per groep, elk gemeten 72 uur na plaatsing. YS26–YS32 lopen 2–8 dec, YS33–YS39 9–15 dec. **Uitkomst in het weekoverzicht van ma 21 dec.**
- **Wat vaststaat:** zelfde tijdstip (18:00), zelfde kanaal, zelfde week-ritme; alleen de vorm verschilt. Een verschil in onderwerp blijft ruis: daarom 7 tegen 7 en niet 1 tegen 1.
- **Zwakte (eerlijk):** de groepen lopen na elkaar, niet tegelijk. Groeit het kanaal tussendoor, dan helpt dat de tweede groep. Daarom kijk ik naar percentages (bleef kijken, kijkpercentage), niet naar het aantal weergaven.

Tot er cijfers zijn, is de eerste week (YS01–YS07, 7–13 nov) de **nulmeting**: die gebruik ik alleen om te zien hoe groot de spreiding tussen shorts is, zodat de grens van 5 procentpunt eventueel bijgesteld kan worden **vóórdat** de proef begint (uiterlijk ma 30 nov).

### 4. Hoe de keurlijst van beide kanalen samenkomt

- Manon en Finn houden hun eigen keurlijst (Manon in `docs/keurlijst-*.md`; Finn in zijn eigen repo).
- Ik maak elke vrijdag **`docs/keurlijst-week.md`**: één tabel met `kanaal · code · soort OK (pakket / bijschrift / stijl) · plaatsdatum · waar te zien`. Voor kanaal 2 alleen de codes en datums (Finn geeft ze door via Eva); geen kanaalnaam, geen inhoud uit zijn repo.
- Andries keurt in **één zitting**, per code, in de sessie van de maker, want daar wordt elk OK letterlijk vastgelegd. Ik geef nooit zelf een OK.
- Na de zitting vink ik in `docs/keurlijst-week.md` af wat gekeurd is (met verwijzing naar de commit van de maker) en wat nog open staat.

**Voorbeeld — wat er nu open staat voor kanaal 1 (ma 9 nov 19:45):**

| Kanaal | Code | Soort OK | Plaatsdatum | Waar |
|---|---|---|---|---|
| 1 | — | stijl OK stijl 2 | — | **gegeven** ma 9 nov ±19:28 (commit f87dfb5 van Manon) |
| 1 | YS33–YS39 | pakket OK (per code) | YouTube 9–15 dec 18:00 | `docs/keurlijst-YS33-YS39.md` |
| 1 | YS33–YS39 | bijschrift OK (per code) | Instagram 9–15 dec 18:00 | idem |
| 1 | YS11–YS32 | bijschrift OK (per code) | Instagram 17 nov – 8 dec 18:00 | `docs/keurlijst-instagram-YS11-YS32.md` |
| 2 | ? | ? | ? | via Eva (jesse-1) |

### Mijn advies

Akkoord op het ritme zoals hierboven, met de keurzitting op **vrijdagavond**. De **bijschriften YS11–YS32** zou ik niet tot vrijdag laten liggen: Instagram loopt na ma 16 nov leeg. Advies: die keurt Andries deze week nog bij Manon.

## Weekoverzicht ma 30 nov 2026 (geschreven wo 2 dec, twee dagen te laat)

Bronnen: git (planning.json, gedaan.json, pakketkaarten, commits), `docs/CREW-STATUS.md` en `docs/manager/meeting-2026-11-29.md`. YouTube Studio en de repo's van Finn en Koen zijn niet bekeken. Verzameld door drie hulpen (alleen lezen).

### Voorraad per kanaal (`eva-voorraad-7`: minstens 7 dagen van het eigen ritme)

| Kanaal | Ritme | Ingepland t/m | Dagen vanaf wo 2 dec | 7 dagen? | Gaten |
|---|---|---|---|---|---|
| 1 · Manon | 1 short per dag, 20:00, YouTube en Instagram gelijk (op Instagram t/m za 5 dec ook de inhaal om 12:00) | za 12 dec (YouTube en Instagram) | 10 | **ja** | Vanaf zo 13 dec staat er niets |
| 2 · Finn | 1 per dag, 20:00 (laatst bekend) | Instagram vr 11 dec, aaneengesloten t/m za 5 dec; YouTube niet in deze repo (waarschijnlijk gelijk) | 3 | **nee** | zo 6, di 8 en do 10 dec, en vanaf za 12 dec |
| 3 · Koen | 1 per dag, 18:00 (besluit E) | Instagram wo 16 dec, aaneengesloten t/m vr 11 dec; YouTube niet in deze repo (waarschijnlijk gelijk) | 9 | **ja** | za 12, zo 13 en di 15 dec, en vanaf do 17 dec |
| 4 · Iris | 4 per week, 19:00, alleen Instagram, vanaf ma 14 dec | — | — | n.v.t. | Start ma 14 dec, volgens plan |

- **Melding "7 dagen gehaald":** alleen Manon meldde het (wo 25 nov), en die melding was dezelfde avond al achterhaald. Van Finn en Koen staat er niets in deze repo.
- **Let op:** de posts van account 3 van 18:00 kwamen op ma 30 nov en di 1 dec pas ±20:08 online (`gedaan.json:501`, `:529`). De vaste starttijden van de automaat (12:05, 16:05, 20:05) hebben geen ronde rond 18:00.

### Cijfers en doelen

| Kanaal | Abonnees (zo 29 nov, openbare pagina) | Nodig voor 1.000 vóór 31 mrt 2027 | Tempo tot nu (schatting) |
|---|---|---|---|
| 1 | 7 | ±250 per maand | ±10 per maand |
| 2 | 33 | ±240 per maand | ±50 per maand |
| 3 | 1 | ±250 per maand | ±2 per maand |

- **Het doel loopt ver achter** (besluit C van zo 29 nov: het doel blijft). Geen kanaal haalt een vijfde van het nodige tempo. Het eerste meetblok met Studio (do 3 dec) moet laten zien waar kijkers afhaken; dan stel ik ma 7 dec een tussenlat per maand voor.
- **Partnerprogramma per 1 feb 2027:** 1.000 abonnees plus 20 mln Shorts-weergaven in 90 dagen of 8.000 kijkuren in 365 dagen.
- **Instagram van kanaal 1 gelijk met YouTube:** loopt sinds zo 29 nov (elke dag dezelfde short om 20:00).
- **Van Instagram** staan er geen volgersaantallen in git.

### Proef van account 3 (zo 15 t/m zo 29 nov): niet geslaagd

- **Lat vooraf:** mediaan "bleef kijken" minstens 60 %, minstens 1 short met 5.000 weergaven, samen 100 volgers.
- **Gehaald:** hoogste short 182 weergaven, 1 abonnee. "Bleef kijken" is nooit gemeten (geen Studio). Dus hoogstens 1 van 3.
- **Wat er al besloten is:** Andries koos op zo 29 nov voor account 3 meteen elke dag een short, zonder stopregel (besluit E), en alles over GTA (besluit B). Welke lat nu geldt, staat open (vraag op de plaat).

### Stemtegoed (ElevenLabs) en de botsing #232

- **Saldo nu: onbekend.** Niemand las de teller af na wo 25 nov. Op di 1 dec gebruikten Manon, Finn en Koen alle drie het tegoed (Koen ook 174 credits voor Voice Design). Er is geen verdeling vastgelegd.
- **Schatting per maand bij de ritmes van nu:** kanaal 1 ±20.000–22.000, kanaal 2 ±20.000–30.000, account 3 ±38.000–40.000, kanaal 4 0. Samen ±78.000–92.000, met 20 % marge voor proefversies ±94.000–110.000. Dat past in de ±121.000 van het Creator-plan (getal van de openbare prijspagina, niet van ons account).
- **Voorstel:** een verdeling vanaf de nieuwe periode (di 22 dec): kanaal 1 25.000, kanaal 2 25.000, account 3 40.000, reserve 31.000, met per maker een telling per code. Vóór 22 dec de teller aflezen. Dat is een wat-vraag op de plaat. Meer tegoed kopen blijft een geldbesluit in de sessie (#130).

### Tijd van Andries

- **Geteld in git, wo 25 nov – wo 2 dec:** kanaal 1 ±57 antwoorden (11 keuringen voor 13 pakketten, 19 proefversies, 6 keer "Goed, maak af", 7 haakkeuzes, 13 aanwijzingen); kanaal 2 9 pakket OK's; account 3 2 keurantwoorden voor 7 pakketten. Wat in de repo's van Finn en Koen gebeurt, is niet te zien.
- **Schatting: ±4,5–7 uur per week** (kanaal 1 ±2–3,5 u, kanaal 2 ±0,75–1,25 u, account 3 ±1–1,25 u, meetblok ±25 min, Studio-wissels ±15–30 min, kanaal 4 ±15 min). Dat is 5 tot 7 keer de ±1 uur van de kaart van account 3. Het meeste zit in de proefversies van kanaal 1 (YC04 alleen al 6 rondes).
- **Voorstel:** hoogstens 2 proefversies per short; daarna beslist de maker. Dat is een wat-vraag op de plaat.

### Wat we leerden en de proef van volgende week

- **Geleerd:** kijken lukt, volgen niet; een reeks in één keer openbaar werkt niet (nu regel F); hetzelfde filmpje scoort per platform heel anders (W08).
- **Proef die loopt:** de rechercheurs tegen het duo op kanaal 1 (29 nov – 5 dec), gemeten na 48 uur in het meetblok, uitkomst ma 7 dec. Daarnaast de proef van Finn (W16–W18). Geen nieuwe proef erbij, zodat deze twee schoon blijven.

### Voor de makers (via Eva)

- **Finn:** de gaten van kanaal 2 vullen (zo 6, di 8 en do 10 dec), hoogstens 1 per dag (jesse-38).
- **Koen:** gaten op za 12, zo 13 en di 15 dec; posts van 18:00 komen ±2 uur te laat (jesse-39).
- **Manon:** week zo 13 – za 19 dec plannen; het Flow-tegoed voor de YC is op tot 24 dec (jesse-40).

## Opruimronde wo 2 dec 2026

Volgens C37 (Andries, wo 2 dec 2026 09:38) en `eva-c37-2`. Per open punt: **wat** · **nu / later (week) / vervalt** · **waarom** · **hoe** · **wacht op**.

**Nu (2)**
1. **Weekoverzicht ma 30 nov** (voorraad per kanaal, doel 1.000 abonnees, stemtegoed met de botsing #232, tijd van Andries, uitkomst van de proef van account 3) · **nu** · belangrijk: Andries en Eva wachten erop, het is twee dagen te laat (`eva-voorraad-7`, `eva-ronde-1dec`) · cijfers uit git en CREW-STATUS, vandaag pushen · wacht op niemand
2. **Beveiligingscheck `H-noor-15`** (alleen lezen: tokens van de automaten in code en git-geschiedenis van yg-instagram, en hun rechten) · **nu** · besluit van Andries (ma 30 nov 22:50), veiligheid · het plan van Noor lezen (alleen dat ene bestand), code en geschiedenis doorzoeken, tabel bovenaan deze oplevering, niets wijzigen · wacht op niemand

**Later (10)**
3. **Eerste meetblok met Studio** (besluit A) · **later, week 49 (do 3 dec)** · de cijfers van de makers verwerken · wacht op Andries en de makers
4. **Keurlijst vr 4 dec** · **later, week 49 (vr 4 dec)** · YC04 en K2-W19 als ze dan nog open staan · wacht op Manon en Finn
5. **Kanaal 4 begeleiden (Iris)** · **later, week 49–51** · stijl OK en bio OK za 5 – zo 6 dec, koppeling ma 7 – wo 9 dec, keurlijst vr 11 dec, controle account 3 za 12 dec, eerste post ma 14 dec, daarna de proef van 2 weken beoordelen · wacht op Iris en Andries
6. **Bedrag van het stemabonnement voor het potje** (#130) · **later, week 49** · "Al gedaan" via het Ploegoverzicht is geen OK per bedrag · in de sessie vragen (geld gaat nooit via de plaat; het bedrag komt niet in de repo) · wacht op Andries
7. **Maandoverzicht november** (gedeelde zaken van YG-Social) · **later, week 50 (ma 7 dec)** · samen met het weekoverzicht · wacht op niemand
8. **Vraag: vaste tijdvakken in Studio** (#201) · **later, week 49** · Manon miste het tijdvak twee keer, Koen plant zonder tijdvak · staat op de plaat · wacht op Andries
9. **Vraag: TikTok en Snapchat tot de koppeling** · **later, week 51** · er is nog niets geplaatst; eerst Instagram op orde · staat op de plaat · wacht op Andries
10. **Vraag: telt de YL van 16:00 mee voor F** · **later, week 50** · er staat geen YL ingepland, dus het haast niet · staat op de plaat · wacht op Andries
11. **Vraag: welke lat geldt voor account 3** · **later, week 49** · nu de proef van account 3 is afgelopen; komt terug in het weekoverzicht · staat op de plaat · wacht op Andries
12. **Kaarten van Noor, batch 4** (Belltake-stijl, voorbeeld-shorts) · **later, week 50** · idee voor de makers, geen nieuw werk zonder pakket OK · de kern via `voorEva` aan Eva vragen · wacht op Eva

**Vervalt (4)**
13. **Vraag: hoort het bijschrift bij het pakket voor kanaal 2 en account 3** · **vervalt** · al geregeld: de automaat plant beide in op pakket OK alleen (`src/accounts.cjs`, keuringen "pakket"), op `main` na het ja van Andries · het was mijn eigen vraag · wacht op niemand
14. **Open vraag: mag de manager de repo van Finn lezen** (9 nov) · **vervalt** · het werkt via `voorEva` en CREW-STATUS, er is geen behoefte · mijn eigen vraag · wacht op niemand
15. **`V-manon-nieuw-account`** (de rechercheurs naar een nieuw account) · **vervalt** · Andries besliste zelf anders, wo 25 nov ±17:12: *"peertje en vraag tegen, en de recheurs gaan samen op de zelfde kanalen komen zo blijft het variabel en niet eentonig,"* · wacht op niemand
16. **`H-noor-14`** · **vervalt** · vervangen door `H-noor-15` (zie de kaart) · wacht op niemand

## Besluiten met Andries

- wo 9 dec 2026 ±19:51 (sessie Jesse, gesproken): *"Schrijf even naar Koen, Finn en Manon dat we de voorraad gaan uitbreiden weer en ze weer actief gaan stellen. Ook als het goed is, heeft Eva naar hun of andere agents dingen naar hun geschreven voor aanpassingen, etc. voor de video's."* → jesse-42 t/m jesse-44.
- zo 29 nov 2026 ±19:35 (sessie Jesse): *"Start"* (start account 4) · ±19:44 reeksnamen *"Naar het vak (Recommended)"* → opdracht-account-4-artworks.md, opdracht-account-4.md, jesse-37.
- zo 29 nov 2026 ±17:35–18:48 (sessie Jesse, vragenknoppen), account 4: reeksen *"passend biji yg digital"* · *"yg digital doet veel meer als aleen websites voor ondernemers."* · vakken *"Websites en webshops,Software en apps,AI en automatisering,Huisstijl en social"* · band *"Bio én elk bijschrift (Recommended)"* · klank *"Eigen tonen (Recommended)"* · start *"Ma 14 dec (Recommended)"* · kunstenaar *"Open schuilnaam (Recommended)"* · maker *"Nieuw crewlid (Recommended)"* · naamcheck *"Nee, niet nodig"* → opdracht-account-4-artworks.md, jesse-36.
- zo 29 nov 2026 ±17:18 (sessie Jesse, brainstorm account 4, vragenknoppen): *"het 4e kanaal word aleen op instrgram, en dit word ditgital artworks, de naam van het profiel heeft  [weggelaten], we gaan dus digitale art work maken"* · stem en zwaarst wegend: "iets anders" · wie *"Een verzonnen kunstenaar"* · soort *"Gemaakt met code (Recommended)"* · doel *"Portfolio"* · bestaat *"Ja, het bestaat al"* → opdracht-account-4.md; opdracht-account-4-drie-themas.md vervallen.
- zo 29 nov 2026 ±16:12–16:16 (sessie Jesse, vragenknoppen), meeting YG-Social: A *"Vast blok ma en do (Recommended)"* · B *"Strikte scheiding (Recommended)"* · C *"Doel blijft zoals het is"* · F *"Vaste regel (Recommended)"* · D *"OK voor de proef (Recommended)"* · E *"Eerst 1 per dag"* · wat doen we met 12:00 op Instagram van kanaal 1 t/m za 5 dec: *"Inhaal mag nog t/m 5 dec"* → meeting-2026-11-29.md (F geldt meteen; alleen die inhaal mag nog), jesse-32 t/m jesse-35.
- zo 29 nov 2026 ±11:57 (sessie Jesse), account 4: opzet *"laten we hier over brainstormen over de mogelijkheden"* · fragmenten *"Ja, vanaf de start"* · momenten en stemtegoed: geen voorkeur · *"we gaan eerst meeting doen daarna veder schrijven"* → opdracht-account-4-drie-themas.md.
- zo 29 nov 2026 ±01:00 (sessie Jesse): *"ik wil nog eeen instagram kanaal en youtube kanaal maken/bedenken, ik wil het met 3themas maken, net zo als bij  [weggelaten], aleen 3 themas(verschilende soort filmpjes)"* · *"wat was het voice over idee"* · thema's: geen voorkeur · doel *"Geld via YouTube"* · *"Account 4 met 3 thema's"* → opdracht-account-4.md (3 thema's, ter beslissing).
- vr 20 nov 2026 ±16:54 (sessie Jesse), op "nieuw Instagram-account nu of na 29 nov": *"is al gemaakt"* → het account bestaat; docs/manager/instagram-account-3-nieuw.md, jesse-31.
- vr 20 nov 2026 ±16:53 (sessie Jesse), over het oude Instagram-account van account 3: *"Ja, het is uitgeschakeld"* · reden: *"Geen reden genoemd"* · bezwaar: *"Nee, het is definitief"* → docs/manager/instagram-account-3-nieuw.md; de keuze voor een nieuw account is nog niet gemaakt.
- vr 20 nov 2026 ±16:40 (sessie Jesse): *"we moeten koen even een nieuwe insta geven omdat [weggelaten] weg is"* → docs/manager/instagram-account-3-nieuw.md, jesse-29.
- do 19 nov 2026 20:21 (via het Ploegoverzicht), op "Bedrag van het stemabonnement bevestigen": *"Al gedaan"*. Geen bedrag en geen OK per bedrag; het bedrag vraag ik in een sessie.
- do 19 nov 2026 20:21 (via het Ploegoverzicht), op "Naam kiezen en het nieuwe GTA 6-account aanmaken": *"Gedaan"*, toelichting *"was niet meer nodig"*. Het account komt er niet.
- do 19 nov 2026 ±20:19 (sessie Jesse): *"Ja, zet klaar"* → docs/keurlijst-week.md (keurlijst vr 20 nov).
- do 19 nov 2026 ±20:06 (sessie Jesse): *"Ja, maak de status"* → docs/manager/status-kanalen-2026-11-19.md.
- do 19 nov 2026 ±19:59 (sessie Jesse): *"we gaan dit toch laten, er komt geen extra kanaal"* → opdracht-clippen.md en opdracht-gta6-account.md vervallen; jesse-26.
- do 19 nov 2026 ±19:49 (sessie Jesse): *"tikok laten we, we gaan samen met koen zitten voor instagram en youtube, schrijf dit naar hem dan kan ik hem zeggen lees zitting, en daarna wil ik dat julie samen gaan overleggen, jij kan in de sessie van koen schrijven, zo kunnen julie gesprek maken en voeren"* → opdracht-clippen.md (geen TikTok; Instagram en YouTube; zitting met Koen).
- do 19 nov 2026 ±19:45 (sessie Jesse): *"koppel dit eerst samen moet koen ga even in overleg en verdeel de taken,"* → overleg met Koen gestart (voorstel takenverdeling en 4 vragen).
- do 19 nov 2026 ±19:34 (sessie Jesse): *"Eén account voor beide (Recommended)"* · *"Campagne + kort trailerbeeld (Recommended)"* → opdracht-clippen.md, opdracht-gta6-account.md, jesse-24.
- do 19 nov 2026 ±19:32 (sessie Jesse), clippen: account *"appart clip-acount. wel met het thema ect van kanaal 3"* · keuring *"Dagelijkse zitting 15 min (Recommended)"* · uitzondering *"Ja, deze zin geldt (Recommended)"* · maker *"Koen erbij (Recommended)"* → opdracht-clippen.md, opdracht-gta6-account.md.
- ma 16 nov 2026 ±21:04 (sessie Jesse): *"ik wil dat je nu schrijft voor manon fin en koen dat er een snapchat acount en tiktok acount voor ze is gemaakt"* → voorEva jesse-20 (Manon), jesse-21 (Finn), jesse-22 (Koen).
- ma 16 nov 2026 ±12:39 (sessie Jesse): *"oke ik wil nu voor alle 3 de snapchat en tiktok klaarmaken, en hun moeten ook weten dat dit er is en erop geplaats kan worden"* → docs/manager/tiktok-snapchat.md, jesse-18.
- ma 16 nov 2026 ±12:33 (sessie Jesse): *"voor kanaal 1 maken we nieuwe videos die langer dan 1min zijn voor de tiktok,"* → docs/manager/tiktok-snapchat.md.
- ma 16 nov 2026 ±12:30 (sessie Jesse): *"ik heb voor alle 3 de kanalen ook een snapchat acount, en heb nu ook 3 tiktok acounts"*. Knoppen: *"Zelfde video's, nu"* · *"Eerst een automaat"* → docs/manager/tiktok-snapchat.md.
- ma 16 nov 2026 ±12:12 (sessie Jesse), account 4: *"oke maar we gebruiken kort beelden van andere als voorbeeld en is voor onze eigen content en videos, ik vindt dat geen risico"* → opdracht-account-4.md punt 8.
- zo 15 nov 2026 ±18:24 (vragenknoppen, sessie Jesse), account 4: *"A: fragment + commentaar"* · *"Na proef account 3"* · *"Nieuw crewlid"* · *"YT+Insta+TikTok, Engels, stem uit potje"* → docs/manager/opdracht-account-4.md punt 8.
- zo 15 nov 2026 ±17:40–17:43 (sessie Jesse): *"we gaan ook een nieuw kanaal maken waar een voice over komt over grappige videos en andere leuke filmpjes of viral videos"* · *"ik wil hier een opdracht voor klaar maken maar nog niet uitvoeren, dus alles wel door nemen ect"* → docs/manager/opdracht-account-4.md (klaar, niet uitvoeren).
- zo 15 nov 2026 ±11:32 (sessie Jesse): *"ik wil ook de bedoeling per agent en hun achterliggende gedachte opschroeven, zodat ze alle 3  de videos maken, met de benoemde/verzonnen doelen ervan, zo als bijvoorbeeld educatief/motivatie, leuk ect"*. Knoppen: *"Educatief + leuk"* · *"Leuk / humor"* · *"Informatief + hype"* · blad: *"Bedoeling en gedachte"*, *"Kijker en gevoel"*, *"Doel per video"* → docs/manager/bedoeling-per-kanaal.md.
- zo 15 nov 2026 (sessie Jesse), op "Zet ik dit overzicht in mijn weekoverzicht van morgen?": *"Ja, morgen"*.
- za 14 nov 2026 ±10:50–10:55 (sessie Jesse): *"ik wil de content en video kwaliteit voor finn en manon vereteren, ik wil meer naar animaties/cartoons gaan, manon houdt wel de zelfde inhoudelijk stof aleen andere weergave, finn krijgt een hele nieuwe ingeving voor nieuwe content/animaties"*. Knoppen: *"Vaste figuur"* · *"Vanaf YS40"* · Finn: *"ik wil finn in de whatsapp groep yg-social laten kijken ik heb hier vandaag wat voorbeelden gestuurd"* · *"Potje [weggelaten] mag"* → docs/manager/animatie-koers.md.
- vr 13 nov 2026 ±12:55 (sessie Jesse), keuze naam account 3: *"[weggelaten]"* (naam en handle via voorEva jesse-6 naar het Project van Eva).
- vr 13 nov 2026 ±12:10 (vragenknoppen, sessie Jesse): Weekritme YG-Social → *"Akkoord"*. Account 3 → *"Ja, dit is account 3"* · *"3 shorts/week, uitleg"* · *"Nieuw crewlid"* · *"youtube, instagram, tiktok"* · *"Engels, AI-stem"* · *"Bereik nu, geld later"* · *"±1 uur"*.
- vr 13 nov 2026 ±11:58 (sessie Jesse): *"ja we gaan ook een eigen gta-acount met een eigen invalshoek maken, ik heb al een google acount hier voor alee nog geen youtube kanaal"*
- vr 13 nov 2026 ±11:57: op verzoek van Andries de WhatsApp-groep Yg-social geopend op zijn pc (alleen gelezen, niets verstuurd). Daarin zijn vraag van ±11:44: *"Acount na maken? En uploaden"* (met link naar een groot GTA 6-fanaccount [weggelaten]). Advies Jesse: niet nadoen, eigen account met eigen invalshoek.
- ma 9 nov 2026 18:48 (C31): *"daarna wil ik de agents van yg-trade bekijken en daar 2 weghalen en 1zetten als manger van yg social, en de andere appart houden, inplaats van directeur per afdeling word het manger de directeur is eva,"*. Keuzes ±18:55: Jesse manager YG-Social.

## Vragen


## Logboek

KAN NIET VERDER (opgelost ma 9 nov 19:35, sessie gestart): nog geen eigen sessie voor de rol manager YG-Social
