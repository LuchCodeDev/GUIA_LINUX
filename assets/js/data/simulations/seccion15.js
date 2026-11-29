/* Simulaciones de terminal — Sección 15.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion15', {
        "s15-grep-opts": {
            cmd: "grep -in linux datos.txt",
            out: [
                "1:linux",
                "2:Linux es libre",
            ],
        },
        "s15-re-basic": {
            cmd: "grep '24$' datos.txt",
            out: [
                "ubuntu 24",
            ],
        },
        "s15-re-class": {
            cmd: "grep '[0-9]' datos.txt",
            out: [
                "ubuntu 24",
                "fedora 41",
            ],
        },
        "s15-re-alt": {
            cmd: "grep -E 'arch|fedora' datos.txt",
            out: [
                "arch",
                "fedora 41",
            ],
        },
        "s15-re-quant": {
            cmd: "grep -oE '[0-9]{2}' datos.txt",
            out: [
                "24",
                "41",
            ],
        },
    });

})(window.LinuxGuide);
