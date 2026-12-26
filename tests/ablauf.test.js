import { describe, expect, it } from 'vitest';
import { Ablauf, UEBERGANG } from '../src/ablauf.js';
import { SPRACHEN } from '../src/sprache.js';
import { ANZEIGEN, HEUTE, QUELLEN, THEMEN } from '../src/themen.js';

describe.each(THEMEN.map((t) => [t.id, t]))('Thema %s', (_, thema) => {
    it('hat 5 bis 7 Stationen in 60 bis 90 Sekunden', () => {
        expect(thema.stationen.length).toBeGreaterThanOrEqual(5);
        expect(thema.stationen.length).toBeLessThanOrEqual(7);
        const summe = thema.stationen.reduce((s, x) => s + x.dauer, 0);
        expect(summe).toBeGreaterThanOrEqual(60);
        expect(summe).toBeLessThanOrEqual(90);
    });

    it('kennt jede Quelle, jeden Bildwert und jede Anzeige', () => {
        expect(QUELLEN).toHaveProperty(thema.quelle);
        for (const s of thema.stationen)
        {
            for (const [etikett, quelle] of s.mehr)
            {
                expect(['belegt', 'geschaetzt', 'umstritten']).toContain(etikett);
                if (quelle && quelle !== 'eigen') expect(QUELLEN).toHaveProperty(quelle);
                if (etikett === 'geschaetzt') expect(quelle).toBeTruthy();
            }
            for (const k of Object.keys(s.zustand)) expect(HEUTE).toHaveProperty(k);
            for (const k of Object.keys(s.anzeigen)) expect(thema.anzeigen ?? ANZEIGEN).toContain(k);
        }
    });

    it.each(Object.entries(SPRACHEN))('hat zu allem einen Text: %s', (_, sprache) => {
        const texte = sprache.themen[thema.id];
        for (const id of thema.anzeigen ?? ANZEIGEN)
        {
            expect(sprache.anzeigen).toHaveProperty(id);
            expect(sprache.werte).toHaveProperty(id);
        }
        expect(texte.antworten).toHaveLength(3);
        expect(texte.antworten[thema.richtig]).toBeTruthy();
        expect(texte.stationen).toHaveLength(thema.stationen.length);
        thema.stationen.forEach((s, i) => {
            expect(texte.stationen[i].mehr).toHaveLength(s.mehr.length);
            for (const [schluessel] of Object.values(s.anzeigen)) expect(sprache.werte).toHaveProperty(schluessel);
        });
    });

    it('läuft von selbst bis zum Ende durch', () => {
        const a = new Ablauf(thema);
        for (let i = 0; i < 95 * 30; i++) a.tick(1 / 30);
        expect(a.index).toBe(thema.stationen.length - 1);
        expect(a.fertig).toBe(true);
    });
});

describe('Sprachen', () => {
    // Pfade aller Texte. Leere Texte fehlen darin und fallen so auf.
    const pfade = (x, pfad = '') => (typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => pfade(v, `${pfad}.${k}`)) : x ? [pfad] : []);

    it.each(Object.entries(SPRACHEN))('%s ist vollständig', (_, sprache) => {
        expect(pfade(sprache)).toEqual(pfade(SPRACHEN.de));
    });

    it('nennt in jeder Sprache dieselben Zahlen', () => {
        const zahlen = (t) => (t.match(/\d+(?:[.,]\d+)?/g) ?? []).map((z) => z.replace(',', '.')).sort();
        for (const [id, sprache] of Object.entries(SPRACHEN)) for (const { id: thema } of THEMEN)
            sprache.themen[thema].stationen.forEach((s, i) => s.mehr.forEach((text, j) => {
                expect(zahlen(text), `${id} ${thema} ${i}.${j}`).toEqual(zahlen(SPRACHEN.de.themen[thema].stationen[i].mehr[j]));
            }));
    });
});

