/**
 * components/app-shell.js — App Shell
 * Construye la estructura común de TODAS las páginas: barra superior con
 * "workspaces" (un número por sección), panel lateral con los temas del módulo,
 * cabecera de la ventana y footer. Cada HTML solo aporta su contenido:
 *
 *   <body data-page="seccion4" data-root="../">
 *     <main id="content" class="content"> …<section class="card" data-toc>… </main>
 *
 * La navegación entre temas (mostrar uno solo a la vez) vive en topic-view.js.
 */
(function (LG) {
    'use strict';

    const h = LG.h;
    const { site } = LG.config;
    const sections = () => LG.config.sections;

    const themeLabel = (theme) => (theme === 'light'
        ? { icon: 'fa-moon', text: 'Oscuro' }
        : { icon: 'fa-sun', text: 'Claro' });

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

    function Clock() {
        const el = h('span', { class: 'bar__clock', 'aria-hidden': 'true' });
        const tick = () => { el.textContent = new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false }); };
        tick();
        setInterval(tick, 20000);
        return el;
    }

    function Workspaces(currentId) {
        return h('nav', { class: 'workspaces', 'aria-label': 'Secciones' },
            sections().map((s) => h('a', {
                class: 'ws', href: LG.url(s.href), title: 'Sección ' + s.number + ': ' + s.title,
                'aria-current': s.id === currentId ? 'page' : false,
            }, String(s.number))));
    }

    function Header(subtitle, currentId) {
        return h('header', { class: 'app-header' },
            h('div', { class: 'app-header__inner' },
                h('a', { class: 'brand', href: LG.url('index.html'), 'aria-label': 'Ir al inicio' },
                    h('span', { class: 'brand__logo' }, h('i', { class: 'fas fa-terminal', 'aria-hidden': 'true' })),
                    h('span', { style: 'min-width:0' },
                        h('span', { class: 'brand__title u-block' }, site.brand),
                        h('span', { class: 'brand__sub u-block' }, subtitle))),
                Workspaces(currentId),
                h('div', { class: 'bar-right' }, Clock(), ThemeToggle())));
    }

    function Footer() {
        return h('footer', { class: 'app-footer' }, site.brand + ' — Core Engine Interactive Labs © ' + site.year);
    }

    function ModuleLinks(currentId) {
        return h('div', { class: 'sidebar__group sidebar__group--modules' },
            h('h2', { class: 'sidebar__title' }, 'Módulos'),
            h('a', { class: 'nav-link', href: LG.url('index.html') }, h('span', { class: 'nav-link__icon' }, '~'), 'Inicio'),
            sections().map((s) => h('a', {
                class: 'nav-link', href: LG.url(s.href), 'aria-current': s.id === currentId ? 'page' : false,
            }, h('span', { class: 'nav-link__icon' }, s.number), s.title)));
    }

    function Toc(main) {
        const items = [...main.querySelectorAll('section[data-toc][id]')].map((sec) => {
            const title = sec.querySelector('.card__title');
            return { id: sec.id, text: title ? title.textContent.trim() : sec.id };
        });
        const group = h('nav', { class: 'sidebar__group', 'aria-label': 'Temas del módulo' },
            h('h2', { class: 'sidebar__title' }, 'Temas'),
            items.map((it, i) => h('a', { class: 'nav-link', href: '#' + it.id, 'data-toc-link': it.id },
                h('span', { class: 'nav-link__icon' }, String(i + 1).padStart(2, '0')),
                it.text.replace(/^\d+\.\s*/, ''))));
        return { group, items };
    }

    function Hero(section) {
        return h('div', { class: 'page-hero', style: '--tone: var(--tone-' + section.tone + ')' },
            h('span', { class: 'page-hero__kicker' }, 'Sección ' + section.number),
            h('h1', { class: 'page-hero__title' }, section.title),
            h('p', { class: 'page-hero__lead', 'data-hero-lead': '' }, section.summary));
    }

    function Hub() {
        return h('div', { class: 'hub' },
            h('div', { class: 'hub__head' },
                h('div', { class: 'hub__logo' }, h('i', { class: 'fas fa-terminal', 'aria-hidden': 'true' })),
                h('h1', { class: 'hub__title' }, site.name.toUpperCase()),
                h('p', { class: 'hub__tagline' }, site.tagline)),
            h('div', { class: 'hub__list' }, sections().map((s) =>
                h('a', { class: 'nav-card', href: LG.url(s.href), 'data-tone': s.tone },
                    h('span', { class: 'nav-card__num' }, String(s.number)),
                    h('span', { class: 'nav-card__body' },
                        h('span', { class: 'nav-card__kicker' }, 'Módulo interactivo'),
                        h('span', { class: 'nav-card__title' }, s.title)),
                    h('i', { class: 'fas fa-chevron-right nav-card__chev', 'aria-hidden': 'true' })))));
    }

    const AppShell = {
        mount() {
            const main = document.getElementById('content');
            if (!main) return null;
            const page = document.body.getAttribute('data-page');
            const list = sections();
            const index = list.findIndex((s) => s.id === page);
            const current = list[index];
            const isHome = page === 'home';

            main.setAttribute('tabindex', '-1');
            let layout;
            let toc = null;

            if (isHome) {
                main.replaceChildren(Hub());
                layout = h('div', { class: 'layout layout--single' }, main);
            } else {
                toc = Toc(main);
                main.prepend(Hero(current || { number: '', title: document.title, summary: '', tone: 'blue' }));
                const panel = h('details', { class: 'sidebar__panel', open: true },
                    h('summary', { class: 'sidebar__toggle' }, h('i', { class: 'fas fa-list', 'aria-hidden': 'true' }), ' Menú del módulo'),
                    toc.group, ModuleLinks(page));
                // En escritorio el menú siempre está abierto; en móvil arranca plegado.
                const desktop = window.matchMedia('(min-width: 1024px)');
                panel.open = desktop.matches;
                desktop.addEventListener('change', () => { if (desktop.matches) panel.open = true; });
                layout = h('div', { class: 'layout' }, h('aside', { class: 'sidebar' }, panel), main);
            }

            const shell = h('div', { class: 'shell' },
                h('a', { class: 'skip-link', href: '#content' }, 'Saltar al contenido'),
                Header(isHome ? site.tagline : '~/seccion' + (current ? current.number : ''), page),
                layout,
                Footer());
            document.body.prepend(shell);

            return {
                main, toc, current,
                prev: list[index - 1] || null,
                next: list[index + 1] || null,
            };
        },
    };

    LG.components.AppShell = AppShell;
})(window.LinuxGuide);
