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
            'Gepunktete Linien, die Erdachse, Strahlen, Hüllen und Feldlinien sind sichtbar gemacht. In echt sind sie unsichtbar.',
            'Unter „Mehr zeigen“ steht, wie sicher jede Aussage ist und woher sie stammt.',
        ],
        bilder: 'Bilder von Erde und Mond: NASA Earth Observatory (Blue Marble Next Generation, Black Marble 2012) und NASA Scientific Visualization Studio (CGI Moon Kit), bearbeitet. Die NASA hat diese App nicht geprüft.',
    },
    knopf: {
        mehr: 'Mehr zeigen', weniger: 'Weniger zeigen', anhalten: 'Anhalten', weiter: 'Weiter', zuschauen: 'Zuschauen', nichtRaten: 'Nicht raten, gleich zuschauen',
        anderes: 'Etwas anderes weglassen', nochmal: 'Noch einmal ansehen',
    },
    blicke: { weltraum: 'Weltraum', kueste: 'Nordseeküste' },
    grossZeigen: (name) => `${name} groß zeigen`,
    rateMal: 'Rate mal', zumGlueck: 'Zum Glück', glueckTitel: 'Das passiert nicht wirklich',
    noch: (uhr) => `noch ${uhr}`,
    verlauf: 'Verlauf', zeit: 'Zeit', eigen: 'Eigener Überschlag: Wärmespeicher von Land und Meer gegen Abstrahlung ins All',
    status: { heute: 'So ist es heute', aufgehellt: 'Aufgehellt, damit du etwas erkennst', sichtbar: 'Sichtbar gemacht, in echt unsichtbar' },
    etiketten: { belegt: 'gut belegt', geschaetzt: 'geschätzt', umstritten: 'offen oder umstritten' },
    anzeigen: { temperatur: 'Temperatur', tag: 'Tag und Nacht', tide: 'Ebbe und Flut', uv: 'UV-Strahlung', kompass: 'Kompass' },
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
        uvStark: ['viel stärker', 'der Filter fehlt'], uvUngefiltert: ['sehr stark', 'nichts hält sie auf'],
        sinkt: ['es wird kühler', 'die Wärme entweicht ins All'], einJahrKaelter: ['kälter', 'nach 1 Jahr rund 5 °C weniger'],
        zehnJahreKaelter: ['viel kälter', 'Eis breitet sich weit aus'], fuenfzigJahreKaelter: ['eisig', 'im Mittel etwa −21 °C'],
        kompass: ['zeigt nach Norden', 'das Magnetfeld lenkt die Nadel'], kompassIrrt: ['irrt umher', 'kein Feld, keine Richtung'],
        heissUndEisig: ['heiß und eisig', 'Sonne und Schatten sehr verschieden'],
        tagLaenger: ['wird länger', 'mehr als 24 Stunden'], tagIstJahr: ['1 Tag = 1 Jahr', 'rund 365 Tage'],
        tideLangsam: ['sehr langsam', 'Flut etwa alle 2 Wochen'], immerHeisser: ['immer heißer', 'monatelang Sonne ohne Pause'],
        langeKaelte: ['viel kälter', 'monatelang keine Sonne'],
        immerZwoelf: ['immer gleich', 'überall rund 12 Stunden hell'], keinSommer: ['kein Sommer', 'das ganze Jahr ähnlich'],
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
        ozonschicht: {
            wort: 'Ozonschicht',
            frage: 'Sieht man, dass die Ozonschicht fehlt?',
            antworten: [
                ['Ja, der Himmel wird dunkel', 'Nein, das Blau kommt von der Luft, und die ist noch da.'],
                ['Nein, aber die Haut merkt es', 'Genau. UV-Strahlung ist unsichtbar, macht aber schneller Sonnenbrand.'],
                ['Nein, sie ist nicht wichtig', 'Doch, sehr sogar. Man kann ihre Aufgabe nur nicht sehen.'],
            ],
            stationen: [
                {
                    zeit: 'sofort', titel: 'Der Schutzschirm fehlt',
                    text: 'Der Himmel ist blau wie immer. Aber jetzt kommt viel mehr UV-Strahlung bis zu uns. Man sieht sie nicht, hier haben wir sie violett gemalt.',
                    mehr: [
                        'Die Ozonschicht hält den größten Teil der UV-B-Strahlung ab. Die noch stärkere UV-C-Strahlung halten Ozon und normaler Sauerstoff gemeinsam auf.',
                        'Wie viel UV-C ganz ohne Ozon den Boden erreichen würde, können wir nicht sicher sagen.',
                    ],
                },
                {
                    zeit: 'am ersten Sonnentag', titel: 'Sonnenbrand geht schneller',
                    text: 'Die Haut verbrennt viel schneller, auch die Augen leiden. Draußen helfen nur Schatten, lange Kleidung, Hut und Sonnenbrille.',
                    mehr: [
                        'Zu viel UV-B schadet der Haut und den Augen. Es kann Hautkrebs und Grauen Star verursachen.',
                        'Oft liest man eine genaue Minutenzahl bis zum Sonnenbrand. Sie hängt aber von Haut, Sonnenstand und Wolken ab, und wir haben keine verlässliche Zahl gefunden.',
                    ],
                },
                {
                    zeit: 'nach einigen Wochen', titel: 'Pflanzen leiden',
                    text: 'Pflanzen können nicht in den Schatten gehen. Viele wachsen schlechter, manche Blätter werden braun.',
                    mehr: [
                        'UV-B stört das Wachstum von Pflanzen, obwohl sie Schäden zum Teil selbst reparieren können.',
                        'Wie schnell das ganz ohne Ozon ginge, hat niemand gemessen. Die Wochen sind unsere Schätzung.',
                    ],
                },
                {
                    zeit: 'nach einigen Monaten', titel: 'Weniger Futter im Meer',
                    text: 'Winzige Algen treiben nah an der Oberfläche. Auch ihnen schadet das UV. Dann fehlt Futter für Krebse, Fische und Möwen.',
                    mehr: [
                        'Winzige Algen, das Phytoplankton, sind der Anfang vieler Nahrungsketten im Meer. Mehr UV-B verringert ihr Wachstum und schadet jungen Fischen und Krebsen.',
                        'Wie stark ganze Nahrungsketten schrumpfen würden, ist nicht bekannt. Hier zeigen wir nur die Richtung.',
                    ],
                },
                {
                    zeit: 'nach einigen Jahren', titel: 'Hoch oben wird es kalt',
                    text: 'Weit oben fängt Ozon Sonnenstrahlen ein und wärmt dabei die Luft. Ohne Ozon wird es dort viel kälter. Am Boden merkst du davon wenig.',
                    mehr: [
                        'In der Stratosphäre wird es nach oben hin wärmer, weil Ozon dort UV-Strahlung aufnimmt.',
                        'Ozon entsteht in der Luft ständig neu. In Wirklichkeit würde es also nachwachsen. Wir tun hier so, als bliebe es weg.',
                    ],
                },
            ],
            glueck: 'Zum Glück haben alle Staaten gemeinsam gehandelt und schädliche Gase verboten. Die Ozonschicht erholt sich, bis etwa 2066 sogar über der Antarktis.',
        },
        treibhausgase: {
            wort: 'Treibhausgase',
            frage: 'Sind Treibhausgase nur schlecht?',
            antworten: [
                ['Nein, ohne sie wird es eisig', 'Genau. Sie halten die Erde warm. Nur zu viel davon ist ein Problem.'],
                ['Ja, ohne sie wäre alles besser', 'Zu viel davon schadet. Aber ganz ohne geht es auch nicht.'],
                ['Sie sind völlig egal', 'Nein, sie haben eine wichtige Aufgabe.'],
            ],
            stationen: [
                {
                    zeit: 'sofort', titel: 'Die warme Decke ist weg',
                    text: 'Treibhausgase wirken wie eine Decke. Ohne sie fliegt die Wärme der Erde einfach ins All. Hier siehst du sie als orange Strahlen.',
                    mehr: [
                        'Treibhausgase nehmen Wärmestrahlung vom Boden auf und schicken einen Teil davon zurück.',
                        'CO₂, Methan und ähnliche Gase bleiben hier weg. Wasserdampf darf aus dem Meer nachkommen, doch kalte Luft hält viel weniger davon. Das verstärkt die Kälte.',
                    ],
                },
                {
                    zeit: 'nach einigen Tagen', titel: 'Pflanzen haben Hunger',
                    text: 'Pflanzen machen ihre Nahrung aus Licht, Wasser und CO₂. Jetzt fehlt das CO₂. Sie leben von ihren Vorräten.',
                    mehr: [
                        'Ohne CO₂ können Pflanzen keinen Zucker herstellen, auch wenn die Sonne scheint.',
                        'Atmende Lebewesen geben laufend neues CO₂ ab. In diesem Gedankenexperiment verschwindet auch das sofort.',
                    ],
                },
                {
                    zeit: 'nach 1 Jahr', titel: 'Es schneit immer öfter',
                    text: 'Die ganze Erde ist im Mittel schon rund 5 Grad kälter. Schnee bleibt liegen, wo früher keiner war.',
                    mehr: [
                        'Ein Klimamodell der NASA berechnet im ersten Jahr einen Rückgang um 4,6 °C.',
                        'In diesem Modell durfte Wasser weiter verdunsten und regnen, wie hier in der App.',
                    ],
                },
                {
                    zeit: 'nach 10 Jahren', titel: 'Das Eis hilft der Kälte',
                    text: 'Weißes Eis wirft Sonnenlicht zurück ins All. Dadurch wird es noch kälter, und es entsteht noch mehr Eis.',
                    mehr: [
                        'Eis und Schnee spiegeln viel mehr Sonnenlicht als dunkles Wasser. Fachleute nennen das Rückkopplung.',
                        'Schon nach 10 Jahren zeigt das Modell, wie stark die Erde vereist.',
                    ],
                },
                {
                    zeit: 'nach 50 Jahren', titel: 'Eine fast weiße Erde',
                    text: 'Nur rund um den Äquator bleibt ein Streifen Meer offen. Bei uns wäre es viel zu kalt zum Leben, obwohl die Sonne scheint.',
                    mehr: [
                        'Im Modell liegt die Temperatur nach 50 Jahren im Mittel bei etwa −21 °C, das sind rund 35 Grad weniger als heute.',
                        'Etwa ein Drittel der Meeresoberfläche bleibt eisfrei, vor allem in den Tropen.',
                        'Wie es danach weitergeht, ist offen. Das Modell endet nach 50 Jahren.',
                    ],
                },
            ],
            glueck: 'Zum Glück gibt es Treibhausgase, sie machen die Erde bewohnbar. Zu viele heizen sie aber auf. Deshalb kommt es auf die richtige Menge an.',
        },
        magnetfeld: {
            wort: 'Magnetfeld',
            frage: 'Fliegt ohne Magnetfeld die Luft ins All?',
            antworten: [
                ['Ja, sofort', 'Nein, die Schwerkraft hält sie weiter fest.'],
                ['Ja, nach einem Jahr', 'So schnell geht es zum Glück nicht.'],
                ['Nein, sie bleibt noch sehr lange', 'Genau. Die Schwerkraft hält die Luft fest, nicht das Magnetfeld.'],
            ],
            stationen: [
                {
                    zeit: 'sofort', titel: 'Der Kompass spinnt',
                    text: 'Die Nadel zeigt nicht mehr nach Norden. Sonst merkst du nichts: Die Luft ist noch da, und das Meer auch.',
                    mehr: [
                        'Eine Kompassnadel richtet sich nach dem Magnetfeld der Erde aus. Ohne Feld hat sie keine feste Richtung.',
                        'Das Feld entsteht tief in der Erde, in flüssigem Eisen und Nickel. Es lenkt den Sonnenwind um die Erde herum.',
                    ],
                },
                {
                    zeit: 'nach einigen Stunden', titel: 'Satelliten in Gefahr',
                    text: 'Von der Sonne fliegen ständig winzige Teilchen her. Jetzt lenkt sie niemand mehr ab. Satelliten und Raumfahrer sind schlechter geschützt.',
                    mehr: [
                        'Das Magnetfeld schützt vor dem Sonnenwind, vor Ausbrüchen der Sonne und vor einem Teil der Strahlung aus dem All.',
                        'Am Boden schützt uns weiter die Luft vor einem großen Teil der schädlichen Strahlung.',
                    ],
                },
                {
                    zeit: 'beim nächsten Sonnensturm', titel: 'Polarlichter ohne festen Ort',
                    text: 'Heute leuchten Polarlichter meist rund um die Pole. Ohne Magnetfeld könnten sie blass und fleckig an ganz anderen Orten auftauchen.',
                    mehr: [
                        'Das Magnetfeld lenkt Teilchen zu den magnetischen Polen. Dort stoßen sie mit der Luft zusammen, und die Luft leuchtet.',
                        'Wo und wie hell es ohne Feld leuchten würde, ist nicht sicher bekannt. Unser Bild ist nur eine Möglichkeit.',
                    ],
                },
                {
                    zeit: 'nach einigen Monaten', titel: 'Zugvögel suchen den Weg',
                    text: 'Viele Zugvögel spüren das Magnetfeld wie einen eingebauten Kompass. Jetzt müssen sie sich nach Sonne, Sternen und Küsten richten.',
                    mehr: [
                        'Vögel nutzen die Richtung der Feldlinien als Kompass und wahrscheinlich auch die Stärke des Feldes als Teil einer Karte.',
                        'Wie viele sich verirren würden, weiß niemand. Vögel haben noch andere Hilfen, um den Weg zu finden.',
                    ],
                },
                {
                    zeit: 'Blick zurück', titel: 'Fast schon einmal passiert',
                    text: 'Vor etwa 41500 Jahren war das Magnetfeld schon einmal sehr schwach. Damals lebten schon Menschen, und das Leben ging weiter.',
                    mehr: [
                        'Vor etwa 41500 Jahren wurde das Feld deutlich schwächer, und die Pole tauschten für rund 500 Jahre ihren Platz. Ganz weg war es nicht.',
                        'Eine Studie sieht damals große Folgen für Klima und Tiere. Die NASA beschreibt dagegen nur regionale Klimaänderungen.',
                    ],
                },
                {
                    zeit: 'nach sehr langer Zeit', titel: 'Bleibt die Luft?',
                    text: 'Ein wenig Luft entweicht immer ins All. Ob es ohne Magnetfeld mehr oder weniger wäre, darüber streiten Fachleute noch.',
                    mehr: [
                        'Die Venus hat kein eigenes Magnetfeld und trotzdem eine sehr dichte Lufthülle.',
                        'Früher galt das Magnetfeld als sicherer Schutzschild für die Luft. Neuere Arbeiten stellen das infrage.',
                    ],
                },
            ],
            glueck: 'Zum Glück ist das Magnetfeld da und verschwindet nicht plötzlich. Und selbst wenn es schwächer wird, schützt uns am Boden noch die Luft.',
        },
        lufthuelle: {
            wort: 'Lufthülle',
            frage: 'Welche Farbe hat der Himmel am Tag, wenn die Luft fehlt?',
            antworten: [
                ['Blau, wie immer', 'Nein, das Blau entsteht erst in der Luft.'],
                ['Weiß', 'Nein. Denk an Fotos vom Mond, dort gibt es fast keine Luft.'],
                ['Schwarz', 'Genau. Wie auf dem Mond, obwohl die Sonne scheint.'],
            ],
            stationen: [
                {
                    zeit: 'sofort', titel: 'Schwarzer Himmel, völlige Stille',
                    text: 'Die Sonne scheint, aber der Himmel ist schwarz. Du hörst keinen Wind und keine Wellen. Atmen könnte hier niemand mehr.',
                    mehr: [
                        'Auf dem Mond ist es genauso: Dort gibt es fast keine Luft, und der Himmel ist auch am Tag schwarz.',
                        'Schall braucht Luft, um zu unserem Ohr zu kommen. Und das Himmelsblau ist Sonnenlicht, das an der Luft gestreut wird.',
                        'Die Luft hält auch viel schädliche Strahlung der Sonne ab.',
                    ],
                },
                {
                    zeit: 'nach wenigen Minuten', titel: 'Das Meer kocht und gefriert',
                    text: 'Ohne Luftdruck fängt Wasser schon an zu sieden, wenn es kalt ist. Dabei verliert es Wärme, und so bildet sich gleichzeitig Eis.',
                    mehr: [
                        'Je geringer der Luftdruck, desto niedriger ist die Temperatur, bei der Wasser siedet.',
                        'Beim Verdampfen nimmt der Dampf Wärme mit. Das übrige Wasser kühlt ab und kann gefrieren, während es noch siedet.',
                    ],
                },
                {
                    zeit: 'nach einiger Zeit', titel: 'Eine dünne Hülle aus Dampf',
                    text: 'Der Wasserdampf legt sich als hauchdünne neue Hülle um die Erde. Atmen kann man sie nicht. Aber das wilde Sieden lässt nach.',
                    mehr: [
                        'Schon etwa 6 Zentimeter verdampftes Meerwasser ergeben so viel Druck, dass Wasser bei 0 °C nicht weiter siedet.',
                        'Wie lange das dauert und wie sich der Dampf verteilt, ist nicht berechnet.',
                    ],
                },
                {
                    zeit: 'in der nächsten Nacht', titel: 'Glühend heiß, bitterkalt',
                    text: 'Luft verteilt Wärme wie ein großer Ventilator. Ohne sie wird es in der Sonne sehr heiß und nachts schnell bitterkalt.',
                    mehr: [
                        'Auf dem Mond sind es in der Sonne bis zu 127 °C und im Dunkeln bis zu −173 °C.',
                        'So extrem würde es auf der Erde nicht gleich. Sie dreht sich schneller als der Mond, und das Meer speichert Wärme.',
                    ],
                },
                {
                    zeit: 'nach einigen Wochen', titel: 'Steinchen aus dem All',
                    text: 'Sternschnuppen verglühen normalerweise hoch oben in der Luft. Jetzt fallen auch die kleinen Körnchen bis auf den Boden.',
                    mehr: [
                        'Jeden Tag fallen etwa 44 Tonnen Material aus dem All auf die Erde. Fast alles verdampft heute in der Luft.',
                        'Die meisten Teilchen sind winzig. Blitze wie in unserem Bild wären selten, wir zeigen sie viel häufiger.',
                    ],
                },
                {
                    zeit: 'auf lange Sicht', titel: 'Eine stille Eiswelt',
                    text: 'Das Meer liegt unter dickem Eis. Darunter bleibt es noch lange flüssig. An der Oberfläche könnten wir nicht leben.',
                    mehr: [
                        'Wie das Klima am Ende aussähe, ist nicht sicher. Aus Wasser und Gestein könnten auch neue Gase kommen.',
                        'Eis schwimmt oben, und Schnee darauf dämmt. Deshalb gefriert das Meer nur langsam in die Tiefe.',
                    ],
                },
            ],
            glueck: 'Zum Glück hält die Schwerkraft unsere Luft fest. Sie schützt uns, wärmt uns und lässt uns atmen, ohne dass wir daran denken.',
        },
        erddrehung: {
            wort: 'Erddrehung',
            frage: 'Wie lang ist ein Tag, wenn sich die Erde nicht mehr dreht?',
            antworten: [
                ['24 Stunden, wie immer', 'Nein. Tag und Nacht entstehen ja durch die Drehung.'],
                ['Es bleibt für immer Tag', 'Fast. Aber die Erde wandert ja noch um die Sonne.'],
                ['Ein ganzes Jahr', 'Genau. Einmal um die Sonne ist dann ein Tag mit einer Nacht.'],
            ],
            stationen: [
                {
                    zeit: 'beim Bremsen', titel: 'Die Tage werden länger',
                    text: 'Wir bremsen die Erde ganz sanft. Die Sonne wandert immer langsamer über den Himmel, und die Tage dauern länger und länger.',
                    mehr: [
                        'Heute dreht sich die Erde in 23,9 Stunden einmal um sich selbst.',
                        'Ein Ruck wäre schlimm: Am Äquator bewegen wir uns mit rund 1670 km/h, an der Nordsee mit etwa 980 km/h. Alles Lose würde weiterfliegen. Deshalb bremsen wir sanft.',
                    ],
                },
                {
                    zeit: 'sie steht still', titel: 'Ein Tag dauert ein Jahr',
                    text: 'Die Erde dreht sich nicht mehr, aber sie wandert noch um die Sonne. Darum geht die Sonne nur einmal im Jahr auf, und zwar im Westen!',
                    mehr: [
                        'Für einen Weg um die Sonne braucht die Erde 365,25 Tage.',
                        'Heute geht die Sonne im Osten auf, weil sich die Erde nach Osten dreht. Ohne Drehung bleibt nur die Wanderung um die Sonne, und die lässt sie im Westen aufgehen.',
                        'Auch Ebbe und Flut werden sehr langsam. Der Mond braucht gut 27 Tage um die Erde, also kommt etwa alle 2 Wochen eine Flut.',
                    ],
                },
                {
                    zeit: 'nach 3 Monaten', titel: 'Sonne ohne Pause',
                    text: 'Seit Wochen scheint die Sonne, ohne unterzugehen. Es wird immer heißer, der Boden trocknet aus, und die Pflanzen welken.',
                    mehr: [
                        'Auf dem Mond dauert ein Tag etwa 29 Erdentage. Dort sieht man, wie stark sich lange Tage aufheizen und lange Nächte abkühlen.',
                        'Wie heiß es an der Nordsee würde, haben wir in keiner Quelle gefunden. Luft und Meer würden Wärme verteilen.',
                    ],
                },
                {
                    zeit: 'nach 8 Monaten', titel: 'Die lange Nacht',
                    text: 'Jetzt ist es monatelang dunkel. Es wird bitterkalt, Schnee fällt, und das Meer friert zu.',
                    mehr: [
                        'Ohne Sonnenlicht kühlt das Land Monat für Monat weiter ab. Wie kalt es würde, ist nicht berechnet.',
                        'Weil die Erdachse geneigt ist, sind Tag und Nacht nicht überall gleich lang. An den Polen ändert sich am wenigsten: Dort dauern sie schon heute etwa ein halbes Jahr.',
                    ],
                },
                {
                    zeit: 'und das Meer?', titel: 'Das Wasser wandert zu den Polen',
                    text: 'Die Drehung drückt das Meer heute zum Äquator. Ohne sie fließt es zu den Polen, schon während die Erde bremst. Unsere Küste versinkt.',
                    mehr: [
                        'Weil die Erde sich dreht, ist sie am Äquator dicker als an den Polen. Auch das Meer steht dort höher.',
                        'An der Nordsee würde das Wasser um einige Kilometer steigen. Unser Leuchtturm schaut nur heraus, damit du den Ort erkennst.',
                    ],
                },
                {
                    zeit: 'am Ende', titel: 'Zwei Meere und ein Landgürtel',
                    text: 'Im Norden und im Süden liegt je ein riesiges Meer. Rund um den Äquator ist viel Meeresboden trocken gefallen.',
                    mehr: [
                        'Am Äquator fällt der Meeresspiegel um einige Kilometer. Das Meer ist im Mittel nur knapp 4 Kilometer tief, also wird dort viel Boden trocken.',
                        'Wo genau die Küsten lägen, ist unsicher. Auch die feste Erde würde sich langsam verformen. Unsere Karte ist nur ein grobes Bild.',
                    ],
                },
            ],
            glueck: 'Zum Glück bleibt die Erde nicht stehen. Sie wird nur winzig langsamer: In 100 Jahren wird ein Tag um etwa 2 Tausendstelsekunden länger.',
        },
        achsneigung: {
            wort: 'Achsneigung',
            frage: 'Was fehlt, wenn die Erdachse nicht mehr schräg steht?',
            antworten: [
                ['Tag und Nacht', 'Nein, die Erde dreht sich ja weiter.'],
                ['Die Jahreszeiten', 'Genau. Sommer und Winter gibt es nur, weil die Erde schräg steht.'],
                ['Die Schwerkraft', 'Nein, die kommt von der Masse der Erde.'],
            ],
            stationen: [
                {
                    zeit: 'sofort', titel: 'Es wird früh dunkel',
                    text: 'Eben war es noch ein heller Sommerabend. Jetzt steht die Erdachse gerade, und die Sonne ist schon untergegangen.',
                    mehr: [
                        'Heute ist die Erdachse um 23,4 Grad geneigt. Im Sommer neigt sich unsere Hälfte der Erde zur Sonne.',
                        'An der Nordsee ist es im Hochsommer rund 17 Stunden hell. Ohne Neigung sind es das ganze Jahr etwa 12 Stunden.',
                    ],
                },
                {
                    zeit: 'nach 6 Monaten', titel: 'Der Winter kommt nicht',
                    text: 'Eigentlich wäre jetzt Winter. Doch die Sonne steigt jeden Tag gleich hoch, wie heute im März oder im September.',
                    mehr: [
                        'Jahreszeiten entstehen durch die schräge Achse, nicht durch den Abstand zur Sonne.',
                        'Im März und im September steht heute keine Erdhälfte zur Sonne hin. Ohne Neigung wäre es immer so.',
                    ],
                },
                {
                    zeit: 'nach 1 Jahr', titel: 'Die Natur wartet',
                    text: 'Viele Bäume, Blumen und Vögel richten sich danach, wie lang die Tage sind. Dieses Zeichen fehlt jetzt.',
                    mehr: [
                        'Die Tageslänge sagt vielen Pflanzen, wann sie blühen sollen, und vielen Vögeln, wann sie losziehen.',
                        'Wie gut sich welche Art umstellen könnte, weiß niemand.',
                    ],
                },
                {
                    zeit: 'nach vielen Jahren', titel: 'Kein Sommer an den Polen',
                    text: 'An den Polen steht die Sonne immer ganz tief. Dort taut im Sommer nichts mehr, und das Eis wächst.',
                    mehr: [
                        'Heute bekommen die Pole im Sommer viel Sonne, weil sie sich zu ihr neigen. Das fällt weg.',
                        'Auch in Wirklichkeit ändert sich die Neigung ein wenig, zwischen 22,1 und 24,5 Grad. Das beeinflusst die Eiszeiten.',
                    ],
                },
                {
                    zeit: 'auf lange Sicht', titel: 'Jeder Ort hat nur ein Wetter',
                    text: 'Am Äquator bleibt es heiß, an den Polen eisig, und dazwischen ist immer Übergangszeit. Jede Gegend behält ihr Wetter fast das ganze Jahr.',
                    mehr: [
                        'Klimamodelle zeigen: Bei kleiner Neigung und schneller Drehung können Schnee und Eis dauerhaft liegen bleiben, und es wird kühler.',
                        'Wie weit das Eis nach Süden käme, ist offen. Unser Bild zeigt nur eine Möglichkeit.',
                    ],
                },
            ],
            glueck: 'Zum Glück ändert sich die Neigung nur wenig und sehr langsam, in einem Rhythmus von etwa 41000 Jahren. Der nächste Sommer kommt bestimmt.',
        },
    },
};
