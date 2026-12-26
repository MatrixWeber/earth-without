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
            'Dotted lines, Earth’s axis, rays, shells and field lines are made visible. In real life you cannot see them.',
            '“Show more” tells you how certain each statement is and where it comes from.',
        ],
        bilder: 'Images of Earth and Moon: NASA Earth Observatory (Blue Marble Next Generation, Black Marble 2012) and NASA Scientific Visualization Studio (CGI Moon Kit), edited. NASA has not reviewed this app.',
    },
    knopf: {
        mehr: 'Show more', weniger: 'Show less', anhalten: 'Pause', weiter: 'Continue', zuschauen: 'Watch', nichtRaten: 'Skip the guess and watch',
        anderes: 'Take away something else', nochmal: 'Watch again',
    },
    blicke: { weltraum: 'Space', kueste: 'North Sea coast' },
    grossZeigen: (name) => `Show large: ${name}`,
    rateMal: 'Take a guess', zumGlueck: 'Luckily', glueckTitel: 'This won’t really happen',
    noch: (uhr) => `${uhr} left`,
    verlauf: 'Over time', zeit: 'Time', eigen: 'Our own rough estimate: heat stored in land and sea versus heat lost to space',
    status: { heute: 'This is today', aufgehellt: 'Brightened so you can see something', sichtbar: 'Made visible, invisible in real life' },
    etiketten: { belegt: 'well established', geschaetzt: 'estimated', umstritten: 'open or disputed' },
    anzeigen: { temperatur: 'Temperature', tag: 'Day and night', tide: 'Tides', uv: 'UV radiation', kompass: 'Compass' },
    werte: {
        temperatur: ['like today', 'about 14 °C on average'], tag: ['like today', '24 hours'],
        tide: ['like today', 'Moon and Sun both pull'], uv: ['like today', 'ozone blocks most of it'],
        nacht: ['only night', 'no sunrise'], keinUv: ['none', 'no Sun, no UV'],
        nurMond: ['more even', 'only the Moon still pulls'], unterEis: ['under the ice', 'only the Moon still pulls'],
        wirdSchwaecher: ['getting weaker', 'only the Sun still pulls'], nurSonne: ['much weaker', 'only the Sun still pulls'],
        kuehler: ['a bit cooler', 'about 1 °C less on average'], kaelter: ['colder', 'about 9 to 12 °C on average'],
        vielKaelter: ['much colder', 'about −10 to −50 °C on average'], eisig: ['freezing', 'about −240 °C in the end'],
        wechsel: ['bigger swings', 'seasons sometimes mild, sometimes extreme'],
        uvStark: ['much stronger', 'the filter is missing'], uvUngefiltert: ['very strong', 'nothing stops it'],
        sinkt: ['getting cooler', 'heat escapes into space'], einJahrKaelter: ['colder', 'about 5 °C less after 1 year'],
        zehnJahreKaelter: ['much colder', 'ice spreads far'], fuenfzigJahreKaelter: ['freezing', 'about −21 °C on average'],
        kompass: ['points north', 'the magnetic field turns the needle'], kompassIrrt: ['is lost', 'no field, no direction'],
        heissUndEisig: ['hot and icy', 'sun and shade are very different'],
        tagLaenger: ['getting longer', 'more than 24 hours'], tagIstJahr: ['1 day = 1 year', 'about 365 days'],
        tideLangsam: ['very slow', 'high tide about every 2 weeks'], immerHeisser: ['hotter and hotter', 'months of sunshine without a break'],
        langeKaelte: ['much colder', 'no Sun for months'],
        immerZwoelf: ['always the same', 'about 12 hours of light everywhere'], keinSommer: ['no summer', 'similar all year'],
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
        ozonschicht: {
            wort: 'ozone',
            frage: 'Can you see that the ozone layer is missing?',
            antworten: [
                ['Yes, the sky turns dark', 'No, the blue comes from the air, and that is still there.'],
                ['No, but your skin notices', 'Exactly. UV radiation is invisible, but it causes sunburn faster.'],
                ['No, it is not important', 'It is, very much so. You just cannot see what it does.'],
            ],
            stationen: [
                {
                    zeit: 'right away', titel: 'The shield is missing',
                    text: 'The sky is as blue as ever. But now much more UV radiation reaches us. You cannot see it, so we painted it purple here.',
                    mehr: [
                        'The ozone layer blocks most UV-B radiation. The even stronger UV-C is stopped by ozone and ordinary oxygen together.',
                        'We cannot say for sure how much UV-C would reach the ground without any ozone.',
                    ],
                },
                {
                    zeit: 'the first sunny day', titel: 'Sunburn comes faster',
                    text: 'Skin burns much faster, and eyes suffer too. Outside, only shade, long clothes, a hat and sunglasses help.',
                    mehr: [
                        'Too much UV-B harms the skin and the eyes. It can cause skin cancer and cataracts.',
                        'You often read an exact number of minutes until sunburn. But it depends on skin, Sun height and clouds, and we found no reliable number.',
                    ],
                },
                {
                    zeit: 'after a few weeks', titel: 'Plants suffer',
                    text: 'Plants cannot move into the shade. Many grow less well, and some leaves turn brown.',
                    mehr: [
                        'UV-B disturbs the growth of plants, even though they can repair some of the damage themselves.',
                        'Nobody has measured how fast this would happen without any ozone. The weeks are our estimate.',
                    ],
                },
                {
                    zeit: 'after a few months', titel: 'Less food in the sea',
                    text: 'Tiny algae drift close to the surface. UV harms them too. Then there is less food for crabs, fish and gulls.',
                    mehr: [
                        'Tiny algae, called phytoplankton, are the start of many food chains in the sea. More UV-B slows their growth and harms young fish and crabs.',
                        'Nobody knows how much whole food chains would shrink. We only show the direction here.',
                    ],
                },
                {
                    zeit: 'after a few years', titel: 'It gets cold high up',
                    text: 'High above us, ozone catches sunlight and warms the air. Without ozone it gets much colder up there. Down here you notice little of it.',
                    mehr: [
                        'In the stratosphere it gets warmer with height because ozone absorbs UV radiation there.',
                        'New ozone forms in the air all the time. In reality it would grow back. Here we pretend that it stays away.',
                    ],
                },
            ],
            glueck: 'Luckily, all countries acted together and banned harmful gases. The ozone layer is recovering, even above Antarctica by about 2066.',
        },
        treibhausgase: {
            wort: 'greenhouse gases',
            frage: 'Are greenhouse gases only bad?',
            antworten: [
                ['No, without them it gets icy', 'Exactly. They keep Earth warm. Only too much of them is a problem.'],
                ['Yes, all would be better without them', 'Too much of them is harmful. But having none does not work either.'],
                ['They do not matter at all', 'They do. They have an important job.'],
            ],
            stationen: [
                {
                    zeit: 'right away', titel: 'The warm blanket is gone',
                    text: 'Greenhouse gases work like a blanket. Without them, Earth’s heat simply flies off into space. Here you see it as orange rays.',
                    mehr: [
                        'Greenhouse gases absorb heat radiation from the ground and send part of it back.',
                        'CO₂, methane and similar gases stay away here. Water vapor may rise from the sea again, but cold air holds much less of it. That makes the cold worse.',
                    ],
                },
                {
                    zeit: 'after a few days', titel: 'Plants go hungry',
                    text: 'Plants make their food from light, water and CO₂. Now the CO₂ is missing. They live on their reserves.',
                    mehr: [
                        'Without CO₂, plants cannot make sugar, even when the Sun is shining.',
                        'Living things keep breathing out new CO₂. In this thought experiment, that disappears right away too.',
                    ],
                },
                {
                    zeit: 'after 1 year', titel: 'It snows more and more',
                    text: 'On average, the whole Earth is already about 5 degrees colder. Snow stays on the ground where there was none before.',
                    mehr: [
                        'A NASA climate model calculates a drop of 4.6 °C in the first year.',
                        'In that model, water could still evaporate and rain down, just like in this app.',
                    ],
                },
                {
                    zeit: 'after 10 years', titel: 'Ice helps the cold',
                    text: 'White ice reflects sunlight back into space. That makes it even colder, and even more ice forms.',
                    mehr: [
                        'Ice and snow reflect much more sunlight than dark water. Experts call this a feedback.',
                        'After only 10 years, the model shows how strongly Earth is icing over.',
                    ],
                },
                {
                    zeit: 'after 50 years', titel: 'An almost white Earth',
                    text: 'Only a strip of sea around the equator stays open. On our coast it would be far too cold to live, even though the Sun is shining.',
                    mehr: [
                        'In the model, the average temperature after 50 years is about −21 °C, which is around 35 degrees less than today.',
                        'About one third of the sea surface stays free of ice, mostly in the tropics.',
                        'What happens after that is open. The model ends after 50 years.',
                    ],
                },
            ],
            glueck: 'Luckily, there are greenhouse gases. They make Earth a place to live. But too many of them heat it up, so the right amount matters.',
        },
        magnetfeld: {
            wort: 'magnetism',
            frage: 'Without the magnetic field, does the air fly off into space?',
            antworten: [
                ['Yes, right away', 'No, gravity still holds it.'],
                ['Yes, after one year', 'Luckily it is not that fast.'],
                ['No, it stays for a very long time', 'Exactly. Gravity holds the air, not the magnetic field.'],
            ],
            stationen: [
                {
                    zeit: 'right away', titel: 'The compass goes crazy',
                    text: 'The needle no longer points north. Otherwise you notice nothing: the air is still there, and so is the sea.',
                    mehr: [
                        'A compass needle lines up with Earth’s magnetic field. Without the field it has no fixed direction.',
                        'The field is made deep inside Earth, in liquid iron and nickel. It steers the solar wind around Earth.',
                    ],
                },
                {
                    zeit: 'after a few hours', titel: 'Satellites in danger',
                    text: 'Tiny particles keep flying toward us from the Sun. Now nothing steers them away. Satellites and astronauts are less protected.',
                    mehr: [
                        'The magnetic field protects us from the solar wind, from outbursts of the Sun and from some of the radiation from space.',
                        'On the ground, the air still protects us from much of the harmful radiation.',
                    ],
                },
                {
                    zeit: 'at the next solar storm', titel: 'Northern lights without a home',
                    text: 'Today, polar lights mostly glow around the poles. Without the magnetic field they might appear faint and patchy in quite different places.',
                    mehr: [
                        'The magnetic field guides particles to the magnetic poles. There they hit the air, and the air glows.',
                        'It is not known for sure where and how brightly it would glow without the field. Our picture is only one possibility.',
                    ],
                },
                {
                    zeit: 'after a few months', titel: 'Birds search for the way',
                    text: 'Many migrating birds sense the magnetic field like a built-in compass. Now they have to follow the Sun, the stars and the coasts.',
                    mehr: [
                        'Birds use the direction of the field lines as a compass, and probably the strength of the field as part of a map.',
                        'Nobody knows how many would get lost. Birds have other ways to find their way too.',
                    ],
                },
                {
                    zeit: 'a look back', titel: 'It almost happened before',
                    text: 'About 41500 years ago, the magnetic field was once very weak. People were already around, and life went on.',
                    mehr: [
                        'About 41500 years ago, the field became much weaker, and the poles swapped places for around 500 years. It was not completely gone.',
                        'One study sees big effects on climate and animals back then. NASA, however, describes only regional climate changes.',
                    ],
                },
                {
                    zeit: 'after a very long time', titel: 'Does the air stay?',
                    text: 'A little air always escapes into space. Experts still argue whether it would be more or less without the magnetic field.',
                    mehr: [
                        'Venus has no magnetic field of its own, and still it has a very thick atmosphere.',
                        'The magnetic field used to be seen as a sure shield for the air. Newer work questions that.',
                    ],
                },
            ],
            glueck: 'Luckily, the magnetic field is there and does not vanish suddenly. And even when it gets weaker, the air still protects us on the ground.',
        },
        lufthuelle: {
            wort: 'air',
            frage: 'What color is the daytime sky when there is no air?',
            antworten: [
                ['Blue, as always', 'No, the blue is only made in the air.'],
                ['White', 'No. Think of photos from the Moon, where there is almost no air.'],
                ['Black', 'Exactly. Just like on the Moon, even though the Sun is shining.'],
            ],
            stationen: [
                {
                    zeit: 'right away', titel: 'Black sky, total silence',
                    text: 'The Sun is shining, but the sky is black. You hear no wind and no waves. Nobody could breathe here anymore.',
                    mehr: [
                        'It is just like this on the Moon: there is almost no air, and the sky is black even during the day.',
                        'Sound needs air to reach our ears. And the blue of the sky is sunlight scattered by the air.',
                        'The air also blocks much of the Sun’s harmful radiation.',
                    ],
                },
                {
                    zeit: 'after a few minutes', titel: 'The sea boils and freezes',
                    text: 'Without air pressure, water starts to boil even when it is cold. That takes away heat, so ice forms at the same time.',
                    mehr: [
                        'The lower the air pressure, the lower the temperature at which water boils.',
                        'When water evaporates, the vapor carries heat away. The rest of the water cools down and can freeze while it is still boiling.',
                    ],
                },
                {
                    zeit: 'after a while', titel: 'A thin shell of vapor',
                    text: 'The water vapor wraps around Earth as a very thin new shell. You cannot breathe it. But the wild boiling calms down.',
                    mehr: [
                        'Only about 6 centimeters of evaporated seawater give enough pressure to stop water from boiling at 0 °C.',
                        'How long that takes and how the vapor spreads has not been calculated.',
                    ],
                },
                {
                    zeit: 'the next night', titel: 'Burning hot, bitter cold',
                    text: 'Air spreads heat like a big fan. Without it, it gets very hot in the Sun and bitterly cold quickly at night.',
                    mehr: [
                        'On the Moon it reaches up to 127 °C in the Sun and down to −173 °C in the dark.',
                        'It would not get that extreme on Earth right away. Earth spins faster than the Moon, and the sea stores heat.',
                    ],
                },
                {
                    zeit: 'after a few weeks', titel: 'Little stones from space',
                    text: 'Shooting stars usually burn up high in the air. Now even the small grains fall all the way to the ground.',
                    mehr: [
                        'Every day, about 44 tonnes of material from space fall on Earth. Today almost all of it vaporizes in the air.',
                        'Most of the particles are tiny. Flashes like in our picture would be rare, we show them much more often.',
                    ],
                },
                {
                    zeit: 'in the long run', titel: 'A silent world of ice',
                    text: 'The sea lies under thick ice. Below it, the water stays liquid for a long time. We could not live on the surface.',
                    mehr: [
                        'It is not certain what the climate would be like in the end. New gases could also come from water and rock.',
                        'Ice floats on top, and the snow on it insulates. That is why the sea freezes downward only slowly.',
                    ],
                },
            ],
            glueck: 'Luckily, gravity holds on to our air. It protects us, keeps us warm and lets us breathe without even thinking about it.',
        },
        erddrehung: {
            wort: 'spin',
            frage: 'How long is a day if Earth no longer spins?',
            antworten: [
                ['24 hours, as always', 'No. Day and night are made by the spinning.'],
                ['It stays day forever', 'Almost. But Earth still travels around the Sun.'],
                ['A whole year', 'Exactly. One trip around the Sun is then one day and one night.'],
            ],
            stationen: [
                {
                    zeit: 'while slowing down', titel: 'The days get longer',
                    text: 'We slow Earth down very gently. The Sun moves across the sky more and more slowly, and the days last longer and longer.',
                    mehr: [
                        'Today, Earth spins around once in 23.9 hours.',
                        'A sudden stop would be terrible: at the equator we move at about 1670 km/h, by the North Sea at about 980 km/h. Everything loose would keep flying. That is why we brake gently.',
                    ],
                },
                {
                    zeit: 'it stands still', titel: 'One day lasts a year',
                    text: 'Earth no longer spins, but it still travels around the Sun. So the Sun rises only once a year, and it rises in the west!',
                    mehr: [
                        'Earth takes 365.25 days for one trip around the Sun.',
                        'Today the Sun rises in the east because Earth spins toward the east. Without the spin, only the trip around the Sun is left, and that makes it rise in the west.',
                        'The tides become very slow too. The Moon takes a good 27 days to go around Earth, so high tide comes about every 2 weeks.',
                    ],
                },
                {
                    zeit: 'after 3 months', titel: 'Sunshine without a break',
                    text: 'The Sun has been shining for weeks without setting. It gets hotter and hotter, the ground dries out, and the plants wither.',
                    mehr: [
                        'On the Moon, one day lasts about 29 Earth days. There you can see how much long days heat up and long nights cool down.',
                        'We found no source that says how hot it would get by the North Sea. Air and sea would spread the heat.',
                    ],
                },
                {
                    zeit: 'after 8 months', titel: 'The long night',
                    text: 'Now it is dark for months. It gets bitterly cold, snow falls, and the sea freezes over.',
                    mehr: [
                        'Without sunlight, the land keeps cooling month after month. How cold it would get has not been calculated.',
                        'Because Earth’s axis is tilted, day and night are not equally long everywhere. The poles change the least: there, each already lasts about half a year today.',
                    ],
                },
                {
                    zeit: 'and the sea?', titel: 'The water moves to the poles',
                    text: 'Today the spin pushes the sea toward the equator. Without it, the water flows to the poles, even while Earth is slowing down. Our coast sinks below the sea.',
                    mehr: [
                        'Because Earth spins, it is thicker at the equator than at the poles. The sea stands higher there too.',
                        'By the North Sea, the water would rise by a few kilometers. Our lighthouse only sticks out so that you can recognize the place.',
                    ],
                },
                {
                    zeit: 'in the end', titel: 'Two seas and a belt of land',
                    text: 'There is one huge sea in the north and one in the south. Around the equator, a lot of sea floor has fallen dry.',
                    mehr: [
                        'At the equator, the sea level drops by a few kilometers. The sea is only a little under 4 kilometers deep on average, so a lot of ground there falls dry.',
                        'It is uncertain where exactly the coasts would be. Solid Earth would slowly change its shape too. Our map is only a rough picture.',
                    ],
                },
            ],
            glueck: 'Luckily, Earth will not stop. It only gets a tiny bit slower: in 100 years, a day becomes about 2 thousandths of a second longer.',
        },
        achsneigung: {
            wort: 'tilt',
            frage: 'What is missing when Earth’s axis is no longer tilted?',
            antworten: [
                ['Day and night', 'No, Earth keeps spinning.'],
                ['The seasons', 'Exactly. We only have summer and winter because Earth is tilted.'],
                ['Gravity', 'No, that comes from Earth’s mass.'],
            ],
            stationen: [
                {
                    zeit: 'right away', titel: 'It gets dark early',
                    text: 'A moment ago it was a bright summer evening. Now Earth’s axis stands straight, and the Sun has already set.',
                    mehr: [
                        'Today, Earth’s axis is tilted by 23.4 degrees. In summer, our half of Earth leans toward the Sun.',
                        'By the North Sea, there are about 17 hours of light in midsummer. Without the tilt, it is about 12 hours all year.',
                    ],
                },
                {
                    zeit: 'after 6 months', titel: 'Winter does not come',
                    text: 'It should be winter now. But the Sun climbs to the same height every day, as it does today in March or September.',
                    mehr: [
                        'Seasons come from the tilted axis, not from the distance to the Sun.',
                        'Today, in March and September, neither half of Earth leans toward the Sun. Without the tilt it would always be like that.',
                    ],
                },
                {
                    zeit: 'after 1 year', titel: 'Nature is waiting',
                    text: 'Many trees, flowers and birds go by how long the days are. Now this signal is missing.',
                    mehr: [
                        'The length of the day tells many plants when to bloom and many birds when to leave.',
                        'Nobody knows how well each species could adjust.',
                    ],
                },
                {
                    zeit: 'after many years', titel: 'No summer at the poles',
                    text: 'At the poles, the Sun always stays very low. Nothing melts there in summer anymore, and the ice grows.',
                    mehr: [
                        'Today the poles get a lot of sunlight in summer because they lean toward the Sun. That is gone.',
                        'In reality the tilt changes a little too, between 22.1 and 24.5 degrees. That affects the ice ages.',
                    ],
                },
                {
                    zeit: 'in the long run', titel: 'Each place has just one kind of weather',
                    text: 'It stays hot at the equator and icy at the poles, and in between it is always in-between season. Each region keeps its weather almost all year.',
                    mehr: [
                        'Climate models show that with little tilt and a fast spin, snow and ice can stay for good, and it gets cooler.',
                        'How far south the ice would reach is open. Our picture shows only one possibility.',
                    ],
                },
            ],
            glueck: 'Luckily, the tilt changes only a little and very slowly, in a rhythm of about 41000 years. Next summer will surely come.',
        },
    },
};
