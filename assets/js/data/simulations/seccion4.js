/* Simulaciones de terminal — Sección 4.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion4', {
        "echo-shell": {
            cmd: "echo \"Hola Linux\"",
            out: [
                "<span>Hola Linux</span>",
            ],
        },
        "history": {
            cmd: "history 3",
            out: [
                "  152  clear",
                "  153  ls -lah Escritorio/",
                "  154  history 3",
            ],
        },
        "clear": {
            cmd: "clear",
            out: [
                "<span class=\"t-muted\"># Pantalla limpia. Terminal vaciada por completo</span>",
            ],
        },
        "type": {
            cmd: "type cd ; type cp ; type ls",
            out: [
                "cd is a shell builtin",
                "cp is /usr/bin/cp",
                "ls is aliased to `ls --color=auto'",
                "<span class=\"t-muted\"># Revela la naturaleza exacta e identidad de cada comando interno o externo</span>",
            ],
        },
        "ls-lah": {
            cmd: "ls -lah",
            out: [
                "total 24K",
                "drwxr-xr-x 2 root root 4.0K Jun 20 16:30 .",
                "drwxr-xr-x 5 root root 4.0K Jun 20 16:25 ..",
                "-rw-r--r-- 1 root root  220 Jun 20 16:25 .bash_profile",
                "-rw-r--r-- 1 root root 3.7K Jun 20 16:25 .bashrc",
                "drwxr-xr-x 2 root root 4.0K Jun 20 16:30 Escritorio",
                "<span class=\"t-muted\"># Listado detallado incluyendo archivos ocultos (.) y tamaños legibles</span>",
            ],
        },
        "help-builtin": {
            cmd: "help cd",
            out: [
                "<span class=\"t-blue\">cd: cd [-L|[-P [-e]] [-@]] [dir]</span>",
                "    Change the shell working directory.",
                "    Change the current directory to DIR. The default DIR is the value of the HOME shell variable.",
                "",
                "<span class=\"t-green\">✓ Comando interno (builtin) ejecutado con éxito bajo entorno Bash.</span>",
            ],
        },
        "man": {
            cmd: "man cp",
            out: [
                "<span class=\"u-bold\">CP(1)                             User Commands                             CP(1)</span>",
                "",
                "<span class=\"t-amber u-bold\">NAME</span>",
                "       cp - copy files and directories",
                "",
                "<span class=\"t-amber u-bold\">SYNOPSIS</span>",
                "       <span class=\"u-bold\">cp</span> [<span class=\"t-muted\">OPTION</span>]... [-T] <span class=\"t-muted\">SOURCE DEST</span>",
                "",
                "<span class=\"t-muted\">(Presiona 'q' en un sistema real para salir del búfer del manual)</span>",
            ],
        },
        "info": {
            cmd: "info ls",
            out: [
                "<span class=\"t-green\">File: coreutils.info,  Node: ls invocation,  Next: dir invocation</span>",
                "",
                "<span class=\"u-bold\">10.1 `ls': List directory contents</span>",
                "==================================",
                "The `ls' program lists information about files (of any type, including directories).",
                "",
                "<span class=\"t-muted\">* Menu:</span>",
                "- Choosing files::              Which files to list.",
                "- Sorting the output::          How to sort the list.",
            ],
        },
        "whatis": {
            cmd: "whatis ls cd cp",
            out: [
                "ls (1)               - list directory contents",
                "cd (1posix)          - change the working directory",
                "cp (1)               - copy files and directories",
            ],
        },
        "apropos": {
            cmd: "apropos \"partition\"",
            out: [
                "cfdisk (8)           - display or manipulate a disk partition table",
                "fdisk (8)            - manipulate disk partition table",
                "sfdisk (8)           - display or manipulate a disk partition table",
            ],
        },
        "program-help": {
            cmd: "mkdir --help",
            out: [
                "Usage: mkdir [OPTION]... DIRECTORY...",
                "Create the DIRECTORY(ies), if they do not already exist.",
                "",
                "Mandatory arguments to long options are mandatory for short options too.",
                "  -m, --mode=MODE   set file mode (as in chmod)",
                "  -p, --parents    no error if existing, make parent directories as needed",
            ],
        },
        "and-operator": {
            cmd: "mkdir test && cd test",
            out: [
                "<span class=\"t-muted\"># Primer comando (mkdir) exitoso (exit code 0)</span>",
                "<span class=\"t-muted\"># Condición AND se cumple. Evaluando comando adyacente...</span>",
                "<span class=\"term__user u-bold t-green\">user@machine</span><span>:</span><span class=\"term__dir u-bold t-blue\">~/test</span><span>#</span>",
            ],
        },
        "or-operator": {
            cmd: "ls /no_existe || echo 'Ruta no encontrada'",
            out: [
                "ls: cannot access '/no_existe': No such file or directory",
                "<span class=\"t-muted\"># Comando inicial fallido (exit code &gt; 0)</span>",
                "<span class=\"t-muted\"># Operador OR intercepta error y despliega el flujo alterno:</span>",
                "<span class=\"t-orange\">Ruta no encontrada</span>",
            ],
        },
        "seq-operator": {
            cmd: "echo 'Iniciando secuencia' ; comando_erroneo ; date",
            out: [
                "Iniciando secuencia",
                "bash: comando_erroneo: command not found",
                "Sat Jun 20 16:44:12 CST 2026",
                "<span class=\"t-muted\"># El punto y coma (;) no evalúa estados; ejecuta en ráfaga incondicional</span>",
            ],
        },
        "alias-setup": {
            cmd: "alias clist='clear ; ls' && clist",
            out: [
                "<span class=\"t-muted\"># Registrando mapeo del alias de comandos...</span>",
                "<span class=\"t-muted\"># Pantalla limpia por instrucción de búfer secundario (clear)</span>",
                "total 8K",
                "drwxr-xr-x 2 root root 4.0K Jun 20 16:30 <span class=\"term__dir u-bold\">Escritorio</span>",
                "-rw-r--r-- 1 root root 3.7K Jun 20 16:25 .bashrc",
            ],
        },
        "alias-removal": {
            cmd: "unalias clist ; type clist",
            out: [
                "<span class=\"t-muted\"># Purgando puntero de memoria interna...</span>",
                "<span class=\"t-red\">bash: type: clist: not found</span>",
                "<span class=\"t-muted\"># Error capturado con éxito: El alias ha dejado de existir en el entorno actual</span>",
            ],
        },
        "atajos-shell": {
            cmd: "history | grep 'ls'   # con Ctrl+R y Alt+.",
            out: [
                "<span class=\"t-muted\">(reverse-i-search)`ls': ls -lah /home/usuario/Documentos/proyectos/</span>",
                "<span class=\"t-muted\"># Ctrl+R: búsqueda incremental en el historial.</span>",
                "",
                "<span class=\"term__user\">user@machine</span>:<span class=\"term__dir\">~</span># cd /home/usuario/Documentos/proyectos/",
                "<span class=\"t-muted\"># Alt+. recupera el último argumento del comando anterior sin reescribirlo.</span>",
            ],
        },
    });

})(window.LinuxGuide);
