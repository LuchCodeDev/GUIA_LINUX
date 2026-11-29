/* Simulaciones de terminal — Sección 10.
 * Cada entrada: id -> { cmd, out[] }. "out" son líneas HTML (se unen con \n, white-space: pre-wrap). */
(function (LG) {
    'use strict';

    LG.simulations.register('seccion10', {
        "s10-ip-link": {
            cmd: "ip link",
            out: [
                "1: lo: &lt;LOOPBACK,UP,LOWER_UP&gt; mtu 65536 qdisc noqueue state UNKNOWN mode DEFAULT",
                "    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00",
                "2: ens33: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500 qdisc fq_codel state UP mode DEFAULT",
                "    link/ether 00:0c:29:ab:cd:ef brd ff:ff:ff:ff:ff:ff",
            ],
        },
        "s10-ip-a": {
            cmd: "ip a",
            out: [
                "1: lo: &lt;LOOPBACK,UP,LOWER_UP&gt; mtu 65536 qdisc noqueue state UNKNOWN",
                "    inet 127.0.0.1/8 scope host lo",
                "2: ens33: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500 qdisc fq_codel state UP",
                "    link/ether 00:0c:29:ab:cd:ef brd ff:ff:ff:ff:ff:ff",
                "    inet 192.168.214.176/24 brd 192.168.214.255 scope global dynamic noprefixroute ens33",
            ],
        },
        "s10-ip-route": {
            cmd: "ip r",
            out: [
                "default via 192.168.214.2 dev ens33 proto dhcp metric 100",
                "192.168.214.0/24 dev ens33 proto kernel scope link src 192.168.214.176 metric 100",
            ],
        },
        "s10-traceroute": {
            cmd: "sudo traceroute -T www.google.com",
            out: [
                "traceroute to www.google.com (142.250.78.4), 30 hops max, 60 byte packets",
                " 1  _gateway (192.168.214.2)  0.241 ms  0.201 ms  0.187 ms",
                " 2  192.168.1.1 (192.168.1.1)  1.912 ms  2.044 ms  2.011 ms",
                " 3  * * *",
                "...",
                "10  mad07s25-in-f4.1e100.net (142.250.78.4)  14.320 ms",
            ],
        },
        "s10-tcpdump": {
            cmd: "sudo tcpdump -i ens33 -c 3",
            out: [
                "tcpdump: verbose output suppressed, use -v[v]... for full protocol decode",
                "listening on ens33, link-type EN10MB (Ethernet), snapshot length 262144 bytes",
                "10:12:01.420112 IP 192.168.214.176.52114 &gt; 142.250.78.4.443: Flags [P.], seq 1:42, ack 1, length 41",
                "10:12:01.433871 IP 142.250.78.4.443 &gt; 192.168.214.176.52114: Flags [.], ack 42, length 0",
                "10:12:01.511045 ARP, Request who-has 192.168.214.2 tell 192.168.214.176, length 28",
            ],
        },
        "s10-wireshark": {
            cmd: "wireshark --version",
            out: [
                "Wireshark 4.2.2 (Git commit unknown)",
                "<span class=\"t-muted\"># Se abre una ventana gráfica; selecciona la interfaz (ens33) para empezar a capturar.</span>",
            ],
        },
        "s10-ping": {
            cmd: "ping -c 3 192.168.214.2",
            out: [
                "PING 192.168.214.2 (192.168.214.2) 56(84) bytes of data.",
                "64 bytes from 192.168.214.2: icmp_seq=1 ttl=128 time=0.412 ms",
                "64 bytes from 192.168.214.2: icmp_seq=2 ttl=128 time=0.381 ms",
                "64 bytes from 192.168.214.2: icmp_seq=3 ttl=128 time=0.402 ms",
                "",
                "--- 192.168.214.2 ping statistics ---",
                "3 packets transmitted, 3 received, 0% packet loss, time 2038ms",
            ],
        },
        "s10-nmap": {
            cmd: "sudo nmap -sS 192.168.214.0/24",
            out: [
                "Starting Nmap 7.94 ( https://nmap.org ) at 2026-10-31 10:20 CST",
                "Nmap scan report for 192.168.214.2",
                "Host is up (0.00042s latency).",
                "PORT   STATE SERVICE",
                "53/tcp open  domain",
                "",
                "Nmap scan report for 192.168.214.176",
                "PORT   STATE SERVICE",
                "22/tcp open  ssh",
                "",
                "Nmap done: 256 IP addresses (3 hosts up) scanned in 3.21 seconds",
            ],
        },
        "s10-dhclient": {
            cmd: "sudo dhclient -v ens33",
            out: [
                "Internet Systems Consortium DHCP Client 4.4.3",
                "DHCPDISCOVER on ens33 to 255.255.255.255 port 67 interval 3",
                "DHCPOFFER of 192.168.214.176 from 192.168.214.254",
                "DHCPREQUEST for 192.168.214.176 on ens33 to 255.255.255.255 port 67",
                "DHCPACK of 192.168.214.176 from 192.168.214.254",
                "bound to 192.168.214.176 -- renewal in 755 seconds.",
            ],
        },
        "s10-dig": {
            cmd: "dig +short www.google.com",
            out: [
                "142.250.78.4",
            ],
        },
        "s10-curl": {
            cmd: "curl -sI https://winrar.es/descargas | head -n 3",
            out: [
                "HTTP/2 200",
                "server: nginx",
                "content-type: text/html; charset=UTF-8",
            ],
        },
        "s10-wget": {
            cmd: "wget -b https://releases.ubuntu.com/26.04/ubuntu-26.04-desktop-amd64.iso",
            out: [
                "Continuando en segundo plano, pid 15422.",
                "La salida será escrita a «wget-log».",
            ],
        },
        "s10-ssh": {
            cmd: "ssh osboxes@192.168.1.103",
            out: [
                "The authenticity of host '192.168.1.103 (192.168.1.103)' can't be established.",
                "ED25519 key fingerprint is SHA256:Qm4n0c3...h8w.",
                "Are you sure you want to continue connecting (yes/no/[fingerprint])? yes",
                "Warning: Permanently added '192.168.1.103' (ED25519) to the list of known hosts.",
                "osboxes@192.168.1.103's password: ",
                "Welcome to Ubuntu 26.04 LTS",
                "osboxes@equipo:~$",
            ],
        },
        "s10-ftp": {
            cmd: "ftp 192.168.1.103",
            out: [
                "Connected to 192.168.1.103.",
                "220 (vsFTPd 3.0.5)",
                "Name (192.168.1.103:ruben): osboxes",
                "331 Please specify the password.",
                "Password:",
                "230 Login successful.",
                "ftp&gt;",
            ],
        },
        "s10-sftp": {
            cmd: "sftp demo@test.rebex.net",
            out: [
                "Connected to test.rebex.net.",
                "sftp&gt; ls",
                "pub  readme.txt",
                "sftp&gt; get readme.txt",
                "Fetching /readme.txt to readme.txt",
                "sftp&gt; exit",
            ],
        },
        "s10-ss": {
            cmd: "ss -tul",
            out: [
                "Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port",
                "udp   UNCONN 0      0          127.0.0.53%lo:domain      0.0.0.0:*",
                "tcp   LISTEN 0      128              0.0.0.0:ssh         0.0.0.0:*",
                "tcp   LISTEN 0      32               0.0.0.0:ftp         0.0.0.0:*",
            ],
        },
        "s10-netstat": {
            cmd: "sudo netstat -pnltu",
            out: [
                "Active Internet connections (only servers)",
                "Proto Recv-Q Send-Q Local Address    Foreign Address  State   PID/Program name",
                "tcp        0      0 0.0.0.0:22       0.0.0.0:*        LISTEN  912/sshd",
                "tcp        0      0 0.0.0.0:21       0.0.0.0:*        LISTEN  1280/vsftpd",
                "udp        0      0 127.0.0.53:53    0.0.0.0:*                -",
            ],
        },
    });

})(window.LinuxGuide);
