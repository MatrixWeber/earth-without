import '@fontsource-variable/unbounded/wght.css';
import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-700.css';
import '@fontsource/nunito/cyrillic-400.css';
import '@fontsource/nunito/cyrillic-700.css';
import './style.css';
import { Ablauf } from './ablauf.js';
import { baueBuehne } from './buehne.js';
import { T, uebersetzeSeite } from './sprache.js';
import { ANZEIGEN, QUELLEN, THEMEN, UNSICHTBAR } from './themen.js';
import { baueVorlesen } from './vorlesen.js';

const $ = (id) => document.getElementById(id);
const PFEILE = { '-2': '↓↓', '-1': '↓', 0: '=', 1: '↑', 2: '↑↑' };
const ZEICHEN = {
    temperatur: '<path d="M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v8"/>',
    tag: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
    tide: '<path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0"/>',
    kompass: '<circle cx="12" cy="12" r="9"/><path class="nadel" d="M12 5l2.6 7h-5.2zM12 19l-2.6-7h5.2z" fill="currentColor"/>',
    uv: '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
};

uebersetzeSeite();

const heutigeErde = (start) => new Ablauf({ start, stationen: [{ dauer: Infinity, zustand: {} }] });
// texte: Texte des gewählten Themas. gesund: heutige Erde, die nach dem letzten Bild wieder erscheint
let lage = 'wahl', thema = null, texte = null, gesund = null, ablauf = heutigeErde(), gezeigteStation = null, mehr = false, hieltFuerMehr = false, liest = false, zeigtHeute = false;

const buehne = baueBuehne($('szene'), $('fenster'), () => { $('laden').hidden = true; });
const vorleser = baueVorlesen((moeglich) => {
    $('vorlesen').hidden = !moeglich;
});

function lies(text) { if (liest) vorleser.sprich(text); }

function liesStation()
{
    const { titel, text } = texte.stationen[ablauf.index];
    lies(`${titel}. ${text}`);
}

// Lässt der Szene den Platz zwischen Titel und Tafeln.
function richteAus()
{
    const schmal = window.innerWidth < 760 && window.innerHeight > 500;
    // Lange Titel brechen um, dann rücken die Anzeigen auf dem Handy nach unten.
    $('rechts').style.top = schmal ? `${document.querySelector('header').getBoundingClientRect().bottom + 10}px` : '';
    const unten = $('unten').getBoundingClientRect().height;
    const frei = ($('rechts').getBoundingClientRect().bottom + window.innerHeight - unten) / 2 - window.innerHeight / 2;
    // Auf schmalen Bildschirmen rückt der Leuchtturm hinter den Anzeigen hervor.
    if (buehne.gross === 'kueste') buehne.setzeVersatz(-window.innerWidth * (schmal ? 0.2 : window.innerWidth < 1400 ? 0.12 : 0), schmal ? frei : -window.innerHeight * 0.03);
    else if (schmal) buehne.setzeVersatz(0, lage === 'wahl' ? -window.innerHeight * 0.2 : frei);
    else buehne.setzeVersatz(window.innerWidth * (lage === 'wahl' ? (window.innerHeight <= 500 ? 0.18 : 0.13) : 0.06), lage === 'wahl' ? 0 : -window.innerHeight * 0.05);
}

function setzeLage(neu)
{
    lage = neu;
    document.body.dataset.lage = neu;
    $('wort').textContent = texte?.wort ?? '…';
    $('wort').classList.toggle('lang', texte?.wort.length > 13);
    document.title = `${T.titel} ${texte?.wort ?? '…'}`;
    zeigeAnzeigen();
    richteAus();
}

function zeigeAnzeigen()
{
    const jetzt = lage === 'ablauf' && !zeigtHeute ? ablauf.station.anzeigen : {};
    $('anzeigen').innerHTML = (thema?.anzeigen ?? ANZEIGEN).map((id) => {
        const [schluessel, stufe] = jetzt[id] ?? [id, 0];
        const [wort, genau] = T.werte[schluessel];
        return `<li class="${id}" data-stufe="${stufe}"><svg viewBox="0 0 24 24" aria-hidden="true">${ZEICHEN[id]}</svg>
            <span class="name">${T.anzeigen[id]}</span><b>${wort}</b><i aria-hidden="true">${PFEILE[stufe]}</i>${mehr ? `<small>${genau}</small>` : ''}</li>`;
    }).join('');
    const ziel = zeigtHeute ? ablauf.heute : ablauf.ziel;
    $('gezeigt').textContent = [
        zeigtHeute && T.status.heute,
        ziel.aufhellung > 0.3 && T.status.aufgehellt,
        !['wahl', 'glueck'].includes(lage) && UNSICHTBAR.some((k) => ziel[k] > 0) && T.status.sichtbar,
    ].filter(Boolean).join(' · ');
}

function quelle(id)
{
    if (!id) return '';
    if (id === 'eigen') return ` <span>${T.eigen}</span>`;
    const [name, adresse] = QUELLEN[id];
    return ` <a href="${adresse}" target="_blank" rel="noopener" lang="en">${name}</a>`;
}

