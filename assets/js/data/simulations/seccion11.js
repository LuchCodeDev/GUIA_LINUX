/* Simulaciones de terminal — Sección 11.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion11', {
        "s11-apt-update": {
            cmd: "sudo apt update",
            out: [
                "Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease",
                "Get:2 http://security.ubuntu.com/ubuntu noble-security InRelease [126 kB]",
                "Reading package lists... Done",
                "Building dependency tree... Done",
                "12 packages can be upgraded. Run <span class=\"t-amber\">apt list --upgradable</span> to see them.",
            ],
        },
        "s11-apt-install": {
            cmd: "sudo apt install tree",
            out: [
                "Reading package lists... Done",
                "The following NEW packages will be installed:",
                "  tree",
                "Need to get 47.9 kB of archives.",
                "Do you want to continue? [Y/n] Y",
                "Setting up tree (2.1.1-2) ...",
            ],
        },
        "s11-apt-search": {
            cmd: "apt show tree",
            out: [
                "Package: tree",
                "Version: 2.1.1-2",
                "Priority: optional",
                "Installed-Size: 115 kB",
                "Depends: libc6 (&gt;= 2.34)",
                "Description: displays directory tree, in color",
            ],
        },
        "s11-dpkg-l": {
            cmd: "dpkg -S /usr/bin/tree",
            out: [
                "tree: /usr/bin/tree",
            ],
        },
        "s11-local-install": {
            cmd: "sudo apt install ./programa.deb",
            out: [
                "Note, selecting 'programa' instead of './programa.deb'",
                "Setting up programa (1.0) ...",
            ],
        },
        "s11-sources": {
            cmd: "ls /etc/apt/sources.list.d/",
            out: [
                "ubuntu.sources",
            ],
        },
        "s11-apt-key": {
            cmd: "wget -qO- https://sitio.com/clave.asc | sudo gpg --dearmor -o /etc/apt/keyrings/sitio.gpg",
            out: [
                "<span class=\"t-muted\"># (sin salida: la clave se guardó correctamente)</span>",
            ],
        },
        "s11-do-release": {
            cmd: "sudo do-release-upgrade",
            out: [
                "Checking for a new Ubuntu release",
                "No new release found.",
            ],
        },
    });

})(window.LinuxGuide);
