# HLD – Don't let go

Versie 0.1 (concept) · 22 december 2026 · hoort bij [FRD.md](FRD.md), [Ontwerp-beeld-en-geluid.md](Ontwerp-beeld-en-geluid.md) en [Techniekkeuze.md](Techniekkeuze.md)

## 1. Overzicht

Een statische web app (TypeScript, Vite) die volledig in de browser van de telefoon draait. Er is geen server, database of account. Sensorgegevens verlaten de telefoon niet, behalve in een opname die de ontwikkelaar zelf deelt.

```mermaid
flowchart LR
    subgraph Telefoon
        S[Sensoren] --> H[Bewegingsherkenning]
        H --> P[Physics: Planck.js]
        P --> T[Tekenen: Canvas]
        H --> G[Geluid: Web Audio]
        G -- pieken bij glijden --> P
        H --> SP[Sensorpaneel]
        S --> SP
        SP -- drempel en klapknop --> H
    end
    GH[GitHub Pages] -- bestanden via HTTPS --> Telefoon
```

## 2. Onderdelen

| Module | Verantwoordelijkheid | Levert | Eisen |
|---|---|---|---|
| `app` | Starten, toestemming, schermen, pauzeren, hoofdlus | Huidige toestand | FR-01 t/m 09 |
| `sensors` | DeviceMotion en DeviceOrientation uitlezen en verschillen tussen toestellen gelijktrekken | Eén vast formaat `SensorSample` | FR-02, NFR-01 |
| `motion` | De vijf bewegingen en de zweepslag herkennen | Beweging, sterkte (0–1), hoek | FR-20 t/m 31 |
| `physics` | Slappe pop met scharnieren en hoekbegrenzing; klap, glijden, terugkeren | Posities van de lichaamsdelen | FR-11, 12, 14, 32 t/m 38 |
| `render` | Figuurtje, gezichten, sterren, schermschok | Beeld op Canvas | FR-10, 13, 32, 33 |
| `audio` | Geluiden laden, volume en toonhoogte regelen, piekverloop berekenen | Geluid en actuele pieksterkte | FR-25 t/m 29, 35 |
| `panel` | Sensorwaarden, uitleg, assentekening, drempel, klapknop | – | FR-40 t/m 45 |
| `testmode` | Bewegingen nabootsen, sensorgegevens opnemen en afspelen | `SensorSample` | alleen in de ontwikkelversie |

`motion` krijgt alleen `SensorSample` binnen en kent de browser niet. Daardoor is de herkenning met opnames te testen.

## 3. Gegevensstroom

1. `sensors` ontvangt een meting en zet die om naar `SensorSample`: tijd, versnelling met en zonder zwaartekracht, draaisnelheid, oriëntatie. Assen en tekens zijn op Android en iPhone gelijk.
2. `motion` beoordeelt een kort venster van metingen.
3. De hoofdlus (`requestAnimationFrame`) zet de physics een vaste tijdstap verder: de zwaartekracht volgt de hoek, versnellingen duwen de handen en het lichaam.
4. `render` tekent; `audio` past volume en afspeelsnelheid aan.

## 4. Toestanden van de app

```mermaid
stateDiagram-v2
    [*] --> Start
    Start --> GeenSensoren : geen sensoren
    Start --> Uitleg : toestemming geweigerd
    Start --> Hangen : tik op Start
    Hangen --> Klap : zweepslag of klapknop
    Klap --> Glijden : telefoon rechtop
    Glijden --> Klap : telefoon plat
    Glijden --> Terugkeren : beneden
    Terugkeren --> Hangen
```

Verlaat de gebruiker de app of vergrendelt die het scherm, dan pauzeert alles en gaat het later verder waar het was (Page Visibility API).

## 5. Platformzaken

| Onderwerp | Aanpak |
|---|---|
| Toestemming | De tik op Start vraagt sensortoestemming (als `requestPermission` bestaat) en activeert het geluid, beide direct in dezelfde tik |
| Schermstand | Android: volledig scherm en daarna portret vergrendelen. iPhone: instructie op het startscherm |
| Scherm aan | Screen Wake Lock API, als die bestaat |
| Trillen | Vibration API; op iPhone niet beschikbaar |
| Sensorverschillen | Gelijktrekken in `sensors`; verifiëren met opnames van echte toestellen |

