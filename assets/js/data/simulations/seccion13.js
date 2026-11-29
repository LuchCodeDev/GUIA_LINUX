/* Simulaciones de terminal — Sección 13.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion13', {
        "s13-lsblk": {
            cmd: "lsblk",
            out: [
                "NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS",
                "sda      8:0    0   30G  0 disk",
                "├─sda1   8:1    0   29G  0 part /",
                "└─sda2   8:2    0    1G  0 part [SWAP]",
                "sdb      8:16   1  7.5G  0 disk",
                "└─sdb1   8:17   1  7.5G  0 part",
            ],
        },
        "s13-mount": {
            cmd: "sudo mount /dev/sdb1 /mnt/USB",
            out: [
                "<span class=\"t-muted\"># (sin salida = montado correctamente)</span>",
            ],
        },
        "s13-umount": {
            cmd: "sudo umount /mnt/USB",
            out: [
                "<span class=\"t-muted\"># (sin salida = desmontado correctamente)</span>",
            ],
        },
        "s13-sudo-tee": {
            cmd: "sudo echo hola > /mnt/USB/a.txt",
            out: [
                "bash: /mnt/USB/a.txt: Permission denied",
            ],
        },
        "s13-dmesg": {
            cmd: "sudo dmesg | tail -n 4",
            out: [
                "[ 4410.12] usb 1-1: new high-speed USB device number 3",
                "[ 4411.30] sd 2:0:0:0: [sdb] 15728640 512-byte logical blocks: (8.05 GB)",
                "[ 4411.31]  sdb: sdb1",
            ],
        },
    });

})(window.LinuxGuide);
