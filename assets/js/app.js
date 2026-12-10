/**
 * app.js — punto de entrada. Solo orquesta: no contiene lógica de negocio.
 * Orden de carga (ver cualquier página): core → services → config → data → components → app.
 */
(function (LG) {
    'use strict';

    LG.ready(function () {
        const mounted = LG.components.AppShell.mount();
        LG.components.Terminal.mountAll(document);
        if (LG.components.Exercises) LG.components.Exercises.mount(mounted);
        if (mounted) LG.components.TopicView.mount(mounted);
    });
})(window.LinuxGuide);
