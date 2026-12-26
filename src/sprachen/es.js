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
            'Las líneas de puntos, el eje de la Tierra, los rayos, las capas y las líneas del campo se han hecho visibles. En realidad no se ven.',
            'En «Ver más» se indica qué tan segura es cada afirmación y de dónde viene.',
        ],
        bilder: 'Imágenes de la Tierra y la Luna: NASA Earth Observatory (Blue Marble Next Generation, Black Marble 2012) y NASA Scientific Visualization Studio (CGI Moon Kit), editadas. La NASA no ha revisado esta aplicación.',
    },
    knopf: {
        mehr: 'Ver más', weniger: 'Ver menos', anhalten: 'Pausa', weiter: 'Seguir', zuschauen: 'Mirar', nichtRaten: 'No adivinar, solo mirar',
        anderes: 'Quitar otra cosa', nochmal: 'Verlo otra vez',
    },
    blicke: { weltraum: 'Espacio', kueste: 'Costa del mar del Norte' },
    grossZeigen: (name) => `Ver en grande: ${name}`,
    rateMal: 'Adivina', zumGlueck: 'Por suerte', glueckTitel: 'Esto no va a pasar de verdad',
    noch: (uhr) => `quedan ${uhr}`,
    verlauf: 'Evolución', zeit: 'Tiempo', eigen: 'Cálculo aproximado propio: calor guardado en tierra y mar frente al calor perdido hacia el espacio',
    status: { heute: 'Así es hoy', aufgehellt: 'Imagen aclarada para que veas algo', sichtbar: 'Hecho visible, en realidad no se ve' },
    etiketten: { belegt: 'bien demostrado', geschaetzt: 'estimado', umstritten: 'abierto o discutido' },
    anzeigen: { temperatur: 'Temperatura', tag: 'Día y noche', tide: 'Mareas', uv: 'Radiación UV', kompass: 'Brújula' },
    werte: {
        temperatur: ['como hoy', 'unos 14 °C de media'], tag: ['como hoy', '24 horas'],
        tide: ['como hoy', 'tiran la Luna y el Sol'], uv: ['como hoy', 'el ozono frena la mayor parte'],
        nacht: ['siempre noche', 'no amanece'], keinUv: ['ninguna', 'sin Sol no hay UV'],
        nurMond: ['más iguales', 'solo tira la Luna'], unterEis: ['bajo el hielo', 'solo tira la Luna'],
        wirdSchwaecher: ['más débiles', 'solo tira el Sol'], nurSonne: ['mucho más débiles', 'solo tira el Sol'],
        kuehler: ['algo más fría', 'alrededor de 1 °C menos de media'], kaelter: ['más fría', 'entre 9 y 12 °C de media'],
        vielKaelter: ['mucho más fría', 'entre −10 y −50 °C de media'], eisig: ['helada', 'al final, unos −240 °C'],
        wechsel: ['más cambios', 'estaciones a veces suaves, a veces extremas'],
        uvStark: ['mucho más fuerte', 'falta el filtro'], uvUngefiltert: ['muy fuerte', 'nada la detiene'],
        sinkt: ['se enfría', 'el calor escapa al espacio'], einJahrKaelter: ['más fría', 'unos 5 °C menos después de 1 año'],
        zehnJahreKaelter: ['mucho más fría', 'el hielo se extiende mucho'], fuenfzigJahreKaelter: ['helada', 'unos −21 °C de media'],
        kompass: ['apunta al norte', 'el campo magnético mueve la aguja'], kompassIrrt: ['está perdida', 'sin campo no hay dirección'],
        heissUndEisig: ['calor y hielo', 'sol y sombra muy distintos'],
        tagLaenger: ['se alarga', 'más de 24 horas'], tagIstJahr: ['1 día = 1 año', 'unos 365 días'],
        tideLangsam: ['muy lentas', 'marea alta cada 2 semanas más o menos'], immerHeisser: ['cada vez más calor', 'meses de sol sin pausa'],
        langeKaelte: ['mucho más fría', 'meses sin sol'],
        immerZwoelf: ['siempre igual', 'unas 12 horas de luz en todas partes'], keinSommer: ['sin verano', 'parecida todo el año'],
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
        ozonschicht: {
            wort: 'capa de ozono',
            frage: '¿Se ve que falta la capa de ozono?',
            antworten: [
                ['Sí, el cielo se oscurece', 'No, el azul viene del aire, y el aire sigue ahí.'],
                ['No, pero la piel lo nota', 'Exacto. La radiación UV es invisible, pero la piel se quema antes.'],
                ['No, no es importante', 'Sí que lo es, y mucho. Solo que no se ve lo que hace.'],
            ],
            stationen: [
                {
                    zeit: 'enseguida', titel: 'Falta el escudo',
                    text: 'El cielo está azul como siempre. Pero ahora nos llega mucha más radiación UV. No se ve, por eso aquí la pintamos de violeta.',
                    mehr: [
                        'La capa de ozono frena la mayor parte de la radiación UV-B. La UV-C, aún más fuerte, la frenan juntos el ozono y el oxígeno normal.',
                        'No podemos decir con seguridad cuánta UV-C llegaría al suelo sin nada de ozono.',
                    ],
                },
                {
                    zeit: 'el primer día de sol', titel: 'La piel se quema antes',
                    text: 'La piel se quema mucho más rápido y los ojos también sufren. Fuera solo ayudan la sombra, la ropa larga, un gorro y las gafas de sol.',
                    mehr: [
                        'Demasiada UV-B daña la piel y los ojos. Puede causar cáncer de piel y cataratas.',
                        'A menudo se lee un número exacto de minutos hasta quemarse. Pero depende de la piel, de la altura del Sol y de las nubes, y no hemos encontrado un dato fiable.',
                    ],
                },
                {
                    zeit: 'después de unas semanas', titel: 'Las plantas sufren',
                    text: 'Las plantas no pueden irse a la sombra. Muchas crecen peor y algunas hojas se ponen marrones.',
                    mehr: [
                        'La UV-B altera el crecimiento de las plantas, aunque ellas mismas pueden reparar parte de los daños.',
                        'Nadie ha medido lo rápido que ocurriría sin nada de ozono. Las semanas son una estimación nuestra.',
                    ],
                },
                {
                    zeit: 'después de unos meses', titel: 'Menos comida en el mar',
                    text: 'Unas algas diminutas flotan cerca de la superficie. La UV también las daña. Entonces falta comida para cangrejos, peces y gaviotas.',
                    mehr: [
                        'Las algas diminutas, el fitoplancton, son el comienzo de muchas cadenas alimentarias del mar. Más UV-B frena su crecimiento y daña a los peces y cangrejos jóvenes.',
                        'No se sabe cuánto se reducirían las cadenas alimentarias. Aquí solo mostramos la tendencia.',
                    ],
                },
                {
                    zeit: 'después de unos años', titel: 'Allá arriba hace frío',
                    text: 'Muy arriba, el ozono atrapa rayos del Sol y calienta el aire. Sin ozono, allí hace mucho más frío. En el suelo lo notas poco.',
                    mehr: [
                        'En la estratosfera la temperatura sube con la altura, porque allí el ozono absorbe radiación UV.',
                        'En el aire se forma ozono nuevo todo el tiempo. En realidad volvería a crecer. Aquí imaginamos que no vuelve.',
                    ],
                },
            ],
            glueck: 'Por suerte, todos los países actuaron juntos y prohibieron los gases dañinos. La capa de ozono se recupera, incluso sobre la Antártida hacia 2066.',
        },
        treibhausgase: {
            wort: 'gases de efecto invernadero',
            frage: '¿Los gases de efecto invernadero son solo malos?',
            antworten: [
                ['No, sin ellos todo se hiela', 'Exacto. Mantienen caliente la Tierra. El problema es tener demasiados.'],
                ['Sí, sin ellos todo iría mejor', 'Demasiados hacen daño. Pero sin ninguno tampoco se puede vivir.'],
                ['No importan nada', 'Sí que importan, tienen una tarea importante.'],
            ],
            stationen: [
                {
                    zeit: 'enseguida', titel: 'Ya no hay manta caliente',
                    text: 'Los gases de efecto invernadero son como una manta. Sin ellos, el calor de la Tierra se escapa al espacio. Aquí lo ves como rayos naranjas.',
                    mehr: [
                        'Los gases de efecto invernadero absorben el calor que sale del suelo y devuelven una parte.',
                        'Aquí el CO₂, el metano y otros gases parecidos no vuelven. El vapor de agua sí puede subir del mar, pero el aire frío contiene mucho menos. Eso aumenta el frío.',
                    ],
                },
                {
                    zeit: 'después de unos días', titel: 'Las plantas pasan hambre',
                    text: 'Las plantas hacen su comida con luz, agua y CO₂. Ahora falta el CO₂. Viven de sus reservas.',
                    mehr: [
                        'Sin CO₂ las plantas no pueden fabricar azúcar, aunque brille el Sol.',
                        'Los seres vivos echan CO₂ nuevo al respirar. En este experimento mental, ese también desaparece enseguida.',
                    ],
                },
                {
                    zeit: 'después de 1 año', titel: 'Nieva cada vez más',
                    text: 'La Tierra entera ya está de media unos 5 grados más fría. La nieve se queda donde antes no había.',
                    mehr: [
                        'Un modelo climático de la NASA calcula una bajada de 4,6 °C en el primer año.',
                        'En ese modelo el agua podía seguir evaporándose y lloviendo, igual que en esta aplicación.',
                    ],
                },
                {
                    zeit: 'después de 10 años', titel: 'El hielo ayuda al frío',
                    text: 'El hielo blanco devuelve la luz del Sol al espacio. Así hace todavía más frío y se forma aún más hielo.',
                    mehr: [
                        'El hielo y la nieve reflejan mucha más luz que el agua oscura. Los expertos lo llaman retroalimentación.',
                        'Después de solo 10 años, el modelo muestra lo mucho que se hiela la Tierra.',
                    ],
                },
                {
                    zeit: 'después de 50 años', titel: 'Una Tierra casi blanca',
                    text: 'Solo queda abierta una franja de mar alrededor del ecuador. En nuestra costa haría demasiado frío para vivir, aunque brille el Sol.',
                    mehr: [
                        'En el modelo, la temperatura media después de 50 años es de unos −21 °C, unos 35 grados menos que hoy.',
                        'Más o menos un tercio de la superficie del mar queda sin hielo, sobre todo en los trópicos.',
                        'Lo que pasa después no se sabe. El modelo termina a los 50 años.',
                    ],
                },
            ],
            glueck: 'Por suerte existen los gases de efecto invernadero: hacen habitable la Tierra. Pero si hay demasiados, la calientan. Lo importante es la cantidad justa.',
        },
        magnetfeld: {
            wort: 'campo magnético',
            frage: 'Sin campo magnético, ¿se escapa el aire al espacio?',
            antworten: [
                ['Sí, enseguida', 'No, la gravedad lo sigue sujetando.'],
                ['Sí, después de un año', 'Por suerte no va tan rápido.'],
                ['No, se queda muchísimo tiempo', 'Exacto. Al aire lo sujeta la gravedad, no el campo magnético.'],
            ],
            stationen: [
                {
                    zeit: 'enseguida', titel: 'La brújula se vuelve loca',
                    text: 'La aguja ya no apunta al norte. Por lo demás no notas nada: el aire sigue ahí y el mar también.',
                    mehr: [
                        'La aguja de una brújula se orienta con el campo magnético de la Tierra. Sin campo no tiene una dirección fija.',
                        'El campo nace en lo profundo de la Tierra, en hierro y níquel líquidos. Desvía el viento solar alrededor de la Tierra.',
                    ],
                },
                {
                    zeit: 'después de unas horas', titel: 'Satélites en peligro',
                    text: 'Del Sol llegan sin parar partículas diminutas. Ahora nada las desvía. Los satélites y los astronautas están menos protegidos.',
                    mehr: [
                        'El campo magnético protege del viento solar, de las erupciones del Sol y de una parte de la radiación del espacio.',
                        'En el suelo, el aire nos sigue protegiendo de gran parte de la radiación dañina.',
                    ],
                },
                {
                    zeit: 'en la próxima tormenta solar', titel: 'Auroras sin lugar fijo',
                    text: 'Hoy las auroras brillan sobre todo cerca de los polos. Sin campo magnético podrían aparecer, débiles y a manchas, en lugares muy distintos.',
                    mehr: [
                        'El campo magnético guía las partículas hacia los polos magnéticos. Allí chocan con el aire y el aire brilla.',
                        'No se sabe con seguridad dónde ni con qué fuerza brillaría sin el campo. Nuestra imagen es solo una posibilidad.',
                    ],
                },
                {
                    zeit: 'después de unos meses', titel: 'Las aves buscan el camino',
                    text: 'Muchas aves migratorias sienten el campo magnético como una brújula incorporada. Ahora tienen que guiarse por el Sol, las estrellas y las costas.',
                    mehr: [
                        'Las aves usan la dirección de las líneas del campo como brújula y, probablemente, su fuerza como parte de un mapa.',
                        'Nadie sabe cuántas se perderían. Las aves tienen también otras formas de encontrar el camino.',
                    ],
                },
                {
                    zeit: 'una mirada atrás', titel: 'Ya casi pasó una vez',
                    text: 'Hace unos 41500 años el campo magnético llegó a ser muy débil. Ya había seres humanos, y la vida siguió adelante.',
                    mehr: [
                        'Hace unos 41500 años el campo se debilitó mucho y los polos cambiaron de lugar durante unos 500 años. No desapareció del todo.',
                        'Un estudio ve en aquella época grandes efectos en el clima y los animales. La NASA, en cambio, describe solo cambios climáticos regionales.',
                    ],
                },
                {
                    zeit: 'después de muchísimo tiempo', titel: '¿Se queda el aire?',
                    text: 'Siempre se escapa un poco de aire al espacio. Los expertos aún discuten si sin campo magnético sería más o menos.',
                    mehr: [
                        'Venus no tiene campo magnético propio y, aun así, tiene una atmósfera muy densa.',
                        'Antes se creía que el campo magnético era un escudo seguro para el aire. Trabajos más recientes lo ponen en duda.',
                    ],
                },
            ],
            glueck: 'Por suerte, el campo magnético está ahí y no desaparece de golpe. Y aunque se debilite, en el suelo nos sigue protegiendo el aire.',
        },
        lufthuelle: {
            wort: 'aire',
            frage: '¿De qué color es el cielo de día si falta el aire?',
            antworten: [
                ['Azul, como siempre', 'No, el azul se forma en el aire.'],
                ['Blanco', 'No. Piensa en las fotos de la Luna, donde casi no hay aire.'],
                ['Negro', 'Exacto. Como en la Luna, aunque brille el Sol.'],
            ],
            stationen: [
                {
                    zeit: 'enseguida', titel: 'Cielo negro, silencio total',
                    text: 'El Sol brilla, pero el cielo es negro. No oyes ni el viento ni las olas. Aquí ya nadie podría respirar.',
                    mehr: [
                        'En la Luna es igual: casi no hay aire y el cielo es negro también de día.',
                        'El sonido necesita aire para llegar a nuestros oídos. Y el azul del cielo es luz del Sol que el aire dispersa.',
                        'El aire también frena mucha radiación dañina del Sol.',
                    ],
                },
                {
                    zeit: 'después de unos minutos', titel: 'El mar hierve y se congela',
                    text: 'Sin presión del aire, el agua empieza a hervir incluso fría. Al hacerlo pierde calor, y por eso se forma hielo al mismo tiempo.',
                    mehr: [
                        'Cuanto menor es la presión del aire, más baja es la temperatura a la que hierve el agua.',
                        'Al evaporarse, el vapor se lleva calor. El agua que queda se enfría y puede congelarse mientras todavía hierve.',
                    ],
                },
                {
                    zeit: 'después de un tiempo', titel: 'Una capa fina de vapor',
                    text: 'El vapor de agua rodea la Tierra como una nueva capa finísima. No se puede respirar. Pero el agua hierve con menos fuerza.',
                    mehr: [
                        'Bastan unos 6 centímetros de agua de mar evaporada para crear la presión con la que el agua deja de hervir a 0 °C.',
                        'No se ha calculado cuánto tardaría ni cómo se repartiría el vapor.',
                    ],
                },
                {
                    zeit: 'la noche siguiente', titel: 'Calor ardiente, frío glacial',
                    text: 'El aire reparte el calor como un gran ventilador. Sin él hace muchísimo calor al sol, y de noche llega pronto un frío glacial.',
                    mehr: [
                        'En la Luna hay hasta 127 °C al sol y hasta −173 °C en la oscuridad.',
                        'En la Tierra no sería tan extremo enseguida. Gira más rápido que la Luna y el mar guarda calor.',
                    ],
                },
                {
                    zeit: 'después de unas semanas', titel: 'Piedrecitas del espacio',
                    text: 'Las estrellas fugaces suelen quemarse muy arriba en el aire. Ahora hasta los granitos pequeños caen al suelo.',
                    mehr: [
                        'Cada día caen sobre la Tierra unas 44 toneladas de material del espacio. Hoy casi todo se evapora en el aire.',
                        'La mayoría de las partículas son diminutas. Los destellos de nuestra imagen serían raros, los mostramos mucho más a menudo.',
                    ],
                },
                {
                    zeit: 'a largo plazo', titel: 'Un mundo de hielo en silencio',
                    text: 'El mar está bajo una capa gruesa de hielo. Debajo sigue líquido mucho tiempo. En la superficie no podríamos vivir.',
                    mehr: [
                        'No se sabe con seguridad cómo sería el clima al final. Del agua y de las rocas también podrían salir gases nuevos.',
                        'El hielo flota arriba y la nieve lo aísla. Por eso el mar se congela hacia abajo muy despacio.',
                    ],
                },
            ],
            glueck: 'Por suerte, la gravedad sujeta nuestro aire. Nos protege, nos da calor y nos deja respirar sin que tengamos que pensarlo.',
        },
        erddrehung: {
            wort: 'rotación',
            frage: '¿Cuánto dura un día si la Tierra ya no gira?',
            antworten: [
                ['24 horas, como siempre', 'No. El día y la noche existen porque la Tierra gira.'],
                ['Es de día para siempre', 'Casi. Pero la Tierra sigue viajando alrededor del Sol.'],
                ['Un año entero', 'Exacto. Una vuelta al Sol es entonces un día con su noche.'],
            ],
            stationen: [
                {
                    zeit: 'al frenar', titel: 'Los días se alargan',
                    text: 'Frenamos la Tierra muy suavemente. El Sol cruza el cielo cada vez más despacio y los días duran más y más.',
                    mehr: [
                        'Hoy la Tierra da una vuelta sobre sí misma en 23,9 horas.',
                        'Un frenazo sería terrible: en el ecuador nos movemos a unos 1670 km/h y en el mar del Norte a unos 980 km/h. Todo lo que está suelto seguiría volando. Por eso frenamos con suavidad.',
                    ],
                },
                {
                    zeit: 'está parada', titel: 'Un día dura un año',
                    text: 'La Tierra ya no gira, pero sigue viajando alrededor del Sol. Por eso el Sol sale solo una vez al año, ¡y sale por el oeste!',
                    mehr: [
                        'La Tierra tarda 365,25 días en dar una vuelta al Sol.',
                        'Hoy el Sol sale por el este porque la Tierra gira hacia el este. Sin giro solo queda el viaje alrededor del Sol, y ese lo hace salir por el oeste.',
                        'Las mareas también se vuelven muy lentas. La Luna tarda algo más de 27 días en rodear la Tierra, así que hay marea alta cada 2 semanas más o menos.',
                    ],
                },
                {
                    zeit: 'después de 3 meses', titel: 'Sol sin pausa',
                    text: 'El Sol lleva semanas brillando sin ponerse. Hace cada vez más calor, el suelo se seca y las plantas se marchitan.',
                    mehr: [
                        'En la Luna, un día dura unos 29 días terrestres. Allí se ve cuánto calientan los días largos y cuánto enfrían las noches largas.',
                        'No hemos encontrado ninguna fuente que diga cuánto calor haría en el mar del Norte. El aire y el mar repartirían el calor.',
                    ],
                },
                {
                    zeit: 'después de 8 meses', titel: 'La noche larga',
                    text: 'Ahora está oscuro durante meses. Hace un frío glacial, cae nieve y el mar se congela.',
                    mehr: [
                        'Sin luz del Sol, la tierra se enfría mes tras mes. No se ha calculado cuánto frío haría.',
                        'Como el eje de la Tierra está inclinado, el día y la noche no duran lo mismo en todas partes. Lo que menos cambia son los polos: allí ya hoy duran medio año cada uno, más o menos.',
                    ],
                },
                {
                    zeit: '¿y el mar?', titel: 'El agua se va hacia los polos',
                    text: 'Hoy el giro empuja el mar hacia el ecuador. Sin él, el agua fluye hacia los polos, ya mientras la Tierra frena. Nuestra costa se hunde.',
                    mehr: [
                        'Como la Tierra gira, es más ancha en el ecuador que en los polos. El mar también está más alto allí.',
                        'En el mar del Norte, el agua subiría unos kilómetros. Nuestro faro asoma solo para que reconozcas el lugar.',
                    ],
                },
                {
                    zeit: 'al final', titel: 'Dos mares y un cinturón de tierra',
                    text: 'En el norte y en el sur hay un mar enorme. Alrededor del ecuador ha quedado seco mucho fondo del mar.',
                    mehr: [
                        'En el ecuador, el nivel del mar baja unos kilómetros. El mar tiene de media algo menos de 4 kilómetros de profundidad, así que allí queda seco mucho terreno.',
                        'No se sabe con seguridad dónde estarían las costas. La Tierra sólida también cambiaría de forma poco a poco. Nuestro mapa es solo una imagen aproximada.',
                    ],
                },
            ],
            glueck: 'Por suerte, la Tierra no se va a parar. Solo va un poquito más lenta: en 100 años, un día se alarga unas 2 milésimas de segundo.',
        },
        achsneigung: {
            wort: 'inclinación',
            frage: '¿Qué falta cuando el eje de la Tierra ya no está inclinado?',
            antworten: [
                ['El día y la noche', 'No, la Tierra sigue girando.'],
                ['Las estaciones', 'Exacto. Solo hay verano e invierno porque la Tierra está inclinada.'],
                ['La gravedad', 'No, esa viene de la masa de la Tierra.'],
            ],
            stationen: [
                {
                    zeit: 'enseguida', titel: 'Oscurece temprano',
                    text: 'Hace un momento era una clara tarde de verano. Ahora el eje de la Tierra está recto y el Sol ya se ha puesto.',
                    mehr: [
                        'Hoy el eje de la Tierra está inclinado 23,4 grados. En verano, nuestra mitad de la Tierra se inclina hacia el Sol.',
                        'En el mar del Norte hay unas 17 horas de luz en pleno verano. Sin inclinación son unas 12 horas todo el año.',
                    ],
                },
                {
                    zeit: 'después de 6 meses', titel: 'El invierno no llega',
                    text: 'Ahora debería ser invierno. Pero el Sol sube cada día igual de alto, como hoy en marzo o en septiembre.',
                    mehr: [
                        'Las estaciones se deben al eje inclinado, no a la distancia al Sol.',
                        'Hoy, en marzo y en septiembre, ninguna mitad de la Tierra se inclina hacia el Sol. Sin inclinación sería siempre así.',
                    ],
                },
                {
                    zeit: 'después de 1 año', titel: 'La naturaleza espera',
                    text: 'Muchos árboles, flores y aves se guían por lo largos que son los días. Ahora falta esa señal.',
                    mehr: [
                        'La duración del día indica a muchas plantas cuándo florecer y a muchas aves cuándo partir.',
                        'Nadie sabe lo bien que podría adaptarse cada especie.',
                    ],
                },
                {
                    zeit: 'después de muchos años', titel: 'Polos sin verano',
                    text: 'En los polos el Sol está siempre muy bajo. Allí ya no se derrite nada en verano y el hielo crece.',
                    mehr: [
                        'Hoy los polos reciben mucho sol en verano porque se inclinan hacia él. Eso desaparece.',
                        'En realidad la inclinación también cambia un poco, entre 22,1 y 24,5 grados. Eso influye en las glaciaciones.',
                    ],
                },
                {
                    zeit: 'a largo plazo', titel: 'Cada lugar con un solo tiempo',
                    text: 'En el ecuador sigue el calor, en los polos el hielo, y en medio siempre hay entretiempo. Cada región mantiene su tiempo casi todo el año.',
                    mehr: [
                        'Los modelos climáticos muestran que, con poca inclinación y un giro rápido, la nieve y el hielo pueden quedarse para siempre, y hace más frío.',
                        'No se sabe hasta dónde llegaría el hielo hacia el sur. Nuestra imagen muestra solo una posibilidad.',
                    ],
                },
            ],
            glueck: 'Por suerte, la inclinación cambia poco y muy despacio, con un ritmo de unos 41000 años. Seguro que llega el próximo verano.',
        },
    },
};
