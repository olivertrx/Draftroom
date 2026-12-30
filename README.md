# Draftroom / Draftrommet

FPL Draft-planlegger med live-statistikk, prognoser, waivers, bytteplan, historikk og iPhone-webapp (PWA).

Dette offentlige repoet inneholder programkode, offentlig fotballstatistikk og Selvmaals FPL Draft-liga, etter godkjenning fra eieren. Kun de vanlige FPL-lagnavnene, spillerne og ligastatistikken publiseres. Passord, kontoinformasjon, private planendringer og produksjonsdatabasen er ikke med.

## Utvikling og test

Node.js 24 anbefales.
```sh
npm ci
node --experimental-strip-types --test tests/*.test.mjs
npx tsc --noEmit
npm run build
```

For lokal server oppretter du D1-tabellene med migreringene i `drizzle/`. Sett et lokalt testpassord med Wrangler (`DRAFTROOM_PASSWORD`, minst 16 tegn). All tilgang, inkludert statiske filer, må gjennom autentiseringen; appen feiler lukket uten passord. Produksjon bruker HTTPS og brukernavn `draftroom`.

## Deploy fra main (GitHub Actions + Cloudflare Workers)

GitHub Pages er kun statisk hosting og kan ikke kjøre Draftrommets API og D1. Dette repoet har i stedet en workflow som kjører bygg/tests på main og kan publisere til Cloudflare Workers.

1. Opprett en Cloudflare-konto, en Worker og en D1-database.
2. I GitHub: Settings > Secrets and variables > Actions. Legg inn de følgende hemmelighetene, aldri i kildekoden:
   - `CLOUDFLARE_API_TOKEN` (med nødvendige Workers- og D1-rettigheter)
   - `CLOUDFLARE_ACCOUNT_ID`
   - `DRAFTROOM_D1_ID`
   - `DRAFTROOM_PASSWORD` (unikt passord, minst 16 tegn)
   - `DRAFT_ENTRY_ID` og `DRAFT_LEAGUE_ID` (eget FPL Draft-lag og liga)
3. Sett Actions-variablene `DRAFTROOM_D1_NAME`, `DRAFTROOM_WORKER_NAME` og `DRAFTROOM_URL` etter behov. Sjekk at `production`-miljøet bare bruker main. Sett `DEPLOY_ENABLED=true` når tilgang og database er konfigurert.
4. Kjør workflowen **Draftrommet main**. Ved vellykket oppsett vil nye pushes til main bygge og deploye automatisk. Sjekk at uinnlogget tilgang til siden, API og statiske filer avvises. Logg inn og sjekk live-data før du bruker appen.

Eksisterende planer og låste prognoser må eksporteres/importeres separat fra dagens produksjonsdatabase. Ingen automatisk migrering fra en annen vert eller dataoverskriving er med.

## iPhone
Åpne den ferdig deployede HTTPS-nettsiden i Safari. Del > Legg til på Hjem-skjerm > Åpne som webapp.

## GitHub Pages (statisk iPhone-utgave)

Main branch root inneholder en separat, installérbar versjon av appen (index.html, pages-app, pages.webmanifest). Åpne GitHub Pages HTTPS-adressen og velg Safari > Del > Legg til på Hjem-skjerm. GitHub Actions oppdaterer offentlig FPL-statistikk i main; klienten leser den offentlige raw-filen. Selvmaal og ligaen oppdateres fra FPL Draft via GitHub Actions. Endringer i din plan lagres lokalt. Historikk fra den private D1-databasen og serverbaserte live-oppdateringer hører fortsatt til den opprinnelige serverutgaven. Ikke legg passord, tilgangsnøkler eller private planer i repoet. En liga-import kan legges i URL-fragmentet på en privat lenke; fragmentet fjernes etter lokal import og sendes ikke til serveren. 

Pages viser Selvmaal og ligaens ordinære FPL-lagnavn som standard, etter godkjenning fra eieren. Ligadata og offentlige spillerdata oppdateres i samme GitHub Actions-jobb ca. hvert 15. minutt (forsinkelser kan forekomme). Ingen passord, private planer eller D1-data publiseres. Planendringer lagres på enheten.

### Rundevalg på GitHub Pages

Når en runde pågår, åpner Mitt lag på FPL-uttaket for den runden. Trykk på rundenummeret for å hoppe til en annen runde. Før lagfristen ser du planen for valgt runde. Etter fristen venter appen på FPLs publiserte laguttak.

Den eksisterende oppdateringsjobben bygger også `pages-feed/rounds.json`. Den henter eventuelle manglende runder og følger åpne resultater frem til FPL har avgjort poeng og benkebytter. Et laguttak, kamper, klubbtilhørighet og poeng hører til samme runde. Ved feil beholdes en kontrollert kopi. Selve publiseringen og GitHub-mellomlagring kan gi forsinkelser i kampdata.

Prognoser for kommende runder lagres i `pages-feed/forecasts.json` uten personlige planer. Ved oppstart av historikken ble anslagene for runde 16 og 18 beregnet i ettertid med spillerdata fra før de respektive fristene. Kildene var `lib/snapshot.json` fra 14. desember og `pages-feed/data.json` i f590749d0d55bd362ffb46b7980f7e3d474a1eaf fra 29. desember. Runder uten data fra før fristen utelates fra prognosetreff.
