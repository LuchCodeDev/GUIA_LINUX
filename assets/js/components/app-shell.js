/**
 * components/app-shell.js — App Shell
 * Construye la estructura común de TODAS las páginas (header, menú lateral,
 * paginador y footer) a partir de la configuración. Cada HTML solo aporta su contenido:
 *
 *   <body data-page="seccion4" data-root="../">
 *     <main id="content" class="content"> …<section class="card" data-toc>… </main>
 *
 * Así, un cambio de diseño o de navegación se hace una sola vez.
 */
(function (LG) {
    'use strict';

    const h = LG.h;
    const { site } = LG.config;
    const sections = () => LG.config.sections;

    const themeLabel = (theme) => (theme === 'light'
        ? { icon: 'fa-moon', text: 'Modo oscuro' }
        : { icon: 'fa-sun', text: 'Modo claro' });

    function ThemeToggle() {
        const btn = h('button', { class: 'btn btn--ghost', type: 'button', 'aria-label': 'Cambiar tema' });
        const paint = (theme) => {
            const l = themeLabel(theme);
            btn.replaceChildren(h('i', { class: 'fas ' + l.icon, 'aria-hidden': 'true' }), h('span', { class: 'btn__label u-upper' }, l.text));
        };
        paint(LG.services.theme.get());
        LG.services.theme.onChange(paint);
        btn.addEventListener('click', () => LG.services.theme.toggle());
        return btn;
    }

    function Header(subtitle) {
        return h('header', { class: 'app-header' },
            h('div', { class: 'app-header__inner' },
                h('a', { class: 'brand', href: LG.url('index.html'), 'aria-label': 'Ir al inicio' },
                    h('span', { class: 'brand__logo' }, h('i', { class: 'fas fa-terminal', 'aria-hidden': 'true' })),
                    h('span', { style: 'min-width:0' },
                        h('span', { class: 'brand__title u-block' }, site.brand),
                        h('span', { class: 'brand__sub u-block' }, subtitle))),
                ThemeToggle()));
    }

    function Footer() {
        return h('footer', { class: 'app-footer' }, site.brand + ' — Core Engine Interactive Labs © ' + site.year);
    }

    function ModuleLinks(currentId) {
        return h('div', { class: 'sidebar__group' },
            h('h2', { class: 'sidebar__title' }, 'Módulos'),
            h('a', { class: 'nav-link', href: LG.url('index.html') }, h('span', { class: 'nav-link__icon' }, '🏠'), 'Inicio'),
            sections().map((s) => h('a', {
                class: 'nav-link', href: LG.url(s.href), 'aria-current': s.id === currentId ? 'page' : false,
            }, h('span', { class: 'nav-link__icon' }, s.number), s.title)));
    }

    function Toc(main) {
        const items = [...main.querySelectorAll('section[data-toc][id]')].map((sec) => {
            const title = sec.querySelector('.card__title');
            return { id: sec.id, icon: sec.getAttribute('data-icon') || '', text: title ? title.textContent.trim() : sec.id };
        });
        const group = h('nav', { class: 'sidebar__group', 'aria-label': 'Índice del módulo' },
            h('h2', { class: 'sidebar__title' }, 'Índice del módulo'),
            items.map((it) => h('a', { class: 'nav-link', href: '#' + it.id, 'data-toc-link': it.id },
                it.icon ? h('span', { class: 'nav-link__icon' }, it.icon) : null, it.text)));
        return { group, items };
    }

    function Hero(section) {
        return h('div', { class: 'page-hero', style: '--tone: var(--tone-' + section.tone + ')' },
            h('span', { class: 'page-hero__kicker' }, 'Sección ' + section.number),
            h('h1', { class: 'page-hero__title' }, section.title),
            h('p', { class: 'page-hero__lead' }, section.summary));
    }

    function Pager(index) {
        const list = sections();
        const link = (s, dir, mod) => h('a', { class: 'pager__link ' + mod, href: LG.url(s.href) },
            h('span', { class: 'pager__dir' }, dir),
            h('span', { class: 'pager__name' }, 'Sección ' + s.number + ' — ' + s.title));
        const prev = list[index - 1];
        const next = list[index + 1];
        return h('nav', { class: 'pager', 'aria-label': 'Navegación entre secciones' },
            prev ? link(prev, '← Anterior', '') : null,
            next ? link(next, 'Siguiente →', 'pager__link--next') : null);
    }

    function Hub() {
        return h('div', { class: 'hub' },
            h('div', { class: 'hub__logo' }, h('i', { class: 'fas fa-terminal', 'aria-hidden': 'true' })),
            h('h1', { class: 'hub__title' }, site.name.toUpperCase()),
            h('p', { class: 'hub__tagline' }, site.tagline),
            h('div', { class: 'hub__list' }, sections().map((s) =>
                h('a', { class: 'nav-card', href: LG.url(s.href), 'data-tone': s.tone },
                    h('span', {},
                        h('span', { class: 'nav-card__kicker' }, 'Módulo interactivo'),
                        h('span', { class: 'nav-card__title' }, 'Sección ' + s.number + ': ' + s.title)),
                    h('i', { class: 'fas fa-chevron-right nav-card__chev', 'aria-hidden': 'true' })))));
    }

    const AppShell = {
        mount() {
            const main = document.getElementById('content');
            if (!main) return null;
            const page = document.body.getAttribute('data-page');
            const index = sections().findIndex((s) => s.id === page);
            const current = sections()[index];
            const isHome = page === 'home';

            main.setAttribute('tabindex', '-1');
            const progress = h('div', { class: 'scroll-progress', 'aria-hidden': 'true' });
            let layout;
            let toc = null;

            if (isHome) {
                main.replaceChildren(Hub());
                layout = h('div', { class: 'layout layout--single' }, main);
            } else {
                toc = Toc(main);
                main.prepend(Hero(current || { number: '', title: document.title, summary: '', tone: 'blue' }));
                if (current) main.append(Pager(index));
                const panel = h('details', { class: 'sidebar__panel', open: true },
                    h('summary', { class: 'sidebar__toggle' }, h('i', { class: 'fas fa-list', 'aria-hidden': 'true' }), ' Menú del módulo'),
                    toc.group, ModuleLinks(page));
                // En escritorio el menú siempre está abierto; en móvil arranca plegado.
                const desktop = window.matchMedia('(min-width: 1024px)');
                const sync = () => { if (desktop.matches) panel.open = true; };
                panel.open = desktop.matches;
                desktop.addEventListener('change', sync);
                layout = h('div', { class: 'layout' }, h('aside', { class: 'sidebar' }, panel), main);
            }

            const shell = h('div', { class: 'shell' },
                h('a', { class: 'skip-link', href: '#content' }, 'Saltar al contenido'),
                progress,
                Header(isHome ? site.tagline : '// Secc. ' + (current ? current.number + ': ' + current.title : '')),
                layout,
                Footer());
            document.body.prepend(shell);

            window.addEventListener('scroll', () => {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
            }, { passive: true });

            return { main, toc };
        },
    };

    LG.components.AppShell = AppShell;
})(window.LinuxGuide);
