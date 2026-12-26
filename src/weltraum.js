import * as THREE from 'three';
import bildTag from './bilder/erde-tag.jpg';
import bildNacht from './bilder/erde-nacht.jpg';
import bildWolken from './bilder/wolken.jpg';
import bildMond from './bilder/mond.jpg';
import { baueSterne, RAUSCHEN } from './glsl.js';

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
    };

    const erde = new THREE.Mesh(new THREE.SphereGeometry(1, 160, 100), new THREE.ShaderMaterial({
        uniforms: u, vertexShader: KUGEL,
        fragmentShader: `
            uniform sampler2D uTag, uNacht, uWolken; uniform vec3 uSonnenOrt, uLokal;
            uniform float uSonne, uSchnee, uMeereis, uWelk, uLichter, uLuft, uHellung, uZeit;
            varying vec2 vUv; varying vec3 vN, vP, vLokal; ${RAUSCHEN}
            float grau(vec2 uv) { return dot(texture2D(uTag, uv).rgb, vec3(0.3, 0.6, 0.1)); }
            void main() {
                vec3 l = normalize(vLokal), N = normalize(vN), V = normalize(cameraPosition - vP), L = normalize(uSonnenOrt - vP);
                vec3 osten = normalize(cross(vec3(0, 1, 0), l) + 1e-5), norden = cross(l, osten);
                vec2 zurSonne = vec2(dot(uLokal, osten), dot(uLokal, norden));

                vec3 boden = texture2D(uTag, vUv).rgb;
                float hell = dot(boden, vec3(0.3, 0.6, 0.1));
                float wasser = smoothstep(0.0004, 0.0022, boden.b - boden.r * 1.15) * (1.0 - smoothstep(0.08, 0.2, hell));
                // Hänge zur Sonne etwas heller: aus dem Bild geschätztes Relief
                float hang = (grau(vUv + zurSonne * vec2(0.5, 1.0) * 0.0005) - hell) * (1.0 - wasser);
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

    return {
        scene, camera, belichtung: 1,
        // Dreht Europa wieder nach vorn, wenn ein Thema beginnt.
        beginne() { erde.rotation.y = START; },
        setzePixel(p) { sterne.uniforms.uPixel.value = p; kreis.size = gerade.size = 1.7 * p; },
        zeige(z, dt, zeit, ruhig)
        {
            u.uZeit.value = zeit;
            if (!ruhig) erde.rotation.y += dt * 0.012;
            neigung.rotation.z = THREE.MathUtils.degToRad(23.4 + z.taumeln * Math.sin(zeit * (ruhig ? 0.08 : 0.32)) * 21.6);
            neigung.updateMatrixWorld(true);
            u.uLokal.value.copy(zurSonne).transformDirection(erde.matrixWorld.clone().invert());
            u.uSonne.value = z.sonne;
            u.uSchnee.value = z.schnee;
            u.uMeereis.value = z.meereis;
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
            achse.material.opacity = 0.9 * z.taumeln;
            achse.visible = z.taumeln > 0.004;
            camera.zoom = z.naehe;
            camera.updateProjectionMatrix();
        },
    };
}
