# Erde ohne …

3D-Lernapp (Three.js, Vite, ohne Framework): Du nimmst der Erde etwas weg, etwa die Sonne, und siehst im Weltraum und an der Nordseeküste, was über die Zeit passiert. Für Kinder ab etwa 7 und Erwachsene. Live: https://alexander-weber.com/earth-without/

Bedienung und Dateiübersicht: `README.de.md`. Begriffe vor dem Benennen neuer Dinge in `GLOSSARY.md` nachschlagen. Code, Kommentare und Commits sind deutsch.

## Stand

Alle acht vereinbarten Themen sind fertig: Sonne, Mond, Ozonschicht, Treibhausgase, Magnetfeld, Lufthülle, Erddrehung, Achsneigung. Festlegungen, die man dem Code nicht ansieht:

- **Treibhausgase:** CO₂, Methan und Co. bleiben weg, Wasserdampf darf nachkommen, Ozon bleibt. So gelten die Zahlen von [Lacis u. a. 2010](https://www.giss.nasa.gov/research/briefs/2010_lacis_01/).
- **Ozonschicht:** bleibt weg, obwohl Ozon in Wirklichkeit nachwächst. Die App sagt das.
- **Erddrehung:** hört sanft auf. Was ein Ruck anrichten würde, steht nur als Hinweis dabei. Der Leuchtturm schaut aus dem Wasser, obwohl das Meer um Kilometer stiege: Man soll den Ort erkennen.
- **Achsneigung:** verschwindet im Sommer, dann ist der Unterschied am größten.
- **Rätselfrage:** Falsch geraten markiert nur die eigene Wahl, die Lösung bleibt offen und man darf weiterraten. Sofort gezeigte Lösungen hielt Alexander für seine eigene Auswahl.

## Maßstäbe

- **Belegt vor beeindruckend:** Jede Aussage unter „Mehr zeigen“ trägt ein Etikett und, wo vorhanden, eine Quelle, die du selbst geöffnet hast. Bekannte Zahlen ohne Beleg bleiben draußen oder stehen dort als umstritten. Eigene Überschläge sind Spannen und werden in `tests/ablauf.test.js` nachgerechnet.
- **Sachlich statt gruselig:** Eis, Dunkelheit und welke Pflanzen zeigen. Dass Menschen dort nicht leben könnten, steht im Text. Jedes Thema endet mit „Zum Glück“.
- **Sichtbar gemacht:** Magnetfeld, UV und Ähnliches nur mit diesem Hinweis zeigen (`UNSICHTBAR` in `src/themen.js`).
- **Fester Ablauf statt Simulation, immer nur ein Thema:** Gründe in `docs/adr/0001-recherchierter-ablauf-statt-simulation.md`.

## Neues Thema

1. Stationen, Bildwerte, Etiketten und Quellen in `src/themen.js` eintragen: 5 bis 7 Stationen, zusammen 60 bis 90 Sekunden.
2. Texte in allen vier Dateien unter `src/sprachen/` ergänzen, in derselben Reihenfolge wie die Stationen. Im Titel folgt das Wort auf „Erde ohne“, im Russischen also im Genitiv.
3. Neue Bildwerte in `HEUTE` anlegen, was man in Wirklichkeit nicht sieht auch in `UNSICHTBAR`, und in `zeige()` von `src/weltraum.js` und `src/kueste.js` darstellen.
4. Fertig ist es, wenn `npm test` grün ist und jede Station in beiden Blicken im Browser angesehen wurde.

## Prüfen

- `npm test` und `npm run build`. Die Tests finden fehlende Texte und abweichende Zahlen zwischen den Sprachen.
- Shaderfehler erscheinen nur in der Browserkonsole.
- Oberfläche in allen vier Sprachen bei 1600, 820 und 360 px Breite ansehen. Russisch und Spanisch laufen am ehesten über.
- Ziel sind 60 Bilder pro Sekunde auf Intel-Grafik bei 1600 × 950. Bei 1920 × 1200 sind es etwa 40 bis 50. Der Küstenblick kostet am meisten.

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
