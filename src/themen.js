// Aufbau, Bildwerte und Quellen der Themen. Die Texte dazu stehen in gleicher Reihenfolge in src/sprachen/.

// Werte der heutigen Erde. Jede Station nennt nur, was davon abweicht; 0 = nichts, 1 = voll.
export const HEUTE = {
    sonne: 1, mond: 1, schnee: 0, meereis: 0, welk: 0, tide: 1, lichter: 1, voegel: 1, luft: 1,
    aufhellung: 0, geradeaus: 0, taumeln: 0, schneefall: 0, naehe: 1, stunde: 19.1,
    // Sichtbar gemacht: Ozonhülle, UV, Treibhaushülle, Wärmestrahlung, Magnetfeld, Sonnenwind, Achse
    ozon: 0, uv: 0, decke: 0, waerme: 0, feld: 0, wind: 0, achse: 0,
    polarlicht: 0, leuchten: 0, satelliten: 0, sieden: 0, einschlaege: 0, poleis: 0, polmeere: 0,
    // jahr: Anteil eines Umlaufs, den die stehende Erde zurückgelegt hat. flut: Meter über heute
    drehung: 1, neigung: 1, jahr: 0, flut: 0,
};

// Bei diesen Werten steht der Hinweis „sichtbar gemacht“.
export const UNSICHTBAR = ['ozon', 'uv', 'decke', 'waerme', 'feld', 'wind', 'achse', 'taumeln'];

// Ein Thema kann mit „anzeigen“ andere vier wählen.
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
    ozon: ['EPA: Basic Ozone Layer Science', 'https://www.epa.gov/ozone-layer-protection/basic-ozone-layer-science'],
    ozonFolgen: ['EPA: Effects of Ozone Layer Depletion', 'https://www.epa.gov/ozone-layer-protection/health-and-environmental-effects-ozone-layer-depletion'],
    ozonNasa: ['NASA Ozone Watch: What is Ozone?', 'https://ozonewatch.gsfc.nasa.gov/facts/SH.html'],
    ozonErholung: ['WMO: Ozone layer recovery is on track', 'https://wmo.int/news/media-centre/ozone-layer-recovery-track-helping-avoid-global-warming-05degc'],
    klima: ['NASA GISS: Lacis et al. 2010, CO2 as Earth’s Thermostat', 'https://www.giss.nasa.gov/research/briefs/2010_lacis_01/'],
    energie: ['NASA: Climate and Earth’s Energy Budget', 'https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/'],
    magnetfeld: ['NASA: Earth’s Magnetosphere', 'https://science.nasa.gov/science-research/earth-science/earths-magnetosphere-protecting-our-planet-from-harmful-space-energy/'],
    laschamps: ['NASA: Flip Flop, Variations in Earth’s Magnetic Field', 'https://science.nasa.gov/science-research/earth-science/flip-flop-why-variations-in-earths-magnetic-field-arent-causing-todays-climate-change/'],
    laschampsStreit: ['Cooper et al. 2021: A global environmental crisis 42,000 years ago', 'https://doi.org/10.1126/science.abb8677'],
    voegel: ['Wiltschko & Wiltschko 2019: Magnetoreception in birds', 'https://doi.org/10.1098/rsif.2019.0295'],
    venus: ['NASA: Venus Facts', 'https://science.nasa.gov/venus/venus-facts/'],
    flucht: ['Gronoff et al. 2020: Atmospheric Escape Processes', 'https://doi.org/10.1029/2019JA027639'],
    mondwetter: ['NASA: Weather on the Moon', 'https://science.nasa.gov/moon/weather-on-the-moon/'],
    meteore: ['NASA: Meteors and Meteorites', 'https://science.nasa.gov/solar-system/meteors-meteorites/'],
    wulst: ['NOAA: Is the Earth round?', 'https://oceanservice.noaa.gov/facts/earth-round.html'],
    neigung: ['NASA: Milankovitch Cycles', 'https://science.nasa.gov/science-research/earth-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/'],
    neigungModell: ['Climate Outcomes of Earth-similar Worlds, 2022', 'https://doi.org/10.3847/1538-4357/ac6951'],
};
// Quelle „eigen“: Überschlag, nachgerechnet in tests/ablauf.test.js

