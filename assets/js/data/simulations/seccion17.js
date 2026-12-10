/* Simulaciones de terminal — Sección 17.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion17', {
        "s17-true-false": {
            cmd: "true; echo $?; false; echo $?",
            out: [
                "0",
                "1",
            ],
        },
        "s17-test-cmd": {
            cmd: "[ 4 -lt 10 ]; echo $?; [ 4 -gt 10 ]; echo $?",
            out: [
                "0",
                "1",
            ],
        },
        "s17-test-files": {
            cmd: "[ -d /etc ] && echo \"es directorio\"",
            out: [
                "es directorio",
            ],
        },
        "s17-dobles": {
            cmd: "[[ \"fichero1\" =~ 1$ ]]; echo $?; [[ \"fichero2\" =~ 1$ ]]; echo $?",
            out: [
                "0",
                "1",
            ],
        },
        "s17-and-or": {
            cmd: "[ 4 -lt 10 -a \"texto\" = \"text2\" ]; echo $?; [ ! 4 -lt 10 ]; echo $?",
            out: [
                "1",
                "1",
            ],
        },
        "s17-exit": {
            cmd: "bash -c \"exit 3\"; echo $?",
            out: [
                "3",
            ],
        },
        "s17-for": {
            cmd: "for (( i=0; i<=6; i+=2 )); do echo \"Iteración: $i\"; done",
            out: [
                "Iteración: 0",
                "Iteración: 2",
                "Iteración: 4",
                "Iteración: 6",
            ],
        },
        "s17-csplit": {
            cmd: "csplit salida_nmap.raw '/^$/' '{*}' > /dev/null; ls xx*",
            out: [
                "xx00  xx01  xx02  xx03",
            ],
        },
        "s17-while": {
            cmd: "i=1; while [ $i -le 3 ]; do echo \"Vuelta $i\"; i=$((i+1)); done",
            out: [
                "Vuelta 1",
                "Vuelta 2",
                "Vuelta 3",
            ],
        },
        "s17-break": {
            cmd: "./break_continue.sh",
            out: [
                "Número: 1",
                "Número: 2",
                "Número: 4",
                "Número: 5",
            ],
        },
        "s17-run-parser": {
            cmd: "./nmap-parser.sh",
            out: [
                "Existe salida_nmap.raw reciente. ¿Sobrescribir? [y/n]: n",
                "[INFO] Utilizando el fichero salida_nmap.raw existente.",
                "[INFO] Generando reporte html...",
                "[[green|[OK] Reporte resultados_nmap.html generado correctamente!]]",
            ],
        },
        "s17-until": {
            cmd: "./until_test.sh",
            out: [
                "El valor de la variable es: 4",
                "El valor de la variable es: 3",
                "El valor de la variable es: 2",
                "El valor de la variable es: 1",
            ],
        },
        "s17-case": {
            cmd: "./case_test.sh",
            out: [
                "¿Continuar? [y/n]: Y",
                "Continuamos",
            ],
        },
    });

})(window.LinuxGuide);
