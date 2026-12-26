# Erde ohne …

3D-Lernapp (Three.js, Vite, ohne Framework): Du nimmst der Erde etwas weg, etwa die Sonne, und siehst im Weltraum und an der Nordseeküste, was über die Zeit passiert. Für Kinder ab etwa 7 und Erwachsene. Live: https://alexander-weber.com/earth-without/

Bedienung und Dateiübersicht: `README.de.md`. Begriffe vor dem Benennen neuer Dinge in `GLOSSARY.md` nachschlagen. Code, Kommentare und Commits sind deutsch.

## Stand

Fertig: Sonne und Mond. Es fehlen sechs Themen, sie stehen in der Auswahl als „kommt noch“. Mit Alexander vereinbart:

| Thema | Rätselfrage | Größter Moment | Zum Glück |
| --- | --- | --- | --- |
| Ozonschicht | Sieht man, dass sie fehlt? | Himmel bleibt blau, UV schnellt hoch, Pflanzen leiden | Staaten haben schädliche Gase verboten, sie erholt sich |
| Treibhausgase | Sind sie nur schlecht? | Eis wächst von den Polen her | Sie sind da, zu viel davon heizt aber auf |
| Magnetfeld | Fliegt die Luft sofort weg? | Nein. Kompass irrt, Satelliten in Gefahr, Polarlichter verlieren ihren Ort | Auch die Luft schützt vor Strahlung |
| Lufthülle | Welche Farbe hat der Himmel am Tag? | Schwarz und still, das Meer kocht und gefriert zugleich | Die Schwerkraft hält sie fest |
| Erddrehung | Wie lang ist dann ein Tag? | Ein Jahr. Das Meer wandert zu den Polen | Sie wird nur winzig langsamer |
| Achsneigung | Was fehlt dann? | Die Jahreszeiten | Sie ändert sich nur wenig und langsam |

- **Treibhausgase:** CO₂, Methan und Co. bleiben weg, Wasserdampf darf nachkommen, Ozon bleibt. Zahlen: [Lacis u. a. 2010](https://www.giss.nasa.gov/research/briefs/2010_lacis_01/).
- **Erddrehung:** hört sanft auf. Was ein Ruck anrichten würde, steht nur als Hinweis dabei.
- **Achsneigung:** verschwindet im Sommer, dann ist der Unterschied am größten.

## Maßstäbe

- **Belegt vor beeindruckend:** Jede Aussage unter „Mehr zeigen“ trägt ein Etikett und, wo vorhanden, eine Quelle, die du selbst geöffnet hast. Bekannte Zahlen ohne Beleg bleiben draußen oder stehen dort als umstritten. Eigene Überschläge sind Spannen und werden in `tests/ablauf.test.js` nachgerechnet.
- **Sachlich statt gruselig:** Eis, Dunkelheit und welke Pflanzen zeigen. Dass Menschen dort nicht leben könnten, steht im Text. Jedes Thema endet mit „Zum Glück“.
- **Sichtbar gemacht:** Magnetfeld, UV und Ähnliches nur mit diesem Hinweis zeigen (`#gezeigt`).
- **Fester Ablauf statt Simulation, immer nur ein Thema:** Gründe in `docs/adr/0001-recherchierter-ablauf-statt-simulation.md`.

## Neues Thema

1. Stationen, Bildwerte, Etiketten und Quellen in `src/themen.js` eintragen: 5 bis 7 Stationen, zusammen 60 bis 90 Sekunden.
2. Texte in allen vier Dateien unter `src/sprachen/` ergänzen, in derselben Reihenfolge wie die Stationen. Im Titel folgt das Wort auf „Erde ohne“, im Russischen also im Genitiv.
3. Neue Bildwerte in `HEUTE` anlegen und in `zeige()` von `src/weltraum.js` und `src/kueste.js` darstellen.
4. Fertig ist es, wenn `npm test` grün ist und jede Station in beiden Blicken im Browser angesehen wurde.

## Prüfen

- `npm test` und `npm run build`. Die Tests finden fehlende Texte und abweichende Zahlen zwischen den Sprachen.
- Shaderfehler erscheinen nur in der Browserkonsole.
- Oberfläche in allen vier Sprachen bei 1600, 820 und 360 px Breite ansehen. Russisch und Spanisch laufen am ehesten über.
- Ziel sind 60 Bilder pro Sekunde auf Intel-Grafik. Der Küstenblick kostet am meisten.

## Veröffentlichen

Jeder Push auf `main` geht nach grünen Tests direkt live (`.github/workflows/pages.yml`). Das Repo ist öffentlich: Firmenbezug, private Daten und lokale Pfade draußen halten. Commits laufen unter `Alexander Weber <software@alexander-weber.com>`.

Das Repo gehört dem Konto `MatrixWeber`, in `gh` ist meist ein anderes aktiv:

```sh
GH_TOKEN=$(gh auth token -u MatrixWeber) git push origin main
```

## Offen

- Die Übersetzungen hat noch kein Muttersprachler gegengelesen.
- Ungeprüft: echte Handys und Tablets, Firefox, Safari.
- Auf der Startseite https://alexander-weber.com fehlt noch die Kachel (eigenes Repo `MatrixWeber.github.io`).