## 6. Geluid

Bestanden staan ingekort in `public/sounds/` en worden na de tik op Start geladen. Bron en licentie staan in `public/sounds/CREDITS.md` en in het venster "Over" op het startscherm. Voor het glijden berekent `audio` vooraf het volumeverloop van de piep; een piek geeft het figuurtje een schok omlaag, de hoek van de telefoon bepaalt het tempo.

## 7. Ontwikkelomgeving

Bouwen en testen gebeurt in een **Docker devcontainer** (VS Code, extensie Dev Containers) met Node.js 24 en de browsers voor Playwright. De versies staan vast in de repository, zodat de Node-versie op de laptop niet uitmaakt.

Docker Engine 29.5.3 en Compose 5.1.4 draaien in WSL2 (Ubuntu). De repository komt daarom in het Linux-bestandssysteem van WSL (bijvoorbeeld `~/projects/dont-let-go`) en wordt van daaruit in VS Code geopend. In een Windows-map (`/mnt/c/...`) is het bouwen traag en merkt Vite wijzigingen vaak niet op.

**Testen op de Xiaomi via USB:** zet USB-foutopsporing aan, open `chrome://inspect` in Chrome op de laptop en stel poortdoorsturing in voor poort 5173. De telefoon opent dan `localhost:5173`, waarbij sensoren werken zonder HTTPS-certificaat. Voor de iPhone werkt dit niet; die test via GitHub Pages.

### Testmodus

Alleen aanwezig in de ontwikkelversie, dus studenten krijgen hem niet. Op de laptop bootsen knoppen de bewegingen na. Op de telefoon neemt hij metingen op en biedt ze aan als JSON-bestand, met een naam voor de beweging. Via de USB-verbinding zijn de waarden ook live in de ontwikkelaarstools te volgen.

## 8. Teststrategie

| Soort | Gereedschap | Wat |
|---|---|---|
| Unit | Vitest | `motion` met opgenomen metingen; omzetting in `sensors` |
| Hele app | Playwright (Chromium en WebKit) | Starten, schermen, paneel, klap en glijden met nagebootste sensoren |
| Handmatig | Android en iPhone | Acceptatietests uit de FRD |

Playwright heeft geen echte sensoren en de WebKit-versie is geen echte iPhone. De handmatige tests blijven daarom nodig.

## 9. Publicatie

Openbare GitHub-repository `dont-let-go`. Bij elke push naar `main` draait GitHub Actions de tests en publiceert bij succes op `https://gglerum.github.io/dont-let-go/`. De QR-code op de laptopmelding verwijst naar dat adres.

De workflow `.github/workflows/publiceren.yml` heeft drie jobs:

| Job | Wat |
|---|---|
| `controle` | Lint, unit-tests en build |
| `e2e` | Playwright met Chromium en WebKit, ook op de gebouwde versie |
| `publiceren` | Zet de build op GitHub Pages, alleen als de andere twee slagen |

Bij een pull request draaien alleen `controle` en `e2e`. De gebouwde app gebruikt het pad `/dont-let-go/`; de ontwikkelserver blijft op `localhost:5173`.

## 10. Mappenstructuur

```
dont-let-go/
  .devcontainer/
  .github/workflows/
  public/sounds/
  src/{app,sensors,motion,physics,render,audio,panel,testmode}/
  tests/{unit,e2e,opnames}/
  docs/
  CLAUDE.md
```

Namen in de code zijn Engels, de uitleg is Nederlands.

## 11. Open punten en risico's

| Punt | Actie |
|---|---|
| Geluidsbestanden zijn nog niet gedownload; Freesound vraagt een account | Docent downloadt de gekozen bestanden |
| Geen iPhone beschikbaar | Lenen vóór de acceptatietest |
| Drempels voor herkenning zijn onbekend | Bepalen in de LLD en afstellen met opnames |
