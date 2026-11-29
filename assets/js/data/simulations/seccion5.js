/* Simulaciones de terminal — Sección 5.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion5', {
        "pwd-check": {
            cmd: "pwd",
            out: [
                "<span>/home/ruben</span>",
                "<span class=\"t-muted\"># Imprime la ruta absoluta del directorio actual.</span>",
            ],
        },
        "cd-root": {
            cmd: "cd /",
            out: [
                "<span class=\"t-muted\"># Navegación absoluta a la raíz del sistema de ficheros '/' con éxito.</span>",
            ],
        },
        "cd-relative": {
            cmd: "cd Escritorio/",
            out: [
                "<span class=\"t-muted\"># Navegación relativa completada desde el directorio de trabajo actual.</span>",
            ],
        },
        "cd-father": {
            cmd: "cd ..",
            out: [
                "<span class=\"t-muted\"># Cambiando de ubicación un nivel hacia arriba (directorio padre).</span>",
            ],
        },
        "cd-home": {
            cmd: "cd ~",
            out: [
                "<span class=\"t-muted\"># Retornando directamente a la carpeta Home del usuario (/home/ruben).</span>",
            ],
        },
        "cd-previous": {
            cmd: "cd -",
            out: [
                "<span>/home/ruben/Escritorio</span>",
                "<span class=\"t-muted\"># Intercambiando la ubicación a la última carpeta visitada.</span>",
            ],
        },
        "ls-check": {
            cmd: "ls",
            out: [
                "<span class=\"t-blue u-bold\">Documentos/</span>  <span class=\"t-blue u-bold\">Descargas/</span>  <span class=\"t-blue u-bold\">Escritorio/</span>  nota.txt",
            ],
        },
        "ls-la": {
            cmd: "ls -la",
            out: [
                "<span class=\"t-muted\">drwxr-xr-x  2 ruben ruben 4096 Jun 20 18:00</span> <span class=\"t-blue u-bold\">.</span>",
                "<span class=\"t-muted\">drwxr-xr-x 20 ruben ruben 4096 Jun 20 17:30</span> <span class=\"t-blue u-bold\">..</span>",
                "<span class=\"t-muted\">-rw-r--r--  1 ruben ruben  240 Jun 20 18:05</span> <span>nota.txt</span>",
            ],
        },
        "tree-check": {
            cmd: "tree",
            out: [
                "<span>.</span>",
                "<span class=\"t-muted\">├── </span><span class=\"t-blue u-bold\">Documentos</span>",
                "<span class=\"t-muted\">│   └── proyecto.md</span>",
                "<span class=\"t-muted\">└── </span><span>nota.txt</span>",
                "",
                "<span class=\"t-muted\">2 directories, 2 files</span>",
            ],
        },
        "file-check": {
            cmd: "file nota.txt",
            out: [
                "<span>nota.txt: ASCII text, with CRLF line terminators</span>",
            ],
        },
        "mkdir-simple": {
            cmd: "mkdir Proyectos",
            out: [
                "<span class=\"t-muted\"># Directorio 'Proyectos' inicializado correctamente en el entorno.</span>",
            ],
        },
        "mkdir-parents": {
            cmd: "mkdir -p Curso/Linux/Comandos",
            out: [
                "<span class=\"t-muted\"># Creación anidada exitosa. Estructuras intermedias generadas sin error.</span>",
            ],
        },
        "touch-file": {
            cmd: "touch nuevo.txt",
            out: [
                "<span class=\"t-muted\"># Fichero vacío creado o marca temporal modificada para 'nuevo.txt'.</span>",
            ],
        },
        "nano-edit": {
            cmd: "nano documento.txt",
            out: [
                "<span class=\"t-cyan\">[ Buffer de Editor ] Abriendo interfaz GNU nano en terminal simulada...</span>",
            ],
        },
        "cat-check": {
            cmd: "cat info.txt",
            out: [
                "<span class=\"t-amber\">Línea 1: Bienvenidos a la guía núcleo de Linux.</span>",
                "<span class=\"t-amber\">Línea 2: Enterprise Dashboard Systems Activo.</span>",
            ],
        },
        "more-check": {
            cmd: "more largo.txt",
            out: [
                "<span>[Desplegando paginación inicial hacia adelante]</span>",
                "<span>Contenido...</span>",
                "<span class=\"u-bold\">-- Más (30%) --</span>",
            ],
        },
        "less-check": {
            cmd: "less masivo.log",
            out: [
                "<span class=\"t-muted\">: Visor LESS en escucha (Flechas arriba/abajo activas). Presione 'q' para salir.</span>",
            ],
        },
        "cp-file": {
            cmd: "cp nota.txt copia_nota.txt",
            out: [
                "<span class=\"t-muted\"># Archivo copiado y sincronizado a la ruta destino con éxito.</span>",
            ],
        },
        "cp-dir": {
            cmd: "cp -r Documentos/ /tmp/BackupDocs/",
            out: [
                "<span class=\"t-muted\"># Estructura de árbol copiada recursivamente al destino temporal.</span>",
            ],
        },
        "mv-file": {
            cmd: "mv nota.txt /tmp/",
            out: [
                "<span class=\"t-muted\"># Fichero trasladado o renombrado de nodo dentro de la estructura.</span>",
            ],
        },
        "rm-file": {
            cmd: "rm antiguo.txt",
            out: [
                "<span class=\"t-muted\"># Archivo borrado permanentemente de las tablas lógicas del sistema.</span>",
            ],
        },
        "rm-rf": {
            cmd: "rm -rf /tmp/directorio/",
            out: [
                "<span class=\"t-red u-bold\">[WARN] Borrado recursivo, forzado y sin confirmación completado con éxito.</span>",
            ],
        },
        "find-name": {
            cmd: "find . -name '*.txt'",
            out: [
                "<span class=\"t-green\">./nota.txt</span>",
                "<span class=\"t-green\">./nuevo.txt</span>",
            ],
        },
        "find-engine": {
            cmd: "find /var/log -type f -size +1M -mtime -7 2>/dev/null",
            out: [
                "/var/log/syslog",
                "/var/log/journal/system.journal",
                "/var/log/apt/history.log",
                "<span class=\"t-muted\"># Ficheros de más de 1 MB modificados en los últimos 7 días; los errores de permisos van a /dev/null.</span>",
            ],
        },
        "grep-engine": {
            cmd: "grep -in \"error\" /var/log/syslog",
            out: [
                "127:Oct 31 09:12:44 host app[812]: <span class=\"t-red\">Error</span>: no se pudo abrir el socket",
                "340:Oct 31 09:48:03 host app[812]: <span class=\"t-red\">ERROR</span>: tiempo de espera agotado",
                "<span class=\"t-muted\"># -i ignora mayúsculas/minúsculas y -n muestra el número de línea exacto.</span>",
            ],
        },
        "s5x-ls-extra": {
            cmd: "ls -lht",
            out: [
                "total 12K",
                "-rw-r--r-- 1 ruben ruben 1.2K oct 31 10:02 notas.txt",
                "drwxr-xr-x 2 ruben ruben 4.0K oct 30 18:40 Escritorio",
                "-rw-r--r-- 1 ruben ruben  280 oct 29 09:15 datos.csv",
            ],
        },
        "s5x-case": {
            cmd: "mkdir test Test && ls",
            out: [
                "Test  test",
            ],
        },
        "s5x-cp-i": {
            cmd: "cp -i a.txt b.txt",
            out: [
                "cp: ¿sobreescribir 'b.txt'? n",
            ],
        },
        "s5x-find-extra": {
            cmd: "find /etc -type d -name \"*.d\" 2> /dev/null | head -n 3",
            out: [
                "/etc/sudoers.d",
                "/etc/cron.d",
                "/etc/apt/apt.conf.d",
            ],
        },
    });

})(window.LinuxGuide);
