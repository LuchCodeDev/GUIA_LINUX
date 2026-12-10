/* Simulaciones de terminal — Sección 18.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion18', {
        "s18-read": {
            cmd: "./readtest.sh",
            out: [
                "Introduce tres valores: ",
                "uno dos tres cuatro",
                "uno",
                "dos",
                "tres cuatro",
            ],
        },
        "s18-argtest": {
            cmd: "./argtest.sh \"hola mundo\" dos",
            out: [
                "Nombre del script: ./argtest.sh",
                "El número de argumentos es: 2",
                "Argumento uno: hola mundo",
                "Argumento dos: dos",
            ],
        },
        "s18-shift": {
            cmd: "./paramtest.sh uno \"dos tres\" cuatro",
            out: [
                "Todos los argumentos son: uno dos tres cuatro",
                "Argumento: uno",
                "Argumento: dos tres",
                "Argumento: cuatro",
            ],
        },
        "s18-source": {
            cmd: "source libreria.sh; saludo Ana",
            out: [
                "Hola Ana",
            ],
        },
        "s18-arrays": {
            cmd: "distros=(\"Ubuntu\" \"Arch Linux\" \"Fedora\"); echo \"${distros[1]} / ${#distros[@]}\"",
            out: [
                "Arch Linux / 3",
            ],
        },
        "s18-and-or": {
            cmd: "command -v nmap > /dev/null && echo \"nmap instalado\" || echo \"Instala nmap\"",
            out: [
                "nmap instalado",
            ],
        },
        "s18-final": {
            cmd: "./nmap-parser.sh 192.168.1.0/24 salida.raw informe.html",
            out: [
                "[INFO] Ejecutando nmap en la red 192.168.1.0/24, por favor espere unos segundos...",
                "[OK] Fichero salida.raw generado correctamente",
                "[INFO] Dividiendo el fichero salida.raw...",
                "[OK] Fichero salida.raw dividido en: xx00 xx01 xx02 xx03",
                "[INFO] Generando reporte html...",
                "[[green|[OK] Reporte informe.html generado correctamente]]",
            ],
        },
    });

})(window.LinuxGuide);
