export default {
    sprache: 'Deutsch',
    titel: 'Erde ohne',
    beschreibung: 'Ein vereinfachtes Lernmodell: Was würde passieren, wenn der Erde plötzlich etwas fehlt?',
    seite: {
        szene: 'Die Erde aus dem Weltraum und die Nordseeküste. Ziehen dreht die Ansicht.',
        sprachwahl: 'Sprache', lernmodell: 'Vereinfachtes Lernmodell', wahl: 'Was soll fehlen?', anzeigen: 'So geht es der Erde',
        stationen: 'Stationen', heute: 'Heute zeigen', vorlesen: 'Vorlesen', zurueck: 'Zurückholen', laden: 'Die Erde dreht sich gleich …',
        hinweisTitel: 'Ein Gedankenexperiment', verstanden: 'Verstanden',
        hinweisText: 'Nichts davon passiert wirklich so plötzlich. Wir tun nur so, als fehlte der Erde ab jetzt etwas. So sieht man, wofür sie es braucht.',
        hinweisPunkte: [
            'Größen und Abstände von Erde, Mond und Sonne stimmen nicht. In echt wären sie viel weiter voneinander entfernt.',
            'Die Zeit läuft gerafft, Ebbe und Flut wechseln in Sekunden statt in Stunden.',
            'Ist es ganz dunkel, hellen wir das Bild auf, damit du etwas erkennst.',
            'Gepunktete Linien und die Erdachse sind sichtbar gemacht. Man kann sie nicht sehen.',
            'Unter „Mehr zeigen“ steht, wie sicher jede Aussage ist und woher sie stammt.',
        ],
        bilder: 'Bilder von Erde und Mond: NASA Earth Observatory (Blue Marble Next Generation, Black Marble 2012) und NASA Scientific Visualization Studio (CGI Moon Kit), bearbeitet. Die NASA hat diese App nicht geprüft.',
    },
    knopf: {
        mehr: 'Mehr zeigen', weniger: 'Weniger zeigen', anhalten: 'Anhalten', weiter: 'Weiter', zuschauen: 'Zuschauen', nichtRaten: 'Nicht raten, gleich zuschauen',
        anderes: 'Etwas anderes weglassen', nochmal: 'Noch einmal ansehen', kommtNoch: 'kommt noch',
    },
    blicke: { weltraum: 'Weltraum', kueste: 'Nordseeküste' },
    grossZeigen: (name) => `${name} groß zeigen`,
    rateMal: 'Rate mal', schauMal: 'Schau mal:', zumGlueck: 'Zum Glück', glueckTitel: 'Das passiert nicht wirklich',
    noch: (uhr) => `noch ${uhr}`,
    verlauf: 'Verlauf', zeit: 'Zeit', eigen: 'Eigener Überschlag: Wärmespeicher von Land und Meer gegen Abstrahlung ins All',
    status: { heute: 'So ist es heute', aufgehellt: 'Aufgehellt, damit du etwas erkennst', achse: 'Erdachse sichtbar gemacht' },
    etiketten: { belegt: 'gut belegt', geschaetzt: 'geschätzt', umstritten: 'offen oder umstritten' },
    anzeigen: { temperatur: 'Temperatur', tag: 'Tag und Nacht', tide: 'Ebbe und Flut', uv: 'UV-Strahlung' },
    // [kurzes Wort, genauer Wert für „Mehr zeigen“]
    werte: {
        temperatur: ['wie heute', 'im Mittel rund 14 °C'], tag: ['wie heute', '24 Stunden'],
        tide: ['wie heute', 'Mond und Sonne ziehen'], uv: ['wie heute', 'Ozon hält das meiste ab'],
        nacht: ['nur noch Nacht', 'kein Sonnenaufgang'], keinUv: ['keine', 'ohne Sonne kein UV'],
        nurMond: ['gleichmäßiger', 'nur noch der Mond zieht'], unterEis: ['unter dem Eis', 'nur noch der Mond zieht'],
        wirdSchwaecher: ['wird schwächer', 'nur noch die Sonne zieht'], nurSonne: ['viel schwächer', 'nur noch die Sonne zieht'],
        kuehler: ['etwas kühler', 'im Mittel etwa 1 Grad weniger'], kaelter: ['kälter', 'im Mittel etwa 9 bis 12 °C'],
        vielKaelter: ['viel kälter', 'im Mittel etwa −10 bis −50 °C'], eisig: ['eisig', 'am Ende etwa −240 °C'],
        wechsel: ['stärkere Wechsel', 'Jahreszeiten mal mild, mal extrem'],
    },
    themen: {
        sonne: {
            wort: 'Sonne',
            frage: 'Die Sonne ist gerade verschwunden. Wann merken wir das?',
            antworten: [
                ['Sofort', 'Knapp daneben. Licht ist schnell, aber der Weg ist weit.'],
                ['Nach gut 8 Minuten', 'Genau. So lange ist das letzte Licht noch zu uns unterwegs.'],
                ['Am nächsten Morgen', 'Schon früher. Das letzte Licht ist bald bei uns.'],
            ],
            stationen: [
                {
                    zeit: 'die ersten 8 Minuten', titel: 'Noch scheint sie',
                    text: 'Die Sonne ist weg, aber wir sehen sie noch. Ihr letztes Licht ist gerade auf dem Weg zu uns.',
                    mehr: [
                        'Licht braucht von der Sonne bis zur Erde etwa 8 Minuten und 21 Sekunden.',
                        'Auch die Anziehung der Sonne würde erst dann fehlen. Schwerkraft breitet sich so schnell aus wie Licht.',
                    ],
                },
                {
                    zeit: 'nach gut 8 Minuten', titel: 'Das Licht geht aus',
                    text: 'Mitten am Tag wird es Nacht. Auch der Mond wird dunkel, denn er leuchtet nur im Sonnenlicht. Und die Erde fliegt geradeaus weiter.',
                    mehr: [
                        'Ohne Sonne hält nichts die Erde auf ihrer Bahn. Sie fliegt mit rund 30 Kilometern pro Sekunde geradeaus davon, der Mond kommt mit.',
                        'Ebbe und Flut gibt es weiter, denn der Mond zieht noch. Die besonders hohen Springtiden fallen weg.',
                    ],
                },
                {
                    zeit: 'nach 1 Tag', titel: 'Der Morgen fällt aus',
                    text: 'Die Sonne geht nicht mehr auf. Pflanzen bekommen kein Licht und können nicht mehr wachsen. Es ist erst ein wenig kühler.',
                    mehr: [
                        'Pflanzen brauchen Sonnenlicht, um Zucker zum Leben herzustellen. Sie zehren jetzt von ihren Vorräten.',
                        'Im Mittel kühlt die Erde am ersten Tag nur um etwa ein Grad ab. Das Meer speichert sehr viel Wärme.',
                    ],
                },
                {
                    zeit: 'nach 1 Woche', titel: 'Der erste Frost',
                    text: 'An Land wird es schnell kalt, vielerorts liegt Reif. Am Meer dauert es länger, denn das Wasser ist noch warm.',
                    mehr: [
                        'Im Mittel liegt die Temperatur noch bei etwa 9 bis 12 °C. Fern vom Meer gibt es schon viel früher Frost.',
                        'Oft liest man, die Erde sei nach einer Woche im Mittel schon unter null Grad. Dafür haben wir keine belastbare Quelle gefunden.',
                    ],
                },
                {
                    zeit: 'nach 1 Jahr', titel: 'Das Meer friert zu',
                    text: 'Alles ist weiß. Das Meer friert von oben zu, und das Eis wirkt wie eine Decke: Darunter bleibt das Wasser noch sehr lange flüssig.',
                    mehr: [
                        'Im Mittel liegt die Temperatur bei etwa −10 bis −50 °C. Menschen könnten im Freien nicht mehr leben.',
                        'Eis schwimmt auf dem Wasser, und der Schnee darauf dämmt. Deshalb wächst es immer langsamer in die Tiefe.',
                    ],
                },
                {
                    zeit: 'sehr viel später', titel: 'Die Luft wird zu Schnee',
                    text: 'Irgendwann ist es so kalt, dass sogar die Luft gefriert. Tief im Meer, an heißen Quellen, könnten winzige Lebewesen noch lange weiterleben.',
                    mehr: [
                        'Am Ende wärmt nur noch das Innere der Erde. Das reicht für etwa −240 °C. Stickstoff und Sauerstoff sind dann fest. Wann das so weit ist, weiß niemand genau.',
                        'An heißen Quellen in der Tiefsee leben Gemeinschaften von chemischer Energie statt von Licht.',
                        'Wie lange sie ohne Sonne überleben würden, ist offen.',
                    ],
                },
            ],
            glueck: 'Zum Glück kann die Sonne nicht einfach verschwinden. Sie scheint noch etwa 5 Milliarden Jahre.',
        },
        mond: {
            wort: 'Mond',
            frage: 'Gibt es ohne Mond noch Ebbe und Flut?',
            antworten: [
                ['Nein, gar nicht mehr', 'Doch, ein bisschen. Es zieht nämlich noch jemand am Meer.'],
                ['Ja, aber viel schwächer', 'Genau. Auch die Sonne zieht am Meer, nur schwächer als der Mond.'],
                ['Ja, genauso stark', 'Nicht ganz. Der Mond zieht am stärksten am Meer.'],
            ],
            stationen: [
                {
                    zeit: 'sofort', titel: 'Der Vollmond ist weg',
                    text: 'Eben schien noch der Vollmond aufs Meer. Jetzt ist die Nacht viel dunkler, dafür siehst du mehr Sterne.',
                    mehr: [
                        'Der Mond leuchtet nicht selbst. Er wirft Sonnenlicht zu uns zurück. Ohne ihn bleiben nachts nur Sterne und künstliches Licht.',
                        'Der Tag bleibt zunächst genau so lang wie heute.',
                    ],
                },
                {
                    zeit: 'in den ersten Nächten', titel: 'Jede Nacht ist dunkel',
                    text: 'Manche Nachttiere kommen bei Mondlicht erst richtig heraus, andere verstecken sich dann lieber. Beide müssen sich umstellen.',
                    mehr: [
                        'Eine Auswertung von 59 nachtaktiven Säugetierarten zeigt: Je nach Art macht Mondlicht die Tiere aktiver oder vorsichtiger.',
                        'Was ein völliges Fehlen des Mondes auf Dauer bewirken würde, hat niemand messen können.',
                    ],
                },
                {
                    zeit: 'nach einigen Tagen', titel: 'Kleine Ebbe, kleine Flut',
                    text: 'Jetzt zieht nur noch die Sonne am Meer. Das Wasser steigt und fällt weiter, aber viel weniger. Schau auf die Holzpfähle!',
                    mehr: [
                        'Die Gezeitenkraft der Sonne ist etwa halb so groß wie die des Mondes.',
                        'Wie hoch das Wasser an einem Ort wirklich steigt, hängt stark von Küste und Meeresboden ab. Für die Nordsee zeigen wir nur eine grobe Schätzung.',
                    ],
                },
                {
                    zeit: 'nach 1 Monat', titel: 'Kein Monat am Himmel',
                    text: 'Kein Halbmond, kein Vollmond, keine Sonnenfinsternis. Und die Flut ist jeden Tag fast gleich hoch.',
                    mehr: [
                        'Stehen Sonne, Mond und Erde in einer Linie, gibt es heute besonders hohe Springtiden. Eine Woche später folgen niedrige Nipptiden. Ohne Mond fällt dieser Wechsel weg.',
                        'Von einem Vollmond zum nächsten vergehen heute gut 29 Tage.',
                    ],
                },
                {
                    zeit: 'nach einigen Jahren', titel: 'Das Watt wird schmaler',
                    text: 'Ein großer Teil des Watts fällt nicht mehr trocken. Viele Vögel finden dort weniger Würmer und Muscheln.',
                    mehr: [
                        'Das Wattenmeer ist das größte zusammenhängende Watt der Welt. Wind und Gezeiten formen es.',
                        'Wie stark Watt und Vogelwelt schrumpfen würden, ist nicht berechnet. Die Richtung folgt aus den kleineren Gezeiten.',
                    ],
                },
                {
                    zeit: 'nach vielen Millionen Jahren', titel: 'Die Erde taumelt',
                    text: 'Der Mond hilft, die Erde ruhig zu halten. Ohne ihn neigt sie sich ganz langsam mal mehr, mal weniger. Das verändert die Jahreszeiten.',
                    mehr: [
                        'Heute ist die Erdachse um rund 23,4 Grad geneigt. Diese Neigung macht unsere Jahreszeiten.',
                        'Wie stark die Achse ohne Mond schwanken würde, ist umstritten. Ein Modell findet zunächst 0 bis 45 Grad. Größere Neigungen wären möglich, bräuchten aber eher Milliarden Jahre.',
                        'Die Tage werden heute um etwa 2 Millisekunden pro Jahrhundert länger. Vor allem der Mond bremst. Ohne ihn ginge das langsamer.',
                    ],
                },
            ],
            glueck: 'Zum Glück bleibt uns der Mond. Er entfernt sich nur ganz langsam, jedes Jahr um wenige Zentimeter.',
        },
        ozonschicht: { wort: 'Ozonschicht' }, treibhausgase: { wort: 'Treibhausgase' }, magnetfeld: { wort: 'Magnetfeld' },
        lufthuelle: { wort: 'Lufthülle' }, erddrehung: { wort: 'Erddrehung' }, achsneigung: { wort: 'Achsneigung' },
    },
};