const OHNE_SONNE = { sonne: 0, geradeaus: 1, voegel: 0 };
// Anzeige: [Schlüssel in den Sprachdateien unter „werte“, Richtung von -2 bis 2]
const DUNKEL = { tag: ['nacht', 2], uv: ['keinUv', -2], tide: ['nurMond', 0] };
const SCHWACHE_TIDE = { tide: ['nurSonne', -2] };

// start: Abweichungen von HEUTE, solange noch nichts fehlt. Station: dauer in Sekunden, mehr: [Etikett, Quelle] je Aussage. richtig: Nummer der richtigen Antwort
const SONNE = {
    id: 'sonne', start: { stunde: 19.1 }, richtig: 1, quelle: 'sonne',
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
    id: 'mond', start: { stunde: 2.6 }, richtig: 1, quelle: 'mond',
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

const OZON = {
    id: 'ozonschicht', start: { stunde: 15.5, ozon: 1, uv: 1 }, richtig: 1, quelle: 'ozonErholung',
    stationen: [
        { dauer: 13, zustand: { ozon: 0 }, anzeigen: { uv: ['uvStark', 2] }, mehr: [['belegt', 'ozon'], ['umstritten']] },
        { dauer: 12, zustand: { ozon: 0, stunde: 14.5, naehe: 1.06 }, anzeigen: { uv: ['uvStark', 2] }, mehr: [['belegt', 'ozonFolgen'], ['umstritten']] },
        { dauer: 13, zustand: { ozon: 0, welk: 0.5 }, anzeigen: { uv: ['uvStark', 2] }, mehr: [['belegt', 'ozonFolgen'], ['geschaetzt', 'ozonFolgen']] },
        { dauer: 13, zustand: { ozon: 0, welk: 0.75, voegel: 0.4, stunde: 17 }, anzeigen: { uv: ['uvStark', 2] }, mehr: [['belegt', 'ozonFolgen'], ['geschaetzt', 'ozonFolgen']] },
        { dauer: 13, zustand: { ozon: 0, welk: 0.75, voegel: 0.4, stunde: 18.6, naehe: 0.92 }, anzeigen: { uv: ['uvStark', 2] }, mehr: [['belegt', 'ozon'], ['belegt', 'ozonNasa']] },
    ],
};

const TREIBHAUSGASE = {
    id: 'treibhausgase', start: { stunde: 17, decke: 1, waerme: 1 }, richtig: 0, quelle: 'energie',
    stationen: [
        { dauer: 13, zustand: { decke: 0 }, anzeigen: { temperatur: ['sinkt', -1] }, mehr: [['belegt', 'energie'], ['belegt', 'klima']] },
        { dauer: 12, zustand: { decke: 0, welk: 0.5 }, anzeigen: { temperatur: ['sinkt', -1] }, mehr: [['belegt'], ['belegt']] },
        { dauer: 12, zustand: { decke: 0, welk: 0.9, schnee: 0.42, meereis: 0.15, voegel: 0.3 }, anzeigen: { temperatur: ['einJahrKaelter', -1] }, mehr: [['geschaetzt', 'klima'], ['belegt', 'klima']] },
        { dauer: 13, zustand: { decke: 0, welk: 1, schnee: 0.62, meereis: 0.34, voegel: 0, lichter: 0.4 }, anzeigen: { temperatur: ['zehnJahreKaelter', -2] }, mehr: [['belegt', 'klima'], ['geschaetzt', 'klima']] },
        { dauer: 14, zustand: { decke: 0, welk: 1, schnee: 0.78, meereis: 0.5, voegel: 0, lichter: 0.1, naehe: 1.08 }, anzeigen: { temperatur: ['fuenfzigJahreKaelter', -2] }, mehr: [['geschaetzt', 'klima'], ['geschaetzt', 'klima'], ['umstritten']] },
    ],
};

const KOMPASS_IRRT = { kompass: ['kompassIrrt', 2] };
const MAGNETFELD = {
    id: 'magnetfeld', start: { stunde: 23, feld: 1, wind: 1, polarlicht: 1, satelliten: 1 }, richtig: 2, quelle: 'magnetfeld',
    anzeigen: ['kompass', 'temperatur', 'tag', 'uv'],
    stationen: [
        { dauer: 12, zustand: { feld: 0, polarlicht: 0 }, anzeigen: KOMPASS_IRRT, mehr: [['belegt', 'erde'], ['belegt', 'erde']] },
        { dauer: 12, zustand: { feld: 0, polarlicht: 0, naehe: 0.92 }, anzeigen: KOMPASS_IRRT, mehr: [['belegt', 'magnetfeld'], ['belegt', 'erde']] },
        { dauer: 13, zustand: { feld: 0, polarlicht: 0, leuchten: 1 }, anzeigen: KOMPASS_IRRT, mehr: [['belegt', 'erde'], ['umstritten']] },
        { dauer: 12, zustand: { feld: 0, polarlicht: 0, stunde: 18.6 }, anzeigen: KOMPASS_IRRT, mehr: [['belegt', 'voegel'], ['geschaetzt', 'voegel']] },
        { dauer: 12, zustand: { feld: 0, polarlicht: 0, leuchten: 0.6 }, anzeigen: KOMPASS_IRRT, mehr: [['belegt', 'laschamps'], ['umstritten', 'laschampsStreit']] },
        { dauer: 13, zustand: { feld: 0, polarlicht: 0, stunde: 17, naehe: 1.05 }, anzeigen: KOMPASS_IRRT, mehr: [['belegt', 'venus'], ['umstritten', 'flucht']] },
    ],
};

const OHNE_LUFT = { luft: 0, voegel: 0, welk: 0.6 };
const UNGEFILTERT = { uv: ['uvUngefiltert', 2] };
const LUFTHUELLE = {
    id: 'lufthuelle', start: { stunde: 18.4 }, richtig: 2, quelle: 'erde',
    stationen: [
        { dauer: 13, zustand: { ...OHNE_LUFT, welk: 0 }, anzeigen: UNGEFILTERT, mehr: [['belegt', 'mondwetter'], ['belegt'], ['belegt', 'erde']] },
        { dauer: 13, zustand: { ...OHNE_LUFT, sieden: 1, meereis: 0.22, flut: 0.6, tide: 0.3 }, anzeigen: UNGEFILTERT, mehr: [['belegt'], ['belegt']] },
        { dauer: 12, zustand: { ...OHNE_LUFT, luft: 0.07, sieden: 0.3, meereis: 0.5, welk: 0.9, flut: 0.6, tide: 0.3 }, anzeigen: UNGEFILTERT, mehr: [['geschaetzt', 'eigen'], ['umstritten']] },
        { dauer: 12, zustand: { ...OHNE_LUFT, luft: 0.07, stunde: 2.6, meereis: 0.75, welk: 1, schnee: 0.25, lichter: 0.3 }, anzeigen: { ...UNGEFILTERT, temperatur: ['heissUndEisig', -2] }, mehr: [['belegt', 'mond'], ['geschaetzt', 'mond']] },
        { dauer: 12, zustand: { ...OHNE_LUFT, luft: 0.07, meereis: 0.85, welk: 1, schnee: 0.25, lichter: 0, einschlaege: 1, stunde: 17.5 }, anzeigen: { ...UNGEFILTERT, temperatur: ['heissUndEisig', -2] }, mehr: [['belegt', 'meteore'], ['geschaetzt', 'meteore']] },
        { dauer: 12, zustand: { ...OHNE_LUFT, luft: 0.07, meereis: 1, welk: 1, schnee: 0.4, lichter: 0, naehe: 1.08 }, anzeigen: { ...UNGEFILTERT, temperatur: ['heissUndEisig', -2] }, mehr: [['umstritten'], ['belegt', 'meereis']] },
    ],
};

const STEHT = { drehung: 0, tide: 0.15 };
const EIN_TAG_IST_EIN_JAHR = { tag: ['tagIstJahr', 2], tide: ['tideLangsam', -1] };
const ERDDREHUNG = {
    id: 'erddrehung', start: { stunde: 18 }, richtig: 2, quelle: 'tageslaenge',
    stationen: [
        { dauer: 13, zustand: { drehung: 0.3 }, anzeigen: { tag: ['tagLaenger', 1] }, mehr: [['belegt', 'erde'], ['geschaetzt', 'eigen']] },
        { dauer: 13, zustand: { ...STEHT }, anzeigen: EIN_TAG_IST_EIN_JAHR, mehr: [['belegt', 'erde'], ['belegt'], ['geschaetzt', 'mond']] },
        { dauer: 12, zustand: { ...STEHT, stunde: 12, jahr: 0.25, welk: 0.8 }, anzeigen: { ...EIN_TAG_IST_EIN_JAHR, temperatur: ['immerHeisser', 2] }, mehr: [['geschaetzt', 'mond'], ['umstritten']] },
        { dauer: 12, zustand: { ...STEHT, stunde: 2.6, jahr: 0.65, welk: 1, schnee: 0.85, meereis: 0.85, schneefall: 0.5, voegel: 0 }, anzeigen: { ...EIN_TAG_IST_EIN_JAHR, temperatur: ['langeKaelte', -2] }, mehr: [['geschaetzt', 'mond'], ['belegt', 'erde']] },
        { dauer: 13, zustand: { ...STEHT, stunde: 17.5, jahr: 1, welk: 1, voegel: 0.4, flut: 6, polmeere: 0.5 }, anzeigen: EIN_TAG_IST_EIN_JAHR, mehr: [['belegt', 'wulst'], ['geschaetzt', 'eigen']] },
        { dauer: 14, zustand: { ...STEHT, stunde: 18.5, jahr: 1, welk: 1, voegel: 0.4, flut: 13, polmeere: 1, lichter: 0.3, naehe: 1.05 }, anzeigen: EIN_TAG_IST_EIN_JAHR, mehr: [['geschaetzt', 'eigen'], ['umstritten']] },
    ],
};

const GLEICHER_TAG = { tag: ['immerZwoelf', 0] };
const ACHSNEIGUNG = {
    id: 'achsneigung', start: { stunde: 19.5, achse: 1 }, richtig: 1, quelle: 'neigung',
    stationen: [
        { dauer: 13, zustand: { neigung: 0 }, anzeigen: { tag: ['immerZwoelf', -1] }, mehr: [['belegt', 'jahreszeiten'], ['geschaetzt', 'eigen']] },
        { dauer: 12, zustand: { neigung: 0, stunde: 16.5 }, anzeigen: { ...GLEICHER_TAG, temperatur: ['keinSommer', -1] }, mehr: [['belegt', 'jahreszeiten'], ['belegt', 'jahreszeiten']] },
        { dauer: 12, zustand: { neigung: 0, stunde: 17, welk: 0.35, voegel: 0.5 }, anzeigen: { ...GLEICHER_TAG, temperatur: ['keinSommer', -1] }, mehr: [['belegt'], ['umstritten']] },
        { dauer: 13, zustand: { neigung: 0, stunde: 15.5, welk: 0.35, voegel: 0.5, poleis: 0.3, naehe: 0.94 }, anzeigen: { ...GLEICHER_TAG, temperatur: ['keinSommer', -1] }, mehr: [['belegt', 'jahreszeiten'], ['belegt', 'neigung']] },
        { dauer: 13, zustand: { neigung: 0, stunde: 17.4, welk: 0.45, voegel: 0.5, poleis: 0.48 }, anzeigen: { ...GLEICHER_TAG, temperatur: ['keinSommer', -1] }, mehr: [['geschaetzt', 'neigungModell'], ['umstritten']] },
    ],
};

export const THEMEN = [SONNE, MOND, OZON, TREIBHAUSGASE, MAGNETFELD, LUFTHUELLE, ERDDREHUNG, ACHSNEIGUNG];
