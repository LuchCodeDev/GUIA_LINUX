/**
 * core/namespace.js
 * Crea el espacio de nombres global `LinuxGuide` (LG) al que se registran todos
 * los módulos. Se usan scripts clásicos (no ES Modules) para que el sitio también
 * funcione abriendo los .html con doble clic (file://), donde los módulos fallan por CORS.
 */
(function (global) {
    'use strict';

    const LG = (global.LinuxGuide = global.LinuxGuide || {});

    LG.services = {};   // lógica sin UI (tema, almacenamiento…)
    LG.components = {}; // piezas con UI que se montan sobre el DOM
    LG.config = {};     // datos de configuración (sitio, secciones)

    /** Ejecuta `fn` cuando el DOM está listo. */
    LG.ready = function (fn) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
        else fn();
    };

    /** Crea un elemento: h('div', {class:'x', 'data-a':1}, ...hijos). Los hijos string son texto, no HTML. */
    LG.h = function (tag, attrs, ...children) {
        const el = document.createElement(tag);
        Object.entries(attrs || {}).forEach(([k, v]) => {
            if (v === false || v == null) return;
            if (k === 'class') el.className = v;
            else el.setAttribute(k, v === true ? '' : v);
        });
        children.flat().forEach((c) => {
            if (c == null || c === false) return;
            el.append(c.nodeType ? c : document.createTextNode(String(c)));
        });
        return el;
    };

    /** Registro de simulaciones de terminal: cada archivo en data/simulations/ añade las suyas. */
    LG.simulations = {
        _items: Object.create(null),
        register(group, entries) {
            Object.keys(entries).forEach((id) => { this._items[id] = entries[id]; });
        },
        get(id) { return this._items[id]; },
    };

    /** Convierte una ruta relativa a la raíz del sitio en una ruta válida desde la página actual. */
    LG.url = function (path) {
        const root = document.body.getAttribute('data-root') || './';
        return root + path;
    };
})(window);
