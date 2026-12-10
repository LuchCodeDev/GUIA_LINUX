/**
 * components/terminal.js — Terminal simulada
 *
 * Uso en HTML (la UI se construye aquí, no se copia en cada página):
 *   <div class="term" data-sim="history" data-title="tty // history" data-cwd="~"></div>
 *
 * Los datos (comando + salida) viven en data/simulations/*.js y se buscan por `data-sim`.
 */
(function (LG) {
    'use strict';

    const h = LG.h;
    const TYPE_DELAY = 55; // ms por carácter (media)
    const sound = () => LG.services.sound; // opcional: si no está cargado, se escribe en silencio
    const keyDelay = (ch) => (ch === ' ' ? TYPE_DELAY + 35 : TYPE_DELAY) + Math.random() * 40 - 15; // ritmo humano
    const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    class Terminal {
        constructor(root) {
            this.root = root;
            this.id = root.getAttribute('data-sim');
            this.title = root.getAttribute('data-title') || this.id;
            this.cwd = root.getAttribute('data-cwd') || '~';
            this.data = LG.simulations.get(this.id);
            this.running = false;
            this.render();
        }

        prompt() {
            return h('span', { class: 'term__prompt' },
                h('span', { class: 'term__user' }, 'user@machine'),
                h('span', { class: 'term__sep' }, ':'),
                h('span', { class: 'term__dir' }, this.cwd),
                h('span', { class: 'term__sep' }, '#'));
        }

        render() {
            this.history = h('div', { class: 'term__history' });
            this.typing = h('span', { class: 'term__typing' });
            this.screen = h('div', { class: 'term__screen', 'aria-live': 'polite' },
                this.history,
                h('div', { class: 'term__line term__line--live' }, this.prompt(), this.typing, h('span', { class: 'term__cursor', 'aria-hidden': 'true' })));

            this.button = h('button', { class: 'btn', type: 'button' }, h('i', { class: 'fas fa-play' }), ' EXEC');
            if (!this.data) {
                this.button.disabled = true;
                this.button.title = 'Simulación no disponible';
                this.root.classList.add('term--missing');
                console.warn('[terminal] No existe la simulación "' + this.id + '"');
            } else {
                this.button.addEventListener('click', () => this.run());
            }

            this.root.replaceChildren(
                h('div', { class: 'term__bar' },
                    h('span', { class: 'term__title' }, h('i', { class: 'fas fa-terminal', 'aria-hidden': 'true' }), ' ' + this.title),
                    this.button),
                this.screen);
        }

        async run() {
            if (this.running || !this.data) return;
            this.running = true;
            this.button.disabled = true;
            this.history.replaceChildren();
            this.typing.textContent = '';

            const cmd = this.data.cmd;
            if (reduceMotion()) this.typing.textContent = cmd;
            else {
                await wait(200);
                for (const ch of cmd) {
                    this.typing.textContent += ch;
                    if (sound()) sound().type(ch);
                    await wait(keyDelay(ch));
                }
                await wait(220);
                if (sound()) sound().type('\n'); // Enter
                await wait(120);
            }

            const out = h('div', { class: 'term__out' });
            out.innerHTML = this.data.out.join('\n'); // HTML propio del repositorio (data/simulations), no entrada de usuario
            this.history.append(h('div', { class: 'term__entry' },
                h('div', { class: 'term__line' }, this.prompt(), h('span', { class: 'term__cmd' }, cmd)),
                out,
                h('hr', { class: 'term__rule' })));
            this.typing.textContent = '';
            this.screen.scrollTop = this.screen.scrollHeight;

            this.running = false;
            this.button.disabled = false;
        }

        static mountAll(scope) {
            (scope || document).querySelectorAll('.term[data-sim]').forEach((el) => new Terminal(el));
        }
    }

    LG.components.Terminal = Terminal;
})(window.LinuxGuide);
