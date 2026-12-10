/**
 * components/search.js — Buscador de comandos y temas (paleta tipo "Ctrl + K").
 *
 * Datos: LG.searchIndex (data/search-index.js, generado desde las páginas de teoría).
 * Abrir: botón "Buscar" de la barra superior, Ctrl/Cmd + K o la tecla "/".
 * Teclado: ↑ ↓ para moverse, Enter para abrir el tema, Esc para cerrar.
 * Búsqueda sin distinguir mayúsculas ni tildes; prioriza coincidencias en el nombre del comando.
 */
(function (LG) {
    'use strict';

    const h = LG.h;
    const MAX = 30;

    /** minúsculas y sin tildes, carácter a carácter (conserva las posiciones para resaltar). */
    const normChar = (c) => c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().charAt(0) || c;
    const norm = (s) => Array.from(s || '', normChar).join('');

    /** ¿Aparece q al inicio de alguna palabra de s? (evita que "tar" coincida con "ejecutar"). */
    const wordHits = (s, q) => {
        let n = 0;
        for (let i = s.indexOf(q); i !== -1; i = s.indexOf(q, i + 1)) {
            if (i === 0 || !/[a-z0-9]/.test(s.charAt(i - 1))) n += 1;
        }
        return n;
    };
    const atWord = (s, q) => wordHits(s, q) > 0;

    function score(e, q, tokens) {
        const l = e._l, all = e._all;
        let s = 0;
        if (l === q) s += 1000;
        else if (l.startsWith(q)) s += 600;
        else if (atWord(l, q)) s += 400;
        else if (l.includes(q)) s += 40;
        if (e.k === 'tema') s += atWord(e._tt, q) ? 300 : 0;
        const kwHits = wordHits(e._kw, q);
        if (kwHits) s += 150 + Math.min(kwHits, 10) * 15; // temas que lo usan mucho, primero
        if (!s) {
            if (!tokens.every((tk) => atWord(all, tk))) return 0;
            s += 100 + tokens.filter((tk) => atWord(l, tk)).length * 50;
        }
        if (e.k === 'comando') s += 20; // a igualdad, primero los comandos
        return s;
    }

    /** Devuelve fragmentos [texto, resaltado?] marcando la primera aparición de q. */
    function highlight(text, q) {
        if (!q) return [text];
        const i = norm(text).indexOf(q);
        if (i < 0) return [text];
        const chars = Array.from(text);
        return [chars.slice(0, i).join(''), h('mark', {}, chars.slice(i, i + q.length).join('')), chars.slice(i + q.length).join('')];
    }

    const Search = {
        el: null,
        items: [],
        active: 0,

        index() {
            if (this._index) return this._index;
            const sections = Object.fromEntries((LG.config.sections || []).map((s) => [s.number, s]));
            this._index = (LG.searchIndex || []).map((e) => Object.assign({}, e, {
                sec: sections[e.s],
                _l: norm(e.l), _tt: norm(e.tt), _kw: norm(e.kw || ''),
                _all: norm([e.l, e.d, e.tt, e.kw || ''].join(' ')),
            }));
            return this._index;
        },

        query(raw) {
            const q = norm(raw.trim());
            if (!q) return [];
            const tokens = q.split(/\s+/);
            const seen = new Set();
            return this.index()
                .map((e) => ({ e, s: score(e, q, tokens) }))
                .filter((r) => r.s > 0)
                .sort((a, b) => b.s - a.s || a.e.s - b.e.s)
                .filter((r) => { const k = r.e.s + '|' + r.e.id + '|' + r.e._l; if (seen.has(k)) return false; seen.add(k); return true; })
                .slice(0, MAX)
                .map((r) => r.e);
        },

        href(e) { return LG.url('secciones/seccion' + e.s + '.html#' + e.id); },

        build() {
            this.input = h('input', {
                class: 'palette__input', type: 'search', autocomplete: 'off', spellcheck: 'false',
                placeholder: 'Busca un comando o tema: chmod, tar, grep -E, ssh…', 'aria-label': 'Buscar en la guía',
                role: 'combobox', 'aria-controls': 'palette-list', 'aria-expanded': 'true',
            });
            this.list = h('ul', { class: 'palette__list', id: 'palette-list', role: 'listbox' });
            this.el = h('div', { class: 'palette', hidden: true, role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Buscador' },
                h('div', { class: 'palette__backdrop', 'data-close': '' }),
                h('div', { class: 'palette__panel' },
                    h('div', { class: 'palette__head' },
                        h('i', { class: 'fas fa-magnifying-glass', 'aria-hidden': 'true' }),
                        this.input,
                        h('kbd', { class: 'palette__kbd', 'data-close': '', title: 'Cerrar' }, 'Esc')),
                    this.list,
                    h('div', { class: 'palette__foot' },
                        h('span', {}, h('kbd', {}, '↑'), h('kbd', {}, '↓'), ' navegar'),
                        h('span', {}, h('kbd', {}, 'Enter'), ' abrir'),
                        h('span', {}, h('kbd', {}, 'Esc'), ' cerrar'))));
            document.body.append(this.el);

            this.input.addEventListener('input', () => this.render());
            this.input.addEventListener('keydown', (ev) => this.onKey(ev));
            this.el.addEventListener('click', (ev) => { if (ev.target.closest('[data-close]')) this.close(); });
        },

        render() {
            const raw = this.input.value;
            const q = norm(raw.trim());
            this.items = q ? this.query(raw) : [];
            this.active = 0;
            if (!q) { this.list.replaceChildren(...this.suggestions()); return; }
            if (!this.items.length) {
                this.list.replaceChildren(h('li', { class: 'palette__empty' }, 'Sin resultados para «' + raw.trim() + '». Prueba con otro comando o una palabra del tema.'));
                return;
            }
            this.list.replaceChildren(...this.items.map((e, i) => this.row(e, i, q)));
            this.paintActive();
        },

        suggestions() {
            // Sin texto: accesos directos a cada sección.
            this.items = (LG.config.sections || []).map((s) => ({ s: s.number, id: '', k: 'seccion', l: s.title, d: s.summary, sec: s }));
            return [h('li', { class: 'palette__group' }, 'Secciones')].concat(this.items.map((e, i) => this.row(e, i, '')));
        },

        row(e, i, q) {
            const tone = e.sec ? e.sec.tone : 'blue';
            const icon = e.k === 'comando' ? 'fa-terminal' : e.k === 'tema' ? 'fa-book-open' : 'fa-layer-group';
            const where = e.k === 'seccion' ? 'Sección ' + e.s : 'Sección ' + e.s + ' › ' + e.tt;
            const li = h('li', { class: 'palette__item', role: 'option', id: 'pal-' + i, 'data-i': String(i), 'data-tone': tone },
                h('span', { class: 'palette__num' }, String(e.s)),
                h('span', { class: 'palette__body' },
                    h('span', { class: 'palette__label' }, h('i', { class: 'fas ' + icon, 'aria-hidden': 'true' }), ' ', ...highlight(e.l, q)),
                    e.d ? h('span', { class: 'palette__desc' }, ...highlight(e.d, q)) : null,
                    h('span', { class: 'palette__where' }, where)),
                h('i', { class: 'fas fa-arrow-turn-down palette__go', 'aria-hidden': 'true' }));
            li.addEventListener('mousemove', () => { if (this.active !== i) { this.active = i; this.paintActive(false); } });
            li.addEventListener('click', () => this.go(i));
            return li;
        },

        paintActive(scroll) {
            this.list.querySelectorAll('.palette__item').forEach((li) => {
                const on = Number(li.getAttribute('data-i')) === this.active;
                li.classList.toggle('is-active', on);
                li.setAttribute('aria-selected', on ? 'true' : 'false');
                if (on) {
                    this.input.setAttribute('aria-activedescendant', li.id);
                    if (scroll !== false) li.scrollIntoView({ block: 'nearest' });
                }
            });
        },

        onKey(ev) {
            if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
                ev.preventDefault();
                if (!this.items.length) return;
                this.active = (this.active + (ev.key === 'ArrowDown' ? 1 : -1) + this.items.length) % this.items.length;
                this.paintActive();
            } else if (ev.key === 'Enter') {
                ev.preventDefault();
                this.go(this.active);
            } else if (ev.key === 'Escape') {
                this.close();
            }
        },

        go(i) {
            const e = this.items[i];
            if (!e) return;
            const url = e.k === 'seccion' ? LG.url((LG.routes ? LG.routes.theoryHref(e.sec) : e.sec.href)) : this.href(e);
            this.close();
            window.location.href = url;
        },

        open() {
            if (!this.el) this.build();
            this.lastFocus = document.activeElement;
            this.el.hidden = false;
            document.documentElement.classList.add('has-palette');
            this.input.value = '';
            this.render();
            requestAnimationFrame(() => this.input.focus());
        },

        close() {
            if (!this.el || this.el.hidden) return;
            this.el.hidden = true;
            document.documentElement.classList.remove('has-palette');
            if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus();
        },

        /** Botón para la barra superior + atajos de teclado globales. */
        button() {
            const mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
            const btn = h('button', { class: 'btn btn--ghost search-btn', type: 'button', 'aria-label': 'Buscar comandos y temas', title: 'Buscar (' + (mac ? '⌘' : 'Ctrl') + ' + K)' },
                h('i', { class: 'fas fa-magnifying-glass', 'aria-hidden': 'true' }),
                h('span', { class: 'btn__label' }, 'Buscar'),
                h('kbd', { class: 'search-btn__kbd' }, (mac ? '⌘' : 'Ctrl') + ' K'));
            btn.addEventListener('click', () => this.open());
            if (!this._keys) {
                this._keys = true;
                document.addEventListener('keydown', (ev) => {
                    const typing = /^(input|textarea|select)$/i.test(ev.target.tagName) || ev.target.isContentEditable;
                    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') { ev.preventDefault(); this.el && !this.el.hidden ? this.close() : this.open(); }
                    else if (ev.key === '/' && !typing) { ev.preventDefault(); this.open(); }
                });
            }
            return btn;
        },
    };

    LG.components.Search = Search;
})(window.LinuxGuide);
