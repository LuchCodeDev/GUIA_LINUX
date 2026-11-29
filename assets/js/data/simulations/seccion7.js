/* Simulaciones de terminal — Sección 7.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion7', {
        "s7-dev-stdout": {
            cmd: "ls -la /dev/stdout",
            out: [
                "lrwxrwxrwx 1 root root 15 oct 31 09:10 /dev/stdout -&gt; /proc/self/fd/1",
                "<span class=\"t-muted\"># El enlace a su vez apunta al terminal: /dev/pts/0</span>",
            ],
        },
        "s7-redir-out": {
            cmd: "ls -lah > salida_ls.txt && cat salida_ls.txt",
            out: [
                "total 12K",
                "drwxr-xr-x 2 ruben ruben 4,0K oct 31 09:12 .",
                "drwxr-x--- 8 ruben ruben 4,0K oct 31 09:10 ..",
                "-rw-r--r-- 1 ruben ruben    0 oct 31 09:12 salida_ls.txt",
                "<span class=\"t-muted\"># El propio fichero aparece en el listado: la shell lo crea antes de ejecutar ls.</span>",
            ],
        },
        "s7-redir-append": {
            cmd: "echo \"Esto es una linea nueva en el fichero\" >> salida_ls.txt && tail -n 2 salida_ls.txt",
            out: [
                "-rw-r--r-- 1 ruben ruben  193 oct 31 09:12 salida_ls.txt",
                "Esto es una linea nueva en el fichero",
            ],
        },
        "s7-redir-err": {
            cmd: "ls -l asdfgfg 2> error_ls.txt && cat error_ls.txt",
            out: [
                "ls: no se puede acceder a 'asdfgfg': No existe el fichero o el directorio",
            ],
        },
        "s7-redir-both": {
            cmd: "ls -lah asdfgh &> ls_salida.txt && cat ls_salida.txt",
            out: [
                "ls: no se puede acceder a 'asdfgh': No existe el fichero o el directorio",
            ],
        },
        "s7-dev-null": {
            cmd: "find /var -name \"*.log\" 2> /dev/null | head -n 3",
            out: [
                "/var/log/dpkg.log",
                "/var/log/alternatives.log",
                "/var/log/auth.log",
                "<span class=\"t-muted\"># Sin 2&gt; /dev/null aparecerían decenas de \"Permiso denegado\".</span>",
            ],
        },
        "s7-redir-in": {
            cmd: "cat < nuevo_fichero.txt",
            out: [
                "Este contenido se escribió con cat &gt; nuevo_fichero.txt",
                "<span class=\"t-muted\"># &lt; entrega el fichero a stdin de cat.</span>",
            ],
        },
        "s7-pipe": {
            cmd: "ls -l /usr/bin | head -n 4",
            out: [
                "total 312840",
                "-rwxr-xr-x 1 root root     51632 feb  7  2022 [",
                "-rwxr-xr-x 1 root root     35328 abr  9  2024 aa-enabled",
                "-rwxr-xr-x 1 root root     35328 abr  9  2024 aa-exec",
            ],
        },
        "s7-sort": {
            cmd: "printf \"pera\\nmanzana\\nbanana\\nmanzana\\n\" | sort",
            out: [
                "banana",
                "manzana",
                "manzana",
                "pera",
            ],
        },
        "s7-uniq": {
            cmd: "printf \"pera\\nmanzana\\nbanana\\nmanzana\\n\" | sort | uniq -c",
            out: [
                "      1 banana",
                "      2 manzana",
                "      1 pera",
            ],
        },
        "s7-wc": {
            cmd: "ls /bin /usr/bin | sort | uniq | wc -l",
            out: [
                "1824",
            ],
        },
        "s7-grep": {
            cmd: "grep -i luchdev /var/log/auth.log | tail -n 2",
            out: [
                "oct 31 09:14:02 equipo sudo: luchdev : TTY=pts/0 ; PWD=/home/luchdev ; USER=root ; COMMAND=/usr/bin/apt update",
                "oct 31 09:14:05 equipo sudo: pam_unix(sudo:session): session opened for user root(uid=0) by luchdev(uid=1000)",
            ],
        },
        "s7-head-tail": {
            cmd: "ls /usr/bin | tail -n 5",
            out: [
                "zipsplit",
                "zless",
                "zmore",
                "znew",
                "zsoelim",
            ],
        },
        "s7-tee": {
            cmd: "ls /bin /usr/bin | sort | tee fichero_sort.txt | uniq | grep cat",
            out: [
                "cat",
                "catman",
                "zcat",
                "<span class=\"t-muted\"># fichero_sort.txt contiene la lista ordenada completa, con duplicados.</span>",
            ],
        },
        "s7-sed": {
            cmd: "echo 'hola mundo mundo' | sed 's/mundo/Linux/g'",
            out: [
                "hola Linux Linux",
            ],
        },
    });

})(window.LinuxGuide);
