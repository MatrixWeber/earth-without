import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { baueWeltraum } from './weltraum.js';
import { baueKueste } from './kueste.js';

// Zeichnet beide Blicke auf eine Leinwand: einen groß, den anderen in den Rahmen des kleinen Fensters.
export function baueBuehne(leinwand, rahmen, beiGeladen)
{
    const renderer = new THREE.WebGLRenderer({ canvas: leinwand, antialias: false, powerPreference: 'high-performance' });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    const lader = new THREE.LoadingManager(beiGeladen);
    const blicke = { weltraum: baueWeltraum(lader), kueste: baueKueste(lader) };
    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)');

    const puffer = { type: THREE.HalfFloatType, samples: 4 };
    const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, puffer));
    const zeichnen = new RenderPass(blicke.weltraum.scene, blicke.weltraum.camera);
    composer.addPass(zeichnen);
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(4, 4), 0.24, 0.55, 1.1));
    composer.addPass(new OutputPass());

    const klein = new THREE.WebGLRenderTarget(4, 4, puffer);
    const abzug = new FullScreenQuad(new THREE.ShaderMaterial({
        uniforms: { bild: { value: klein.texture }, mass: { value: new THREE.Vector2() } }, transparent: true, depthTest: false, depthWrite: false,
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
        // Runde Ecken wie beim Rahmen aus dem Stylesheet (16 px)
        fragmentShader: `uniform sampler2D bild; uniform vec2 mass; varying vec2 vUv;
            void main() {
            vec2 d = abs(vUv - 0.5) * mass - mass * 0.5 + 16.0;
            gl_FragColor = vec4(texture2D(bild, vUv).rgb, 1.0 - smoothstep(15.2, 16.0, length(max(d, 0.0))));
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            }`,
    }));

    const steuerung = new OrbitControls(blicke.weltraum.camera, leinwand);
    Object.assign(steuerung, { enableDamping: true, enablePan: false, minDistance: 2.4, maxDistance: 11, rotateSpeed: 0.6 });

    let gross = 'weltraum', dichte = Math.min(window.devicePixelRatio, 2), takt = 2, bild = 0, zeit = 0, breite = 0, hoehe = 0;
    let dauer = 0, gemessen = 0, versatz = [0, 0];

    function passeAn()
    {
        breite = window.innerWidth;
        hoehe = window.innerHeight;
        renderer.setPixelRatio(dichte);
        renderer.setSize(breite, hoehe, false);
        composer.setPixelRatio(dichte);
        composer.setSize(breite, hoehe);
        blicke[gross].setzePixel(dichte * hoehe / 950);
        const c = blicke[gross].camera;
        c.aspect = breite / hoehe;
        // Hochkant mehr Höhe zeigen, damit Pfähle und Leuchtturm nebeneinander passen.
        blicke.kueste.camera.fov = gross === 'kueste' ? 46 + 20 * THREE.MathUtils.clamp(1.25 - c.aspect, 0, 0.8) : 46;
        // Der freie Platz zwischen den Tafeln soll in der Bildmitte liegen.
        c.setViewOffset(breite, hoehe, -versatz[0], -versatz[1], breite, hoehe);
    }

    function stelleKamera()
    {
        const hochkant = window.innerWidth / window.innerHeight;
        blicke.weltraum.camera.position.set(0.1, 0.35, 5.7 * Math.max(1, 1.16 / hochkant ** 0.55));
        blicke.weltraum.camera.lookAt(0, 0, 0);
    }

    // Wird es zu langsam, leidet zuerst das kleine Fenster, dann die Auflösung.
    function pruefeTempo(dt)
    {
        if (dt > 0.25) return;
        dauer += dt;
        if (++gemessen < 70) return;
        const mittel = dauer / gemessen;
        dauer = gemessen = 0;
        if (mittel < 0.026) return;
        if (takt < 4) takt = 4;
        else if (dichte > 0.6) { dichte = Math.max(0.6, dichte * 0.82); passeAn(); }
    }

    let zieht = null;
    leinwand.addEventListener('pointerdown', (e) => { if (gross === 'kueste') zieht = [e.clientX, e.clientY]; });
    window.addEventListener('pointermove', (e) => {
        if (!zieht) return;
        const b = blicke.kueste.blick, s = 0.0022;
        b.x = THREE.MathUtils.clamp(b.x - (e.clientX - zieht[0]) * s, -0.5, 0.5);
        b.y = THREE.MathUtils.clamp(b.y + (e.clientY - zieht[1]) * s, -0.16, 0.3);
        zieht = [e.clientX, e.clientY];
    });
    for (const art of ['pointerup', 'pointercancel']) window.addEventListener(art, () => { zieht = null; });
    window.addEventListener('resize', passeAn);
    stelleKamera();
    passeAn();

    return {
        get gross() { return gross; },
        get werte() { return { dichte, takt, aufrufe: renderer.info.render.calls }; },
        zeigeGross(name)
        {
            gross = name;
            blicke[name === 'weltraum' ? 'kueste' : 'weltraum'].camera.clearViewOffset();
            steuerung.enabled = name === 'weltraum';
            bild = 0;
            passeAn();
        },
        setzeVersatz(x, y) { versatz = [x, y]; passeAn(); },
        beginne() { blicke.weltraum.beginne(); },
        zeichne(zustand, dt)
        {
            pruefeTempo(dt);
            zeit += Math.min(dt, 0.1);
            steuerung.update();
            const haupt = blicke[gross], neben = blicke[gross === 'weltraum' ? 'kueste' : 'weltraum'];
            const r = rahmen.getBoundingClientRect();

            if (r.width && bild++ % takt === 0)
            {
                const w = Math.round(r.width * dichte), h = Math.round(r.height * dichte);
                if (klein.width !== w || klein.height !== h) klein.setSize(w, h);
                neben.setzePixel(dichte * Math.max(0.4, r.height / 950));
                neben.camera.aspect = r.width / r.height;
                neben.zeige(zustand, dt * takt, zeit, ruhig.matches);
                renderer.setRenderTarget(klein);
                renderer.clear();
                renderer.render(neben.scene, neben.camera);
                renderer.setRenderTarget(null);
            }
            haupt.zeige(zustand, dt, zeit, ruhig.matches);
            Object.assign(zeichnen, { scene: haupt.scene, camera: haupt.camera });
            renderer.toneMappingExposure = haupt.belichtung;
            composer.render(dt);

            if (!r.width) return;
            renderer.toneMappingExposure = neben.belichtung;
            abzug.material.uniforms.mass.value.set(r.width, r.height);
            const unten = hoehe - r.bottom;
            renderer.setViewport(r.left, unten, r.width, r.height);
            renderer.setScissor(r.left, unten, r.width, r.height);
            renderer.setScissorTest(true);
            abzug.render(renderer);
            renderer.setScissorTest(false);
            renderer.setViewport(0, 0, breite, hoehe);
        },
    };
}
