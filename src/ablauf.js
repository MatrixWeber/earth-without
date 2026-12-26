import { HEUTE } from './themen.js';

export const UEBERGANG = 4;
// Verschwindet schlagartig statt über den ganzen Übergang
const SCHLAGARTIG = ['sonne', 'mond', 'voegel', 'ozon', 'decke', 'feld', 'luft', 'polarlicht'];

function mische(von, nach, anteil)
{
    const weich = (x) => x * x * (3 - 2 * x);
    const ergebnis = {};
    for (const k of Object.keys(HEUTE))
    {
        const a = weich(SCHLAGARTIG.includes(k) ? Math.min(1, anteil * 4) : anteil);
        // Die Uhr läuft über Mitternacht auf dem kürzeren Weg.
        const weg = k === 'stunde' ? ((nach[k] - von[k] + 36) % 24) - 12 : nach[k] - von[k];
        ergebnis[k] = k === 'stunde' ? (von[k] + weg * a + 24) % 24 : von[k] + weg * a;
    }
    return ergebnis;
}

// Führt durch die Stationen eines Themas. Anhalten stoppt nur das Weiterblättern, der Übergang läuft zu Ende.
export class Ablauf
{
    constructor(thema)
    {
        this.thema = thema;
        this.basis = { ...HEUTE, ...thema.start };
        this.von = this.basis;
        this.laeuft = true;
        this.fertig = false;
        this.index = 0;
        this.zeit = 0;
        this.anteil = 0;
    }

    get station() { return this.thema.stationen[this.index]; }

    get heute() { return { ...this.basis, stunde: this.zustand.stunde, naehe: this.zustand.naehe }; }

    get ziel() { return { ...this.basis, ...this.station.zustand }; }

    get zustand() { return mische(this.von, this.ziel, this.anteil); }

    geheZu(index)
    {
        this.von = this.zustand;
        this.index = index;
        this.zeit = 0;
        this.anteil = 0;
        this.fertig = false;
    }

    // warte: am Ende der Station bleiben, zum Beispiel bis das Vorlesen fertig ist
    tick(dt, warte = false)
    {
        this.anteil = Math.min(1, this.anteil + dt / UEBERGANG);
        if (!this.laeuft || this.fertig) return;
        this.zeit = Math.min(this.station.dauer, this.zeit + dt);
        if (this.zeit < this.station.dauer || warte) return;
        if (this.index + 1 < this.thema.stationen.length) this.geheZu(this.index + 1);
        else this.fertig = true;
    }
}
