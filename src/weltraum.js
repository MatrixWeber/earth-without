import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import bildTag from './bilder/erde-tag.jpg';
import bildNacht from './bilder/erde-nacht.jpg';
import bildWolken from './bilder/wolken.jpg';
import bildMond from './bilder/mond.jpg';
import { baueSterne, RAUSCHEN, zufall } from './glsl.js';

const SONNE = new THREE.Vector3(-3.75, 0.5, 0.1);
const MOND = new THREE.Vector3(1.75, -0.72, -0.5);
// Länge, die beim Start eines Themas vorn links im Licht liegt: Europa
const START = THREE.MathUtils.degToRad(-90 - 10 - 38);

export function ladeBild(quelle, farbig, lader)
{
    const t = new THREE.TextureLoader(lader).load(quelle);
    t.colorSpace = farbig ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return t;
}

const KUGEL = `
    varying vec2 vUv; varying vec3 vN, vP, vLokal;
    void main() {
        vUv = uv; vLokal = normalize(position);
        vN = normalize(mat3(modelMatrix) * normal);
        vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
    }`;

export function baueWeltraum(lader)
{
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
    const u = {
        uTag: { value: ladeBild(bildTag, true, lader) }, uNacht: { value: ladeBild(bildNacht, false, lader) },
        uWolken: { value: ladeBild(bildWolken, false, lader) }, uSonnenOrt: { value: SONNE }, uLokal: { value: new THREE.Vector3() },
        uSonne: { value: 1 }, uSchnee: { value: 0 }, uMeereis: { value: 0 }, uWelk: { value: 0 }, uLichter: { value: 1 },
        uLuft: { value: 1 }, uHellung: { value: 0 }, uZeit: { value: 0 },
        uPolarlicht: { value: 0 }, uLeuchten: { value: 0 }, uPolmeere: { value: 0 },
    };

    const erde = new THREE.Mesh(new THREE.SphereGeometry(1, 160, 100), new THREE.ShaderMaterial({
        uniforms: u, vertexShader: KUGEL,
        fragmentShader: `
            uniform sampler2D uTag, uNacht, uWolken; uniform vec3 uSonnenOrt, uLokal;
            uniform float uSonne, uSchnee, uMeereis, uWelk, uLichter, uLuft, uHellung, uZeit, uPolarlicht, uLeuchten, uPolmeere;
            varying vec2 vUv; varying vec3 vN, vP, vLokal; ${RAUSCHEN}
            float grau(vec2 uv) { return dot(texture2D(uTag, uv).rgb, vec3(0.3, 0.6, 0.1)); }
            void main() {
                vec3 l = normalize(vLokal), N = normalize(vN), V = normalize(cameraPosition - vP), L = normalize(uSonnenOrt - vP);
                vec3 osten = normalize(cross(vec3(0, 1, 0), l) + 1e-5), norden = cross(l, osten);
                vec2 zurSonne = vec2(dot(uLokal, osten), dot(uLokal, norden));

                vec3 boden = texture2D(uTag, vUv).rgb;
                float hell = dot(boden, vec3(0.3, 0.6, 0.1));
                float wasser = smoothstep(0.0004, 0.0022, boden.b - boden.r * 1.15) * (1.0 - smoothstep(0.08, 0.2, hell));
                if (uPolmeere > 0.002) {
                    // Wasser sammelt sich zu den Polen hin, am Äquator fällt Meeresboden trocken.
                    float b = abs(l.y) + (wolkig(l * 3.0) - 0.5) * 0.2 + (wolkig(l * 14.0) - 0.5) * 0.05;
                    float trocken = (1.0 - smoothstep(-0.02, 0.02, b - mix(-0.2, 0.4, uPolmeere))) * wasser;
                    float nass = smoothstep(-0.015, 0.015, b - mix(1.3, 0.6, uPolmeere));
                    boden = mix(boden, mix(vec3(0.11, 0.085, 0.06), vec3(0.3, 0.24, 0.16), wolkig(l * 9.0)), trocken);
                    boden = mix(boden, vec3(0.002, 0.01, 0.028), nass);
                    wasser = max(wasser - trocken, nass);
                    hell = dot(boden, vec3(0.3, 0.6, 0.1));
                }
                // Hänge zur Sonne etwas heller: aus dem Bild geschätztes Relief
                float hang = (grau(vUv + zurSonne * vec2(0.5, 1.0) * 0.0005) - hell) * (1.0 - wasser) * step(uPolmeere, 0.002);
                boden = mix(boden * 1.25, boden + vec3(0.004, 0.018, 0.045), wasser);
                boden = mix(boden, vec3(0.24, 0.16, 0.075) * (0.5 + hell * 2.0), uWelk * (1.0 - wasser) * smoothstep(0.25, 0.08, hell) * 0.75);

                float n = wolkig(l * 5.0) * 0.6 + wolkig(l * 21.0) * 0.4 - 0.5, breite = abs(l.y);
                float kante = mix(1.25, -0.4, uSchnee);
                float schnee = smoothstep(kante - 0.07, kante + 0.1, breite + n * 0.55) * (1.0 - wasser);
                kante = mix(0.985, -0.35, uMeereis);
                float eis = smoothstep(kante - 0.015, kante + 0.03, breite + n * 0.32) * wasser;
                vec2 scholle = eis > 0.0 ? schollen(vec2(atan(l.z, l.x) * cos(l.y * 1.2) * 13.0, l.y * 15.0) + n * 2.0) : vec2(1.0);
                float risse = smoothstep(0.05, 0.0, scholle.x) * (1.0 - uMeereis * 0.55);
                boden = mix(boden, vec3(0.72, 0.8, 0.88) * (0.8 + 0.3 * wolkig(l * 34.0)), schnee * 0.96);
                boden = mix(boden, mix(vec3(0.5, 0.65, 0.76) * (0.86 + 0.18 * scholle.y), vec3(0.05, 0.13, 0.2), risse), eis * 0.95);

                vec2 wuv = vUv + vec2(uZeit * 0.00035, 0.0);
                float fein = 0.75 + 0.5 * wolkig(l * 60.0 + uZeit * 0.004);
                float wolke = smoothstep(0.12, 0.95, texture2D(uWolken, wuv).r * fein) * smoothstep(0.1, 0.6, uLuft);
                float schatten = smoothstep(0.12, 0.95, texture2D(uWolken, wuv + zurSonne * vec2(0.5, 1.0) * 0.004).r * fein) * uLuft;

                float nl = dot(N, L);
                float licht = max(nl + 0.04, 0.0) / 1.04 * uSonne;
                vec3 sonnenlicht = mix(vec3(1.0, 0.42, 0.16), vec3(1.0, 0.97, 0.92), smoothstep(-0.02, 0.32, nl)) * 3.1;
                vec3 farbe = boden * sonnenlicht * licht * (1.0 - 0.55 * schatten) * (1.0 + clamp(hang * 9.0, -0.35, 0.5));

                vec3 H = normalize(L + V); float nh = max(dot(N, H), 0.0);
                float glanz = (pow(nh, 260.0) * 2.6 + pow(nh, 34.0) * 0.3) * (0.6 + 0.8 * rauschen(l * 90.0));
                farbe += vec3(1.0, 0.86, 0.62) * glanz * licht * wasser * (1.0 - eis) * (1.0 - wolke);

                farbe = mix(farbe, vec3(0.86, 0.9, 0.95) * sonnenlicht * licht * 0.95, wolke * 0.93);

                float tagseite = smoothstep(-0.12, 0.06, nl) * uSonne;
                float stadt = texture2D(uNacht, vUv).r;
                farbe += vec3(1.0, 0.62, 0.27) * (stadt * stadt * 3.4 + stadt * 0.35) * uLichter * (1.0 - tagseite) * (1.0 - 0.7 * wolke);

                float flackern = 0.45 + 0.9 * wolkig(vec3(l.xz * 9.0, uZeit * 0.22));
                float oval = exp(-pow((abs(l.y) - 0.925) / 0.022, 2.0)) * uPolarlicht;
                float fleck = smoothstep(0.52, 0.8, wolkig(l * 2.6 + vec3(0.0, uZeit * 0.05, 0.0))) * uLeuchten;
                farbe += (vec3(0.12, 1.0, 0.42) * oval * 1.5 + mix(vec3(0.12, 0.9, 0.4), vec3(0.75, 0.15, 0.5), wolkig(l * 5.0)) * fleck * 0.45) * flackern * (1.0 - tagseite);

                float vn = max(dot(N, V), 0.0);
                farbe += mix(boden, vec3(0.6, 0.66, 0.74), wolke * 0.55) * vec3(0.42, 0.56, 0.76) * (0.05 + 0.95 * pow(max(dot(N, normalize(V + vec3(-0.75, 0.55, 0.0))), 0.0), 1.5)) * uHellung * 0.85;

                float rand = pow(1.0 - vn, 3.2);
                vec3 dunst = mix(vec3(0.95, 0.33, 0.1), vec3(0.2, 0.46, 1.0), smoothstep(-0.12, 0.2, nl));
                farbe = mix(farbe, dunst * smoothstep(-0.16, 0.35, nl) * 1.25 * uSonne, rand * 0.72 * uLuft * max(uSonne, 0.0));
                gl_FragColor = vec4(farbe, 1.0);
            }`,
    }));
    const neigung = new THREE.Group();
    neigung.add(erde);
    scene.add(neigung);
    erde.rotation.y = START;

    // Leuchtender Rand: Dichte nach dem kleinsten Abstand des Sehstrahls zur Erde
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.2, 96, 64), new THREE.ShaderMaterial({
        uniforms: u, vertexShader: KUGEL, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide,
        fragmentShader: `
            uniform vec3 uSonnenOrt; uniform float uSonne, uLuft, uHellung; varying vec3 vP;
            void main() {
                vec3 d = normalize(vP - cameraPosition), nah = cameraPosition - d * dot(cameraPosition, d), L = normalize(uSonnenOrt);
                float h = length(nah) - 1.0;
                if (h < -0.012) discard;
                h = max(h, 0.0);
                float s = dot(normalize(nah), L);
                vec3 f = mix(vec3(1.0, 0.36, 0.1), vec3(0.2, 0.48, 1.0), smoothstep(-0.22, 0.16, s));
                float dichte = exp(-h * 42.0) * 1.25 + exp(-h * 15.0) * 0.16;
                float vorn = 1.0 + 2.2 * pow(max(dot(d, L), 0.0), 6.0);
                gl_FragColor = vec4(f * dichte * smoothstep(-0.38, 0.4, s) * vorn * uSonne * uLuft + vec3(0.02, 0.05, 0.075) * exp(-h * 45.0) * uLuft * (1.0 - uSonne), 1.0);
            }`,
    })));

    // Sichtbar gemachte Hülle: Ozon türkis, Treibhausgase bernsteinfarben. Sie löst sich fleckig auf.
    const huelle = new THREE.Mesh(new THREE.SphereGeometry(1.085, 96, 64), new THREE.ShaderMaterial({
        uniforms: { uOzon: { value: 0 }, uDecke: { value: 0 }, uZeit: u.uZeit }, vertexShader: KUGEL, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        fragmentShader: `uniform float uOzon, uDecke, uZeit; varying vec3 vN, vP, vLokal; ${RAUSCHEN}
            void main() {
                float rand = pow(1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vP))), 2.6), n = wolkig(normalize(vLokal) * 6.0 + uZeit * 0.04);
                vec2 da = smoothstep(vec2(n - 0.12), vec2(n + 0.12), vec2(uOzon, uDecke) * 1.3 - 0.15);
                gl_FragColor = vec4((vec3(0.16, 0.85, 0.9) * da.x + vec3(1.0, 0.5, 0.14) * da.y) * (rand * 0.95 + 0.015 + 0.06 * n), 1.0);
            }`,
    }));
    scene.add(huelle);

    const mondMaterial = new THREE.ShaderMaterial({
        uniforms: { ...u, uMond: { value: ladeBild(bildMond, true, lader) }, uDa: { value: 1 } },
        vertexShader: KUGEL, transparent: true,
        fragmentShader: `
            uniform sampler2D uMond; uniform vec3 uSonnenOrt; uniform float uSonne, uDa, uHellung;
            varying vec2 vUv; varying vec3 vN, vP, vLokal;
            float grau(vec2 uv) { return texture2D(uMond, uv).g; }
            void main() {
                vec3 l = normalize(vLokal), N = normalize(vN), L = normalize(uSonnenOrt - vP);
                vec3 osten = normalize(cross(vec3(0, 1, 0), l) + 1e-5), norden = cross(l, osten);
                float e = 0.0014, h = grau(vUv);
                N = normalize(N + ((h - grau(vUv + vec2(e, 0))) * osten + (h - grau(vUv + vec2(0, e * 2.0))) * norden) * 1.6);
                float nl = max(dot(N, L), 0.0);
                gl_FragColor = vec4(texture2D(uMond, vUv).rgb * (vec3(1.0, 0.97, 0.92) * pow(nl, 0.8) * 2.5 * uSonne + vec3(0.03, 0.045, 0.07) * (0.25 + uHellung)), uDa);
            }`,
    });
    const mond = new THREE.Mesh(new THREE.SphereGeometry(0.27, 80, 56), mondMaterial);
    mond.position.copy(MOND);
    mond.rotation.y = -Math.PI / 2 + 0.6;
    scene.add(mond);

    const sonne = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.ShaderMaterial({
        uniforms: { uSonne: u.uSonne, uZeit: u.uZeit }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform float uSonne, uZeit; varying vec2 vUv; ${RAUSCHEN}
            void main() {
                float r = length(vUv) * 4.5, w = atan(vUv.y, vUv.x);
                vec2 kreis = vec2(cos(w), sin(w));
                float strahl = 0.55 + 0.9 * wolkig(vec3(kreis * 2.2, r * 0.35 - uZeit * 0.05));
                float korn = 0.85 + 0.3 * wolkig(vec3(vUv * 60.0, uZeit * 0.15));
                vec3 f = vec3(1.0, 0.72, 0.36) * 3.0 * korn * smoothstep(0.42, 0.385, r);
                f += vec3(1.0, 0.62, 0.26) * exp(-max(r - 0.4, 0.0) * 5.0) * 0.75 * strahl;
                f += vec3(1.0, 0.45, 0.15) * exp(-max(r - 0.4, 0.0) * 1.3) * 0.06 * strahl;
                gl_FragColor = vec4(f * uSonne * smoothstep(4.5, 3.2, r), 1.0);
            }`,
    }));
    sonne.position.copy(SONNE);
    scene.add(sonne);

    const sterne = baueSterne(7000, 200, [0.35, 1, 0.5]);
    scene.add(sterne.gruppe);

    // Bahn um die Sonne und Flug geradeaus, als gepunktete Linien
    const zurSonne = SONNE.clone().normalize(), senkrecht = new THREE.Vector3(0, 0.6, 0.8);
    const flug = new THREE.Vector3().crossVectors(zurSonne, senkrecht).normalize();
    const abstand = SONNE.length();
    const punktlinie = (n, ort) => {
        const g = new THREE.BufferGeometry().setFromPoints(Array.from({ length: n }, (_, i) => ort(i)));
        const m = new THREE.PointsMaterial({ size: 2.6, sizeAttenuation: false, transparent: true, depthWrite: false });
        const p = new THREE.Points(g, m);
        scene.add(p);
        return m;
    };
    const kreis = punktlinie(300, (i) => {
        const w = (i / 300) * Math.PI * 2;
        return SONNE.clone().addScaledVector(zurSonne, -Math.cos(w) * abstand).addScaledVector(flug, Math.sin(w) * abstand);
    });
    kreis.color.set('#8fb4d8');
    const gerade = punktlinie(130, (i) => flug.clone().multiplyScalar(1.3 + i * 0.09));
    gerade.color.set('#ffc65c');

    const achse = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 3.1, 8), new THREE.MeshBasicMaterial({ color: '#ffc65c', transparent: true }));
    neigung.add(achse);

    // Sichtbar gemachte Strahlung. bahn setzt „ort“ und „da“ aus drei Zufallszahlen s und der Phase t.
    const r = zufall(21), quer = new THREE.Vector3().crossVectors(zurSonne, new THREE.Vector3(0, 1, 0)).normalize();
    const punkt = { value: 1 };
    const strom = (anzahl, farbe, groesse, tempo, bahn) => {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: anzahl * 3 }, r), 3));
        const uniforms = { uZeit: u.uZeit, uKraft: { value: 0 }, uSchutz: { value: 0 }, uPunkt: punkt, S: { value: zurSonne }, A: { value: quer }, B: { value: new THREE.Vector3().crossVectors(quer, zurSonne) } };
        const p = new THREE.Points(g, new THREE.ShaderMaterial({
            uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
            vertexShader: `uniform float uZeit, uKraft, uSchutz, uPunkt; uniform vec3 S, A, B; varying float vDa;
                void main() {
                    vec3 s = position, ort; float t = fract(s.z + uZeit * ${tempo}), da = 1.0, los = fract(s.x * 57.31), w = s.y * 6.2832;
                    ${bahn}
                    vDa = da * uKraft; gl_Position = projectionMatrix * viewMatrix * vec4(ort, 1.0); gl_PointSize = ${groesse} * uPunkt;
                }`,
            fragmentShader: `varying float vDa; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(${farbe} * vDa * smoothstep(1.0, 0.2, d), 1.0); }`,
        }));
        p.frustumCulled = false;
        scene.add(p);
        return (kraft, schutz) => { uniforms.uKraft.value = kraft; uniforms.uSchutz.value = schutz; p.visible = kraft > 0.004; };
    };
    const uv = strom(1500, 'vec3(0.8, 0.42, 1.6)', '3.6', '0.2', `
        float rad = sqrt(s.x) * 0.98, halt = los < uSchutz * 0.93 ? 1.085 : 1.0;
        ort = S * mix(3.1, sqrt(halt * halt - rad * rad), t) + (A * cos(w) + B * sin(w)) * rad;
        da = smoothstep(0.0, 0.3, t);`);
    const waerme = strom(1700, 'vec3(1.6, 0.42, 0.1)', '3.4', '0.16', `
        float y = s.x * 2.0 - 1.0; vec3 d = vec3(cos(w) * sqrt(1.0 - y * y), y, sin(w) * sqrt(1.0 - y * y));
        bool bleibt = los < uSchutz * 0.75;
        ort = d * (bleibt ? 1.0 + 0.08 * sin(t * 3.1416) : 1.0 + t * 1.3);
        da = bleibt ? 0.8 : 1.0 - t;`);
    // Um das Feld fließt der Sonnenwind wie Wasser um eine Kugel, ohne Feld trifft er die Lufthülle.
    const wind = strom(2600, 'vec3(1.5, 1.15, 0.6)', '2.6', '0.13', `
        float frei = sqrt(s.x) * 2.7, rad = frei, x = mix(3.3, -3.6, t), a = 1.75 * uSchutz;
        for (int i = 0; i < 7; i++) rad = mix(rad, frei / sqrt(max(1.0 - a * a * a / pow(x * x + rad * rad, 1.5), 0.04)), 0.6);
        ort = S * x + (A * cos(w) + B * sin(w)) * rad;
        da = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.75, t) * (rad < 1.03 && x < sqrt(1.061 - rad * rad) ? 0.0 : 1.0);`);

    const linien = [];
    for (const weite of [1.55, 2.1, 2.9]) for (let i = 0; i < 9; i++)
    {
        const rand = Math.acos(Math.sqrt(1 / weite)), w = (i / 9) * Math.PI * 2 + weite;
        const bogen = Array.from({ length: 25 }, (_, k) => {
            const b = rand * (k / 12 - 1), ab = weite * Math.cos(b) ** 2;
            return new THREE.Vector3(Math.cos(w) * Math.cos(b) * ab, Math.sin(b) * ab, Math.sin(w) * Math.cos(b) * ab);
        });
        linien.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bogen), 40, 0.0055, 5));
    }
    const feld = new THREE.Mesh(mergeGeometries(linien), new THREE.MeshBasicMaterial({ color: '#6fb1ff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    feld.rotation.z = 0.17;
    neigung.add(feld);

    const satellit = mergeGeometries([new THREE.BoxGeometry(0.022, 0.03, 0.022), new THREE.BoxGeometry(0.05, 0.002, 0.024).translate(0.04, 0, 0), new THREE.BoxGeometry(0.05, 0.002, 0.024).translate(-0.04, 0, 0)]);
    const satelliten = Array.from({ length: 7 }, () => {
        const s = new THREE.Mesh(satellit, new THREE.MeshBasicMaterial());
        scene.add(s);
        return s;
    });

    let winkel = START;
    return {
        scene, camera, belichtung: 1,
        // Dreht Europa wieder nach vorn, wenn ein Thema beginnt.
        beginne() { winkel = START; },
        setzePixel(p) { sterne.uniforms.uPixel.value = punkt.value = p; kreis.size = gerade.size = 1.7 * p; },
        zeige(z, dt, zeit, ruhig)
        {
            u.uZeit.value = zeit;
            if (!ruhig) winkel += dt * 0.012 * z.drehung;
            // Die Sonne bleibt im Bild stehen, darum dreht sich die stehende Erde im Lauf des Jahres scheinbar zurück.
            erde.rotation.y = winkel - z.jahr * Math.PI * 2;
            neigung.rotation.z = THREE.MathUtils.degToRad(23.4 * z.neigung + z.taumeln * Math.sin(zeit * (ruhig ? 0.08 : 0.32)) * 21.6);
            neigung.updateMatrixWorld(true);
            u.uLokal.value.copy(zurSonne).transformDirection(erde.matrixWorld.clone().invert());
            u.uSonne.value = z.sonne;
            // Steht die Erde still, friert nur die Nachtseite. Die ist von hier aus dunkel.
            u.uSchnee.value = Math.min(1, z.schnee * z.drehung + z.poleis);
            u.uMeereis.value = Math.min(1, z.meereis * z.drehung + z.poleis * 0.8);
            u.uPolarlicht.value = z.polarlicht;
            u.uLeuchten.value = z.leuchten;
            u.uPolmeere.value = z.polmeere;
            u.uWelk.value = z.welk;
            u.uLichter.value = z.lichter;
            u.uLuft.value = z.luft;
            u.uHellung.value = z.aufhellung * (1 - z.sonne);
            mondMaterial.uniforms.uDa.value = z.mond;
            mond.visible = z.mond > 0.004;
            sonne.quaternion.copy(camera.quaternion);
            sonne.visible = z.sonne > 0.004;
            sterne.uniforms.uHell.value = 1.5 + 0.9 * (1 - z.sonne);
            kreis.opacity = 0.34 * z.sonne * (1 - z.taumeln);
            gerade.opacity = 0.85 * z.geradeaus;
            achse.material.opacity = 0.9 * Math.max(z.taumeln, z.achse);
            achse.visible = achse.material.opacity > 0.004;
            huelle.material.uniforms.uOzon.value = z.ozon;
            huelle.material.uniforms.uDecke.value = z.decke;
            huelle.visible = z.ozon + z.decke > 0.004;
            uv(z.uv, z.ozon);
            waerme(z.waerme, z.decke);
            wind(z.wind, z.feld);
            feld.material.opacity = 0.5 * z.feld;
            feld.visible = z.feld > 0.004;
            for (const [i, s] of satelliten.entries())
            {
                s.visible = z.satelliten > 0.5;
                const w = (ruhig ? 0 : zeit * (0.16 + i * 0.013)) + i * 2.4, rad = 1.22 + (i % 3) * 0.13, kipp = i * 0.9;
                s.position.set(Math.cos(w) * rad, Math.sin(w) * Math.sin(kipp) * rad, Math.sin(w) * Math.cos(kipp) * rad);
                s.rotation.set(kipp, w, 0);
                const warnt = (1 - z.feld) * (ruhig ? 1 : 0.5 + 0.5 * Math.sin(zeit * 3 + i * 1.7));
                s.material.color.setRGB(1.1 + warnt * 1.6, 1.1 - warnt * 0.85, 1.15 - warnt);
            }
            camera.zoom = z.naehe;
            camera.updateProjectionMatrix();
        },
    };
}
