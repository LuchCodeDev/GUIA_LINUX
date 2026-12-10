/* Simulaciones de terminal — Sección 16.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion16', {
        "s16-man-bash": {
            cmd: "bash --version | head -n 1",
            out: [
                "GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)",
            ],
        },
        "s16-chmod-x": {
            cmd: "./hola_mundo.sh",
            out: [
                "Hola mundo",
            ],
        },
        "s16-v1": {
            cmd: "./nmap-parser.sh",
            out: [
                "&lt;html&gt;",
                "    &lt;head&gt;",
                "        &lt;title&gt;Resultado NMAP&lt;/title&gt;",
                "    &lt;/head&gt;",
                "    &lt;body&gt;",
                "        &lt;h1&gt;Resultado NMAP&lt;/h1&gt;",
                "        &lt;p&gt;Aquí van los resultados de nmap&lt;/p&gt;",
                "    &lt;/body&gt;",
                "&lt;/html&gt;",
            ],
        },
        "s16-var": {
            cmd: "var=\"mi usuario es: $USER\"; echo $var",
            out: [
                "mi usuario es: ruben",
            ],
        },
        "s16-declare-r": {
            cmd: "declare -r CONSTANTE=\"valor\"; CONSTANTE=\"nuevo\"",
            out: [
                "bash: CONSTANTE: readonly variable",
            ],
        },
        "s16-heredoc": {
            cmd: "cat << EOF\nPrimera línea\nUsuario: $USER\nEOF",
            out: [
                "Primera línea",
                "Usuario: ruben",
            ],
        },
        "s16-func": {
            cmd: "comandonuevo () { echo \"esto es un comando nuevo\"; }; comandonuevo",
            out: [
                "esto es un comando nuevo",
            ],
        },
        "s16-args": {
            cmd: "saluda () { echo \"Hola $1, tienes $2 años\"; }; saluda Ana 30",
            out: [
                "Hola Ana, tienes 30 años",
            ],
        },
        "s16-local": {
            cmd: "./variables_locales.sh",
            out: [
                "Esta variable se encuentra dentro de la función",
                "Esta variable se encuentra fuera de la función",
            ],
        },
    });

})(window.LinuxGuide);
