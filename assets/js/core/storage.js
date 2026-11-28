/** core/storage.js — envoltorio seguro de localStorage (puede estar bloqueado). */
(function (LG) {
    'use strict';

    LG.services.storage = {
        get(key, fallback) {
            try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, value); } catch (e) { /* ignorar */ }
        },
    };
})(window.LinuxGuide);