describe('Ablauf', () => {
    const [sonne, mond] = THEMEN;

    it('beginnt bei der heutigen Erde und lässt die Sonne erst an der zweiten Station verschwinden', () => {
        const a = new Ablauf(sonne);
        for (let i = 0; i < 12; i++) a.tick(1);
        expect(a.zustand.sonne).toBe(1);
        a.geheZu(1);
        a.tick(UEBERGANG);
        expect(a.zustand.sonne).toBe(0);
    });

    it('blättert angehalten nicht weiter, zeigt einen Sprung aber vollständig', () => {
        const a = new Ablauf(sonne);
        a.laeuft = false;
        a.geheZu(4);
        a.tick(60);
        expect(a.index).toBe(4);
        expect(a.zustand.meereis).toBeCloseTo(0.85);
    });

    it('springt ohne Bildsprung mitten aus einem Übergang', () => {
        const a = new Ablauf(sonne);
        a.geheZu(4);
        a.tick(1.7);
        const vorher = a.zustand;
        a.geheZu(0);
        for (const k of Object.keys(HEUTE)) expect(a.zustand[k]).toBeCloseTo(vorher[k]);
    });

    it('zeigt am Anfang und bei „Heute“, was dem Thema noch nicht fehlt', () => {
        const a = new Ablauf(THEMEN.find((t) => t.id === 'magnetfeld'));
        a.tick(UEBERGANG);
        expect(a.zustand.feld).toBe(0);
        expect(a.heute.feld).toBe(1);
    });

    it('wartet am Ende einer Station auf das Vorlesen', () => {
        const a = new Ablauf(mond);
        a.tick(50, true);
        expect(a.index).toBe(0);
        a.tick(0.01);
        expect(a.index).toBe(1);
    });

    it('nimmt für die Uhr den kurzen Weg über Mitternacht', () => {
        const a = new Ablauf({ start: { stunde: 23 }, stationen: [{ dauer: 9, zustand: { stunde: 1 } }] });
        a.tick(UEBERGANG / 2);
        expect(Math.min(a.zustand.stunde, 24 - a.zustand.stunde)).toBeLessThan(0.01);
    });
});

// Herkunft der geschätzten Temperaturen: Land und Meer als zwei Wärmespeicher, die ins All abstrahlen und sich angleichen.
// Die drei Fälle decken plausible Speichergrößen (J/m²K) und Austauschstärken (W/m²K) ab.
describe('Überschlag der Abkühlung ohne Sonne', () => {
    function mittel(tage, land, meer, austausch)
    {
        const strahlt = (t) => 240 * (t / 287) ** 4;
        const anteilLand = 0.29;
        let l = 287, m = 287;
        for (let h = 0; h < tage * 24; h++)
        {
            const q = austausch * (m - l);
            l += ((q - strahlt(l)) / land) * 3600;
            m += ((-q * anteilLand / (1 - anteilLand) - strahlt(m)) / meer) * 3600;
        }
        return anteilLand * l + (1 - anteilLand) * m - 273;
    }
    const faelle = [[1e7, 1e8, 2], [1.5e7, 2.1e8, 5], [2.5e7, 4.2e8, 15]];
    const spanne = (tage) => faelle.map((f) => mittel(tage, ...f));

    it.each([[1, 12.5, 14], [7, 8.5, 12.5], [365, -52, -8]])('nach %i Tagen im angezeigten Bereich', (tage, von, bis) => {
        for (const t of spanne(tage))
        {
            expect(t).toBeGreaterThan(von);
            expect(t).toBeLessThan(bis);
        }
    });

    it('endet mit Erdwärme allein bei etwa -240 °C', () => {
        expect((0.092 / 5.67e-8) ** 0.25 - 273).toBeCloseTo(-237.3, 0);
    });
});

describe('Weitere Überschläge', () => {
    const G = 9.81, RADIUS = 6371e3, WINKEL = 2 * Math.PI / (23.934 * 3600), grad = Math.PI / 180;

    it('Drehgeschwindigkeit: rund 1670 km/h am Äquator, 980 an der Nordsee', () => {
        const tempo = (breite) => WINKEL * 6378e3 * Math.cos(breite * grad) * 3.6;
        expect(tempo(0)).toBeCloseTo(1674, -1);
        expect(tempo(54)).toBeCloseTo(984, -1);
    });

    // Ohne Fliehkraft verschiebt sich der Meeresspiegel um (ωR)²/2g · (sin²φ − 1/3). Anziehung des Wassers selbst und Form der Becken fehlen.
    it('Meeresspiegel ohne Drehung: einige Kilometer höher an der Nordsee, einige tiefer am Äquator', () => {
        const hub = (breite) => (WINKEL * RADIUS) ** 2 / (2 * G) * (Math.sin(breite * grad) ** 2 - 1 / 3) / 1000;
        expect(hub(54)).toBeGreaterThan(2);
        expect(hub(54)).toBeLessThan(5);
        expect(hub(0)).toBeGreaterThan(-5);
        expect(hub(0)).toBeLessThan(-2);
    });

    it('etwa 6 cm verdampftes Wasser erzeugen den Dampfdruck bei 0 °C (611 Pa)', () => {
        expect(611 / G / 1000 * 100).toBeCloseTo(6.2, 1);
    });

    it('rund 17 Stunden Tag an der Nordsee im Hochsommer, 12 ohne Neigung', () => {
        // -0,83°: Sonnenrand und Lichtbrechung
        const stunden = (dekl) => 2 / 15 / grad * Math.acos((Math.sin(-0.83 * grad) - Math.sin(54 * grad) * Math.sin(dekl * grad)) / (Math.cos(54 * grad) * Math.cos(dekl * grad)));
        expect(stunden(23.4)).toBeCloseTo(17.2, 0);
        expect(stunden(0)).toBeCloseTo(12.2, 0);
    });
});
