import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import bildMond from './bilder/mond.jpg';
import { baueSterne, RAUSCHEN, zufall } from './glsl.js';
import { ladeBild } from './weltraum.js';

const BREITE = 54 * Math.PI / 180;
// Blickrichtung in Grad von Süden nach Westen. Nachts schauen wir weiter südlich, damit auch der Mond über dem Meer steht.
const BLICK_TAG = 118, BLICK_NACHT = 55;
const HUEGEL = [15.5, -36];
const HALME = 30000;
const AUGE = new THREE.Vector3(0, 5.9, 14);
const { smoothstep, lerp, clamp } = THREE.MathUtils;

// Dünen vorn, dann Strand und flaches Watt mit Prielen. Meter über mittlerem Wasserstand.
export function bodenhoehe(x, z)
{
    const duene = smoothstep(z, 0, 11);
    const seite = smoothstep(Math.abs(x + 1), 3.5, 15);
    let h = z > -12 ? lerp(0.5, 1.5, smoothstep(z, -12, 2)) : lerp(-1.25, 0.5, smoothstep(z, -125, -12));
    h += duene * (1.9 + seite * 1.5 + Math.sin(x * 0.42 + 1) * 0.32 + Math.sin(z * 0.6 + x * 0.21) * 0.26);
    const watt = smoothstep(-z, 7, 20);
    h += watt * (Math.sin(x * 0.11 + z * 0.07) * 0.14 + Math.sin(x * 0.043 - z * 0.16 + 2) * 0.13);
    const priel = Math.abs(x + 6 + Math.sin(z * 0.075) * 9 + z * 0.12);
    h -= watt * 0.75 * Math.exp(-((priel / 2.6) ** 2));
    const [hx, hz] = HUEGEL;
    h += 3.4 * smoothstep(1 - Math.hypot((x - hx) / 15, (z - hz) / 11), 0, 0.6);
    return h;
}

// Richtung am Himmel: Stundenwinkel in Grad (0 = Süden), Deklination in Grad
function richtung(stundenwinkel, deklination, blick)
{
    const w = stundenwinkel * Math.PI / 180, d = deklination * Math.PI / 180;
    const hoch = Math.sin(BREITE) * Math.sin(d) + Math.cos(BREITE) * Math.cos(d) * Math.cos(w);
    const azimut = Math.atan2(Math.sin(w), Math.cos(w) * Math.sin(BREITE) - Math.tan(d) * Math.cos(BREITE)) - blick * Math.PI / 180;
    const flach = Math.sqrt(1 - hoch * hoch);
    return new THREE.Vector3(Math.sin(azimut) * flach, hoch, -Math.cos(azimut) * flach);
}

const HIMMEL = `
    uniform vec3 uZenit, uHorizont, uSonnenRi, uSonnenFarbe, uMondRi; uniform float uMondDa, uZeit, uWolkenDa, uTag, uLuft;
    vec3 himmel(vec3 d) {
        float h = max(d.y, 0.0);
        vec3 c = mix(uHorizont, uZenit, 1.0 - exp(-h * 4.2));
        float s = max(dot(d, uSonnenRi), 0.0), m = max(dot(d, uMondRi), 0.0);
        // Ohne Luft streut nichts: Die Sonne steht als harte Scheibe im Schwarz.
        c += uSonnenFarbe * ((pow(s, 6.0) * 0.03 + pow(s, 48.0) * 0.12) * uLuft + pow(s, 700.0) * (0.1 + 0.5 * uLuft));
        return c + vec3(0.5, 0.62, 0.9) * uMondDa * (pow(m, 14.0) * 0.012 + pow(m, 160.0) * 0.045);
    }
    vec4 wolken(vec3 d) {
        if (d.y < 0.012 || uWolkenDa < 0.01) return vec4(0.0);
        vec2 p = d.xz / (d.y + 0.16) * 1.25 + uZeit * vec2(0.008, 0.003);
        float n = wolkig(p + 0.6 * rauschen(p * 0.8 + 4.0)), a = smoothstep(0.54, 0.8, n) * smoothstep(0.012, 0.14, d.y) * uWolkenDa;
        float innen = smoothstep(0.52, 0.95, n), s = max(dot(d, uSonnenRi), 0.0), m = max(dot(d, uMondRi), 0.0);
        vec3 f = uHorizont * (0.95 - 0.45 * innen) + uSonnenFarbe * (0.1 + 0.18 * pow(s, 6.0) + 0.5 * pow(s, 40.0)) * (1.0 - 0.7 * innen);
        return vec4(f + vec3(0.5, 0.62, 0.9) * uMondDa * (0.012 + 0.2 * pow(m, 40.0)) * (1.0 - 0.6 * innen), a * 0.85);
    }
`;

