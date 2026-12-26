import * as THREE from 'three';

export const RAUSCHEN = `
    float streu(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    float streu(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
    float rauschen(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(streu(i), streu(i + vec2(1, 0)), f.x), mix(streu(i + vec2(0, 1)), streu(i + vec2(1, 1)), f.x), f.y);
    }
    float rauschen(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(streu(i), streu(i + vec3(1,0,0)), f.x), mix(streu(i + vec3(0,1,0)), streu(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(streu(i + vec3(0,0,1)), streu(i + vec3(1,0,1)), f.x), mix(streu(i + vec3(0,1,1)), streu(i + vec3(1,1,1)), f.x), f.y), f.z);
    }
    float wolkig(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * rauschen(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; } return s; }
    float wolkig(vec3 p) { return rauschen(p) * 0.53 + rauschen(p * 2.1 + 3.1) * 0.29 + rauschen(p * 4.3 + 7.7) * 0.18; }
    // Abstand zur nächsten Schollenkante (x) und Zufallswert der Scholle (y)
    vec2 schollen(vec2 p) {
        vec2 z = floor(p), wahl = vec2(0.0); float d1 = 9.0, d2 = 9.0;
        for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
            vec2 n = z + vec2(a, b);
            float d = distance(p, n + 0.15 + 0.7 * vec2(streu(n), streu(n + 71.7)));
            if (d < d1) { d2 = d1; d1 = d; wahl = n; } else d2 = min(d2, d);
        }
        return vec2(d2 - d1, streu(wahl + 5.3));
    }
`;

export function zufall(saat)
{
    let s = saat;
    return () => {
        s = (s + 0x6d2b79f5) | 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Sterne und Milchstraße um den Betrachter. band: Richtung, zu der die Milchstraße senkrecht steht.
export function baueSterne(anzahl, radius, band)
{
    const r = zufall(11);
    const achse = new THREE.Vector3(...band).normalize();
    const ort = new Float32Array(anzahl * 3), art = new Float32Array(anzahl * 4);
    const v = new THREE.Vector3(), farbe = new THREE.Color();
    for (let i = 0; i < anzahl; i++)
    {
        v.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
        if (i % 2) v.addScaledVector(achse, -v.dot(achse) * (1 - 0.18 * r())).normalize();
        v.multiplyScalar(radius).toArray(ort, i * 3);
        const hell = r() ** 7;
        farbe.setHSL(r() < 0.6 ? 0.6 : 0.09, 0.5 * r(), 0.75).toArray(art, i * 4);
        art[i * 4 + 3] = 0.2 + hell * 1.9;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(ort, 3));
    g.setAttribute('art', new THREE.BufferAttribute(art, 4));
    const uniforms = { uHell: { value: 1 }, uPixel: { value: 1 }, uAchse: { value: achse } };
    const licht = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms };
    const punkte = new THREE.Points(g, new THREE.ShaderMaterial({
        ...licht,
        vertexShader: `attribute vec4 art; uniform float uPixel; varying vec4 vArt;
            void main() { vArt = art; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = (1.6 + art.a * 1.5) * uPixel; }`,
        fragmentShader: `uniform float uHell; varying vec4 vArt;
            void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vArt.rgb * vArt.a * uHell * pow(max(1.0 - d, 0.0), 1.4), 1.0); }`,
    }));
    const milch = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), new THREE.ShaderMaterial({
        ...licht, side: THREE.BackSide,
        vertexShader: 'varying vec3 vRi; void main() { vRi = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform float uHell; uniform vec3 uAchse; varying vec3 vRi; ${RAUSCHEN}
            void main() {
                vec3 d = normalize(vRi);
                float b = abs(dot(d, uAchse) + (wolkig(d * 3.0) - 0.5) * 0.16);
                float staub = smoothstep(0.42, 0.68, wolkig(d * 7.0 + 4.0)) * smoothstep(0.16, 0.0, b);
                float s = exp(-b * b * 42.0) * (0.35 + 0.9 * wolkig(d * 5.0)) * (1.0 - 0.8 * staub);
                gl_FragColor = vec4(mix(vec3(0.42, 0.5, 0.8), vec3(0.95, 0.78, 0.62), exp(-b * 16.0)) * s * 0.085 * uHell, 1.0);
            }`,
    }));
    const gruppe = new THREE.Group();
    for (const o of [milch, punkte]) { o.frustumCulled = false; o.renderOrder = -1; gruppe.add(o); }
    return { gruppe, uniforms };
}
