/**
 * components/exercises.js — ejercicios con solución.
 *
 * - En las páginas de ejercicios (body[data-mode="ejercicios"]): guarda qué
 *   ejercicios marcaste como hechos (localStorage), pinta el progreso de cada
 *   tema y el total de la sección, y permite reiniciarlo.
 * - En las páginas de teoría: añade al final de cada tema un acceso directo a
 *   sus ejercicios (si los tiene).
 *
 * Marcado que usa (lo genera el HTML estático de ejercicios/):
 *   <section class="card" data-toc id="ej-TEMA">
 *     <div data-ex-progress></div>
 *     <li class="ex" data-ex-id="ej-TEMA-1"> … <input type="checkbox" data-ex-done> … </li>
 */
(function (LG) {
    'use strict';

    const h = LG.h;
    const store = LG.services.storage;

    function keyFor(page, id) { return 'lg-ex:' + page + ':' + id; }

    function progressBar(done, total) {
        const pct = total ? Math.round((done / total) * 100) : 0;
        return [
            h('span', { class: 'ex-progress__bar', 'aria-hidden': 'true' }, h('i', { style: 'width:' + pct + '%' })),
            h('span', { class: 'ex-progress__text' }, done + ' / ' + total + ' resueltos'),
        ];
    }

    function mountExercises(ctx) {
        const page = document.body.getAttribute('data-page');
        const main = ctx.main;
        const items = [...main.querySelectorAll('.ex[data-ex-id]')];
        if (!items.length) return;

        const totalBox = h('div', { class: 'ex-progress ex-progress--total' });
        const reset = h('button', { class: 'btn btn--ghost', type: 'button' },
            h('i', { class: 'fas fa-rotate-left', 'aria-hidden': 'true' }), h('span', { class: 'btn__label' }, 'Reiniciar progreso'));
        const summary = h('div', { class: 'ex-summary' }, totalBox, reset);
        const hero = main.querySelector('.page-hero');
        if (hero) hero.append(summary);

        function paint() {
            let done = 0;
            items.forEach((li) => { if (li.classList.contains('is-done')) done += 1; });
            totalBox.replaceChildren(h('span', { class: 'ex-progress__label' }, 'Progreso de la sección'), ...progressBar(done, items.length));
            main.querySelectorAll('section[data-toc]').forEach((sec) => {
                const box = sec.querySelector('[data-ex-progress]');
                const list = [...sec.querySelectorAll('.ex[data-ex-id]')];
                if (!box || !list.length) return;
                const d = list.filter((li) => li.classList.contains('is-done')).length;
                box.replaceChildren(...progressBar(d, list.length));
                box.classList.toggle('is-complete', d === list.length);
            });
            // Marca en el índice lateral los temas completos.
            if (ctx.toc) ctx.toc.group.querySelectorAll('[data-toc-link]').forEach((a) => {
                const sec = document.getElementById(a.getAttribute('data-toc-link'));
                const list = sec ? [...sec.querySelectorAll('.ex[data-ex-id]')] : [];
                a.classList.toggle('is-complete', list.length > 0 && list.every((li) => li.classList.contains('is-done')));
            });
        }

        items.forEach((li) => {
            const id = li.getAttribute('data-ex-id');
            const box = li.querySelector('[data-ex-done]');
            const on = store.get(keyFor(page, id), '0') === '1';
            li.classList.toggle('is-done', on);
            if (box) {
                box.checked = on;
                box.addEventListener('change', () => {
                    li.classList.toggle('is-done', box.checked);
                    store.set(keyFor(page, id), box.checked ? '1' : '0');
                    paint();
                });
            }
        });

        reset.addEventListener('click', () => {
            items.forEach((li) => {
                li.classList.remove('is-done');
                const box = li.querySelector('[data-ex-done]');
                if (box) box.checked = false;
                store.set(keyFor(page, li.getAttribute('data-ex-id')), '0');
            });
            paint();
        });

        // Botón "mostrar/ocultar todas las soluciones" de cada tema.
        main.querySelectorAll('[data-ex-toggle-all]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const sec = btn.closest('section');
                const sols = [...sec.querySelectorAll('details.ex__sol')];
                const open = !sols.every((d) => d.open);
                sols.forEach((d) => { d.open = open; });
                btn.querySelector('.btn__label').textContent = open ? 'Ocultar soluciones' : 'Ver todas las soluciones';
            });
        });

        paint();
    }

    /**
     * Cuestionarios de opción múltiple:
     *   <ol data-quiz><li class="quiz__q" data-quiz-id="q1" data-ok="2"> … <button class="quiz__opt" data-i="0">
     * Al elegir una opción se marca correcta/incorrecta, se revela la buena y su explicación.
     */
    function mountQuiz(ctx) {
        const page = document.body.getAttribute('data-page');
        const quiz = ctx.main.querySelector('[data-quiz]');
        if (!quiz) return;
        const qs = [...quiz.querySelectorAll('.quiz__q')];
        const scoreBox = ctx.main.querySelector('[data-quiz-score]');
        const key = (q) => 'lg-quiz:' + page + ':' + q.getAttribute('data-quiz-id');

        function paintQuestion(q, chosen) {
            const ok = Number(q.getAttribute('data-ok'));
            const opts = [...q.querySelectorAll('.quiz__opt')];
            const answered = chosen !== null;
            q.classList.toggle('is-answered', answered);
            q.classList.toggle('is-right', answered && chosen === ok);
            q.classList.toggle('is-wrong', answered && chosen !== ok);
            opts.forEach((b, i) => {
                b.disabled = answered;
                b.classList.toggle('is-correct', answered && i === ok);
                b.classList.toggle('is-chosen-wrong', answered && i === chosen && chosen !== ok);
            });
            const exp = q.querySelector('.quiz__exp');
            if (exp) exp.hidden = !answered || !exp.textContent.trim();
        }

        function paintScore() {
            const answered = qs.filter((q) => q.classList.contains('is-answered')).length;
            const right = qs.filter((q) => q.classList.contains('is-right')).length;
            if (scoreBox) {
                scoreBox.replaceChildren(
                    h('span', { class: 'ex-progress__label' }, 'Aciertos'),
                    ...progressBar(right, qs.length).map((el, i) => (i === 1 ? h('span', { class: 'ex-progress__text' }, right + ' / ' + qs.length + ' correctas · ' + answered + ' respondidas') : el)));
                scoreBox.classList.add('ex-progress');
                scoreBox.classList.toggle('is-complete', right === qs.length);
            }
            if (ctx.toc) {
                const link = ctx.toc.group.querySelector('[data-toc-link="' + quiz.closest('section').id + '"]');
                if (link) link.classList.toggle('is-complete', right === qs.length);
            }
        }

        qs.forEach((q) => {
            const saved = store.get(key(q), '');
            paintQuestion(q, saved === '' ? null : Number(saved));
            q.querySelectorAll('.quiz__opt').forEach((b) => b.addEventListener('click', () => {
                if (q.classList.contains('is-answered')) return;
                const i = Number(b.getAttribute('data-i'));
                store.set(key(q), String(i));
                paintQuestion(q, i);
                paintScore();
            }));
        });

        const reset = ctx.main.querySelector('[data-quiz-reset]');
        if (reset) reset.addEventListener('click', () => {
            qs.forEach((q) => { store.set(key(q), ''); paintQuestion(q, null); });
            paintScore();
        });
        paintScore();
    }

    function mountTheoryLinks(ctx) {
        if (!ctx.current || !LG.routes) return;
        const href = LG.url(LG.routes.exercisesHref(ctx.current));
        ctx.main.querySelectorAll('section[data-toc][id]').forEach((sec) => {
            if (/cheatsheet/.test(sec.id)) {
                sec.append(h('a', { class: 'practice-link', href: href + '#ej-cuestionario' },
                    h('i', { class: 'fas fa-circle-question', 'aria-hidden': 'true' }),
                    h('span', {}, 'Pon a prueba lo aprendido: cuestionario de la sección'),
                    h('i', { class: 'fas fa-arrow-right', 'aria-hidden': 'true' })));
                return;
            }
            sec.append(h('a', { class: 'practice-link', href: href + '#ej-' + sec.id },
                h('i', { class: 'fas fa-dumbbell', 'aria-hidden': 'true' }),
                h('span', {}, 'Practica este tema: ejercicios con solución'),
                h('i', { class: 'fas fa-arrow-right', 'aria-hidden': 'true' })));
        });
    }

    LG.components.Exercises = {
        mount(ctx) {
            if (!ctx || !ctx.main) return;
            if (ctx.mode === 'ejercicios') { mountExercises(ctx); mountQuiz(ctx); }
            else mountTheoryLinks(ctx);
        },
    };
})(window.LinuxGuide);
