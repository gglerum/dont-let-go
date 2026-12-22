# Bouwplan – Don't let go

Versie 0.1 (concept) · 22 december 2026

Elke stap levert iets werkends op dat je kunt controleren. Begin een stap pas als de vorige is goedgekeurd.

## Voorbereiding (docent)

1. Maak in WSL de map `~/projects/dont-let-go`.
2. Kopieer `CLAUDE.md` naar de hoofdmap, de overige documenten naar `docs/` en de inhoud van `audio/` naar `assets/audio-bron/`.
3. Maak op GitHub de openbare repository `dont-let-go` en zet bij Settings → Pages de bron op GitHub Actions.
4. Zet op de Xiaomi USB-foutopsporing aan.
5. Open de map vanuit WSL in VS Code en start Claude Code daar.

## Stappen

| Stap | Bouwen | Klaar als | Jouw actie |
|---|---|---|---|
| 1 | Devcontainer (Node 24, Playwright, ffmpeg), Vite-project, lint en tests | De container start en `npm run build` en `npm test` slagen | – |
| 2 | GitHub Actions en publicatie van een lege startpagina | De pagina staat online | Toestemming voor de eerste push |
| 3 | `sensors`, startknop met toestemming, ruwe waarden op het scherm | Waarden veranderen op de Xiaomi | USB aansluiten |
| 4 | Testmodus met opnemen en nabootsen | Een opname is als JSON opgeslagen | **Neem elke beweging en 10 zweepslagen op, plus 2 minuten gewoon bewegen** |
| 5 | `motion`, `config.json` | UT-01 t/m 06 en 08 slagen | Extra opnames als herkenning tekortschiet |
| 6 | `physics` en `render`: hangende pop met gezichten | Pop hangt en slingert, ook ondersteboven in beeld | Beoordeel het gevoel |
| 7 | `audio` en `npm run sounds` | Juiste geluid per beweging, luider en hoger bij sneller | Luister en kies zo nodig andere fragmenten |
| 8 | Zweepslag: klap, glijden op de pieken, terugspringen | UT-07 en AT-15 slagen | Test de drempel |
| 9 | Sensorpaneel | E2E-05 en 06 slagen | Proef op het digibord |
| 10 | Startscherm, "Over", uitlegschermen, QR-melding, pauzeren, scherm aan | E2E-01 t/m 07 slagen | Lees de teksten na |
| 11 | Acceptatie en afwerking, README | Testplan volledig doorlopen | **iPhone lenen**, proef met studenten |

De iPhone is pas bij stap 11 verplicht. Kun je er eerder een lenen, doe dan bij stap 3 al een korte test: iPhones wijken het meest af in toestemming, assen en geluid.

## Voorbeeld van een opdracht aan de AI

> Lees CLAUDE.md en de documenten in docs/. Bouw stap 1 uit docs/Bouwplan.md. Laat eerst je aanpak zien.
