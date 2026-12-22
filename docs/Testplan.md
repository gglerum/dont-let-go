# Testplan – Don't let go

Versie 0.1 (concept) · 22 december 2026 · hoort bij [FRD.md](FRD.md) en [LLD.md](LLD.md)

## 1. Doel

Aantonen dat de app aan de FRD voldoet. Het belangrijkste criterium is **goede herkenning** van de vijf bewegingen en de zweepslag (NFR-01).

## 2. Testsoorten en omgevingen

| Soort | Waar | Wie | Wanneer |
|---|---|---|---|
| Unit (Vitest) | devcontainer | AI/docent | Bij elke wijziging |
| Hele app (Playwright, Chromium en WebKit) | devcontainer en GitHub Actions | automatisch | Bij elke push |
| Verkennend op toestel | Xiaomi Redmi Note 10 Pro via USB | docent | Na elke bouwstap met beeld, geluid of sensoren |
| Acceptatie | Xiaomi en een iPhone, via GitHub Pages | docent | Vóór de les |

## 3. Start- en stopcriteria

- **Start acceptatietest:** alle automatische tests slagen en de versie staat op GitHub Pages.
- **Gereed voor de les:** alle M-tests zijn geslaagd op beide toestellen en er staat geen blokkerende fout open.

## 4. Automatische tests

De unit-tests UT-01 t/m UT-08 staan in de LLD, hoofdstuk 11.

| ID | Test van de hele app (met nagebootste sensoren) | Eisen |
|---|---|---|
| E2E-01 | Start, figuurtje verschijnt | FR-01, 10, 11 |
| E2E-02 | Toestemming geweigerd toont uitleg | FR-06 |
| E2E-03 | Zonder sensoren verschijnt de melding met QR-code | FR-07, 08 |
| E2E-04 | "Over" toont bronnen en licenties | FR-09, 29 |
| E2E-05 | Paneel openen, waarden zien, bevriezen, sluiten | FR-40 t/m 42, 45 |
| E2E-06 | Klapknop: klap, glijden, terugkeren | FR-32, 33, 35, 37, 44 |
| E2E-07 | Testmodus ontbreekt in de gepubliceerde versie | LLD 10 |

## 5. Acceptatietests (handmatig)

| ID | Test | Geslaagd als | Eisen |
|---|---|---|---|
| AT-01 | QR-code scannen en op Start tikken | Binnen 1 minuut hangt het figuurtje en reageert het | FR-01, 02, NFR-04 |
| AT-02 | Startscherm lezen | Waarschuwing, geluidsmelding en rotatie-instructie staan er | FR-03 t/m 05 |
| AT-03 | Toestemming weigeren (iPhone) | Uitleg hoe te herstellen | FR-06 |
| AT-04 | Kantelen, 10 keer | ≥ 9 keer juiste reactie en geluid | FR-20 |
| AT-05 | Schudden, 10 keer | idem | FR-21 |
| AT-06 | Draaien om verschillende assen, 10 keer | idem | FR-22 |
| AT-07 | Ruk omhoog of omlaag, 10 keer | idem, armen en benen rekken | FR-23 |
| AT-08 | Ondersteboven houden, 10 keer | ≥ 9 keer; geruis zwelt aan en stopt bij rechtop | FR-24 |
| AT-09 | Langzaam en snel schudden | Snel is hoorbaar harder en hoger | FR-25 |
| AT-10 | 10 s stil op tafel | Geen geluid | FR-26 |
| AT-11 | Tegelijk schudden en draaien | Eén geluid tegelijk | FR-27 |
| AT-12 | Zweepslag, 10 keer | ≥ 9 keer herkend | FR-30 |
| AT-13 | 2 minuten normaal bewegen | Geen onbedoelde zweepslag | FR-30 |
| AT-14 | Drempel op 15 en op 45 | Klap gaat merkbaar makkelijker en moeilijker | FR-31, 43 |
| AT-15 | Na de klap plat houden, dan rechtop | Plakt, glijdt schoksgewijs op de piep, springt terug | FR-32 t/m 37 |
| AT-16 | Tijdens het glijden opnieuw slaan | Niets gebeurt | FR-38 |
| AT-17 | Gezichten bekijken | Blij, bang en duizelig op het juiste moment | FR-13 |
| AT-18 | Trillen (alleen Android) | Eén korte trilling | FR-34 |
| AT-19 | App verlaten en terugkomen | Gaat verder waar het was; scherm bleef eerder aan | FR-15, NFR-06 |
| AT-20 | Netwerkverkeer bekijken tijdens gebruik | Geen sensorgegevens verzonden | NFR-08 |
| AT-21 | Proef met een groep studenten | Werkt op hun toestellen, zonder merkbare vertraging | NFR-02, 03, 05 |

## 6. Uitvoering en fouten

| Datum | Versie | Toestel | Test | Resultaat | Opmerking |
|---|---|---|---|---|---|
| | | | | | |

| Ernst | Betekenis | Actie |
|---|---|---|
| Blokkerend | Demonstratie kan niet doorgaan | Direct oplossen |
| Hinderlijk | Werkt, maar merkbaar verkeerd | Vóór de les oplossen |
| Klein | Cosmetisch | Later |

Faalt een herkenningstest, neem de beweging dan op, voeg de opname toe aan `tests/opnames/`, pas `config.json` aan en draai de unit-tests opnieuw.
