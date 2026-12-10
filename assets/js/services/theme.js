/**
 * services/theme.js — ThemeService
 * Única responsabilidad: leer, aplicar y persistir el tema (dark | light).
 * La UI se suscribe con `onChange` y no toca el DOM del tema directamente.
 *
 * Animación: si se indica un punto de origen ({x, y}), el tema nuevo se revela con
 * un círculo que crece desde ese punto y cubre la página (View Transitions API).
 * Sin soporte del navegador o con "reducir movimiento" activado, el cambio es instantáneo.
 */
(function (LG) {
    'use strict';

    const KEY = 'lg:theme';
    const DURATION = 700;
    const listeners = new Set();

    const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const Theme = {
        get() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; },

        set(theme) {
            const next = theme === 'light' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            LG.services.storage.set(KEY, next);
            listeners.forEach((fn) => fn(next));
        },

        /** Cambia de tema; `origin` = {x, y} en px de la ventana desde donde nace el círculo. */
        toggle(origin) {
            const next = this.get() === 'dark' ? 'light' : 'dark';
            if (!origin || !document.startViewTransition || reduceMotion()) { this.set(next); return; }

            const { x, y } = origin;
            // Radio necesario para cubrir la esquina más lejana de la pantalla.
            const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
            const root = document.documentElement;
            root.classList.add('is-theme-switching');

            const transition = document.startViewTransition(() => this.set(next));
            transition.ready.then(() => {
                root.animate(
                    { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
                    { duration: DURATION, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' });
            }).catch(() => {});
            transition.finished.finally(() => root.classList.remove('is-theme-switching'));
        },

        onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    };

    LG.services.theme = Theme;
})(window.LinuxGuide);