export function baueKueste(lader)
{
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 0.3, 5000);
    camera.position.copy(AUGE);
    const wert = (value) => ({ value });
    const u = {
        uZenit: wert(new THREE.Color()), uHorizont: wert(new THREE.Color()), uSonnenRi: wert(new THREE.Vector3()), uSonnenFarbe: wert(new THREE.Color()),
        uMondRi: wert(new THREE.Vector3()), uMondDa: wert(1), uZeit: wert(0), uWolkenDa: wert(1), uTag: wert(1), uLuft: wert(1), uLeuchten: wert(0), uSieden: wert(0),
        uPegel: wert(0), uSchnee: wert(0), uMeereis: wert(0), uWelk: wert(0), uWind: wert(1), uLampe: wert(0), uGrund: wert(new THREE.Color()), uEisLicht: wert(new THREE.Color()), uMondBild: wert(ladeBild(bildMond, true, lader)),
    };
    scene.fog = new THREE.FogExp2(0xffffff, 0.0024);

    const kuppel = new THREE.Mesh(new THREE.SphereGeometry(3000, 48, 32), new THREE.ShaderMaterial({
        uniforms: u, side: THREE.BackSide, depthWrite: false,
        vertexShader: 'varying vec3 vRi; void main() { vRi = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform sampler2D uMondBild; uniform float uLeuchten; varying vec3 vRi; ${RAUSCHEN} ${HIMMEL}
            void main() {
                vec3 d = normalize(vRi), c = himmel(d);
                c += uSonnenFarbe * 7.0 * smoothstep(0.99965, 0.99985, dot(d, uSonnenRi));
                vec3 quer = normalize(cross(vec3(0, 1, 0), uMondRi)), hoch = cross(uMondRi, quer);
                vec2 m = vec2(-dot(d, quer), dot(d, hoch)) / 0.028;
                float r = dot(m, m);
                if (r < 1.0 && dot(d, uMondRi) > 0.0) {
                    float t = sqrt(1.0 - r);
                    c += texture2D(uMondBild, vec2(0.5 + atan(m.x, t) / 6.28318, 0.5 + asin(m.y) / 3.14159)).rgb * vec3(1.0, 0.95, 0.85) * uMondDa * 1.5 * smoothstep(1.0, 0.94, r);
                }
                if (uLeuchten > 0.004) {
                    vec2 q = d.xz / (max(d.y, 0.0) + 0.3);
                    float n = wolkig(q * 1.3 + vec2(uZeit * 0.03, 0.0)), falten = 0.6 + 0.4 * sin(q.x * 9.0 + n * 14.0 + uZeit * 0.5);
                    c += mix(vec3(0.05, 0.6, 0.25), vec3(0.5, 0.08, 0.4), smoothstep(0.1, 0.55, d.y + n * 0.3)) * smoothstep(0.38, 0.75, n) * falten * smoothstep(0.0, 0.12, d.y) * uLeuchten * (1.0 - uTag) * 0.16;
                }
                vec4 w = wolken(d);
                gl_FragColor = vec4(mix(c, w.rgb, w.a), 1.0);
            }`,
    }));
    // Nach dem Boden zeichnen: Verdeckter Himmel kostet dann nichts.
    kuppel.renderOrder = 1;
    const sterne = baueSterne(5000, 2500, [0.75, 0.35, -0.35]);
    scene.add(kuppel, sterne.gruppe);

    // Boden
    const flaeche = new THREE.PlaneGeometry(190, 170, 270, 300).rotateX(-Math.PI / 2).translate(0, 0, -60);
    const p = flaeche.attributes.position;
    // Vorn dichter: dort ist der Betrachter nah am Boden.
    for (let i = 0; i < p.count; i++)
    {
        const a = (25 - p.getZ(i)) / 170, x = p.getX(i) / 95;
        const z = 25 - 170 * a ** 1.7, quer = 95 * Math.sign(x) * Math.abs(x) ** 1.5;
        p.setXYZ(i, quer, bodenhoehe(quer, z), z);
    }
    flaeche.computeVertexNormals();

    // Gemeinsame Zutat für alle festen Dinge: Schnee von oben, dazu eigene Zeichnung
    const fest = (zeichnung, relief = '', leuchten = '', optionen = {}) => {
        const m = new THREE.MeshStandardMaterial({ roughness: 0.92, ...optionen });
        m.onBeforeCompile = (s) => {
            Object.assign(s.uniforms, u);
            s.vertexShader = `varying vec3 vOrt; varying vec3 vWelt;\n${s.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
                vec4 ortW = vec4(position, 1.0);
                #ifdef USE_INSTANCING
                    ortW = instanceMatrix * ortW;
                #endif
                vWelt = (modelMatrix * ortW).xyz; vOrt = position;`);
            s.fragmentShader = `uniform float uPegel, uSchnee, uMeereis, uWelk, uLampe; varying vec3 vOrt, vWelt; ${RAUSCHEN} ${HIMMEL} float nass = 0.0, weiss = 0.0;\n${s.fragmentShader}`
                .replace('#include <color_fragment>', `vec3 grund = diffuseColor.rgb; ${zeichnung} diffuseColor.rgb = grund;`)
                .replace('#include <normal_fragment_maps>', `
                    vec3 nWelt = inverseTransformDirection(normal, viewMatrix); ${relief}
                    normal = normalize((viewMatrix * vec4(nWelt, 0.0)).xyz);
                    weiss = smoothstep(0.0, 0.45, nWelt.y) * max(weiss, smoothstep(1.0 - uSchnee * 1.25, 1.35 - uSchnee * 1.25, nWelt.y * 0.55 + wolkig(vWelt.xz * 0.9) * 0.6) * step(0.01, uSchnee));
                    weiss = max(weiss, uSchnee * 0.3 * rauschen(vWelt.xz * 3.0 + vWelt.y * 1.7));
                    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.84, 0.92), weiss * 0.95);`)
                .replace('#include <emissivemap_fragment>', `${leuchten}`);
        };
        m.customProgramCacheKey = () => zeichnung + relief + leuchten;
        return m;
    };

    const boden = new THREE.Mesh(flaeche, fest(`
        float grob = wolkig(vWelt.xz * 0.21), feinkorn = wolkig(vWelt.xz * 7.0), weit = length(vWelt - cameraPosition);
        float watt = smoothstep(1.0, 0.3, vWelt.y + (grob - 0.5) * 0.4);
        nass = max(smoothstep(uPegel + 0.42, uPegel + 0.06, vWelt.y), watt * (0.55 + 0.45 * smoothstep(0.38, 0.55, grob)));
        grund = mix(vec3(0.52, 0.42, 0.28), vec3(0.66, 0.55, 0.38), feinkorn) * (0.8 + 0.35 * grob);
        grund = mix(grund, mix(vec3(0.2, 0.165, 0.12), vec3(0.3, 0.25, 0.185), feinkorn), watt);
        float bewuchs = smoothstep(1.9, 2.9, vWelt.y + (grob - 0.5) * 4.5 + (feinkorn - 0.5) * 1.4);
        grund = mix(grund, mix(mix(vec3(0.1, 0.13, 0.045), vec3(0.21, 0.23, 0.09), feinkorn), vec3(0.25, 0.19, 0.1), uWelk), bewuchs * 0.8);
        grund *= mix(1.0, 0.5, nass);`, `
        float riffel = smoothstep(48.0, 6.0, weit) * smoothstep(2.4, 1.3, vWelt.y);
        riffel *= smoothstep(0.3, 0.62, wolkig(vWelt.xz * 0.17 + 5.0)) * 0.8;
        float ph = vWelt.z * 8.0 + wolkig(vWelt.xz * 0.45) * 26.0 + vWelt.x * 1.7;
        nWelt = normalize(nWelt + vec3(0.04, 0.0, 0.17) * cos(ph) * riffel + (vec3(feinkorn, 0.5, rauschen(vWelt.xz * 7.0 + 3.0)) - 0.5) * 0.25);
        nass *= 1.0 - 0.6 * uSchnee;`, `
        // Wasserfilm spiegelt den Himmel, in den Mulden der Riffel stärker
        vec3 blick = normalize(vWelt - cameraPosition), spiegel = normalize(mix(vec3(0, 1, 0), nWelt, 0.22));
        float f = 0.03 + 0.97 * pow(1.0 - max(dot(-blick, spiegel), 0.0), 5.0);
        vec3 zur = reflect(blick, spiegel); zur.y = abs(zur.y);
        totalEmissiveRadiance += himmel(zur) * f * nass * (1.0 - weiss) * (0.55 + 0.45 * smoothstep(0.2, -0.8, cos(ph)));`));
    boden.receiveShadow = true;
    scene.add(boden);

    // Geländehöhe als Textur, damit das Wasser seine Tiefe kennt
    const kante = 256, hoehen = new Uint16Array(kante * kante);
    for (let j = 0; j < kante; j++) for (let i = 0; i < kante; i++)
        hoehen[j * kante + i] = THREE.DataUtils.toHalfFloat(bodenhoehe((i + 0.5) / kante * 190 - 95, (j + 0.5) / kante * 170 - 145));
    const hoehenbild = new THREE.DataTexture(hoehen, kante, kante, THREE.RedFormat, THREE.HalfFloatType);
    hoehenbild.minFilter = hoehenbild.magFilter = THREE.LinearFilter;
    hoehenbild.needsUpdate = true;

    const wasser = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000).rotateX(-Math.PI / 2).translate(0, 0, -1480), new THREE.ShaderMaterial({
        uniforms: { ...u, uHoehen: wert(hoehenbild) }, transparent: true, depthWrite: false,
        vertexShader: 'varying vec3 vWelt; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vWelt = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
        fragmentShader: `uniform sampler2D uHoehen; uniform float uPegel, uMeereis, uWind, uSieden; uniform vec3 uGrund, uEisLicht; varying vec3 vWelt; ${RAUSCHEN} ${HIMMEL}
            float wellen(vec2 p, float t) {
                return sin(p.y * 0.55 + p.x * 0.12 + t * 1.1) * 0.35 + sin(p.y * 1.3 - p.x * 0.5 + t * 1.7) * 0.16
                    + (rauschen(p * vec2(0.8, 1.7) + vec2(t * 0.3, t * 0.9)) - 0.5) * 0.5 + (rauschen(p * vec2(2.6, 4.6) + vec2(-t * 0.6, t * 1.5)) - 0.5) * 0.17;
            }
            void main() {
                vec2 q = vWelt.xz; vec3 V = normalize(vWelt - cameraPosition); float weit = length(vWelt - cameraPosition);
                vec2 uv = vec2((q.x + 95.0) / 190.0, (q.y + 145.0) / 170.0);
                float innen = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
                float tiefe = mix(2.0, uPegel - texture2D(uHoehen, uv).r, innen);
                if (tiefe < 0.0) discard;
                float ruhe = 1.0 - smoothstep(0.1, 0.9, uMeereis), t = uZeit * uWind, e = 0.06 + weit * 0.004;
                float h = wellen(q, t);
                vec2 g = vec2(wellen(q + vec2(e, 0), t) - h, wellen(q + vec2(0, e), t) - h) / e;
                vec3 N = normalize(vec3(-g.x, 1.0, -g.y) * vec3(1.0, 1.0 / (0.17 * ruhe * smoothstep(0.0, 0.5, tiefe) / (1.0 + weit * 0.006) + 0.001), 1.0));
                float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(-V, N), 0.0), 5.0);
                vec3 R = reflect(V, N); R.y = abs(R.y);
                vec4 w = wolken(R);
                vec3 spiegel = mix(himmel(R), w.rgb, w.a);
                spiegel += uSonnenFarbe * 3.2 * pow(max(dot(R, uSonnenRi), 0.0), 900.0) + vec3(0.75, 0.82, 1.0) * uMondDa * 0.85 * pow(max(dot(R, uMondRi), 0.0), 700.0);
                vec3 farbe = mix(uGrund * mix(1.5, 0.75, smoothstep(0.1, 1.2, tiefe)), spiegel, fresnel);
                float saum = tiefe - 0.05 - 0.05 * sin(uZeit * 0.7 * uWind + rauschen(q * 0.35) * 7.0);
                float schaum = smoothstep(0.045, 0.0, abs(saum)) * smoothstep(0.3, 0.62, wolkig(q * 2.6 + uZeit * 0.1 * uWind));
                schaum += smoothstep(0.31, 0.5, h) * smoothstep(0.3, 0.9, tiefe) * smoothstep(0.5, 0.75, rauschen(q * 3.1)) * 0.5 * smoothstep(160.0, 20.0, weit);
                farbe = mix(farbe, uHorizont * 1.1 + uSonnenFarbe * 0.1, clamp(schaum, 0.0, 0.85) * ruhe);
                float a = max(mix(smoothstep(0.0, 0.42, tiefe) * 0.93, 1.0, smoothstep(1.2, 3.0, tiefe)), max(fresnel, schaum * 0.8));
                if (uSieden > 0.004) {
                    // Blasen platzen und entstehen laufend an neuer Stelle.
                    float takt = uZeit * 1.6 * uWind, phase = fract(takt);
                    vec2 b1 = schollen(q * 2.3 + floor(takt) * 3.7), b2 = schollen(q * 1.1 + floor(takt + 0.5) * 5.1);
                    float blasen = smoothstep(0.12, 0.45, b1.x) * step(0.42, b1.y) * sin(phase * 3.14159) + smoothstep(0.1, 0.4, b2.x) * step(0.5, b2.y) * sin(fract(takt + 0.5) * 3.14159);
                    blasen = mix(blasen, 0.55 + 0.4 * wolkig(q * 0.8 + uZeit * 0.5), smoothstep(25.0, 80.0, weit));
                    farbe = mix(farbe, vec3(0.55, 0.6, 0.62) * (uTag * 0.8 + 0.05) + uSonnenFarbe * 0.06, clamp(blasen, 0.0, 1.0) * 0.75 * uSieden);
                }

                if (uMeereis > 0.002) {
                    vec2 s = schollen(q * 0.17 + wolkig(q * 0.12) * 1.4), s2 = schollen(q * 0.62 + 9.0);
                    float decke = smoothstep(1.02 - uMeereis * 1.25, 1.12 - uMeereis * 1.25, s.y * 0.5 + wolkig(q * 0.035) * 0.62);
                    float spalt = smoothstep(0.0, 0.05 + weit * 0.0009, s.x - 0.045 * (1.0 - uMeereis));
                    // In der Ferne sind Spalten schmaler als ein Bildpunkt und würden flimmern.
                    spalt = mix(spalt, 0.93, smoothstep(50.0, 170.0, weit));
                    vec3 eis = mix(vec3(0.42, 0.58, 0.7), vec3(0.8, 0.87, 0.94), clamp(wolkig(q * 0.5) * 0.9 + s.y * 0.35 + uMeereis * 0.2 - 0.1, 0.0, 1.0));
                    eis *= 0.86 + 0.14 * smoothstep(0.0, 0.06, s2.x);
                    eis = eis * (uEisLicht + uHorizont * 0.75 + uZenit * 0.5 + uSonnenFarbe * 0.25 * max(uSonnenRi.y, 0.0)) + spiegel * 0.05;
                    farbe = mix(farbe, eis, decke * spalt); a = max(a, decke * smoothstep(0.0, 0.05, tiefe));
                }
                float fern = 1.0 - exp(-weit * weit * 0.0000012);
                gl_FragColor = vec4(mix(farbe, uHorizont, fern * 0.9 * uLuft), a);
            }`,
    }));
    wasser.renderOrder = 2;
    scene.add(wasser);

    // Pfahlreihen (Buhnen): machen den Wasserstand ablesbar
    const r = zufall(5);
    const pfaehle = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.16, 3.4, 9), fest(`
        grund = mix(vec3(0.17, 0.12, 0.08), vec3(0.32, 0.25, 0.18), wolkig(vec2(vOrt.x * 30.0 + vOrt.z * 21.0, vWelt.y * 2.2)));
        grund = mix(grund, vec3(0.055, 0.075, 0.035), smoothstep(1.1, 0.5, vWelt.y + rauschen(vWelt.xz * 5.0) * 0.4));
        grund *= mix(1.0, 0.45, smoothstep(uPegel + 0.3, uPegel + 0.05, vWelt.y));`), 84);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), eins = new THREE.Vector3(1, 1, 1), ort = new THREE.Vector3(), e = new THREE.Euler();
    for (let i = 0; i < 84; i++)
    {
        const seite = i % 2, k = i >> 1;
        ort.set(-3.4 - k * 0.2 + seite * 1.5 + (r() - 0.5) * 0.18, 0.05 + (r() - 0.5) * 0.24, -5 - k * 1.25);
        pfaehle.setMatrixAt(i, m.compose(ort, q.setFromEuler(e.set((r() - 0.5) * 0.09, r() * 6, (r() - 0.5) * 0.09)), eins));
    }
    pfaehle.castShadow = true;
    scene.add(pfaehle);

    // Leuchtturm
    const turm = new THREE.Group();
    turm.position.set(HUEGEL[0], bodenhoehe(...HUEGEL) - 0.2, HUEGEL[1]);
    const teil = (geo, y, material) => { const t = new THREE.Mesh(geo, material); t.position.y = y; t.castShadow = true; turm.add(t); return t; };
    const zylinder = (oben, unten, h, n = 28) => new THREE.CylinderGeometry(oben, unten, h, n);
    teil(zylinder(1.35, 2.1, 14.5, 40), 7.25, fest(`
        float band = step(0.5, fract((vOrt.y + 7.25) / 5.8));
        grund = mix(vec3(0.86, 0.84, 0.79), vec3(0.62, 0.045, 0.03), band);
        grund *= 0.82 + 0.25 * wolkig(vec2(atan(vOrt.x, vOrt.z) * 4.0, vOrt.y * 0.5));
        float w = atan(vOrt.x, vOrt.z) + 0.75;
        float fensterchen = step(abs(w), 0.13) * step(abs(mod(vOrt.y + 1.0, 4.2) - 2.1), 0.38);
        grund = mix(grund, vec3(0.03), fensterchen);`, '', 'totalEmissiveRadiance += vec3(1.0, 0.62, 0.25) * fensterchen * uLampe;'));
    const dunkel = fest('', '', '', { color: '#23262b', roughness: 0.6 });
    teil(zylinder(2.0, 1.75, 0.35), 14.6, dunkel);
    const gelaender = [];
    for (let i = 0; i < 16; i++) gelaender.push(new THREE.CylinderGeometry(0.03, 0.03, 1, 5).translate(Math.sin(i / 16 * 6.283) * 1.92, 0.5, Math.cos(i / 16 * 6.283) * 1.92));
    for (const y of [0.55, 1]) gelaender.push(new THREE.TorusGeometry(1.92, 0.035, 6, 36).rotateX(Math.PI / 2).translate(0, y, 0));
    teil(mergeGeometries(gelaender.map((g) => g.toNonIndexed())), 14.75, dunkel);
    const lampe = teil(zylinder(0.95, 0.95, 1.7), 15.6, new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    lampe.castShadow = false;
    for (let i = 0; i < 8; i++) teil(zylinder(0.045, 0.045, 1.8, 5), 15.65, dunkel).position.set(Math.sin(i / 8 * 6.283) * 0.98, 15.65, Math.cos(i / 8 * 6.283) * 0.98);
    teil(new THREE.ConeGeometry(1.3, 1.15, 28), 17.05, fest('', '', '', { color: '#7d1410', roughness: 0.6 }));
    teil(zylinder(0.05, 0.05, 1.1, 6), 18, dunkel);
    const strahlU = { uKraft: wert(0) };
    const strahlen = new THREE.Group();
    strahlen.position.y = 15.6;
    for (const dreh of [0, Math.PI])
    {
        const kegel = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 7, 110, 32, 1, true).translate(0, -55, 0).rotateZ(Math.PI / 2).rotateY(dreh), new THREE.ShaderMaterial({
            uniforms: strahlU, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
            vertexShader: `varying float vWeit; varying vec3 vN, vB;
                void main() { vWeit = length(position.xz) / 110.0; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vB = p.xyz; gl_Position = projectionMatrix * p; }`,
            fragmentShader: `uniform float uKraft; varying float vWeit; varying vec3 vN, vB;
                void main() { float r = abs(dot(normalize(vN), normalize(vB))); gl_FragColor = vec4(vec3(1.0, 0.86, 0.58) * uKraft * pow(r, 2.2) * pow(max(1.0 - vWeit, 0.0), 1.8) * 0.16, 1.0); }`,
        }));
        kegel.renderOrder = 3;
        strahlen.add(kegel);
    }
    turm.add(strahlen);
    scene.add(turm);

    // Strandhafer
    const halm = new THREE.PlaneGeometry(0.0125, 1, 1, 5).translate(0, 0.5, 0);
    const hp = halm.attributes.position;
    for (let i = 0; i < hp.count; i++) hp.setX(i, hp.getX(i) * (1 - hp.getY(i) ** 1.6 * 0.92));
    const gras = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.75 });
    gras.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, u);
        s.vertexShader = `uniform float uZeit, uWind, uWelk; varying float vHoch; varying float vArt;\n${s.vertexShader}`
            .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 0.75, 0.65);')
            .replace('#include <begin_vertex>', `vec3 transformed = position; vHoch = position.y; vArt = fract(instanceMatrix[3].x * 7.31);`)
            .replace('#include <project_vertex>', `
                vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0);
                vec2 wo = instanceMatrix[3].xz; float knick = vHoch * vHoch, eigen = vArt * 6.28;
                float boe = 0.5 + 0.5 * sin(wo.x * 0.35 + wo.y * 0.2 - uZeit * 1.5 * uWind);
                vec2 bieg = vec2(cos(eigen), sin(eigen)) * (0.26 + uWelk * 0.2) + vec2(0.36, 0.12) * boe * uWind + sin(uZeit * 4.0 * uWind + eigen * 3.0) * 0.035;
                mvPosition.xz += bieg * knick; mvPosition.y -= dot(bieg, bieg) * knick * 0.55;
                mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`);
        s.fragmentShader = `uniform float uWelk, uSchnee; uniform vec3 uSonnenRi, uSonnenFarbe; varying float vHoch, vArt;\n${s.fragmentShader}`
            .replace('#include <color_fragment>', `
                vec3 gruen = mix(vec3(0.085, 0.09, 0.03), mix(vec3(0.27, 0.3, 0.1), vec3(0.52, 0.44, 0.2), vArt * 0.8), vHoch);
                vec3 trocken = mix(vec3(0.12, 0.085, 0.04), vec3(0.48, 0.36, 0.17), vHoch);
                diffuseColor.rgb = mix(gruen, trocken, clamp(uWelk * 1.3 - vArt * 0.3, 0.0, 1.0));
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8, 0.86, 0.94), clamp(uSchnee * 1.5 - 0.25 + vHoch * 0.35, 0.0, 0.92) * step(0.02, uSchnee));`)
            .replace('#include <emissivemap_fragment>', `
                float gegen = pow(max(dot(normalize(-vViewPosition), normalize((viewMatrix * vec4(uSonnenRi, 0.0)).xyz)), 0.0), 5.0);
                totalEmissiveRadiance += diffuseColor.rgb * uSonnenFarbe * gegen * vHoch * 0.5;`);
    };
    const wiese = new THREE.InstancedMesh(halm, gras, HALME);
    for (let i = 0, bx = 0, bz = 0; i < HALME; i++)
    {
        // Büschel, in der Mitte bleibt der Blick aufs Watt frei
        if (i % 34 === 0) do { bx = (r() - 0.5) * 46; bz = 1.5 + r() * 11; } while (bodenhoehe(bx, bz) < 2 + r() * 1.1 || (Math.abs(bx) < 2 && bz > 9.5));
        const w = r() * 6.283, d = Math.sqrt(r()) * 0.42, x = bx + Math.cos(w) * d, z = bz + Math.sin(w) * d, h = 0.4 + r() * 0.72;
        wiese.setMatrixAt(i, m.compose(ort.set(x, bodenhoehe(x, z) - 0.03, z), q.setFromEuler(e.set(0, r() * 6.283, 0)), new THREE.Vector3(1 + r() * 0.6, h, 1)));
    }
    wiese.frustumCulled = false;
    wiese.receiveShadow = true;
    scene.add(wiese);

    // Möwen
    const fluegel = new THREE.BufferGeometry();
    fluegel.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.26, 0, 0, -0.2, 0.5, 0.1, 0.12, 0.5, 0.1, 0.12, 0, 0, -0.2, 1.15, 0.02, -0.2, 0, 0, 0.26, -0.5, 0.1, 0.12, 0, 0, -0.2, -0.5, 0.1, 0.12, -1.15, 0.02, -0.2, 0, 0, -0.2,
        0, 0.03, 0.5, 0.11, 0, 0, -0.11, 0, 0, 0.11, 0, 0, 0, 0.02, -0.5, -0.11, 0, 0], 3));
    fluegel.computeVertexNormals();
    const moeweU = { ...u, uDa: wert(1) };
    const moewen = new THREE.InstancedMesh(fluegel, new THREE.ShaderMaterial({
        uniforms: moeweU, side: THREE.DoubleSide, transparent: true,
        vertexShader: `uniform float uZeit; varying float vAussen; void main() { vec3 p = position; float id = float(gl_InstanceID); vAussen = abs(p.x);
            float schlag = sin(uZeit * 5.0 + id * 2.1) * smoothstep(-0.2, 0.6, sin(uZeit * 0.5 + id * 1.7)); p.y += abs(p.x) * schlag * 0.42; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0); }`,
        fragmentShader: `uniform float uDa; uniform vec3 uHorizont, uSonnenFarbe; varying float vAussen;
            void main() { gl_FragColor = vec4(mix(vec3(0.62), vec3(0.06), smoothstep(0.82, 0.95, vAussen)) * (uHorizont + uSonnenFarbe * 0.14), uDa); }`,
    }), 9);
    moewen.frustumCulled = false;
    scene.add(moewen);

    // Schneefall
    const flocken = new THREE.BufferGeometry();
    flocken.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 2600 * 3 }, () => r()), 3));
    const flockenU = { uZeit: u.uZeit, uDicht: wert(0), uPixel: wert(1) };
    const schnee = new THREE.Points(flocken, new THREE.ShaderMaterial({
        uniforms: flockenU, transparent: true, depthWrite: false,
        vertexShader: `uniform float uZeit, uDicht, uPixel; varying float vA; void main() {
            vec3 p = position; float art = fract(p.x * 91.7); p.y = fract(p.y - uZeit * (0.035 + art * 0.03)); p.x = fract(p.x + uZeit * 0.01 + sin(uZeit * 0.6 + art * 30.0) * 0.006);
            vec4 mv = viewMatrix * vec4(p.x * 34.0 - 17.0, p.y * 17.0, 11.0 - p.z * 30.0, 1.0); vA = step(art, uDicht) * smoothstep(0.6, 2.5, -mv.z);
            gl_Position = projectionMatrix * mv; gl_PointSize = min(uPixel * 46.0 / -mv.z, 9.0 * uPixel); }`,
        fragmentShader: 'varying float vA; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(0.42, 0.52, 0.64), vA * 0.8 * smoothstep(1.0, 0.1, d)); }',
    }));
    schnee.frustumCulled = false;
    schnee.renderOrder = 4;
    scene.add(schnee);

    // Dampf über dem siedenden Meer
    const dampfU = { uZeit: u.uZeit, uDa: wert(0), uPixel: flockenU.uPixel, uPegel: u.uPegel };
    const dampf = new THREE.Points(flocken, new THREE.ShaderMaterial({
        uniforms: dampfU, transparent: true, depthWrite: false,
        vertexShader: `uniform float uZeit, uDa, uPixel, uPegel; varying float vA; void main() {
            vec3 p = position; float t = fract(p.y + uZeit * (0.09 + 0.07 * fract(p.x * 31.0)));
            vec4 mv = viewMatrix * vec4(p.x * 110.0 - 55.0 + t * 1.5, uPegel + t * 4.5, -2.0 - p.z * 95.0, 1.0); vA = uDa * t * (1.0 - t) * step(fract(p.x * 91.7), 0.3);
            gl_Position = projectionMatrix * mv; gl_PointSize = min(uPixel * (1500.0 + 2600.0 * t) / -mv.z, 260.0 * uPixel); }`,
        fragmentShader: 'varying float vA; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(0.62, 0.66, 0.7), vA * 0.34 * pow(max(1.0 - d, 0.0), 1.5)); }',
    }));
    dampf.frustumCulled = false;
    dampf.renderOrder = 4;

    // Einschläge kleiner Steinchen: kurzer Blitz im Watt, jedes Mal woanders
    const blitzU = { uZeit: u.uZeit, uDa: wert(0), uPixel: flockenU.uPixel };
    const nummern = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 16 * 3 }, () => r()), 3));
    const blitze = new THREE.Points(nummern, new THREE.ShaderMaterial({
        uniforms: blitzU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `uniform float uZeit, uDa, uPixel; varying float vA; ${RAUSCHEN} void main() {
            float lauf = uZeit * 0.3 + position.x, t = fract(lauf); vec2 wo = vec2(streu(vec2(floor(lauf), position.y * 91.0)), streu(vec2(position.z * 77.0, floor(lauf))));
            vec4 mv = viewMatrix * vec4(wo.x * 70.0 - 35.0, 0.7, -6.0 - wo.y * 60.0, 1.0); vA = uDa * exp(-t * 11.0);
            gl_Position = projectionMatrix * mv; gl_PointSize = uPixel * (700.0 + 5200.0 * t) / -mv.z; }`,
        fragmentShader: 'varying float vA; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(3.0, 2.1, 1.1) * vA * pow(max(1.0 - d, 0.0), 2.0), 1.0); }',
    }));
    blitze.frustumCulled = false;
    blitze.renderOrder = 4;
    scene.add(dampf, blitze);

    // Sichtbar gemachte Strahlung: UV von der Sonne her, Wärme vom Boden nach oben
    const strahlung = (anzahl, farbton, laenge, tempo) => {
        const orte = [], enden = [];
        for (let i = 0; i < anzahl; i++)
        {
            const o = [r(), r(), r()];
            orte.push(...o, ...o);
            enden.push(0, 1);
        }
        const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(orte, 3)).setAttribute('ende', new THREE.Float32BufferAttribute(enden, 1));
        const uniforms = { uZeit: u.uZeit, uDa: wert(0), uZurueck: wert(0), uRi: wert(new THREE.Vector3(0, 1, 0)) };
        const l = new THREE.LineSegments(g, new THREE.ShaderMaterial({
            uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
            vertexShader: `attribute float ende; uniform float uZeit, uDa, uZurueck; uniform vec3 uRi; varying float vA; void main() {
                float t = fract(position.y + uZeit * ${tempo}), los = fract(position.x * 57.3);
                if (los < uZurueck * 0.45) t = 1.0 - t;
                vec3 ort = vec3(position.x * 46.0 - 23.0, 0.8, 8.0 - position.z * 34.0) + uRi * (t * 13.0 + ende * ${laenge});
                vA = uDa * sin(t * 3.14159) * mix(0.15, 1.0, ende); gl_Position = projectionMatrix * viewMatrix * vec4(ort, 1.0); }`,
            fragmentShader: `varying float vA; void main() { gl_FragColor = vec4(${farbton} * vA, 1.0); }`,
        }));
        l.frustumCulled = false;
        l.renderOrder = 4;
        scene.add(l);
        return (da, richtungZu, zurueck = 0) => {
            uniforms.uDa.value = da;
            uniforms.uZurueck.value = zurueck;
            uniforms.uRi.value.copy(richtungZu);
            l.visible = da > 0.004;
        };
    };
    const uvStrahlen = strahlung(420, 'vec3(0.75, 0.3, 1.9)', '1.3', '-0.35');
    const waermeStrahlen = strahlung(380, 'vec3(1.9, 0.45, 0.08)', '0.8', '0.12');
    const HOCH = new THREE.Vector3(0, 1, 0);

    const himmelslicht = new THREE.HemisphereLight();
    const sonnenlicht = new THREE.DirectionalLight();
    sonnenlicht.castShadow = true;
    sonnenlicht.shadow.mapSize.set(2048, 2048);
    Object.assign(sonnenlicht.shadow.camera, { left: -45, right: 55, top: 45, bottom: -45, near: 1, far: 220 });
    sonnenlicht.shadow.normalBias = 0.05;
    sonnenlicht.target.position.set(6, 0, -18);
    scene.add(himmelslicht, sonnenlicht, sonnenlicht.target);

    const farbe = (r1, g1, b1) => new THREE.Color(r1, g1, b1);
    const N_ZENIT = farbe(0.0022, 0.0042, 0.0115), N_HORIZONT = farbe(0.0075, 0.012, 0.024);
    const T_ZENIT = farbe(0.085, 0.235, 0.6), T_HORIZONT = farbe(0.52, 0.68, 0.86);
    const A_ZENIT = farbe(0.05, 0.075, 0.19), A_HORIZONT = farbe(1.0, 0.45, 0.17);
    const EIS = farbe(0.035, 0.06, 0.1);
    const blick = { x: 0, y: 0 };
    const kueste = {
        scene, camera, belichtung: 1, blick,
        setzePixel(p) { sterne.uniforms.uPixel.value = p; flockenU.uPixel.value = p; },
        zeige(z, dt, zeit, ruhig)
        {
            const wohin = lerp(BLICK_NACHT, BLICK_TAG, smoothstep(z.stunde, 5, 8) * (1 - smoothstep(z.stunde, 21, 24)));
            const S = richtung((z.stunde - 12) * 15, 20 * z.neigung, wohin), M = richtung(z.stunde * 15, -19, wohin);
            const tag = smoothstep(S.y, -0.1, 0.3) * z.sonne;
            const abend = Math.exp(-(((S.y - 0.05) / 0.16) ** 2)) * z.sonne * smoothstep(S.y, -0.15, -0.01);
            const nacht = 1 - tag, mond = z.mond * z.sonne * smoothstep(M.y, -0.03, 0.08) * nacht;
            const luft = 0.01 + 0.99 * z.luft;
            u.uLuft.value = z.luft;
            u.uLeuchten.value = z.leuchten;
            u.uSieden.value = z.sieden;
            u.uZeit.value = zeit;
            u.uTag.value = tag;
            u.uSonnenRi.value.copy(S);
            u.uMondRi.value.copy(M);
            u.uMondDa.value = mond;
            u.uSonnenFarbe.value.setRGB(1, lerp(0.96, 0.5 + 0.45 * tag, z.luft), lerp(0.9, 0.2 + 0.65 * tag * tag, z.luft)).multiplyScalar(2.6 * z.sonne * smoothstep(S.y, -0.06, 0.12));
            const misch = (ziel, n, t, a) => ziel.copy(n).multiplyScalar(1 + mond * 1.6).add(t.clone().multiplyScalar(tag * tag * (1 - abend * 0.35))).add(a.clone().multiplyScalar(abend * 0.6));
            misch(u.uZenit.value, N_ZENIT, T_ZENIT, A_ZENIT).add(EIS.clone().multiplyScalar(z.aufhellung * 0.1)).multiplyScalar(luft);
            misch(u.uHorizont.value, N_HORIZONT, T_HORIZONT, A_HORIZONT).add(EIS.clone().multiplyScalar(z.aufhellung * 0.34)).multiplyScalar(luft);
            u.uGrund.value.setRGB(0.03, 0.062, 0.06).multiplyScalar(0.04 + tag + abend * 0.4 + z.aufhellung * 0.08 + mond * 0.08);
            u.uWolkenDa.value = (0.35 + 0.65 * tag) * smoothstep(z.luft, 0.1, 0.7) * (1 - 0.6 * (1 - z.mond) * nacht) * (z.sonne * 0.7 + 0.3);
            scene.fog.color.copy(u.uHorizont.value);
            scene.fog.density = 0.0024 * z.luft;

            // Ein Gezeitenzyklus dauert im Zeitraffer 18 Sekunden, bei reduzierter Bewegung 60.
            u.uPegel.value = -0.05 + Math.sin(zeit * 2 * Math.PI / (ruhig ? 60 : 18) + 0.6) * 1.02 * z.tide + z.flut;
            // Steigt das Meer, schweben wir mit nach oben.
            camera.position.y = Math.max(AUGE.y, u.uPegel.value + 2.6);
            wasser.position.y = u.uPegel.value;
            u.uSchnee.value = z.schnee;
            u.uMeereis.value = z.meereis;
            u.uWelk.value = z.welk;
            u.uWind.value = ruhig ? 0.25 : lerp(1, 0.35, z.schnee);

            // Ohne Sonne modelliert ein schwaches Licht von links die Formen, sonst sähe man nur Schwarz.
            const ohne = z.aufhellung * (1 - z.sonne);
            u.uEisLicht.value.setRGB(0.055, 0.08, 0.115).multiplyScalar(ohne + mond * 0.75);
            himmelslicht.color.copy(u.uZenit.value).lerp(u.uHorizont.value, 0.45).add(EIS.clone().multiplyScalar(ohne * 0.22));
            himmelslicht.groundColor.copy(u.uHorizont.value).multiplyScalar(0.35);
            himmelslicht.intensity = 3.1;
            const vonMond = mond > 0.02 && tag < 0.05;
            sonnenlicht.position.copy(vonMond ? M : S).setY(Math.max(vonMond ? M.y : S.y, 0.06)).multiplyScalar(110).add(sonnenlicht.target.position);
            if (ohne > 0) sonnenlicht.position.set(-80, 42, 25);
            if (vonMond || ohne > 0) sonnenlicht.color.setRGB(0.6, 0.76, 1); else sonnenlicht.color.copy(u.uSonnenFarbe.value);
            sonnenlicht.intensity = ohne > 0 ? ohne * 0.34 : vonMond ? mond * (0.13 + 0.3 * z.schnee) : 1.7;

            const dunkelheit = clamp(1 - tag * 1.6 - abend * 0.5, 0, 1);
            strahlen.rotation.y = zeit * (ruhig ? 0.15 : 0.7);
            // Im luftleeren Raum sieht man keinen Lichtstrahl von der Seite.
            strahlU.uKraft.value = dunkelheit * z.lichter * z.luft;
            strahlen.visible = strahlU.uKraft.value > 0.01;
            lampe.material.color.setRGB(1, 0.8, 0.5).multiplyScalar(0.12 + 3.5 * dunkelheit * z.lichter);
            u.uLampe.value = dunkelheit * z.lichter * 1.2;
            sterne.uniforms.uHell.value = smoothstep(dunkelheit, 0.35, 1) * (0.55 + 0.6 * (1 - mond)) * 0.3;
            sterne.uniforms.uHell.value = Math.max(sterne.uniforms.uHell.value, (1 - z.luft) * tag * 0.5);
            sterne.gruppe.visible = sterne.uniforms.uHell.value > 0.01;

            moeweU.uDa.value = z.voegel > 0.6 ? 1 : z.voegel;
            moewen.count = Math.round(9 * z.voegel * smoothstep(tag, 0.1, 0.4));
            moewen.visible = moewen.count > 0;
            for (let i = 0; i < moewen.count; i++)
            {
                const w = zeit * (ruhig ? 0.02 : 0.11) * (1 + i * 0.07) + i * 1.9, rad = 11 + i * 2.3;
                ort.set(-4 + (i % 3) * 7 + Math.cos(w) * rad, 9 + (i % 4) * 1.7 + Math.sin(w * 1.7) * 0.8, -26 - i * 2 + Math.sin(w) * rad * 0.7);
                moewen.setMatrixAt(i, m.compose(ort, q.setFromEuler(e.set(0.25, -w, 0.55)), eins));
            }
            moewen.instanceMatrix.needsUpdate = true;
            flockenU.uDicht.value = z.schneefall;
            schnee.visible = z.schneefall > 0.01;
            dampfU.uDa.value = z.sieden * tag;
            dampf.visible = dampfU.uDa.value > 0.01;
            blitzU.uDa.value = z.einschlaege;
            blitze.visible = z.einschlaege > 0.01;
            uvStrahlen(z.uv * (1 - 0.94 * z.ozon) * smoothstep(tag, 0.05, 0.4), S);
            waermeStrahlen(z.waerme * 0.8, HOCH, z.decke);

            kueste.belichtung = lerp(5.2, 0.74, smoothstep(tag + abend * 0.45, 0, 0.75)) * lerp(1, 0.72, mond);
            const atem = ruhig ? 0 : Math.sin(zeit * 0.23) * 0.012;
            camera.rotation.set(-0.035 + blick.y, -blick.x + atem, 0, 'YXZ');
            camera.updateProjectionMatrix();
        },
    };
    return kueste;
}
