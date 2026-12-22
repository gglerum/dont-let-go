# LLD – Don't let go

Versie 0.1 (concept) · 22 december 2026 · hoort bij [FRD.md](FRD.md) en [HLD.md](HLD.md)

Alle getallen zijn **startwaarden**. Ze staan in `public/config.json` en worden afgesteld met opnames van echte telefoons.

## 1. Gegevenstypen

```ts
type Vec3 = { x: number; y: number; z: number };

interface SensorSample {
  t: number;        // ms
  down: Vec3;       // eenheidsvector richting de vloer, in telefoonassen
  accel: Vec3;      // m/s², zonder zwaartekracht
  accelWithGravity: Vec3;            // m/s², met zwaartekracht
  rotation: Vec3;   // °/s rond x, y en z
  orientation: Orientation | null;   // stand in graden; null als de browser die niet meldt
}

type Orientation = { alpha: number; beta: number; gamma: number };

type MotionKind = 'tilt' | 'shake' | 'spin' | 'vertical' | 'upsideDown';

interface MotionState {
  strength: Record<MotionKind, number>;   // 0..1
  dominant: MotionKind | null;            // bepaalt het geluid
  whip: boolean;                          // eenmalig true
  phoneAngle: number;                     // 0° plat, 90° rechtop
}
```

Telefoonassen: x naar rechts, y naar de bovenkant van de telefoon, z uit het scherm naar de gebruiker. Plat met het scherm omhoog is `down = (0,0,-1)`; rechtop is `(0,-1,0)`. `accelWithGravity` wijst in rust de andere kant op: plat met het scherm omhoog is die ongeveer `(0,0,9.8)`.

## 2. Module `sensors`

1. Richting naar de vloer = `acceleration - accelerationIncludingGravity`, nadat de tekens per platform gelijk zijn gemaakt. Ontbreekt `acceleration`, dan schat een laagdoorlaatfilter de zwaartekracht (tijdconstante 0,5 s).
2. `down` = die richting met lengte 1. iPhone en Android melden waarschijnlijk tegengestelde tekens, voor de versnelling met én zonder zwaartekracht. De module draait `accel` en `accelWithGravity` daarom per platform om; `down` volgt daaruit.
3. `rotationRate`: browsers verschillen in welke as `alpha`, `beta` en `gamma` zijn. De toewijzing wordt per platform **met een opname vastgesteld**, niet aangenomen. Ontbreekt de draaisensor, dan is `rotation` 0.
4. Komt er binnen 1 s geen meting met waarden, dan is de status "geen sensoren". De tijd loopt vanaf het antwoord op de toestemmingsvraag. Lege metingen tellen niet.
5. Het platform volgt uit de browsernaam (user agent): `iPhone`, `iPad` of `iPod` is iPhone, de rest Android. `requestPermission` is geen kenmerk van een iPhone; Chromium heeft die functie ook.
6. Alleen het antwoord `denied` telt als weigering. Chromium kan ook `prompt` antwoorden (nog niet beslist); de app gaat dan door en punt 4 vangt ontbrekende metingen op.

**Status van de assentabel** (`src/sensors/convert.ts`): voorlopig. Android wordt vastgelegd met de opnames uit stap 4, de iPhone zodra er een beschikbaar is.

## 3. Module `motion`

Venster: de laatste 1 s aan metingen. Sterkte = `clamp((waarde - drempel) / (maximum - drempel), 0, 1)`.

**Stil:** draaiing < 10°/s en versnelling < 0,5 m/s². Alle sterktes zijn dan 0, behalve ondersteboven.

| Beweging | Voorwaarde | Drempel → maximum |
|---|---|---|
| Kantelen | `down` verandert van richting en draaiing ≤ 120°/s | 10 → 120°/s |
| Draaien | Draaiing om een willekeurige as, minstens 100 ms | 120 → 600°/s |
| Schudden | Horizontale versnelling (loodrecht op `down`) wisselt minstens 3× van richting binnen 1 s | pieken 4 → 20 m/s² |
| Omhoog/omlaag | Versnelling langs `down` (ruk omhoog of omlaag) | 5 → 20 m/s² |
| Ondersteboven | Hoek in het schermvlak > 135° gedurende 500 ms; stopt onder 120°; niet als de telefoon vrijwel plat ligt | vaste sterkte 0,4 |

