# CXM Studio — MST 0220

**Åpne appen: https://kingen560.github.io/cxm-studio/**

Uoffisiell essay- og casebasert eksamenstrening for Customer Experience Management, høst 2026.

## Funksjoner

24 essay-/caseoppgaver, 12 temaer og 36 begreper. Fri øving, tidsbegrenset fokusøkt og 3-timers eksamenssimulering. Autosparing, redigerbare svar med versjonshistorikk, kildebaserte mini-leksjoner, flashcards med spredt repetisjon, prøver fra læringspunkter, statistikk og eksport/import. Grunnappen fungerer uten nett etter første åpning.

## Vurdering

Lokal tilbakemelding er en eksplisitt regelbasert tekstkontroll, ikke AI eller sensorsensur. En separat rubrikk gir faglig egenvurdering. Ingen BI-karakter beregnes. Ekte AI krever en separat backend; se docs/AI-INTEGRATION.md. Ingen API-nøkkel finnes i klienten.

## Kilder og privatliv

Appen er forankret i tilgjengelig Canvas-materiale og forelesning 12 (108 PDF-sider). Side 4 bekrefter 3 timer og essay-liknende spørsmål. Fire oppgaver i appen er et treningsvalg, ikke bekreftet eksamensoppsett. Kildenotater finnes i appen og docs/source-audit.json. Den gamle pensum-ZIP-en var ikke tilgjengelig; kildegrunnlaget er ikke en verifisert komplett pensumpakke.

Pensum-PDF-er er ikke publisert i dette repoet. Koble egne PDF-er til under Innstillinger; filidentitet kontrolleres med SHA-256. Nye filer kan registreres manuelt. Besvarelser og PDF-er lagres i din egen nettleser, ikke på GitHub. Eksporter progresjonen regelmessig.

## Lokal kjøring

Klon repoet, kjør `python3 -m http.server 4173 --bind 127.0.0.1`, og åpne http://127.0.0.1:4173. Bruk HTTP, ikke dobbeltklikk på index.html.

## Tester og publisering

Kjør `npm test` med Node 20+. Ingen npm-avhengigheter kreves. `npm run build` lager et separat dist-bygg. GitHub Pages publiserer denne versjonen direkte fra main / rotmappen, med .nojekyll. Test- og kontrollrapporten beskriver testene på den lokale prosjektpakken; PDF-hashtestene krever de lokale kildefilene.

Ved endringer i appfilene, oppdater cacheversjonen i sw.js. Lukk gamle faner og åpne appen igjen for å aktivere ny versjon. Progresjonen beholdes.

Dette er et selvstendig treningsverktøy, ikke laget eller godkjent av BI. Se docs/RESEARCH.md for inspirasjonskilder.
