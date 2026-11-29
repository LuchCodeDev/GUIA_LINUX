/* Simulaciones de terminal — Sección 9.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion9', {
        "s9-ps": {
            cmd: "ps",
            out: [
                "    PID TTY          TIME CMD",
                "   9412 pts/0    00:00:00 bash",
                "  10617 pts/0    00:00:01 emacs",
                "  10690 pts/0    00:00:00 ps",
            ],
        },
        "s9-ps-aux": {
            cmd: "ps aux | head -n 4",
            out: [
                "USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND",
                "root           1  0.0  0.2 167628 11980 ?        Ss   09:02   0:02 /sbin/init",
                "root           2  0.0  0.0      0     0 ?        S    09:02   0:00 [kthreadd]",
                "ruben       9412  0.0  0.1  11672  5320 pts/0    Ss   09:30   0:00 bash",
            ],
        },
        "s9-top": {
            cmd: "top -b -n 1 | head -n 8",
            out: [
                "top - 09:45:12 up 43 min,  1 user,  load average: 0,22, 0,18, 0,10",
                "Tareas: 214 total,   1 ejecutar, 213 hibernar,   0 detener,   0 zombie",
                "%Cpu(s):  1,2 us,  0,6 sy,  0,0 ni, 98,0 id",
                "MiB Mem :   3920,4 total,   1204,7 libre,   1288,2 usado",
                "",
                "    PID USUARIO   PR  NI    VIRT    RES    SHR S  %CPU  %MEM COMMAND",
                "  10617 ruben     20   0  213128  58312  34128 S   1,3   1,5 emacs",
            ],
        },
        "s9-jobs": {
            cmd: "sleep 300 & jobs",
            out: [
                "[1] 10784",
                "[1]+  Ejecutando              sleep 300 &amp;",
            ],
        },
        "s9-kill": {
            cmd: "kill -STOP 10617 && ps x | grep emacs",
            out: [
                "  10617 pts/0    T      0:01 emacs",
                "<span class=\"t-muted\"># La T indica proceso detenido. kill -CONT 10617 lo reanuda.</span>",
            ],
        },
        "s9-killall": {
            cmd: "emacs & killall emacs; jobs",
            out: [
                "[1] 10802",
                "[1]+  Terminado              emacs",
            ],
        },
        "s9-pid1": {
            cmd: "ps -p 1 -o comm=",
            out: [
                "systemd",
            ],
        },
        "s9-systemctl": {
            cmd: "systemctl status ssh",
            out: [
                "● ssh.service - OpenBSD Secure Shell server",
                "     Loaded: loaded (/lib/systemd/system/ssh.service; enabled)",
                "     Active: <span class=\"t-green\">active (running)</span> since Sat 2026-10-31 09:02:11 CST; 49min ago",
                "   Main PID: 912 (sshd)",
            ],
        },
        "s9-service": {
            cmd: "sudo service apparmor status",
            out: [
                "● apparmor.service - Load AppArmor profiles",
                "     Active: <span class=\"t-green\">active (exited)</span> since Sat 2026-10-31 09:02:11 CST",
            ],
        },
        "s9-get-default": {
            cmd: "systemctl get-default",
            out: [
                "graphical.target",
            ],
        },
        "s9-shutdown": {
            cmd: "sudo shutdown +10",
            out: [
                "Shutdown scheduled for Sat 2026-10-31 10:05:00 CST, use 'shutdown -c' to cancel.",
            ],
        },
        "s9-nice": {
            cmd: "nice -n 10 ./programa.sh & renice 15 -p $!",
            out: [
                "[1] 13936",
                "13936 (process ID) old priority 10, new priority 15",
            ],
        },
        "s9-taskset": {
            cmd: "taskset -cp 13936",
            out: [
                "pid 13936's current affinity list: 1",
            ],
        },
    });

})(window.LinuxGuide);