`dominant` is de beweging met de hoogste sterkte. Om geflikker te voorkomen wisselt hij pas als een andere minstens 0,1 sterker is.

### Zweepslag

Alle voorwaarden binnen 400 ms:

1. Draaiing om de x-as van meer dan 300°/s, in de richting "scherm naar de vloer".
2. Daarna een abrupte stop: versnelling ≥ drempel (**25 m/s²**, schuif 15–45).
3. Aan het eind wijst het scherm naar beneden: `down.z > 0,5`.

De zweepslag gaat voor op alle andere bewegingen. Daarna staat de herkenning ervan uit tot het figuurtje weer hangt.

## 4. Module `physics` (Planck.js)

Schaal: 100 px = 1 m. Vaste tijdstap 1/60 s. Figuurtje circa 50% van de schermhoogte.

| Lichaamsdeel | Gewricht met | Hoekbegrenzing |
|---|---|---|
| Hoofd | romp | ±30° |
| Bovenarm (2) | romp | ±170° |
| Onderarm (2) | bovenarm | 0 tot 150°, gespiegeld |
| Hand (2) | vast punt aan de bovenrand | vrij |
| Bovenbeen (2) | romp | -70 tot 100° |
| Onderbeen (2) | bovenbeen | 0 tot 140°, gespiegeld |

- Lichaamsdelen botsen niet met elkaar, wel met de boven-, zij- en onderrand. Ondersteboven ligt het figuurtje daardoor tegen de bovenrand.
- **Zwaartekracht:** volgt `down` in het schermvlak. Ligt de telefoon plat, dan blijft minimaal 30% naar de schermonderkant werken.
- **Bewegen:** `accel` wordt als tegengestelde kracht op alle delen gezet.
- **Demping:** lineair 0,1 en hoek 0,5, zodat het na 2 à 3 s tot rust komt.
- **Uitrekken:** een veer in de tekenlaag verlengt armen en benen tot 35% bij een ruk omhoog of omlaag (frequentie 4 Hz, demping 0,3).

## 5. Zweepslag, glijden en terugkeren

De physics staat hier stil; dit is een geregisseerde animatie.

| Fase | Duur | Wat gebeurt er |
|---|---|---|
| `impact` | 150 ms | Figuurtje vliegt op de kijker af (schaal 1 → 1,8) |
| `stick` | 2 s | Klapgeluid, schermschok 300 ms (±12 px), trilling 300 ms, sterren, duizelig gezicht |
| `slide` | afhankelijk van de piep | Glijden op de pieken |
| `gone` | 2 s | Onder uit beeld |
| `jumpBack` | 0,8 s | Springt van onderaf omhoog en grijpt de rand; physics gaat weer aan |

**Glijden.** `audio` berekent vooraf het volumeverloop van het piepfragment (RMS per 20 ms, geschaald naar 0..1).

```
als phoneAngle < 15:  snelheid = 0, piep pauzeert
anders:               p = max(0, (volume_nu - 0,3) / 0,7)
                      snelheid = 0,6 schermhoogte/s × p × (phoneAngle / 90)
```

Het figuurtje zakt dus alleen op de pieken. Het fragment herhaalt tot het beneden is.

## 6. Module `audio`

Keten per geluid: `AudioBufferSourceNode → (filter) → GainNode → uitgang`.

| Geluid | Bronbestand | Fragment | Afspelen |
|---|---|---|---|
| Kantelen | Rope #1 | heel (1,0 s) | herhalend |
| Schudden | Wobbly Platic | 36,9 – 47,4 s | herhalend |
| Draaien | Whoosh For Whip Zoom | heel (2,1 s) | herhalend |
| Omhoog/omlaag | Boing Cartoon #8 | 0 – 0,6 s | eenmalig per ruk |
| Ondersteboven | Pink noise | heel (19 s) | herhalend |
| Klap | wood hit glass bowl 6 | heel | eenmalig |
| Glijden | Squeak Finger on Glass | 10,8 – 14,4 s | herhalend |