function verlauf()
{
    const ids = (thema.anzeigen ?? ANZEIGEN).filter((id) => thema.stationen.some((s) => s.anzeigen[id]));
    return `<table><caption>${T.verlauf}</caption><thead><tr><th scope="col">${T.zeit}</th>${ids.map((id) => `<th scope="col">${T.anzeigen[id]}</th>`).join('')}</tr></thead><tbody>${
        thema.stationen.map((s, i) => `<tr${i === ablauf.index ? ' aria-current="step"' : ''}><th scope="row">${texte.stationen[i].zeit}</th>${ids.map((id) => `<td>${T.werte[s.anzeigen[id]?.[0] ?? id][1]}</td>`).join('')}</tr>`).join('')
    }</tbody></table>`;
}

function zeigeStation()
{
    const s = gezeigteStation = ablauf.station, t = texte.stationen[ablauf.index];
    $('karte').innerHTML = `<p class="zeit">${t.zeit}${s.uhr ? ' <span id="uhr" aria-hidden="true"></span>' : ''}</p><h2>${t.titel}</h2><p>${t.text}</p>${mehr
        ? `<ul class="aussagen">${s.mehr.map(([etikett, q], i) => `<li><span class="etikett ${etikett}">${T.etiketten[etikett]}</span> ${t.mehr[i]}${quelle(q)}</li>`).join('')}</ul>${verlauf()}` : ''}`;
    $('karte').scrollTop = 0;
    for (const [i, k] of [...$('stationen').children].entries())
    {
        k.firstChild.toggleAttribute('aria-current', i === ablauf.index);
        if (i === ablauf.index) k.firstChild.setAttribute('aria-current', 'step');
    }
    zeigeAnzeigen();
    richteAus();
}

function zeigeSpiel()
{
    $('spiel').textContent = ablauf.laeuft ? T.knopf.anhalten : T.knopf.weiter;
    $('spiel').dataset.laeuft = ablauf.laeuft;
}

function geheZu(index)
{
    ablauf.geheZu(index);
    if (lage === 'glueck')
    {
        ablauf.von = gesund.zustand;
        setzeLage('ablauf');
    }
    zeigeStation();
    liesStation();
}

function zurAuswahl()
{
    const von = (lage === 'glueck' ? gesund : ablauf).zustand;
    vorleser.still();
    ablauf = heutigeErde();
    ablauf.von = von;
    const vorher = thema?.id;
    thema = texte = gezeigteStation = null;
    $('karte').innerHTML = '';
    setzeLage('wahl');
    document.querySelector(`[data-thema="${vorher}"]`)?.focus();
}

function waehle(id)
{
    thema = THEMEN.find((t) => t.id === id);
    texte = T.themen[id];
    const von = ablauf.zustand;
    ablauf = heutigeErde(thema.start);
    ablauf.von = von;
    buehne.beginne();
    const { frage, antworten } = texte;
    $('karte').innerHTML = `<p class="zeit">${T.rateMal}</p><h2 tabindex="-1">${frage}</h2>
        <div class="antworten">${antworten.map(([text], i) => `<button type="button" data-antwort="${i}">${text}</button>`).join('')}</div>
        <button type="button" class="leise" data-start>${T.knopf.nichtRaten}</button>`;
    setzeLage('raetsel');
    $('karte').querySelector('h2').focus();
    lies(`${frage} ${antworten.map((a) => a[0]).join('. ')}.`);
}

// Falsch geraten: nur die eigene Wahl markieren und weiterraten lassen, die Lösung bleibt offen.
function antworte(index)
{
    const text = texte.antworten[index][1], richtig = index === thema.richtig;
    $('karte').querySelector('.antworten small')?.remove();
    for (const [i, k] of [...$('karte').querySelectorAll('[data-antwort]')].entries())
    {
        k.classList.toggle('gewaehlt', i === index);
        if (richtig) k.disabled = i !== index;
        if (i !== index) continue;
        k.classList.add(richtig ? 'richtig' : 'falsch');
        k.insertAdjacentHTML('beforeend', `<small>${text}</small>`);
    }
    const knopf = $('karte').querySelector('[data-start]');
    knopf.className = richtig ? 'gross' : 'leise';
    knopf.textContent = richtig ? T.knopf.zuschauen : T.knopf.nichtRaten;
    if (richtig) knopf.focus();
    richteAus();
    lies(text);
}

function starte()
{
    const von = (lage === 'glueck' ? gesund : ablauf).zustand;
    ablauf = new Ablauf(thema);
    ablauf.von = { ...von, stunde: ablauf.basis.stunde };
    ablauf.laeuft = !mehr;
    hieltFuerMehr = mehr;
    $('stationen').innerHTML = texte.stationen.map((s, i) => `<li><button type="button" data-station="${i}"><span>${s.zeit}</span></button></li>`).join('');
    setzeLage('ablauf');
    zeigeStation();
    zeigeSpiel();
    $('spiel').focus();
    liesStation();
}

