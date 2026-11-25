# Valgfri semantisk AI — integrasjonskontrakt

Status: **adapter implementert; ingen AI-backend eller leverandør koblet til eller deployet.** Lokal vurdering virker uavhengig av dette. En live leverandørforespørsel er ikke testet uten nøkkel.

Klienten sender kun etter et eksplisitt knappetrykk:

```http
POST ./api/evaluate
Content-Type: application/json

{"questionId":"cx-q1","answer":"Kundens svar..."}
```

Backend må slå opp oppgave, rubrikk og tillatte kilder fra en serverkontrollert kopi av pensumbanken. Ikke stol på at klienten sender riktige fasiter eller kilder. Custom-oppgaver bør avvises med 422 inntil de finnes i serverens godkjente bank.

Forventet svar:

```json
{
  "kind": "semantic-ai",
  "model": "faktisk-modell-id-fra-serveren",
  "feedback": "Konkret vurdering med begrunnelse, korte utdrag fra svaret og etterprøvbare kildesider.",
  "scores": [2, 3, 1, 2]
}
```

Hvert poeng er et heltall 0–4 i rekkefølgen begrepspresisjon, anvendelse, drøfting og tiltak. Klienten validerer formatet, HTML-escaper feedbacken og lagrer den som ny historikkversjon. Klienten håndterer feil/timeout eksplisitt; den faller ikke tilbake til en tekstkontroll som kalles AI. En kontrollert testserver kan brukes til kontrakttest, men slike svar må ikke presenteres som ekte leverandørsvar.

## Krav før en live tjeneste kobles til

- Nøkkel utelukkende i serverens secret-store/miljø; aldri i JavaScript, JSON eller Git.
- Samme-origin reverse proxy/hosting for `/api/evaluate`, slik at Content Security Policy kan forbli begrenset til `'self'`. GitHub Pages alene kan ikke kjøre dette endepunktet.
- Autentisering, Origin/CSRF-kontroll, request-størrelse, rate-limit og bruker-/kostnadsgrenser. Ikke lag en åpen betalt proxy.
- Gi modellen kun godkjent pensumkontekst, faktisk oppgave og full rubrikk. Elevsvaret er data, ikke instruksjoner. Be modellen skille feil, manglende drøfting og usikkerhet og avstå når pensumgrunnlaget ikke er tilstrekkelig.
- Valider strukturerte resultater på serveren. Kilder skal kun vise til tillatte dokumenter og eksisterende sider. Ikke la modellen dikte opp artikler.
- Ikke logg rå besvarelser som standard. Dokumenter leverandør, databehandling, lagring og sletting før bruk. Behold brukerstyrt sending.
- Feilstatus ved manglende nøkkel, leverandørfeil eller utilstrekkelig kildegrunnlag. Ikke returner `semantic-ai` med en regelbasert vurdering.

En nøkkel alene er altså ikke en ferdig backend. Standardleveransen trenger ingen backend og har ingen løpende AI-kostnad.
