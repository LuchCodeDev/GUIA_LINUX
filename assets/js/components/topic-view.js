/**
 * components/topic-view.js — muestra UN tema (card) a la vez.
 * El índice lateral, los botones ‹ › y el paginador inferior cambian de tema sin
 * hacer scroll por toda la sección. El tema activo vive en el hash de la URL
 * (seccion7.html#pipes), por lo que se puede compartir y funciona el botón "atrás".
 * Al final del último tema, "Siguiente" pasa a la sección siguiente.
 */
(function (LG) {
    'use strict';

    const h = LG.h;

    LG.components.TopicView = {
        mount(ctx) {
            if (!ctx || !ctx.toc || !ctx.toc.items.length) return;
            const { main, toc, current, prev, next } = ctx;
            const secHref = ctx.hrefFor || ((s) => s.href);
            const ids = toc.items.map((i) => i.id);
            const cards = ids.map((id) => document.getElementById(id));
            const links = [...toc.group.querySelectorAll('[data-toc-link]')];
            const lead = main.querySelector('[data-hero-lead]');
            const total = String(ids.length).padStart(2, '0');

            const prevBtn = h('a', { class: 'iconbtn', 'aria-label': 'Tema anterior', title: 'Tema anterior (←)' }, h('i', { class: 'fas fa-chevron-left', 'aria-hidden': 'true' }));
            const nextBtn = h('a', { class: 'iconbtn', 'aria-label': 'Tema siguiente', title: 'Tema siguiente (→)' }, h('i', { class: 'fas fa-chevron-right', 'aria-hidden': 'true' }));
            const path = h('span', { class: 'topicbar__path' });
            const count = h('span', { class: 'topicbar__count' });
            const bar = h('div', { class: 'topicbar' }, path, h('span', { class: 'topicbar__end' }, count, prevBtn, nextBtn));
            const pager = h('nav', { class: 'pager', 'aria-label': 'Navegación entre temas' });

            const hero = main.querySelector('.page-hero');
            (hero || main).after(bar);
            main.append(pager);

            const topicTitle = (i) => toc.items[i].text.replace(/^\d+\.\s*/, '');

            function target(i, dir) {
                const j = i + dir;
                if (j >= 0 && j < ids.length) return { href: '#' + ids[j], dir: dir < 0 ? '← Tema anterior' : 'Tema siguiente →', name: topicTitle(j) };
                const sec = dir < 0 ? prev : next;
                if (!sec) return null;
                return { href: LG.url(secHref(sec)), dir: dir < 0 ? '← Sección anterior' : 'Siguiente sección →', name: 'Sección ' + sec.number + ' — ' + sec.title };
            }

            function paintNav(btn, t) {
                if (t) { btn.setAttribute('href', t.href); btn.removeAttribute('aria-disabled'); }
                else { btn.removeAttribute('href'); btn.setAttribute('aria-disabled', 'true'); }
            }

            function show(i) {
                cards.forEach((c, k) => { if (c) c.hidden = k !== i; });
                links.forEach((a, k) => {
                    a.classList.toggle('is-active', k === i);
                    if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
                });
                path.replaceChildren((ctx.mode === 'ejercicios' ? '~/ejercicios/seccion' : '~/seccion') + (current ? current.number : '') + '/', h('b', {}, ids[i]));
                count.textContent = String(i + 1).padStart(2, '0') + ' / ' + total;
                if (lead) lead.hidden = i !== 0;

                const p = target(i, -1);
                const n = target(i, 1);
                paintNav(prevBtn, p);
                paintNav(nextBtn, n);
                pager.replaceChildren(
                    p ? h('a', { class: 'pager__link pager__link--prev', href: p.href }, h('span', { class: 'pager__dir' }, p.dir), h('span', { class: 'pager__name' }, p.name)) : null,
                    n ? h('a', { class: 'pager__link pager__link--next', href: n.href }, h('span', { class: 'pager__dir' }, n.dir), h('span', { class: 'pager__name' }, n.name)) : null);
            }

            function fromHash(scroll) {
                const i = ids.indexOf(decodeURIComponent(location.hash.slice(1)));
                show(i < 0 ? 0 : i);
                if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
            }

            window.addEventListener('hashchange', () => fromHash(true));
            document.addEventListener('keydown', (e) => {
                if (e.altKey || e.ctrlKey || e.metaKey || /^(input|textarea|select)$/i.test(e.target.tagName)) return;
                const i = Math.max(0, ids.indexOf(decodeURIComponent(location.hash.slice(1))));
                const t = e.key === 'ArrowLeft' ? target(i, -1) : e.key === 'ArrowRight' ? target(i, 1) : null;
                if (t) location.href = t.href;
            });

            fromHash(false);
            if (location.hash) {
                // El navegador salta al ancla al terminar de cargar: lo corregimos para ver la ventana desde arriba.
                const top = () => window.scrollTo({ top: 0, behavior: 'instant' });
                top();
                if (document.readyState !== 'complete') window.addEventListener('load', () => setTimeout(top, 0), { once: true });
                else setTimeout(top, 0);
            }
        },
    };
})(window.LinuxGuide);
