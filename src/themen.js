// Aufbau, Bildwerte und Quellen der Themen. Die Texte dazu stehen in gleicher Reihenfolge in src/sprachen/.

// Werte der heutigen Erde. Jede Station nennt nur, was davon abweicht; 0 = nichts, 1 = voll.
export const HEUTE = {
    sonne: 1, mond: 1, schnee: 0, meereis: 0, welk: 0, tide: 1, lichter: 1, voegel: 1, luft: 1,
    aufhellung: 0, geradeaus: 0, taumeln: 0, schneefall: 0, naehe: 1, stunde: 19.1,
};

export const ANZEIGEN = ['temperatur', 'tag', 'tide', 'uv'];

export const QUELLEN = {
    erde: ['NASA: Earth Facts', 'https://science.nasa.gov/earth/facts/'],
    sonne: ['NASA: Sun Facts', 'https://science.nasa.gov/sun/facts/'],
    mond: ['NASA: Moon Facts', 'https://science.nasa.gov/moon/facts/'],
    gravitation: ['LIGO: GW170817 Press Release', 'https://www.ligo.caltech.edu/news/ligo20171016'],
    meereis: ['NSIDC: Science of Sea Ice', 'https://nsidc.org/learn/parts-cryosphere/sea-ice/science-sea-ice'],
    quellen: ['NOAA: Hydrothermal Vents', 'https://oceanservice.noaa.gov/facts/vents.html'],
    erdwaerme: ['Davies & Davies 2010: Earth’s surface heat flux', 'https://doi.org/10.5194/se-1-5-2010'],
    gezeiten: ['NOAA: What Causes Tides?', 'https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html'],
    springtide: ['NOAA: Tidal Variations', 'https://oceanservice.noaa.gov/education/tutorial_tides/tides06_variations.html'],
    kueste: ['NOAA: Moon and Tides', 'https://oceanservice.noaa.gov/facts/moon-tide.html'],
    watt: ['Wadden Sea World Heritage', 'https://www.waddensea-worldheritage.org/'],
    nachttiere: ['Prugh & Golden 2013: Does moonlight increase predation risk?', 'https://doi.org/10.1111/1365-2656.12148'],
    achse: ['Li & Batygin 2014: On the Spin-axis Dynamics of a Moonless Earth', 'https://iopscience.iop.org/article/10.1088/0004-637X/790/1/69'],
    tageslaenge: ['NASA: Eclipse Predictions and Earth’s Rotation', 'https://eclipse.gsfc.nasa.gov/SEhelp/rotation.html'],
    jahreszeiten: ['NASA Space Place: Seasons', 'https://spaceplace.nasa.gov/seasons/en/'],
};
// Quelle „eigen“: Überschlag, nachgerechnet in tests/ablauf.test.js

const OHNE_SONNE = { sonne: 0, geradeaus: 1, voegel: 0 };
// Anzeige: [Schlüssel in den Sprachdateien unter „werte“, Richtung von -2 bis 2]
const DUNKEL = { tag: ['nacht', 2], uv: ['keinUv', -2], tide: ['nurMond', 0] };
const SCHWACHE_TIDE = { tide: ['nurSonne', -2] };

// Station: dauer in Sekunden, mehr: [Etikett, Quelle] je Aussage. richtig: Nummer der richtigen Antwort
const SONNE = {
    id: 'sonne', stunde: 19.1, richtig: 1, quelle: 'sonne',
    stationen: [
        { dauer: 13, uhr: 501, zustand: {}, anzeigen: {}, mehr: [['belegt', 'erde'], ['belegt', 'gravitation']] },
        { dauer: 12, zustand: { ...OHNE_SONNE, aufhellung: 0.35 }, anzeigen: DUNKEL, mehr: [['belegt', 'erde'], ['belegt', 'springtide']] },
        {
            dauer: 11, zustand: { ...OHNE_SONNE, welk: 0.2, aufhellung: 0.45 },
            anzeigen: { ...DUNKEL, temperatur: ['kuehler', -1] }, mehr: [['belegt'], ['geschaetzt', 'eigen']],
        },
        {
            dauer: 11, zustand: { ...OHNE_SONNE, welk: 0.6, schnee: 0.35, meereis: 0.06, lichter: 0.8, aufhellung: 0.6 },
            anzeigen: { ...DUNKEL, temperatur: ['kaelter', -1] }, mehr: [['geschaetzt', 'eigen'], ['umstritten']],
        },
        {
            dauer: 12, zustand: { ...OHNE_SONNE, welk: 1, schnee: 1, meereis: 0.85, lichter: 0.15, schneefall: 0.4, aufhellung: 0.85, naehe: 1.08 },
            anzeigen: { ...DUNKEL, temperatur: ['vielKaelter', -2] }, mehr: [['geschaetzt', 'eigen'], ['belegt', 'meereis']],
        },
        {
            dauer: 13, zustand: { ...OHNE_SONNE, welk: 1, schnee: 1, meereis: 1, lichter: 0, schneefall: 1, luft: 0.15, aufhellung: 1, naehe: 1.15 },
            anzeigen: { ...DUNKEL, temperatur: ['eisig', -2], tide: ['unterEis', 0] }, mehr: [['geschaetzt', 'erdwaerme'], ['belegt', 'quellen'], ['umstritten']],
        },
    ],
};

const MOND = {
    id: 'mond', stunde: 2.6, richtig: 1, quelle: 'mond',
    stationen: [
        { dauer: 11, zustand: { mond: 0, stunde: 2.6, aufhellung: 0.1 }, anzeigen: {}, mehr: [['belegt', 'mond'], ['belegt', 'erde']] },
        { dauer: 11, zustand: { mond: 0, tide: 0.75, stunde: 3.2, aufhellung: 0.2 }, anzeigen: { tide: ['wirdSchwaecher', -1] }, mehr: [['belegt', 'nachttiere'], ['umstritten']] },
        { dauer: 13, zustand: { mond: 0, tide: 0.36, stunde: 16.5 }, anzeigen: SCHWACHE_TIDE, mehr: [['belegt', 'gezeiten'], ['geschaetzt', 'kueste']] },
        { dauer: 11, zustand: { mond: 0, tide: 0.36, stunde: 19.2, naehe: 0.94 }, anzeigen: SCHWACHE_TIDE, mehr: [['belegt', 'springtide'], ['belegt', 'mond']] },
        { dauer: 12, zustand: { mond: 0, tide: 0.36, stunde: 16, voegel: 0.4 }, anzeigen: SCHWACHE_TIDE, mehr: [['belegt', 'watt'], ['geschaetzt', 'kueste']] },
        {
            dauer: 14, zustand: { mond: 0, tide: 0.36, taumeln: 1, stunde: 16, voegel: 0.4, naehe: 0.9 },
            anzeigen: { ...SCHWACHE_TIDE, temperatur: ['wechsel', 1] }, mehr: [['belegt', 'jahreszeiten'], ['umstritten', 'achse'], ['belegt', 'tageslaenge']],
        },
    ],
};

// Themen ohne Stationen erscheinen in der Auswahl als „kommt noch“.
export const THEMEN = [
    SONNE, MOND,
    { id: 'ozonschicht' }, { id: 'treibhausgase' }, { id: 'magnetfeld' }, { id: 'lufthuelle' }, { id: 'erddrehung' }, { id: 'achsneigung' },
];
