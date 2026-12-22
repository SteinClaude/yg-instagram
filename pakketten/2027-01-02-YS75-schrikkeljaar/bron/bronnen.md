# Bronnen YS75

Gelezen op za 19 dec 2026 (Manon). Elke bewering in de video staat hieronder bij zijn bron.

Script van de video: `teksten/shorts/YS75.cjs` · maken: `node gereedschap/short.cjs YS75` en `node gereedschap/short/pakket.cjs YS75`

## Royal Museums Greenwich, schrikkeljaren (gelezen za 19 dec 2026)
https://www.rmg.co.uk/stories/time/which-years-are-leap-years-can-you-have-leap-seconds

- "This means that the year 2000 was a leap year, although 1900 was not." Daarom de opening en "1900 skipped it, but 2000 kept it!"
- "The Solar year is 365.2422 days long, a length which no calendar year can accommodate." Daarom: "about 365 and a quarter days. Not a round number!" en het getal 365.2422 in beeld.
- "This was achieved by having three years containing 365 days and one year containing 366 days." Daarom: "three years of 365 days, then one of 366".

## US Naval Observatory, "Leap Years" (gelezen za 19 dec 2026)
https://aa.usno.navy.mil/faq/leap_years

- "However, the cycle of the seasons, technically known as the tropical year, is approximately 365.2422 days."
- "Over a century this difference accumulates to a little over three quarters of a day." Daarom: "Over a century, it adds up to three quarters of a day."
- "years evenly divisible by 4 are leap years, with the exception of centurial years that are not evenly divisible by 400." Daarom de regel in beeld en "2100 won't be one" (2100 is niet deelbaar door 400).

## Royal Museums Greenwich, Alan Longstaff, "Calendars from around the world" (2005; gelezen za 19 dec 2026)
https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf

- "Finally, ten days were removed from the calendar to return the vernal equinox to March 21, its supposed date at the council of Nicea in 325 CE." Daarom: "Ten days were simply removed from the calendar!"
- Het schrikkeljaar zelf kwam uit Egypte (Ptolemaeus III, 238 v.Chr.); daarom zeggen we "Julius Caesar's calendar fixed it" en niet dat Caesar het uitvond.

## Wat bewust niet gezegd is
- Niet gezegd: dat Caesar het schrikkeljaar uitvond; "elke vier jaar" zonder uitzondering; rellen om de verloren dagen; dat de Gregoriaanse kalender perfect is (hij is 26,78 seconden per jaar te lang). "Bijna zes uur" is 0,2422 dag in uren (5,8 uur). Zon, aarde, kalenderbladen, stempels, kikker, decor en figuren zijn eigen tekenwerk.

## Beeld, letters en geluid
- Beeld: eigen animatie (SVG, gereedschap/short.cjs, versie 2). Geen stockbeeld, geen beeld van anderen, geen AI-beeld.
- Letters: Instrument Sans en IBM Plex Mono, SIL Open Font License (gereedschap/short/fonts/).
- Geluid: eigen geluidseffecten (whoosh, tik, klap, dreun, stijgende toon, bel, plop, rol), zelf gesynthetiseerd met ffmpeg uit sinus en ruis (gereedschap/short/geluid.cjs). Stemmen: Engelse AI-stemmen van ElevenLabs (betaald abonnement met commerciële licentie volgens de prijspagina van de dienst, gelezen 14 nov 2026): Laura (het Vraagteken) en Liam (Peertje); gemaakt met gereedschap/short/elevenlabs.cjs, ingesproken tekst in bron/stem.txt. Figuren en decors: eigen tekenwerk (gereedschap/figuur.cjs, gereedschap/short/decor.cjs). Geen muziek, geen audio van anderen.
- Controle: bron/controle-beweging.jpg (beelden uit de mp4, midden in de bewegingen).
