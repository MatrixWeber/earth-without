export default {
    sprache: 'Español',
    titel: 'La Tierra sin',
    beschreibung: 'Un modelo de aprendizaje simplificado: ¿qué pasaría si a la Tierra le faltara algo de repente?',
    seite: {
        szene: 'La Tierra desde el espacio y la costa del mar del Norte. Arrastra para girar la vista.',
        sprachwahl: 'Idioma', lernmodell: 'Modelo simplificado', wahl: '¿Qué debe faltar?', anzeigen: 'Así está la Tierra',
        stationen: 'Etapas', heute: 'Ver hoy', vorlesen: 'Leer en voz alta', zurueck: 'Recuperar', laden: 'La Tierra está a punto de girar …',
        hinweisTitel: 'Un experimento mental', verstanden: 'Entendido',
        hinweisText: 'Nada de esto ocurre de verdad tan de repente. Solo imaginamos que a la Tierra le falta algo desde ahora. Así se ve para qué lo necesita.',
        hinweisPunkte: [
            'Los tamaños y las distancias de la Tierra, la Luna y el Sol no son reales. En realidad están mucho más lejos entre sí.',
            'El tiempo va acelerado: las mareas cambian en segundos y no en horas.',
            'Cuando está todo oscuro, aclaramos la imagen para que puedas ver algo.',
            'Las líneas de puntos y el eje de la Tierra se han hecho visibles. En realidad no se ven.',
            'En «Ver más» se indica qué tan segura es cada afirmación y de dónde viene.',
        ],
        bilder: 'Imágenes de la Tierra y la Luna: NASA Earth Observatory (Blue Marble Next Generation, Black Marble 2012) y NASA Scientific Visualization Studio (CGI Moon Kit), editadas. La NASA no ha revisado esta aplicación.',
    },
    knopf: {
        mehr: 'Ver más', weniger: 'Ver menos', anhalten: 'Pausa', weiter: 'Seguir', zuschauen: 'Mirar', nichtRaten: 'No adivinar, solo mirar',
        anderes: 'Quitar otra cosa', nochmal: 'Verlo otra vez', kommtNoch: 'próximamente',
    },
    blicke: { weltraum: 'Espacio', kueste: 'Costa del mar del Norte' },
    grossZeigen: (name) => `Ver en grande: ${name}`,
    rateMal: 'Adivina', schauMal: 'Mira:', zumGlueck: 'Por suerte', glueckTitel: 'Esto no va a pasar de verdad',
    noch: (uhr) => `quedan ${uhr}`,
    verlauf: 'Evolución', zeit: 'Tiempo', eigen: 'Cálculo aproximado propio: calor guardado en tierra y mar frente al calor perdido hacia el espacio',
    status: { heute: 'Así es hoy', aufgehellt: 'Imagen aclarada para que veas algo', achse: 'Eje de la Tierra hecho visible' },
    etiketten: { belegt: 'bien demostrado', geschaetzt: 'estimado', umstritten: 'abierto o discutido' },
    anzeigen: { temperatur: 'Temperatura', tag: 'Día y noche', tide: 'Mareas', uv: 'Radiación UV' },
    werte: {
        temperatur: ['como hoy', 'unos 14 °C de media'], tag: ['como hoy', '24 horas'],
        tide: ['como hoy', 'tiran la Luna y el Sol'], uv: ['como hoy', 'el ozono frena la mayor parte'],
        nacht: ['siempre noche', 'no amanece'], keinUv: ['ninguna', 'sin Sol no hay UV'],
        nurMond: ['más iguales', 'solo tira la Luna'], unterEis: ['bajo el hielo', 'solo tira la Luna'],
        wirdSchwaecher: ['más débiles', 'solo tira el Sol'], nurSonne: ['mucho más débiles', 'solo tira el Sol'],
        kuehler: ['algo más fría', 'alrededor de 1 °C menos de media'], kaelter: ['más fría', 'entre 9 y 12 °C de media'],
        vielKaelter: ['mucho más fría', 'entre −10 y −50 °C de media'], eisig: ['helada', 'al final, unos −240 °C'],
        wechsel: ['más cambios', 'estaciones a veces suaves, a veces extremas'],
    },
    themen: {
        sonne: {
            wort: 'Sol',
            frage: 'El Sol acaba de desaparecer. ¿Cuándo lo notamos?',
            antworten: [
                ['Enseguida', 'Casi. La luz es rápida, pero el camino es largo.'],
                ['Después de unos 8 minutos', 'Exacto. Ese tiempo tarda en llegar la última luz.'],
                ['A la mañana siguiente', 'Antes. La última luz llega muy pronto.'],
            ],
            stationen: [
                {
                    zeit: 'los primeros 8 minutos', titel: 'Todavía brilla',
                    text: 'El Sol ya no está, pero aún lo vemos. Su última luz viene ahora mismo hacia nosotros.',
                    mehr: [
                        'La luz tarda unos 8 minutos y 21 segundos en llegar del Sol a la Tierra.',
                        'La atracción del Sol también faltaría solo a partir de ese momento. La gravedad se propaga tan rápido como la luz.',
                    ],
                },
                {
                    zeit: 'después de 8 minutos', titel: 'Se apaga la luz',
                    text: 'En pleno día se hace de noche. La Luna también se oscurece, porque solo brilla con la luz del Sol. Y la Tierra sigue en línea recta.',
                    mehr: [
                        'Sin el Sol, nada mantiene a la Tierra en su órbita. Se aleja en línea recta a unos 30 kilómetros por segundo, y la Luna va con ella.',
                        'Sigue habiendo mareas, porque la Luna aún tira. Desaparecen las mareas vivas, que son las más altas.',
                    ],
                },
                {
                    zeit: 'después de 1 día', titel: 'Hoy no amanece',
                    text: 'El Sol ya no sale. Las plantas no reciben luz y no pueden crecer. De momento solo hace un poco más de frío.',
                    mehr: [
                        'Las plantas necesitan la luz del Sol para fabricar el azúcar del que viven. Ahora gastan sus reservas.',
                        'De media, la Tierra se enfría solo alrededor de un grado el primer día. El mar guarda muchísimo calor.',
                    ],
                },
                {
                    zeit: 'después de 1 semana', titel: 'La primera helada',
                    text: 'En tierra enseguida hace frío y en muchos sitios hay escarcha. Junto al mar tarda más, porque el agua aún está templada.',
                    mehr: [
                        'La temperatura media aún es de unos 9 a 12 °C. Lejos del mar hiela mucho antes.',
                        'A menudo se lee que la Tierra tendría una media bajo cero después de una semana. No hemos encontrado ninguna fuente fiable para eso.',
                    ],
                },
                {
                    zeit: 'después de 1 año', titel: 'El mar se congela',
                    text: 'Todo está blanco. El mar se congela desde arriba y el hielo hace de manta: debajo, el agua sigue líquida durante muchísimo tiempo.',
                    mehr: [
                        'La temperatura media es de unos −10 a −50 °C. Las personas ya no podrían vivir al aire libre.',
                        'El hielo flota en el agua y la nieve de encima lo aísla. Por eso crece hacia abajo cada vez más despacio.',
                    ],
                },
                {
                    zeit: 'muchísimo después', titel: 'El aire se vuelve nieve',
                    text: 'Llega un momento en que hace tanto frío que se congela hasta el aire. En el fondo del mar, junto a fuentes calientes, podrían seguir viviendo seres diminutos.',
                    mehr: [
                        'Al final solo da calor el interior de la Tierra. Eso alcanza para unos −240 °C. El nitrógeno y el oxígeno ya son sólidos. Nadie sabe con exactitud cuándo ocurriría.',
                        'Junto a las fuentes calientes del fondo del mar viven comunidades que usan energía química en lugar de luz.',
                        'No se sabe cuánto tiempo sobrevivirían sin el Sol.',
                    ],
                },
            ],
            glueck: 'Por suerte, el Sol no puede desaparecer sin más. Seguirá brillando unos 5000 millones de años.',
        },
        mond: {
            wort: 'Luna',
            frage: '¿Sigue habiendo mareas sin la Luna?',
            antworten: [
                ['No, ninguna', 'Sí, un poco. Hay algo más que tira del mar.'],
                ['Sí, pero mucho más débiles', 'Exacto. El Sol también tira del mar, pero menos que la Luna.'],
                ['Sí, igual de fuertes', 'No del todo. La Luna es la que más tira del mar.'],
            ],
            stationen: [
                {
                    zeit: 'enseguida', titel: 'La luna llena ya no está',
                    text: 'Hace un momento la luna llena brillaba sobre el mar. Ahora la noche es mucho más oscura, pero ves más estrellas.',
                    mehr: [
                        'La Luna no tiene luz propia. Nos refleja la luz del Sol. Sin ella, de noche solo quedan las estrellas y la luz artificial.',
                        'Al principio, el día dura exactamente lo mismo que hoy.',
                    ],
                },
                {
                    zeit: 'las primeras noches', titel: 'Todas las noches son oscuras',
                    text: 'Algunos animales nocturnos se mueven más con la luz de la Luna, otros prefieren esconderse. Todos tienen que adaptarse.',
                    mehr: [
                        'Un estudio de 59 especies de mamíferos nocturnos muestra que la luz de la Luna hace a unas más activas y a otras más prudentes.',
                        'Nadie ha podido medir qué causaría a la larga la falta total de la Luna.',
                    ],
                },
                {
                    zeit: 'después de unos días', titel: 'Mareas pequeñas',
                    text: 'Ahora solo el Sol tira del mar. El agua sigue subiendo y bajando, pero mucho menos. ¡Fíjate en los postes de madera!',
                    mehr: [
                        'La fuerza de marea del Sol es más o menos la mitad que la de la Luna.',
                        'Cuánto sube de verdad el agua en un lugar depende mucho de la costa y del fondo del mar. Para el mar del Norte mostramos solo una estimación.',
                    ],
                },
                {
                    zeit: 'después de 1 mes', titel: 'Sin meses en el cielo',
                    text: 'Ni media luna, ni luna llena, ni eclipses de Sol. Y la marea alta es casi igual todos los días.',
                    mehr: [
                        'Hoy, cuando el Sol, la Luna y la Tierra se alinean, hay mareas vivas muy altas. Una semana después llegan las mareas muertas, más bajas. Sin la Luna este cambio desaparece.',
                        'Hoy pasan unos 29 días de una luna llena a la siguiente.',
                    ],
                },
                {
                    zeit: 'después de unos años', titel: 'La llanura de marea se encoge',
                    text: 'Gran parte de la llanura de marea ya no queda al descubierto. Muchas aves encuentran allí menos gusanos y mejillones.',
                    mehr: [
                        'El mar de Frisia es el mayor sistema continuo de llanuras de marea del mundo. Le dan forma el viento y las mareas.',
                        'No se ha calculado cuánto se reducirían la llanura y sus aves. La tendencia se deduce de que las mareas son más pequeñas.',
                    ],
                },
                {
                    zeit: 'después de muchos millones de años', titel: 'La Tierra se tambalea',
                    text: 'La Luna ayuda a mantener estable la Tierra. Sin ella se inclina muy despacio, a veces más y a veces menos. Eso cambia las estaciones.',
                    mehr: [
                        'Hoy el eje de la Tierra está inclinado unos 23,4 grados. Esa inclinación crea nuestras estaciones.',
                        'Se discute cuánto variaría el eje sin la Luna. Un modelo da al principio entre 0 y 45 grados. Serían posibles inclinaciones mayores, pero probablemente harían falta miles de millones de años.',
                        'Hoy los días se alargan unos 2 milisegundos por siglo. Sobre todo es la Luna la que frena la Tierra. Sin ella, iría más despacio.',
                    ],
                },
            ],
            glueck: 'Por suerte, la Luna se queda con nosotros. Se aleja muy despacio, solo unos centímetros al año.',
        },
        ozonschicht: { wort: 'capa de ozono' }, treibhausgase: { wort: 'efecto invernadero' }, magnetfeld: { wort: 'campo magnético' },
        lufthuelle: { wort: 'atmósfera' }, erddrehung: { wort: 'rotación' }, achsneigung: { wort: 'inclinación' },
    },
};
