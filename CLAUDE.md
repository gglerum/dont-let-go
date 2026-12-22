# Don't let go

Web app die smartphonesensoren demonstreert aan mbo-studenten: een stickfigure hangt aan de bovenrand en reageert op bewegingen.

## Lees eerst

- `docs/FRD.md`: wat de app doet (eisen FR-.. en NFR-..)
- `docs/HLD.md`: opbouw en ontwikkelomgeving
- `docs/LLD.md`: algoritmes, getallen en `config.json`
- `docs/Ontwerp-beeld-en-geluid.md`, `docs/Testplan.md`, `docs/Bouwplan.md`

Spreken documenten elkaar tegen, of blijkt iets niet te werken zoals beschreven: meld het en vraag wat het moet worden. Werk na een besluit het document bij.

## Techniek

- TypeScript (strict) en Vite, geen UI-framework.
- Bibliotheken in de app: alleen `planck` en `qrcode`. Vraag eerst voordat je er een toevoegt.
- Tests: Vitest en Playwright.
- Alles draait in de devcontainer (Docker in WSL2). Installeer niets op de host.

## Code

- Namen in het Engels, uitleg in het Nederlands. Studenten lezen mee: houd het eenvoudig en leg uit waarom.
- Eén map per module: `app`, `sensors`, `motion`, `physics`, `render`, `audio`, `panel`, `testmode`.
- `motion` kent de browser niet: alleen `SensorSample` erin, `MotionState` eruit.
- Drempels en fragmenten komen uit `public/config.json`, nooit als los getal in de code.

## Regels

- Sensorgegevens worden nooit verzonden of opgeslagen. Geen statistieken of externe diensten.
- `testmode` zit alleen in de ontwikkelversie (`import.meta.env.DEV`).
- Geen geluid of afbeelding toevoegen zonder bron en licentie in `public/sounds/CREDITS.md`. Het klapgeluid is CC BY-NC 4.0: naam vermelden.
- Neem sensorassen en tekens niet aan; controleer ze met opnames in `tests/opnames/`.

## Werkwijze

- Bouw één stap uit `docs/Bouwplan.md` tegelijk.
- Een stap is klaar als `npm run lint`, `npm test` en `npm run build` slagen en de controle van de stap is gedaan. Zeg erbij wat nog op een echte telefoon getest moet worden.
- Commit per stap. Push alleen na toestemming: een push naar `main` publiceert de app.
