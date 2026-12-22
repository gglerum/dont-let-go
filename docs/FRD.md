# FRD – Don't let go (sensordemonstratie)

Versie 0.4 (concept) · 22 december 2026

## 1. Doel en context

Een web app die de sensoren van een smartphone zichtbaar en hoorbaar maakt. Een stickfigure hangt aan de bovenrand van het scherm en reageert op elke beweging van de telefoon.

- **Gebruik:** demonstratie door de docent aan tweedejaars mbo-studenten.
- **Opdrachtgever:** geen; de docent is producteigenaar.
- **Leerdoel:** de student kan benoemen welke sensoren een smartphone heeft en wat ze meten.

## 2. Gebruikers en scenario's

| Gebruiker | Wat doet die |
|---|---|
| Docent | Spiegelt de eigen telefoon naar het digibord, doet bewegingen voor en legt de sensorwaarden uit |
| Student | Opent de app via een QR-code op de eigen telefoon en probeert de bewegingen |

## 3. Scope

**Binnen scope:** een website voor Android en iPhone, staand, in het Nederlands, met één figuurtje, geluidseffecten en een sensorpaneel.

**Buiten scope:** accounts, reclame, scores, opslag van gegevens, meerdere figuurtjes, liggende weergave, muis- of aanraakbediening van het figuurtje, installeren op het startscherm, offline gebruik en een geluidsknop.

## 4. Functionele eisen

Prioriteit: **M** = moet, **Z** = zou moeten.

### 4.1 Starten en toestemming

| ID | Eis | Prio |
|---|---|---|
| FR-01 | De app toont een startscherm met een startknop. Sensoren en geluid worden pas na een tik daarop geactiveerd. | M |
| FR-02 | Waar het toestel dat vraagt (iPhone), vraagt de app na de tik toestemming voor de bewegingssensoren. | M |
| FR-03 | Het startscherm toont: "Houd je telefoon stevig vast en zorg voor ruimte om je heen." | M |
| FR-04 | Het startscherm toont de melding om het geluid aan te zetten en de stilteschakelaar uit te zetten. | M |
| FR-05 | Het startscherm vraagt de gebruiker de schermrotatie te vergrendelen. Waar de browser dat toelaat, vergrendelt de app zelf de staande stand. | M |
| FR-06 | Bij geweigerde toestemming of een ontbrekende sensor toont de app een uitleg hoe dit te herstellen is. | M |
| FR-07 | Op een apparaat zonder bewegingssensoren (laptop, desktop) toont de app de melding dat de app op een telefoon geopend moet worden. | M |
| FR-08 | Die melding bevat een QR-code naar de app, zodat studenten die vanaf het digibord kunnen scannen. | Z |
| FR-09 | Het startscherm heeft een knop "Over" met de bronnen en licenties van de geluiden. | M |
| FR-15 | Verlaat de gebruiker de app of vergrendelt die het scherm, dan pauzeert de app en gaat daarna verder waar die was. | Z |

### 4.2 Figuurtje

| ID | Eis | Prio |
|---|---|---|
| FR-10 | Het figuurtje is een klassieke stickfigure: zwarte lijnen op een lichte achtergrond. | M |
| FR-11 | Het hangt met beide handen direct aan de bovenrand van het scherm. | M |
| FR-12 | Romp, benen en hoofd bewegen als een slappe pop, op basis van natuurkundige simulatie. | M |
| FR-13 | Het gezicht toont emoties: blij bij rust, bang bij snelle beweging, duizelig na de klap. | M |
| FR-14 | Het figuurtje laat alleen los bij de zweepslag. | M |

### 4.3 Bewegingen en geluiden

| ID | Beweging | Reactie van het figuurtje | Geluid | Prio |
|---|---|---|---|---|
| FR-20 | Kantelen | Blijft naar de echte zwaartekracht hangen | Kreunend of krakend effect | M |
| FR-21 | Schudden | Slingert wild | Snel herhalend wiebeleffect | M |
| FR-22 | Draaien (om een willekeurige as) | Zwaait rond | Zoevend effect | M |
| FR-23 | Ruk omhoog of omlaag (ten opzichte van de vloer) | Armen en benen rekken en veren | Boing | M |
| FR-24 | Ondersteboven | Lichaam valt tegen de bovenrand en ligt daar opgevouwen; het blijft in beeld | Aanzwellend geruis, alsof het bloed naar het hoofd stroomt | M |

| ID | Eis | Prio |
|---|---|---|
| FR-25 | Volume en toonhoogte nemen toe naarmate de beweging sneller is. | M |
| FR-26 | Als de telefoon stilligt of stil wordt gehouden, is het stil. | M |
| FR-27 | Bij gelijktijdige bewegingen reageert het figuurtje op alle bewegingen, maar klinkt alleen het geluid van de sterkste. | M |
| FR-28 | Er worden geluidseffecten met een vrije licentie gebruikt. Alleen als een passend effect ontbreekt, mag een cartoonstem worden gebruikt. | M |
| FR-29 | Van elk geluidsbestand worden bron en licentie vastgelegd. | M |

### 4.4 Zweepslag

