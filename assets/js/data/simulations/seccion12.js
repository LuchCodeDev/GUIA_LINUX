/* Simulaciones de terminal — Sección 12.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion12', {
        "s12-printenv": {
            cmd: "printenv HOME",
            out: [
                "/home/ruben",
            ],
        },
        "s12-path": {
            cmd: "echo $PATH",
            out: [
                "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games",
            ],
        },
        "s12-export": {
            cmd: "export EDITOR=nano",
            out: [
                "<span class=\"t-muted\"># Ahora git, crontab y otros usarán nano.</span>",
            ],
        },
        "s12-bashrc": {
            cmd: "source ~/.bashrc && echo $EDITOR",
            out: [
                "nano",
            ],
        },
        "s12-zsh": {
            cmd: "echo $SHELL",
            out: [
                "/bin/bash",
            ],
        },
    });

})(window.LinuxGuide);
