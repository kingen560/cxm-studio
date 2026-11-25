# Test- og kontrollrapport

Utført 25. november 2026. Ingen offentlig deploy eller live AI-leverandør er testet.

## Automatiserte tester: 14/14 bestått

Kjøring: Node innebygd test-runner, `node --test tests/*.test.js`.

1. Alle 24 oppgaver og 36 begreper har gyldig kilde-ID, PDF-side og tema.
2. Tomt svar gir 0 tekstsignaler og alle begreper som mulige hull.
3. Norsk/engelsk og store/små bokstaver gjenkjennes; begrensningene fremgår eksplisitt.
4. Eksamensutvalg gir fire unike oppgaver med temaspredning og prioriterer ubrukt innhold.
5. Tema- og læringspunktfiltre slipper ikke inn uvedkommende oppgaver.
6. Tre timer lagres som absolutt frist og bevares gjennom serialisering.
7. Nye svar bevarer tidligere tekst og vurderingssnapshot.
8. Læringspunkter følger siste vurdering og eksplisitt egenvurdering.
9. Repetisjon kontrolleres på eksakt frist, ved feil og ved 180-dagers øvre grense.
10. Eksport/import bevarer tekst og beregner manipulerte tekstsignaler på nytt.
11. Ugyldige versjoner, ukjente referanser, duplikater og prototype-pollution avvises.
12. Brukeroppgaver krever gyldig tema og side innenfor kildefilen.
13. Brukerkilder har kontrollert filidentitet og kan ikke introdusere vilkårlige eksterne filbaner.
14. AI-feedback bevares ved lokal innlasting, men fjernes ved ekstern progresjonsimport.

## Tester i ekte nettleser: 6/6 bestått

`tests/browser.html` kjører mot isolert IndexedDB, ikke brukerens progresjonsdatabase:

- Skriv og åpne utkast gjennom separate databaseforbindelser.
- En foreldet revisjon kan ikke overskrive en nyere revisjon fra en annen fane.
- Flere svarversjoner bevares ved ny forbindelse.
- PDF-blobs kan leses gjennom ny forbindelse.
- Ugyldig import avvises uten å endre databasen.
- SHA-256 samsvarer for alle 40 PDF-er mot kilderegisteret.

## Manuell funksjonskontroll i nettleseren

- Startet fri øving med tema- og antallsvalg.
- Leverte et svar, fikk manglende begreper og forklaringer, lagde flashcards, endret svaret og bekreftet to versjoner etter omlasting.
- Lagret egenvurdering som tredje versjon, med separat 8/16-egenpoengsum og oppdaterte læringspunkter.
- Snudde flashcard, valgte «Bra» og bekreftet ny dato neste dag og redusert antall forfalte kort.
- Eksporterte JSON og kontrollerte den faktiske filen: 1 økt, 3 svarversjoner og 2 kort.
- Importerte en validert testfil med eksisterende historikk og en utløpt økt. Forhåndsvisning, eksport før erstatning og automatisk levering av utkast fungerte.
- Endret svaret i den utløpte økten og bekreftet at tidligere versjon var bevart.
- Startet en faktisk 180-minuttersøkt: fire oppgaver, 03:00:00, hjelp skjult. Etter omlasting fortsatte klokken på 02:59:53.
- Valgfri AI-forespørsel uten backend viste tydelig feilmelding og beholdt lokal kontroll. Ingen falsk AI-feedback ble opprettet.
- Kildeknapp hentet korrekt forelesning 12 som lokalt PDF-blob, med `#page=11` og beskjed om PDF-viserens sidevalg. Faglig innhold på de sentrale eksamenssidene ble i tillegg inspisert separat som renderte PDF-sider.
- Demo ble slått på, tydelig merket, slått av og ordinær testprogresjon gjenopprettet. Testprogresjonen er ikke inkludert i leveransen. Forhåndsvisningen er satt til en ren, merket demo.

## Offline, visuelt og mobil

Den lokale HTTP-serveren ble faktisk stoppet. Appen ble lastet på nytt fra service worker-cache. «Lag prøve av mine feil» opprettet en ny fireoppgaversøkt. Et svar ble skrevet, levert og hentet tilbake ved ny omlasting uten server.

Oversikt, øktvalg, editor, feedback, dialoger og flashcards ble kontrollert visuelt. Mobiloversikten ble undersøkt ved 390 × 844; dokumentbredden var 390 px uten horisontal dokument-overflow. Desktop-oppsettet ble kontrollert ved 1280 px; dokumentbredden var 1280 px. Mobilnavigasjonen er bevisst horisontalt rullbar.

`preview-desktop.jpg` og `preview-flashcards.jpg` viser den merkede demoen. Det siste er et desktop-skjermbilde, ikke et mobilbilde.

## Bygg og begrensninger

- `node build.mjs` produserer `dist/` med relative stier og bare statiske appfiler.
- GitHub Actions-flyten er inkludert, men ikke kjørt på en faktisk GitHub-repository. Offentlig deploy og ekstern hosting er ikke utført.
- Full tre timers venting er ikke gjennomført; absolutt frist og utløpslogikk er testet med en utløpt importert testøkt, samt oppstart og omlasting av en ordinær tre timers økt.
- Ingen semantisk AI-kvalitet eller ekte modellintegrasjon er evaluert uten backend/nøkkel.
- PDF-registrering og egne oppgavers skjemalogikk er validert i domenetester; alle operativsystemers filvelgere og alle nettlesere er ikke testet.
- Dette er ikke en full tilgjengelighetssertifisering eller ekstern sikkerhetsrevisjon.