| ID | Eis | Prio |
|---|---|---|
| FR-30 | Een harde beweging met het scherm naar beneden start de zweepslag. Standaard is een stevige polsbeweging nodig, zodat hij niet per ongeluk afgaat. | M |
| FR-31 | De drempelwaarde is instelbaar in het sensorpaneel. | M |
| FR-32 | Het figuurtje komt op de kijker af en plakt platgedrukt tegen het "glas", met een harde klap. | M |
| FR-33 | Bij de klap schudt het scherm kort en verschijnen sterretjes en een duizelig gezicht. | M |
| FR-34 | De telefoon trilt bij de klap, als het toestel en de browser dat ondersteunen. | Z |
| FR-35 | Na 2 seconden plakken glijdt het figuurtje omlaag met het geluid van piepen op glas. Het zakt alleen op de pieken van het geluid, sneller naarmate de telefoon rechter staat. | M |
| FR-36 | Bij een hoek onder 15° (vrijwel plat) blijft het figuurtje plakken tot de telefoon rechter wordt gehouden. | M |
| FR-37 | Nadat het beneden is, springt het na ongeveer 2 seconden van onderaf terug en grijpt de bovenrand. | M |
| FR-38 | Tijdens de zweepslag worden andere bewegingen en een nieuwe zweepslag genegeerd; alleen de hoek voor het glijden telt. | M |

### 4.5 Sensorpaneel

| ID | Eis | Prio |
|---|---|---|
| FR-40 | Een knop toont en verbergt het paneel. Bij het starten is het verborgen. | M |
| FR-41 | Het paneel toont live de waarden van de sensoren, met naam, eenheid, een korte uitleg van wat de sensor meet en een tekening van de x-, y- en z-as op een telefoon. | M |
| FR-42 | Het paneel toont de herkende beweging, het bijbehorende geluid en een snelheidsmeter. | M |
| FR-43 | Het paneel heeft een schuif voor de drempelwaarde van de zweepslag. | M |
| FR-44 | Het paneel heeft een knop die de zweepslag zonder beweging start. | M |
| FR-45 | Bij een open paneel blijft het figuurtje zichtbaar. | Z |

## 5. Niet-functionele eisen

| ID | Eis | Prio |
|---|---|---|
| NFR-01 | De vijf bewegingen en de zweepslag worden goed herkend op Android en iPhone. **Dit is het succescriterium.** | M |
| NFR-02 | De app werkt op telefoons van ongeveer de laatste vijf jaar, in Chrome (Android) en Safari (iPhone). | M |
| NFR-03 | Beeld en geluid reageren zonder merkbare vertraging. | Z |
| NFR-04 | Binnen een minuut na het scannen van de QR-code werkt de app. | Z |
| NFR-05 | Een hele klas kan de app tegelijk gebruiken. | Z |
| NFR-06 | Het scherm blijft aan, als de browser dat toelaat. | Z |
| NFR-07 | De app staat via HTTPS op GitHub Pages. | M |
| NFR-08 | Sensorgegevens verlaten de telefoon niet en worden niet opgeslagen. | M |

## 6. Acceptatiecriteria

Te testen op minimaal één Android-telefoon en één iPhone.

| ID | Test | Geslaagd als | Eisen |
|---|---|---|---|
| AC-01 | App openen en op start tikken | Na toestemming hangt het figuurtje en reageert het | FR-01, 02 |
| AC-02 | Toestemming weigeren | De uitleg verschijnt | FR-06 |
| AC-03 | App op een laptop openen | De melding verschijnt | FR-07 |
| AC-04 | Elke beweging 10 keer uitvoeren | Minstens 9 keer juiste reactie en juist geluid | FR-20 t/m 24, NFR-01 |
| AC-05 | Langzaam en daarna snel schudden | Het tweede geluid is hoorbaar harder en hoger | FR-25 |
| AC-06 | Telefoon 10 seconden stil op tafel | Geen geluid | FR-26 |
| AC-07 | 10 keer een zweepslag maken | Minstens 9 keer herkend | FR-30, NFR-01 |
| AC-08 | 2 minuten normaal bewegen, zonder zweepslag | Geen enkele onbedoelde zweepslag | FR-30 |
| AC-09 | Zweepslag, daarna plat houden en rechtop zetten | Plakken, dan glijden, dan terugkeren | FR-32 t/m 37 |
| AC-10 | Paneel openen en de klapknop gebruiken | Waarden veranderen live en de klap start | FR-40 t/m 44 |

## 7. Randvoorwaarden en risico's

| Onderwerp | Toelichting |
|---|---|
| Veiligheid | Zweepslagen in een klaslokaal kunnen een telefoon laten wegvliegen. FR-03 en de instelbare drempel beperken dit niet volledig; de docent geeft ook mondeling instructie. |
| iPhone | Vergrendelen van de schermstand en trillen werken niet in Safari. Geluid kan wegvallen bij ingeschakelde stilteschakelaar. |
| Sensorverschillen | Toestellen meten en melden waarden verschillend; kalibratie en drempels komen in de LLD. |
| Geluid in de klas | Zonder geluidsknop regelen gebruikers het volume met de toestelknoppen. |

## 8. Aannames (graag controleren)

1. Terugkeren na de glijbeweging gebeurt na ongeveer 2 seconden.
2. De ingestelde drempelwaarde geldt alleen tot de pagina wordt herladen.
3. "Hangt aan de bovenrand" betekent zonder zichtbare stang.
4. Van de succescriteria is alleen goede herkenning verplicht; snelheid, snel starten en klassengebruik zijn wensen.

## 9. Vervolg

Ontwerp van beeld en geluid → HLD → LLD → testplan, bouwinstructie (`CLAUDE.md`) en bouwplan.
