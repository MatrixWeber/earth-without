# Earth without …

**English** · [Deutsch](README.de.md)

What if the Sun were suddenly gone? Or the Moon, or the air? This interactive 3D app takes something away from Earth and shows what happens next, from the first minutes to millions of years later. You watch from space and from a beach on the North Sea at the same time. Made for children from about 7 and for curious adults.

**[Try it in your browser](https://alexander-weber.com/earth-without/)**, no installation needed. Available in English, German, Spanish and Russian.

![Earth, Sun and Moon in space, with a small view of the coast](docs/bilder/start.jpg)

| Without the Sun, after one year | Night at the coast, just before the Moon disappears |
| --- | --- |
| ![Frozen sea and a lighthouse under the stars](docs/bilder/eis.jpg) | ![Full Moon above the sea](docs/bilder/mond.jpg) |

![The magnetic field around Earth, made visible](docs/bilder/magnetfeld.jpg)

## How it works

1. Pick what should be missing: the Sun, the Moon, ozone, greenhouse gases, magnetism, air, spin or tilt.
2. Take a guess, or skip it.
3. Watch the stages. Pause or jump to any of them, and click the small picture to swap views.
4. Hold “Show today” to compare, or press “Bring it back”.
5. “Show more” adds numbers, sources and how certain each statement is.

> **Simplified learning model, not a forecast.** The stages are researched, not simulated. Sizes and distances are not to scale, and dark scenes are brightened.

## Run it yourself

You need [Node.js](https://nodejs.org) 22 (22.12 or later) or 24 and a browser with WebGL 2.

```sh
npm install
npm run dev     # http://127.0.0.1:8103
npm test
npm run build   # creates dist/index.html, opens offline with a double click
```

## Structure

| File | Contents |
| --- | --- |
| `src/themen.js` | topics: stages, image values, certainty labels, sources |
| `src/sprachen/` | all texts in four languages |
| `src/ablauf.js` | timeline and transitions |
| `src/weltraum.js`, `src/kueste.js` | the two 3D scenes |
| `src/buehne.js` | rendering both views, automatic quality |
| `src/main.js`, `src/style.css` | user interface |

The code is written in German. Terms are explained in the [glossary](GLOSSARY.md), the main design decision in [docs/adr](docs/adr/0001-recherchierter-ablauf-statt-simulation.md) (both in German). Improvements to the translations are welcome.

## License

[MIT](LICENSE). Three.js is also MIT licensed. The fonts Unbounded, Atkinson Hyperlegible and Nunito are under the SIL Open Font License 1.1.

The images of Earth and Moon in `src/bilder/` are edited NASA material: NASA Earth Observatory (Blue Marble Next Generation, Black Marble 2012) and NASA Scientific Visualization Studio (CGI Moon Kit). NASA has not reviewed or endorsed this app.
