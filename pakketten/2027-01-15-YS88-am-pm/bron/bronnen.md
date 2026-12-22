# Bronnen YS88

Gelezen op di 22 dec 2026 (Manon). Elke bewering in de video staat hieronder bij zijn bron.

Script van de video: `teksten/shorts/YS88.cjs` · maken: `node gereedschap/short.cjs YS88` en `node gereedschap/short/pakket.cjs YS88`

## NIST, "Times of Day FAQs" (bijgewerkt 11 okt 2024; gelezen via hulpagent di 22 dec 2026)
https://www.nist.gov/pml/time-and-frequency-division/times-day-faqs-0

- "'a.m.' and 'p.m.' are abbreviations for 'ante meridiem' and 'post meridiem,' which mean 'before noon' and 'after noon,' respectively."
- "Since noon is neither before noon nor after noon, a designation of either a.m. or p.m. is incorrect."
- "Also, midnight is both twelve hours before noon and twelve hours after noon."
- "12 a.m. and 12 p.m. are ambiguous and should not be used." Daarom het slot: "experts say: don't write 12 AM or 12 PM".

## Royal Museums Greenwich, "Is noon 12 am or 12 pm?"
https://www.rmg.co.uk/stories/time/noon-12-am-or-12-pm

- "pm stands for post meridiem or 'after midday.'" Daarom "midday" in beeld.
- "Noon is therefore neither 'ante' (am) nor 'post' (pm) meridiem. Midnight is also neither am nor pm." Daarom de haak: "noon is neither AM nor PM".
- "it might be best to say 12 noon or 12 midnight instead."

## Royal Museums Greenwich, "Sundials"
https://www.rmg.co.uk/stories/time/sundials

- "the earliest known sundial, found in Egypt, dates from that time" (de pagina noemt minstens 3500 jaar geleden). Daarom: "about 3,500 years ago".
- "The day was then subdivided into 12 parts or 'temporary hours'."; "longest in summer and shortest in winter". Niet gezegd wie de dag zo verdeelde.

## Wat bewust niet gezegd is
- Niet gezegd: dat de Egyptenaren de 12-urenklok uitvonden (de bron zegt alleen waar de oudste zonnewijzer lag en dat de dag in 12 delen ging); wat "meridian" betekent; dat 12 PM "fout" is als je de middag bedoelt (veel mensen bedoelen dat; NIST noemt het dubbelzinnig). Woestijn, zonnewijzer, klokken en decor zijn eigen tekenwerk.

## Beeld, letters en geluid
- Beeld: eigen animatie (SVG, gereedschap/short.cjs, versie 2). Geen stockbeeld, geen beeld van anderen, geen AI-beeld.
- Letters: Instrument Sans en IBM Plex Mono, SIL Open Font License (gereedschap/short/fonts/).
- Geluid: eigen geluidseffecten (whoosh, tik, klap, dreun, stijgende toon, bel, plop, rol), zelf gesynthetiseerd met ffmpeg uit sinus en ruis (gereedschap/short/geluid.cjs). Stemmen: Engelse AI-stemmen van ElevenLabs (betaald abonnement met commerciële licentie volgens de prijspagina van de dienst, gelezen 14 nov 2026): Laura (het Vraagteken) en Liam (Peertje); gemaakt met gereedschap/short/elevenlabs.cjs, ingesproken tekst in bron/stem.txt. Figuren en decors: eigen tekenwerk (gereedschap/figuur.cjs, gereedschap/short/decor.cjs). Geen muziek, geen audio van anderen.
- Controle: bron/controle-beweging.jpg (beelden uit de mp4, midden in de bewegingen).