- Volume = `0,2 + 0,8 × sterkte`; afspeelsnelheid = `1 + 0,5 × sterkte`.
- Klap en piep spelen op vol volume en normale snelheid.
- Inzetten in 50 ms, wegsterven in 200 ms.
- **Ondersteboven:** "bloed naar het hoofd": laagdoorlaatfilter op 600 Hz, volume pulseert op 1,2 Hz, aanzwellen in 1,5 s, wegsterven in 0,5 s.
- Alleen het geluid van `dominant` klinkt.

**Bronbestanden.** De originelen staan in `assets/audio-bron/`. Het script `npm run sounds` knipt de fragmenten uit `config.json` en zet ze als MP3 in `public/sounds/`. Na een wijziging van een fragment moet het script opnieuw draaien.

## 7. Module `panel`

- Waarden verversen bij elke nieuwe meting, hooguit één keer per schermbeeld.
- Knop **Bevries** zet de getoonde waarden stil; het figuurtje blijft reageren.
- De drempelschuif geldt tot de pagina wordt herladen.

## 8. Toestanden en gezichten

| Toestand | Gezicht |
|---|---|
| Hangen, rust | Blij |
| Hangen, sterkte > 0,5 (nog 1 s nahouden) | Bang |
| `impact` t/m `slide` | Duizelig |
| `jumpBack` | Blij |

## 9. `config.json`

```json
{
  "sensors":  { "timeoutMs": 1000, "gravityFilterMs": 500 },
  "still":    { "rotation": 10, "accel": 0.5 },
  "tilt":     { "min": 10, "max": 120 },
  "spin":     { "min": 120, "max": 600, "minMs": 100 },
  "shake":    { "min": 4, "max": 20, "reversals": 3, "windowMs": 1000 },
  "vertical": { "min": 5, "max": 20 },
  "upside":   { "enterDeg": 135, "exitDeg": 120, "delayMs": 500 },
  "whip":     { "rotation": 300, "accel": 25, "accelMin": 15, "accelMax": 45, "screenDown": 0.5, "windowMs": 400 },
  "puppet":   { "linearDamping": 0.1, "angularDamping": 0.5, "stretch": 0.35, "flatGravity": 0.3 },
  "slide":    { "minAngle": 15, "stickMs": 2000, "speed": 0.6, "peakThreshold": 0.3 },
  "sounds":   { "shake": { "start": 36.9, "end": 47.4 }, "vertical": { "start": 0, "end": 0.6 }, "slide": { "start": 10.8, "end": 14.4 } }
}
```

De waarden van `sensors` staan tot stap 5 als constanten in `src/sensors/`.

Elke waarde wordt bij het laden gecontroleerd. Een ontbrekende of ongeldige waarde valt terug op de standaardwaarde; de ontwikkelversie meldt welke.

## 10. Testmodus en opnames

Alleen in de ontwikkelversie (`import.meta.env.DEV`).

```json
{ "label": "whip", "device": "Xiaomi Redmi Note 10 Pro", "raw": [ ], "samples": [ ] }
```

`raw` bevat de ruwe browsergegevens, zodat ook de omzetting in `sensors` te testen is. Opnames staan in `tests/opnames/`.

## 11. Unit-tests

| ID | Invoer | Verwacht |
|---|---|---|
| UT-01 | Stilliggende telefoon, 10 s | Alle sterktes 0 |
| UT-02 | Opname per beweging | Juiste beweging is `dominant` |
| UT-03 | 10 opnames van een zweepslag | Minstens 9 keer `whip` |
| UT-04 | Opname van 2 minuten normaal bewegen | Nooit `whip` |
| UT-05 | Ondersteboven, 400 ms en 600 ms | Niet en wel herkend |
| UT-06 | Android- en iPhone-meting in dezelfde stand | Gelijke `SensorSample` |
| UT-07 | Glijden bij 10°, 15° en 90° | Stil, langzaam, snel |
| UT-08 | `config.json` met een foute waarde | Standaardwaarde wordt gebruikt |
