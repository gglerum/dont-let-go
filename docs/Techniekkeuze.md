# Techniekkeuze – Don't let go

Versie 0.1 (voorstel) · 22 december 2026 · invoer voor de HLD

## Advies

| Onderdeel | Keuze | Waarom | Afgevallen |
|---|---|---|---|
| Taal en bouw | TypeScript 6.0 + Vite 8, lint met ESLint | Typefouten vallen vroeg op; levert statische bestanden voor GitHub Pages. Niet TypeScript 7: `typescript-eslint` ondersteunt dat nog niet | Zonder bouwstap: een physics-bibliotheek en typecontrole zijn dan lastiger |
| UI-framework | Geen | Drie eenvoudige schermen; minder code om uit te leggen | React, Vue |
| Physics | Planck.js 1.5.1 | Scharnieren met hoekbegrenzing, zodat ellebogen en knieën niet dubbelklappen; recent onderhouden | Matter.js (eenvoudiger, maar geen hoekbegrenzing; laatste release juni 2024), Rapier (WebAssembly, zwaarder dan nodig), p2-es (laatste release 2023) |
| Tekenen | Canvas 2D (ingebouwd) | Lijnen en cirkels vragen geen bibliotheek | PixiJS, Konva, Phaser |
| Geluid | Web Audio API (ingebouwd) | Volume en afspeelsnelheid (toonhoogte) regelbaar; pieken zijn uit het geluidsbestand te berekenen | Howler.js (laatste release 2023), Tone.js (vooral voor muziek) |
| Sensoren | DeviceMotion en DeviceOrientation (ingebouwd) | Geen bibliotheek nodig | – |
| QR-code | `qrcode` 1.5.4 | Klein en doet één ding | Vaste afbeelding (kan ook) |
| Hosting | GitHub Pages, openbare repository | Gratis, HTTPS | – |
| Tests | Vitest en Playwright | Herkenning en hele app automatisch testen | – |
| Ontwikkelomgeving | Docker devcontainer met Node.js 24 | Vaste versies, los van de laptop | Node.js direct op de laptop |

De app zelf gebruikt zo twee bibliotheken: Planck.js en `qrcode`.

## Aandachtspunten voor de HLD

- **Toestemming sensoren:** de app controleert of `requestPermission` bestaat en roept die dan aan na een tik. Dit is niet alleen iets van de iPhone: ook Chrome voert deze vraag in.
- **Pieken bij het glijden:** de app berekent vooraf het volumeverloop van het piepgeluid en laat het figuurtje daarop schokken. De hoek bepaalt het tempo.
- **Lange geluidsbestanden:** schudden (2:06) en glijden (0:47) worden ingekort.
- **Testen:** er is nu alleen een Xiaomi Redmi Note 10 Pro. Voor NFR-01 is ook een iPhone nodig.

## Bronnen

Versies, releasedata en licenties: npm-register (registry.npmjs.org), geraadpleegd op 22 december 2026.

- [Vergelijking 2D-physics (daily.dev)](https://daily.dev/blog/top-9-open-source-2d-physics-engines-compared/)
- [Physics-bibliotheken voor webgames (cinevva)](https://app.cinevva.com/tutorials/game-physics-libraries)
- [MDN: DeviceMotionEvent.requestPermission](https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/requestPermission_static)
- [Blink-dev: toestemmingsvraag in Chrome](https://groups.google.com/a/chromium.org/g/Blink-dev/c/ckd2rFmT3PA)

Dat Planck.js hoekbegrenzing op scharnieren heeft en Matter.js niet, komt uit eigen kennis van beide bibliotheken en niet uit de zoekresultaten.
