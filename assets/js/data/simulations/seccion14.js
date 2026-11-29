/* Simulaciones de terminal — Sección 14.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion14', {
        "s14-gzip": {
            cmd: "gzip notas.txt && ls",
            out: [
                "notas.txt.gz",
            ],
        },
        "s14-bzip2": {
            cmd: "bzip2 -k notas.txt && ls",
            out: [
                "notas.txt  notas.txt.bz2",
            ],
        },
        "s14-tar-create": {
            cmd: "tar -czvf archivo.tar.gz testdir/",
            out: [
                "testdir/",
                "testdir/notas.txt",
                "testdir/datos.csv",
            ],
        },
        "s14-tar-extract": {
            cmd: "tar -tf archivo.tar.gz",
            out: [
                "testdir/",
                "testdir/notas.txt",
                "testdir/datos.csv",
            ],
        },
        "s14-zip": {
            cmd: "zip -r testdir.zip testdir/",
            out: [
                "  adding: testdir/ (stored 0%)",
                "  adding: testdir/notas.txt (deflated 41%)",
            ],
        },
    });

})(window.LinuxGuide);
