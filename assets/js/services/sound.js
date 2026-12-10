/**
 * services/sound.js — SoundService
 * Sonido de teclado "cremoso" (tipo teclado mecánico lubricado) sintetizado con
 * Web Audio API: no usa ficheros de audio. Cada pulsación combina:
 *   - un "cuerpo" grave (onda senoidal que cae de tono rápidamente) → el thock
 *   - un roce corto de ruido filtrado → el contacto de la tecla
 *   - un filtro paso bajo general → quita los agudos para que suene suave
 * Varía ligeramente el tono y volumen en cada tecla para que no suene robótico.
 * La preferencia (activado/desactivado) se guarda en localStorage.
 */
(function (LG) {
    'use strict';

    const KEY = 'lg:sound';
    const listeners = new Set();
    let ctx = null;
    let out = null;
    let noise = null;

    const rand = (a, b) => a + Math.random() * (b - a);

    function audio() {
        if (ctx) return ctx;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();

        // Cadena de salida: paso bajo (suavidad) → volumen general.
        const lowpass = ctx.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.value = 2100;
        lowpass.Q.value = 0.7; // ligera resonancia: más redondo
        out = ctx.createGain();
        out.gain.value = 0.5;
        lowpass.connect(out).connect(ctx.destination);
        out.input = lowpass;

        // Ruido blanco reutilizable (80 ms).
        noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.08), ctx.sampleRate);
        const d = noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        return ctx;
    }

    /** Una pulsación. kind: 'key' | 'space' | 'enter'. */
    function keystroke(kind) {
        const c = audio();
        if (!c) return;
        if (c.state === 'suspended') c.resume();
        const t = c.currentTime + 0.002;
        const deep = kind === 'enter' ? 0.72 : kind === 'space' ? 0.85 : 1;
        const vol = (kind === 'enter' ? 1.15 : 1) * rand(0.85, 1);

        // 1) Cuerpo grave: el "thock".
        const body = c.createOscillator();
        const bodyGain = c.createGain();
        body.type = 'sine';
        const f0 = rand(135, 160) * deep;
        body.frequency.setValueAtTime(f0, t);
        body.frequency.exponentialRampToValueAtTime(f0 * 0.6, t + 0.07);
        bodyGain.gain.setValueAtTime(0.0001, t);
        bodyGain.gain.exponentialRampToValueAtTime(0.6 * vol, t + 0.006);   // ataque suave
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'enter' ? 0.15 : 0.11));
        body.connect(bodyGain).connect(out.input);
        body.start(t);
        body.stop(t + 0.18);

        // Armónico suave (octava) que da cuerpo "cremoso".
        const harm = c.createOscillator();
        const harmGain = c.createGain();
        harm.type = 'sine';
        harm.frequency.setValueAtTime(f0 * 2, t);
        harm.frequency.exponentialRampToValueAtTime(f0 * 1.2, t + 0.05);
        harmGain.gain.setValueAtTime(0.0001, t);
        harmGain.gain.exponentialRampToValueAtTime(0.16 * vol, t + 0.006);
        harmGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
        harm.connect(harmGain).connect(out.input);
        harm.start(t);
        harm.stop(t + 0.1);

        // 2) Contacto: ruido corto filtrado en banda media-baja.
        const src = c.createBufferSource();
        src.buffer = noise;
        const band = c.createBiquadFilter();
        band.type = 'bandpass';
        band.frequency.value = rand(700, 1050) * deep;
        band.Q.value = 1.2;
        const nGain = c.createGain();
        nGain.gain.setValueAtTime(0.0001, t);
        nGain.gain.exponentialRampToValueAtTime(0.2 * vol, t + 0.003);
        nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
        src.connect(band).connect(nGain).connect(out.input);
        src.start(t, rand(0, 0.03), 0.05);

        // 3) Enter/espacio: segundo golpe suave al "soltar" la tecla (estabilizador).
        if (kind !== 'key') {
            const t2 = t + 0.045;
            const tap = c.createBufferSource();
            tap.buffer = noise;
            const lp = c.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 550;
            const g2 = c.createGain();
            g2.gain.setValueAtTime(0.0001, t2);
            g2.gain.exponentialRampToValueAtTime(0.18 * vol, t2 + 0.003);
            g2.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.05);
            tap.connect(lp).connect(g2).connect(out.input);
            tap.start(t2, rand(0, 0.02), 0.06);
        }
    }

    const Sound = {
        enabled() { return LG.services.storage.get(KEY, 'on') !== 'off'; },

        set(on) {
            LG.services.storage.set(KEY, on ? 'on' : 'off');
            listeners.forEach((fn) => fn(on));
            if (on) keystroke('key'); // pequeña muestra al activarlo
        },

        toggle() { this.set(!this.enabled()); },

        onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },

        /** Reproduce el sonido de un carácter (si el sonido está activado). */
        type(ch) {
            if (!this.enabled()) return;
            try { keystroke(ch === ' ' ? 'space' : ch === '\n' ? 'enter' : 'key'); } catch (e) { /* audio no disponible */ }
        },
    };

    LG.services.sound = Sound;
})(window.LinuxGuide);