function zeigeGlueck()
{
    if (lage !== 'glueck')
    {
        gesund = heutigeErde({ stunde: ablauf.zustand.stunde });
        gesund.von = ablauf.zustand;
    }
    $('karte').innerHTML = `<p class="zeit">${T.zumGlueck}</p><h2>${T.glueckTitel}</h2><p>${texte.glueck}${mehr ? quelle(thema.quelle) : ''}</p>
        <div class="reihe"><button type="button" class="gross" data-auswahl>${T.knopf.anderes}</button><button type="button" class="leise" data-start>${T.knopf.nochmal}</button></div>`;
    setzeLage('glueck');
    lies(texte.glueck);
}

function setzeHeute(an)
{
    if (zeigtHeute === an) return;
    zeigtHeute = an;
    $('heute').classList.toggle('an', an);
    zeigeAnzeigen();
}

$('wahl').innerHTML = THEMEN.map((t) => `<button type="button" data-thema="${t.id}">${T.themen[t.id].wort}</button>`).join('');

document.addEventListener('click', (e) => {
    const d = e.target.closest('button')?.dataset;
    // Der zweite Klick eines Doppelklicks trifft oft schon den Knopf, der gerade erst erschienen ist.
    if (!d || (e.detail > 1 && !d.station)) return;
    if (d.thema) waehle(d.thema);
    else if (d.antwort) antworte(Number(d.antwort));
    else if (d.station) geheZu(Number(d.station));
    else if ('start' in d) starte();
    else if ('auswahl' in d) zurAuswahl();
});
$('zurueck').addEventListener('click', zurAuswahl);
$('spiel').addEventListener('click', () => {
    ablauf.laeuft = !ablauf.laeuft;
    hieltFuerMehr = false;
    zeigeSpiel();
});
$('mehr').addEventListener('click', () => {
    mehr = !mehr;
    $('mehr').setAttribute('aria-expanded', mehr);
    $('mehr').textContent = mehr ? T.knopf.weniger : T.knopf.mehr;
    document.body.classList.toggle('mehr', mehr);
    // Beim Lesen der Zahlen soll die Station nicht wegblättern.
    if (mehr && ablauf.laeuft) { ablauf.laeuft = false; hieltFuerMehr = true; }
    else if (!mehr && hieltFuerMehr) { ablauf.laeuft = true; hieltFuerMehr = false; }
    zeigeSpiel();
    if (lage === 'glueck') zeigeGlueck(); else zeigeStation();
});
$('vorlesen').addEventListener('click', () => {
    liest = !liest;
    $('vorlesen').setAttribute('aria-pressed', liest);
    if (liest && lage === 'glueck') lies(texte.glueck);
    else if (liest) liesStation();
    else vorleser.still();
});
for (const id of ['fenster', 'blick']) $(id).addEventListener('click', () => {
    const war = buehne.gross;
    buehne.zeigeGross(war === 'weltraum' ? 'kueste' : 'weltraum');
    beschrifteBlick(war);
    richteAus();
});
function beschrifteBlick(anderer)
{
    document.body.dataset.blick = buehne.gross;
    $('fenster').firstChild.textContent = T.blicke[anderer];
    $('fenster').setAttribute('aria-label', T.grossZeigen(T.blicke[anderer]));
    $('blick').textContent = T.blicke[anderer];
}

// „Heute zeigen“ gilt, solange der Knopf gedrückt ist, mit Maus, Finger oder Tastatur.
$('heute').addEventListener('pointerdown', (e) => { $('heute').setPointerCapture(e.pointerId); setzeHeute(true); });
$('heute').addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setzeHeute(true); } });
for (const art of ['pointerup', 'pointercancel', 'keyup', 'blur']) $('heute').addEventListener(art, () => setzeHeute(false));
$('heute').addEventListener('contextmenu', (e) => e.preventDefault());
$('hinweis-knopf').addEventListener('click', () => $('hinweis').showModal());
window.addEventListener('resize', richteAus);

$('mehr').textContent = T.knopf.mehr;
beschrifteBlick('kueste');
setzeLage('wahl');

let zuletzt = performance.now();
function lauf(jetzt)
{
    const dt = (jetzt - zuletzt) / 1000;
    zuletzt = jetzt;
    // Nach einem Wechsel des Browser-Tabs nicht vorspulen.
    ablauf.tick(zeigtHeute ? 0 : Math.min(dt, 0.1), liest && vorleser.spricht);
    if (lage === 'ablauf')
    {
        if (ablauf.station !== gezeigteStation)
        {
            zeigeStation();
            liesStation();
        }
        const s = ablauf.station;
        $('stationen').style.setProperty('--anteil', ablauf.zeit / s.dauer);
        if (s.uhr)
        {
            const rest = Math.ceil(s.uhr * (1 - ablauf.zeit / s.dauer));
            $('uhr').textContent = T.noch(`${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}`);
        }
        if (ablauf.fertig) zeigeGlueck();
    }
    if (lage === 'glueck') gesund.tick(Math.min(dt, 0.1));
    buehne.zeichne(lage === 'glueck' ? gesund.zustand : zeigtHeute ? ablauf.heute : ablauf.zustand, dt);
    requestAnimationFrame(lauf);
}
requestAnimationFrame(lauf);
