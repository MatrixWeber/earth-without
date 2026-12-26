export default {
    sprache: 'English',
    titel: 'Earth without',
    beschreibung: 'A simplified learning model: what would happen if Earth suddenly lost something it depends on?',
    seite: {
        szene: 'Earth from space and the North Sea coast. Drag to turn the view.',
        sprachwahl: 'Language', lernmodell: 'Simplified learning model', wahl: 'What should be missing?', anzeigen: 'How Earth is doing',
        stationen: 'Stages', heute: 'Show today', vorlesen: 'Read aloud', zurueck: 'Bring it back', laden: 'Earth is about to spin …',
        hinweisTitel: 'A thought experiment', verstanden: 'Got it',
        hinweisText: 'None of this really happens so suddenly. We just pretend that Earth is missing something from now on. That shows what it is needed for.',
        hinweisPunkte: [
            'The sizes and distances of Earth, Moon and Sun are not right. In reality they are much farther apart.',
            'Time runs fast: the tides change in seconds instead of hours.',
            'When it is completely dark, we brighten the picture so you can see something.',
            'The dotted lines and Earth’s axis are made visible. You cannot see them in real life.',
            '“Show more” tells you how certain each statement is and where it comes from.',
        ],
        bilder: 'Images of Earth and Moon: NASA Earth Observatory (Blue Marble Next Generation, Black Marble 2012) and NASA Scientific Visualization Studio (CGI Moon Kit), edited. NASA has not reviewed this app.',
    },
    knopf: {
        mehr: 'Show more', weniger: 'Show less', anhalten: 'Pause', weiter: 'Continue', zuschauen: 'Watch', nichtRaten: 'Skip the guess and watch',
        anderes: 'Take away something else', nochmal: 'Watch again', kommtNoch: 'coming soon',
    },
    blicke: { weltraum: 'Space', kueste: 'North Sea coast' },
    grossZeigen: (name) => `Show large: ${name}`,
    rateMal: 'Take a guess', schauMal: 'Look:', zumGlueck: 'Luckily', glueckTitel: 'This won’t really happen',
    noch: (uhr) => `${uhr} left`,
    verlauf: 'Over time', zeit: 'Time', eigen: 'Our own rough estimate: heat stored in land and sea versus heat lost to space',
    status: { heute: 'This is today', aufgehellt: 'Brightened so you can see something', achse: 'Earth’s axis made visible' },
    etiketten: { belegt: 'well established', geschaetzt: 'estimated', umstritten: 'open or disputed' },
    anzeigen: { temperatur: 'Temperature', tag: 'Day and night', tide: 'Tides', uv: 'UV radiation' },
    werte: {
        temperatur: ['like today', 'about 14 °C on average'], tag: ['like today', '24 hours'],
        tide: ['like today', 'Moon and Sun both pull'], uv: ['like today', 'ozone blocks most of it'],
        nacht: ['only night', 'no sunrise'], keinUv: ['none', 'no Sun, no UV'],
        nurMond: ['more even', 'only the Moon still pulls'], unterEis: ['under the ice', 'only the Moon still pulls'],
        wirdSchwaecher: ['getting weaker', 'only the Sun still pulls'], nurSonne: ['much weaker', 'only the Sun still pulls'],
        kuehler: ['a bit cooler', 'about 1 °C less on average'], kaelter: ['colder', 'about 9 to 12 °C on average'],
        vielKaelter: ['much colder', 'about −10 to −50 °C on average'], eisig: ['freezing', 'about −240 °C in the end'],
        wechsel: ['bigger swings', 'seasons sometimes mild, sometimes extreme'],
    },
    themen: {
        sonne: {
            wort: 'the Sun',
            frage: 'The Sun has just disappeared. When do we notice?',
            antworten: [
                ['Right away', 'Not quite. Light is fast, but it has a long way to go.'],
                ['After a good 8 minutes', 'Exactly. That is how long the last light is still on its way to us.'],
                ['The next morning', 'Sooner than that. The last light will be here soon.'],
            ],
            stationen: [
                {
                    zeit: 'the first 8 minutes', titel: 'It is still shining',
                    text: 'The Sun is gone, but we can still see it. Its last light is on its way to us right now.',
                    mehr: [
                        'Light takes about 8 minutes and 21 seconds to travel from the Sun to Earth.',
                        'The pull of the Sun would also be missing only then. Gravity spreads as fast as light.',
                    ],
                },
                {
                    zeit: 'after 8 minutes', titel: 'The light goes out',
                    text: 'Night falls in the middle of the day. The Moon goes dark too, because it only shines in sunlight. And Earth flies straight on.',
                    mehr: [
                        'Without the Sun, nothing keeps Earth in its orbit. It flies straight off at about 30 kilometers per second, and the Moon comes along.',
                        'There are still tides, because the Moon keeps pulling. The extra-high spring tides disappear.',
                    ],
                },
                {
                    zeit: 'after 1 day', titel: 'No morning today',
                    text: 'The Sun no longer rises. Plants get no light and can no longer grow. It is only a little cooler so far.',
                    mehr: [
                        'Plants need sunlight to make the sugar they live on. Now they are using up their reserves.',
                        'On average, Earth cools by only about one degree on the first day. The sea stores a lot of heat.',
                    ],
                },
                {
                    zeit: 'after 1 week', titel: 'The first frost',
                    text: 'On land it gets cold quickly, and there is frost in many places. By the sea it takes longer, because the water is still warm.',
                    mehr: [
                        'The average temperature is still about 9 to 12 °C. Far from the sea, frost comes much earlier.',
                        'You often read that Earth would average below zero after one week. We found no reliable source for that.',
                    ],
                },
                {
                    zeit: 'after 1 year', titel: 'The sea freezes over',
                    text: 'Everything is white. The sea freezes from the top, and the ice works like a blanket: the water below stays liquid for a very long time.',
                    mehr: [
                        'The average temperature is about −10 to −50 °C. People could no longer live outdoors.',
                        'Ice floats on water, and the snow on top insulates it. That is why it grows downward more and more slowly.',
                    ],
                },
                {
                    zeit: 'much, much later', titel: 'The air turns to snow',
                    text: 'At some point it is so cold that even the air freezes. Deep in the sea, at hot vents, tiny living things might go on living for a long time.',
                    mehr: [
                        'In the end, only the inside of Earth gives warmth. That is enough for about −240 °C. Nitrogen and oxygen are solid by then. Nobody knows exactly when that would be.',
                        'At hot vents in the deep sea, whole communities live on chemical energy instead of light.',
                        'How long they would survive without the Sun is an open question.',
                    ],
                },
            ],
            glueck: 'Luckily, the Sun cannot simply disappear. It will keep shining for about 5 billion years.',
        },
        mond: {
            wort: 'the Moon',
            frage: 'Are there still tides without the Moon?',
            antworten: [
                ['No, none at all', 'Actually, a little. Something else is pulling on the sea too.'],
                ['Yes, but much weaker', 'Exactly. The Sun pulls on the sea too, just not as strongly as the Moon.'],
                ['Yes, just as strong', 'Not quite. The Moon pulls on the sea the most.'],
            ],
            stationen: [
                {
                    zeit: 'right away', titel: 'The full Moon is gone',
                    text: 'A moment ago the full Moon was shining on the sea. Now the night is much darker, but you can see more stars.',
                    mehr: [
                        'The Moon does not make its own light. It reflects sunlight to us. Without it, only stars and artificial light remain at night.',
                        'At first, the day stays exactly as long as today.',
                    ],
                },
                {
                    zeit: 'the first nights', titel: 'Every night is dark',
                    text: 'Some night animals are most active in moonlight, others prefer to hide from it. Both have to adjust.',
                    mehr: [
                        'A study of 59 nocturnal mammal species shows that moonlight makes some of them more active and others more careful.',
                        'Nobody has been able to measure what a complete lack of the Moon would do in the long run.',
                    ],
                },
                {
                    zeit: 'after a few days', titel: 'Small tides',
                    text: 'Now only the Sun pulls on the sea. The water still rises and falls, but much less. Watch the wooden posts!',
                    mehr: [
                        'The tidal force of the Sun is about half that of the Moon.',
                        'How high the water really rises in one place depends a lot on the coast and the sea floor. For the North Sea we only show a rough estimate.',
                    ],
                },
                {
                    zeit: 'after 1 month', titel: 'No months in the sky',
                    text: 'No half Moon, no full Moon, no solar eclipse. And high tide is almost the same every day.',
                    mehr: [
                        'Today, when Sun, Moon and Earth line up, there are extra-high spring tides. A week later come the smaller neap tides. Without the Moon this change disappears.',
                        'Today, about 29 days pass from one full Moon to the next.',
                    ],
                },
                {
                    zeit: 'after a few years', titel: 'The mudflats shrink',
                    text: 'A large part of the mudflats no longer falls dry. Many birds find fewer worms and mussels there.',
                    mehr: [
                        'The Wadden Sea is the largest unbroken system of tidal flats in the world. Wind and tides shape it.',
                        'Nobody has calculated how much the mudflats and their birds would decline. The direction follows from the smaller tides.',
                    ],
                },
                {
                    zeit: 'after many millions of years', titel: 'Earth wobbles',
                    text: 'The Moon helps to keep Earth steady. Without it, Earth very slowly tilts more, then less. That changes the seasons.',
                    mehr: [
                        'Today Earth’s axis is tilted by about 23.4 degrees. This tilt gives us our seasons.',
                        'How much the axis would vary without the Moon is disputed. One model first finds 0 to 45 degrees. Larger tilts would be possible, but would more likely take billions of years.',
                        'Today, days get longer by about 2 milliseconds per century. It is mostly the Moon that slows Earth down. Without it, this would happen more slowly.',
                    ],
                },
            ],
            glueck: 'Luckily, we get to keep the Moon. It is moving away very slowly, only a few centimeters each year.',
        },
        ozonschicht: { wort: 'ozone' }, treibhausgase: { wort: 'greenhouse gases' }, magnetfeld: { wort: 'magnetism' },
        lufthuelle: { wort: 'air' }, erddrehung: { wort: 'spin' }, achsneigung: { wort: 'tilt' },
    },
};
