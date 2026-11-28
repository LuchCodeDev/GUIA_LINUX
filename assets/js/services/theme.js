/**
 * services/theme.js — ThemeService
 * Única responsabilidad: leer, aplicar y persistir el tema (dark | light).
 * La UI se suscribe con `onChange` y no toca el DOM del tema directamente.
 */
(function (LG) {
    'use strict';

    const KEY = 'lg:theme';
    const listeners = new Set();

    const Theme = {
        get() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; },

        set(theme) {
            const next = theme === 'light' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            LG.services.storage.set(KEY, next);
            listeners.forEach((fn) => fn(next));
        },

        toggle() { this.set(this.get() === 'dark' ? 'light' : 'dark'); },

        onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    };

    LG.services.theme = Theme;
})(window.LinuxGuide);
