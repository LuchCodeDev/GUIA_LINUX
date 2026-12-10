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

    /** Modo de la página: 'teoria' (secciones/) o 'ejercicios' (ejercicios/). */
    const mode = () => document.body.getAttribute('data-mode') || 'teoria';
    const theoryHref = (s) => s.href;
    const exercisesHref = (s) => 'ejercicios/' + s.id + '.html';
    /** URL de una sección conservando el modo actual (teoría o ejercicios). */
    const hrefFor = (s) => (mode() === 'ejercicios' ? exercisesHref(s) : theoryHref(s));
    LG.routes = { theoryHref, exercisesHref, hrefFor, mode };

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
        btn.addEventListener('click', () => {
            // El círculo del nuevo tema nace en el centro del botón (esquina superior derecha).
            const r = btn.getBoundingClientRect();
            LG.services.theme.toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
        });
        return btn;
    }

    function SoundToggle() {
        const sound = LG.services.sound;
        if (!sound) return null;
        const btn = h('button', { class: 'btn btn--ghost btn--icon', type: 'button' });
        const paint = (on) => {
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
            btn.setAttribute('aria-label', on ? 'Silenciar el sonido del teclado' : 'Activar el sonido del teclado');
            btn.title = on ? 'Sonido del teclado: activado' : 'Sonido del teclado: desactivado';
            btn.replaceChildren(h('i', { class: 'fas ' + (on ? 'fa-volume-high' : 'fa-volume-xmark'), 'aria-hidden': 'true' }),
                h('span', { class: 'btn__label u-upper' }, on ? 'Sonido' : 'Mudo'));
        };
        paint(sound.enabled());
        sound.onChange(paint);
        btn.addEventListener('click', () => sound.toggle());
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
                class: 'ws', href: LG.url(hrefFor(s)), title: 'Sección ' + s.number + ': ' + s.title,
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
                h('div', { class: 'bar-right' }, LG.components.Search ? LG.components.Search.button() : null, Clock(), SoundToggle(), ThemeToggle())));
    }

    function Footer() {
        return h('footer', { class: 'app-footer' }, site.brand + ' — Core Engine Interactive Labs © ' + site.year);
    }

    function ModuleLinks(currentId) {
        return h('div', { class: 'sidebar__group sidebar__group--modules' },
            h('h2', { class: 'sidebar__title' }, 'Módulos'),
            h('a', { class: 'nav-link', href: LG.url('index.html') }, h('span', { class: 'nav-link__icon' }, '~'), 'Inicio'),
            sections().map((s) => h('a', {
                class: 'nav-link', href: LG.url(hrefFor(s)), 'aria-current': s.id === currentId ? 'page' : false,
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

    function ModeSwitch(section) {
        if (!section || !section.id) return null;
        const isEx = mode() === 'ejercicios';
        const tab = (label, icon, href, active) => h('a', {
            class: 'mode-switch__tab', href: LG.url(href), 'aria-current': active ? 'page' : false,
        }, h('i', { class: 'fas ' + icon, 'aria-hidden': 'true' }), label);
        return h('nav', { class: 'mode-switch', 'aria-label': 'Modo de estudio' },
            tab('Teoría', 'fa-book-open', theoryHref(section), !isEx),
            tab('Ejercicios', 'fa-dumbbell', exercisesHref(section), isEx));
    }

    function Hero(section) {
        const isEx = mode() === 'ejercicios';
        return h('div', { class: 'page-hero', style: '--tone: var(--tone-' + section.tone + ')' },
            h('div', { class: 'page-hero__row' },
                h('div', { class: 'page-hero__text' },
                    h('span', { class: 'page-hero__kicker' }, (isEx ? 'Ejercicios · ' : '') + 'Sección ' + section.number),
                    h('h1', { class: 'page-hero__title' }, section.title)),
                ModeSwitch(section)),
            h('p', { class: 'page-hero__lead', 'data-hero-lead': '' }, isEx
                ? 'Practica cada tema: intenta resolver el ejercicio en tu terminal antes de abrir la pista o la solución, y márcalo como hecho para seguir tu progreso.'
                : section.summary));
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
                    h('i', { class: 'fas fa-chevron-right nav-card__chev', 'aria-hidden': 'true' })))),
            h('div', { class: 'hub__ex' },
                h('h2', { class: 'sidebar__title' }, 'Ejercicios por sección'),
                h('div', { class: 'hub__ex-list' }, sections().map((s) =>
                    h('a', { class: 'ws ws--lg', href: LG.url(exercisesHref(s)), title: 'Ejercicios · Sección ' + s.number + ': ' + s.title },
                        h('i', { class: 'fas fa-dumbbell', 'aria-hidden': 'true' }), ' ' + s.number)))));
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
                Header(isHome ? site.tagline : (mode() === 'ejercicios' ? '~/ejercicios/seccion' : '~/seccion') + (current ? current.number : ''), page),
                layout,
                Footer());
            document.body.prepend(shell);

            return {
                main, toc, current, hrefFor, mode: mode(),
                prev: list[index - 1] || null,
                next: list[index + 1] || null,
            };
        },
    };

    LG.components.AppShell = AppShell;
})(window.LinuxGuide);
