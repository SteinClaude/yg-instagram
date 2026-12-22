# Bronnen YS89

Gelezen op di 22 dec 2026 (Manon). Elke bewering in de video staat hieronder bij zijn bron.

Script van de video: `teksten/shorts/YS89.cjs` · maken: `node gereedschap/short.cjs YS89` en `node gereedschap/short/pakket.cjs YS89`

## NHL.com, "Professor of the Puck", Bob Condor (11 aug 2019; gelezen via hulpagent di 22 dec 2026)
https://www.nhl.com/kraken/news/professor-of-the-puck-308491498

- "The NHL protocol is to keep pucks frozen between 14 and 20 degrees Fahrenheit in a cooler stored and available ice level." Daarom "14-20°F, at ice level".
- "NHL referees and linesmen will swap out pucks during breaks in the action".
- "The typical NHL game requires 15 to 20 pucks". Andere aantallen (25-30, 80) staan alleen op andere sites; die noemen we niet.
- "The freeze treatment reduces the level of friction the puck encounters on the ice surface"; "easier to keep on the stick or control when receiving a pass."

## Exploratorium, "Science of Hockey: Sticks and Pucks"
https://annex.exploratorium.edu/hockey/gear2.html

- "To take some of the bounce out of a puck for a game, it's frozen beforehand, and even kept frozen between periods." Daarom de haak: een warme puck stuitert.
- "Natural rubber is one of the most elastic substances known."; "if the puck is storing more energy, it will bounce higher."

## Wat bewust niet gezegd is
- Niet gezegd: hoe vaak de puck precies gewisseld wordt ("elke 2 minuten" staat alleen op fansites); meer dan 20 pucks per wedstrijd; meetcijfers over stuiteren; een regelnummer. De scheidsrechter en spelers zijn eenvoudige getekende figuren, zonder clubnaam of logo. Baan, vriezer en decor zijn eigen tekenwerk.

## Beeld, letters en geluid
- Beeld: eigen animatie (SVG, gereedschap/short.cjs, versie 2). Geen stockbeeld, geen beeld van anderen, geen AI-beeld.
- Letters: Instrument Sans en IBM Plex Mono, SIL Open Font License (gereedschap/short/fonts/).
- Geluid: eigen geluidseffecten (whoosh, tik, klap, dreun, stijgende toon, bel, plop, rol), zelf gesynthetiseerd met ffmpeg uit sinus en ruis (gereedschap/short/geluid.cjs). Stemmen: Engelse AI-stemmen van ElevenLabs (betaald abonnement met commerciële licentie volgens de prijspagina van de dienst, gelezen 14 nov 2026): Laura (het Vraagteken) en Liam (Peertje); gemaakt met gereedschap/short/elevenlabs.cjs, ingesproken tekst in bron/stem.txt. Figuren en decors: eigen tekenwerk (gereedschap/figuur.cjs, gereedschap/short/decor.cjs). Geen muziek, geen audio van anderen.
- Controle: bron/controle-beweging.jpg (beelden uit de mp4, midden in de bewegingen).
