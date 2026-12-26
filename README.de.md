# Erde ohne …

[English](README.md) · **Deutsch**

Was wäre, wenn die Sonne plötzlich weg wäre? Oder der Mond, oder die Luft? Diese interaktive 3D-App nimmt der Erde etwas weg und zeigt, was dann passiert, von den ersten Minuten bis Millionen Jahre später. Du schaust gleichzeitig aus dem Weltraum und von einem Strand an der Nordsee zu. Für Kinder ab etwa 7 Jahren und neugierige Erwachsene.

**[Im Browser ausprobieren](https://alexander-weber.com/earth-without/)**, ohne Installation. Auf Englisch, Deutsch, Spanisch und Russisch.

![Erde, Sonne und Mond im Weltraum, dazu ein kleines Bild der Küste](docs/bilder/start.jpg)

| Ohne Sonne, nach einem Jahr | Nacht an der Küste, kurz bevor der Mond verschwindet |
| --- | --- |
| ![Zugefrorenes Meer und Leuchtturm unter Sternen](docs/bilder/eis.jpg) | ![Vollmond über dem Meer](docs/bilder/mond.jpg) |

![Das sichtbar gemachte Magnetfeld der Erde](docs/bilder/magnetfeld.jpg)

## So geht es

1. Wähle, was fehlen soll: Sonne, Mond, Ozonschicht, Treibhausgase, Magnetfeld, Lufthülle, Erddrehung oder Achsneigung.
2. Rate, was passiert, oder überspringe das.
3. Schau dir die Stationen an. Du kannst anhalten oder springen, ein Klick auf das kleine Bild tauscht die Ansichten.
4. Halte „Heute zeigen“ gedrückt, um zu vergleichen, oder drücke „Zurückholen“.
5. „Mehr zeigen“ bringt Zahlen, Quellen und wie sicher jede Aussage ist.

> **Vereinfachtes Lernmodell, keine Vorhersage.** Die Stationen sind recherchiert, nicht simuliert. Größen und Abstände sind nicht maßstäblich, dunkle Szenen sind aufgehellt.

## Selbst starten

Du brauchst [Node.js](https://nodejs.org) 22 (ab 22.12) oder 24 und einen Browser mit WebGL 2.

```sh
npm install
npm run dev     # http://127.0.0.1:8103
npm test
npm run build   # erzeugt dist/index.html, läuft per Doppelklick ohne Internet
```

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `src/themen.js` | Themen: Stationen, Bildwerte, Etiketten, Quellen |
| `src/sprachen/` | alle Texte in vier Sprachen |
| `src/ablauf.js` | Zeitablauf und Übergänge |
| `src/weltraum.js`, `src/kueste.js` | die beiden 3D-Szenen |
| `src/buehne.js` | zeichnet beide Blicke, passt die Qualität an |
| `src/main.js`, `src/style.css` | Oberfläche |

Begriffe stehen im [Glossar](GLOSSARY.md), die wichtigste Entscheidung in [docs/adr](docs/adr/0001-recherchierter-ablauf-statt-simulation.md).

## Lizenz

[MIT](LICENSE). Three.js steht ebenfalls unter MIT. Die Schriften Unbounded, Atkinson Hyperlegible und Nunito stehen unter der SIL Open Font License 1.1.

Die Bilder von Erde und Mond in `src/bilder/` sind bearbeitetes NASA-Material: NASA Earth Observatory (Blue Marble Next Generation, Black Marble 2012) und NASA Scientific Visualization Studio (CGI Moon Kit). Die NASA hat diese App weder geprüft noch empfohlen.
