/* Simulaciones de terminal — Sección 8.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion8', {
        "s8-id": {
            cmd: "id",
            out: [
                "uid=1000(ruben) gid=1000(ruben) grupos=1000(ruben),4(adm),24(cdrom),27(sudo),30(dip),46(plugdev)",
            ],
        },
        "s8-passwd-file": {
            cmd: "grep ruben /etc/passwd",
            out: [
                "ruben:x:1000:1000:Ruben,,,:/home/ruben:/bin/bash",
            ],
        },
        "s8-shadow-perm": {
            cmd: "ls -la /etc/shadow",
            out: [
                "-rw-r----- 1 root shadow 1458 oct 31 09:02 /etc/shadow",
            ],
        },
        "s8-ls-l": {
            cmd: "ls -l fichero1 /etc/passwd /etc/shadow",
            out: [
                "-rw-rw-r-- 1 ruben ruben   19 oct 31 09:30 fichero1",
                "-rw-r--r-- 1 root  root  2371 oct 31 09:02 /etc/passwd",
                "-rw-r----- 1 root  shadow 1458 oct 31 09:02 /etc/shadow",
            ],
        },
        "s8-ls-ld": {
            cmd: "ls -ld /tmp /var/log /home/ruben",
            out: [
                "drwxrwxrwt 18 root root   4096 oct 31 09:40 /tmp",
                "drwxrwxr-x 10 root syslog 4096 oct 31 09:02 /var/log",
                "drwxr-x--- 14 ruben ruben 4096 oct 31 09:35 /home/ruben",
            ],
        },
        "s8-chmod-octal": {
            cmd: "chmod 600 fichero_pruebas.txt && ls -la fichero_pruebas.txt",
            out: [
                "-rw------- 1 ruben ruben 20 oct 31 09:50 fichero_pruebas.txt",
            ],
        },
        "s8-chmod-sym": {
            cmd: "chmod a=r fichero1 && ls -la fichero1 && chmod u+w,g+w fichero1 && ls -la fichero1",
            out: [
                "-r--r--r-- 1 ruben ruben 19 oct 31 09:55 fichero1",
                "-rw-rw-r-- 1 ruben ruben 19 oct 31 09:55 fichero1",
            ],
        },
        "s8-umask": {
            cmd: "umask 0006 && rm -f fichero.txt && > fichero.txt && ls -la fichero.txt",
            out: [
                "-rw-rw---- 1 ruben ruben 0 oct 31 10:02 fichero.txt",
            ],
        },
        "s8-setuid": {
            cmd: "chmod 4770 fichero.txt && ls -la fichero.txt && chmod 2770 fichero.txt && ls -la fichero.txt",
            out: [
                "-rwsrwx--- 1 ruben ruben 19 oct 31 10:10 fichero.txt",
                "-rwxrws--- 1 ruben ruben 19 oct 31 10:10 fichero.txt",
            ],
        },
        "s8-sticky": {
            cmd: "chmod 1770 tesdit/ && ls -lad tesdit/",
            out: [
                "drwxrwx--T 3 ruben ruben 4096 oct 31 10:15 tesdit/",
            ],
        },
        "s8-su": {
            cmd: "su - testuser",
            out: [
                "Contraseña: ",
                "testuser@equipo:~$ pwd",
                "/home/testuser",
                "<span class=\"t-muted\"># El guion (-) cambió también al home y entorno de testuser.</span>",
            ],
        },
        "s8-sudo": {
            cmd: "sudo cat /etc/shadow | head -n 2",
            out: [
                "root:*:19800:0:99999:7:::",
                "daemon:*:19800:0:99999:7:::",
                "<span class=\"t-muted\"># Sin sudo: cat: /etc/shadow: Permiso denegado</span>",
            ],
        },
        "s8-visudo": {
            cmd: "sudo usermod -aG sudo testuser && id testuser",
            out: [
                "uid=1001(testuser) gid=1001(testuser) grupos=1001(testuser),27(sudo)",
            ],
        },
        "s8-adduser": {
            cmd: "sudo adduser newuser",
            out: [
                "Añadiendo el usuario `newuser' ...",
                "Añadiendo el nuevo grupo `newuser' (1002) ...",
                "Creando el directorio personal `/home/newuser' ...",
                "Nueva contraseña: ",
                "<span class=\"t-muted\"># Usuario newuser creado.</span>",
            ],
        },
        "s8-usermod": {
            cmd: "sudo usermod -a -G newgroup newuser && id newuser",
            out: [
                "uid=1002(newuser) gid=1002(newuser) grupos=1002(newuser),1003(newgroup)",
            ],
        },
        "s8-deluser": {
            cmd: "sudo deluser --remove-home newuser && ls /home",
            out: [
                "Buscando archivos para hacer copia de respaldo o eliminar ...",
                "Eliminando el directorio personal `/home/newuser' ...",
                "ruben  testuser",
            ],
        },
        "s8-passwd-cmd": {
            cmd: "sudo passwd newuser2",
            out: [
                "Nueva contraseña: ",
                "Vuelva a escribir la nueva contraseña: ",
                "passwd: contraseña actualizada correctamente",
            ],
        },
        "s8-chown": {
            cmd: "sudo chown testuser: prueba.txt && ls -la prueba.txt",
            out: [
                "-rwxrwx--- 1 testuser testuser 15 oct 31 10:40 prueba.txt",
                "<span class=\"t-muted\"># Ahora cat prueba.txt como ruben: \"Permiso denegado\" (no es dueño ni miembro del grupo).</span>",
            ],
        },
        "s8-chgrp": {
            cmd: "sudo chgrp sudo prueba.txt && ls -la prueba.txt",
            out: [
                "-rwxrwx--- 1 testuser sudo 15 oct 31 10:42 prueba.txt",
            ],
        },
    });

})(window.LinuxGuide);
