/** components/scroll-spy.js — resalta en el índice la sección visible. */
(function (LG) {
    'use strict';

    LG.components.ScrollSpy = {
        mount(toc) {
            if (!toc || !toc.items.length || !('IntersectionObserver' in window)) return;
            const links = new Map();
            toc.group.querySelectorAll('[data-toc-link]').forEach((a) => links.set(a.getAttribute('data-toc-link'), a));
            const visible = new Set();

            const paint = () => {
                const first = toc.items.find((it) => visible.has(it.id));
                links.forEach((a, id) => a.classList.toggle('is-active', !!first && first.id === id));
            };

            const io = new IntersectionObserver((entries) => {
                entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
                paint();
            }, { rootMargin: '-80px 0px -55% 0px' });

            toc.items.forEach((it) => { const el = document.getElementById(it.id); if (el) io.observe(el); });
        },
    };
})(window.LinuxGuide);
