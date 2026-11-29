/* Simulaciones de terminal — Sección 6.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion6', {
        "sec6-df-inodes": {
            cmd: "df -i",
            out: [
                "Filesystem      Inodes   IUsed    IFree IUse% Mounted on",
                "/dev/sda2      1250000  340120   909880   28% /",
                "tmpfs          503891      12   503879    1% /dev/shm",
                "<span class=\"t-muted\"># Muestra el estado del pool de inodos. IFree representa las entradas libres.</span>",
            ],
        },
        "sec6-ls-inodes": {
            cmd: "ls -li archivo.txt",
            out: [
                "<span class=\"t-green u-bold\">1413521</span> -rw-r--r-- 1 root root 42 Jun 21 20:15 archivo.txt",
                "<span class=\"t-muted\"># El primer bloque numérico a la izquierda (1413521) expone el ID del inodo.</span>",
            ],
        },
        "sec6-stat-inode": {
            cmd: "stat archivo.txt",
            out: [
                "File: archivo.txt",
                "Size: 42        Blocks: 8          IO Block: 4096   regular file",
                "Device: 802h/2050d      <span class=\"t-green u-bold\">Inode: 1413521</span>   Links: 1",
                "Access: (0644/-rw-r---- )  Uid: ( 0/root )   Gid: ( 0/root )",
                "Access: 2026-06-21 20:15:00.000000000 -0600",
                "Modify: 2026-06-21 20:12:31.000000000 -0600",
                "Change: 2026-06-21 20:14:55.000000000 -0600",
                "<span class=\"t-muted\"># Extracción completa de los metadatos de control del inodo de forma exitosa.</span>",
            ],
        },
        "sec6-ln-soft": {
            cmd: "ln -s /home/usuario/Escritorio/fichero.txt enlace_simbolico && ls -la enlace_simbolico",
            out: [
                "lrwxrwxrwx 1 root root 35 Jun 21 20:20 <span class=\"t-cyan u-bold\">enlace_simbolico</span> -&gt; <span class=\"t-blue\">/home/usuario/Escritorio/fichero.txt</span>",
                "<span class=\"t-muted\"># Enlace simbólico generado correctamente. El indicador inicial 'l' confirma la naturaleza del link.</span>",
            ],
        },
        "sec6-ln-hard": {
            cmd: "ln archivo_origen.txt enlace_duro.txt && ls -li archivo_origen.txt enlace_duro.txt",
            out: [
                "<span class=\"t-green u-bold\">1413525</span> -rw-r--r-- <span class=\"t-amber u-bold\">2</span> root root 42 Jun 21 20:21 archivo_origen.txt",
                "<span class=\"t-green u-bold\">1413525</span> -rw-r--r-- <span class=\"t-amber u-bold\">2</span> root root 42 Jun 21 20:21 enlace_duro.txt",
                "<span class=\"t-muted\"># Mismo inodo (1413525) asignado a ambos nombres. El contador de enlaces lógicos subió a 2.</span>",
            ],
        },
        "sec6-wildcard-asterisk": {
            cmd: "cat fichero*",
            out: [
                "<span class=\"t-muted\">[fichero1.txt]</span> Contenido del primer archivo log.",
                "<span class=\"t-muted\">[fichero2.txt]</span> Datos del segundo archivo de control.",
                "<span class=\"t-muted\">[ficheroC.txt]</span> Parámetros de configuración C.",
                "<span class=\"t-muted\"># La shell expandió el asterisco (*) listando de forma masiva los archivos coincidentes.</span>",
            ],
        },
        "sec6-wildcard-question": {
            cmd: "cat fichero?.txt",
            out: [
                "<span class=\"t-muted\">[fichero1.txt]</span> Contenido del primer archivo log.",
                "<span class=\"t-muted\">[fichero2.txt]</span> Datos del segundo archivo de control.",
                "<span class=\"t-muted\"># El signo (?) limitó la coincidencia exclusivamente a archivos con un único carácter en esa posición.</span>",
            ],
        },
        "sec6-wildcard-posix": {
            cmd: "ls -d [[:upper:]]*",
            out: [
                "<span class=\"t-blue u-bold\">Descargas/</span>    <span class=\"t-blue u-bold\">Documentos/</span>    <span class=\"t-blue u-bold\">Escritorio/</span>",
                "<span class=\"t-muted\"># Filtrado POSIX correcto. Solo se listan elementos cuya primera letra está en mayúscula.</span>",
            ],
        },
        "sec6-echo-builtin": {
            cmd: "echo esto es un texto && type echo",
            out: [
                "esto es un texto",
                "echo is a shell builtin",
                "<span class=\"t-muted\"># El comando echo nativo de la shell responde imprimiendo la cadena recibida.</span>",
            ],
        },
        "sec6-expansion-pathname": {
            cmd: "echo fichero*",
            out: [
                "fichero1.txt fichero2.txt ficheroC.txt",
                "<span class=\"t-muted\"># Expansión de Ruta completada: la shell tradujo el comodín antes de que el comando lo leyera.</span>",
            ],
        },
        "sec6-expansion-tilde": {
            cmd: "echo ~",
            out: [
                "/home/luchdev",
                "<span class=\"t-muted\"># Expansión de Tilde completada: se tradujo el símbolo al directorio raíz del usuario en ejecución.</span>",
            ],
        },
        "sec6-expansion-arithmetic": {
            cmd: "echo $((2 + 2))",
            out: [
                "4",
                "<span class=\"t-muted\"># Expansión Aritmética exitosa: la operación interna matemática fue evaluada por la shell.</span>",
            ],
        },
        "sec6-expansion-braces": {
            cmd: "echo {1,2,3} && echo fichero{1,2,3}.txt",
            out: [
                "1 2 3",
                "fichero1.txt fichero2.txt fichero3.txt",
                "<span class=\"t-muted\"># Expansión de llaves: combinación puramente nominal generada con éxito sin requerir rastreos en disco.</span>",
            ],
        },
        "sec6-command-substitution": {
            cmd: "ls -la $(which cat)",
            out: [
                "-rwxr-xr-x 1 root root 43416 Jun 21 20:25 <span class=\"t-green u-bold\">/bin/cat</span>",
                "<span class=\"t-muted\"># La shell ejecutó first 'which cat', devolvió '/bin/cat' y 'ls -la' evaluó directamente esa ruta.</span>",
            ],
        },
        "sec6-quotes-double": {
            cmd: "USER=luchdev && echo \"El usuario actual es: $USER\"",
            out: [
                "El usuario actual es: luchdev",
                "<span class=\"t-muted\"># Comillas dobles activas: la variable $USER fue expandida correctamente a su valor dinámico.</span>",
            ],
        },
        "sec6-quotes-single": {
            cmd: "USER=luchdev && echo 'El usuario actual es: $USER'",
            out: [
                "El usuario actual es: $USER",
                "<span class=\"t-muted\"># Comillas simples activas: se forzó el literal absoluto anulando por completo la expansión de la variable.</span>",
            ],
        },
        "sec6-quotes-escape": {
            cmd: "echo El precio total es \\$5",
            out: [
                "El precio total es $5",
                "<span class=\"t-muted\"># Carácter de escape backslash (\\) exitoso: se anuló la propiedad especial del símbolo '$' de forma selectiva.</span>",
            ],
        },
        "sec6-backslash-escape": {
            cmd: "echo \"expansion: $(which cat), no expansion: $(which cat)\"",
            out: [
                "expansion: /bin/cat, no expansion: $(which cat)",
                "<span class=\"t-muted\"># Barra invertida exitosa: el escape evitó que se evaluara la segunda llamada de sustitución.</span>",
            ],
        },
        "sec6-echo-escape-sequences": {
            cmd: "echo -e \"linea1\\nlinea2\\ttexto tabulado\"",
            out: [
                "linea1",
                "linea2    texto tabulado",
                "<span class=\"t-muted\"># El flag -e procesó \\n como salto de línea de terminal y \\t como espaciado de tabulación.</span>",
            ],
        },
        "s6x-debugfs": {
            cmd: "ls -i notas.txt",
            out: [
                "1311744 notas.txt",
            ],
        },
        "s6x-spaces": {
            cmd: "touch \"nombre separado.txt\" && ls",
            out: [
                "\"nombre separado.txt\"",
            ],
        },
    });

})(window.LinuxGuide);
