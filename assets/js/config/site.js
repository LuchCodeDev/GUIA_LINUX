/**
 * config/site.js — Configuración del sitio y registro de secciones.
 * ÚNICA fuente de verdad de la navegación: el hub, el menú lateral y el
 * paginador anterior/siguiente se generan a partir de este arreglo.
 *
 * Para agregar un módulo: añade un objeto aquí y crea su página
 * (ver plantillas/seccion.template.html y README.md).
 */
(function (LG) {
    'use strict';

    LG.config.site = {
        name: 'Linux Core Engine',
        brand: 'Enterprise Linux Engine',
        tagline: '// Módulos de Aprendizaje Estructurados',
        year: 2026,
    };

    LG.config.sections = [
        {
            id: 'seccion4',
            number: 4,
            title: 'La Shell de Linux',
            summary: 'Comandos básicos, documentación, expresiones lógicas, alias y atajos de teclado.',
            tone: 'blue',
            href: 'secciones/seccion4.html',
        },
        {
            id: 'seccion5',
            number: 5,
            title: 'Manejo del Sistema de Ficheros',
            summary: 'Navegación por rutas, ficheros, editores, visualización, manipulación, búsqueda y directorios principales.',
            tone: 'green',
            href: 'secciones/seccion5.html',
        },
        {
            id: 'seccion6',
            number: 6,
            title: 'Conceptos Avanzados del Sistema de Ficheros y Shell',
            summary: 'Inodos, enlaces, wildcards, expansiones, comillas y caracteres de escape.',
            tone: 'violet',
            href: 'secciones/seccion6.html',
        },
        {
            id: 'seccion7',
            number: 7,
            title: 'Redirecciones y Pipelines',
            summary: 'stdin, stdout y stderr, redirecciones, /dev/null, pipes y filtros (sort, uniq, wc, grep, head, tail, tee, sed).',
            tone: 'cyan',
            href: 'secciones/seccion7.html',
        },
        {
            id: 'seccion8',
            number: 8,
            title: 'Permisos y Usuarios',
            summary: 'passwd, shadow y group, permisos rwx y octales, umask, setuid, su, sudo, gestión de usuarios y chown.',
            tone: 'amber',
            href: 'secciones/seccion8.html',
        },
        {
            id: 'seccion9',
            number: 9,
            title: 'Procesos en Linux',
            summary: 'ps, top, procesos en segundo plano, señales, servicios con systemd, arranque, apagado y prioridades.',
            tone: 'orange',
            href: 'secciones/seccion9.html',
        },
        {
            id: 'seccion10',
            number: 10,
            title: 'Networking en Linux',
            summary: 'Interfaces, IP, rutas, sniffers, ping y nmap, DHCP y DNS, curl, wget, SSH, FTP, SFTP, ss y netstat.',
            tone: 'red',
            href: 'secciones/seccion10.html',
        },
        {
            id: 'seccion11',
            number: 11,
            title: 'Gestión de Paquetes y Librerías',
            summary: 'apt, dpkg, pacman, dnf y rpm: buscar, instalar, eliminar, actualizar y añadir repositorios.',
            tone: 'blue',
            href: 'secciones/seccion11.html',
        },
        {
            id: 'seccion12',
            number: 12,
            title: 'El Entorno en Linux',
            summary: 'Variables de entorno, PATH, ficheros de inicio de la shell y cómo modificar el entorno.',
            tone: 'green',
            href: 'secciones/seccion12.html',
        },
        {
            id: 'seccion13',
            number: 13,
            title: 'Dispositivos de Almacenamiento Externos',
            summary: 'Dispositivos extraíbles, identificar el nombre del dispositivo, montar y desmontar.',
            tone: 'violet',
            href: 'secciones/seccion13.html',
        },
        {
            id: 'seccion14',
            number: 14,
            title: 'Archivando y Comprimiendo Ficheros',
            summary: 'gzip, bzip2, tar y zip: comprimir, descomprimir y archivar.',
            tone: 'cyan',
            href: 'secciones/seccion14.html',
        },
        {
            id: 'seccion15',
            number: 15,
            title: 'Expresiones Regulares y Búsquedas Avanzadas',
            summary: 'grep, anclas, corchetes, clases POSIX, alternancia, grupos y cuantificadores.',
            tone: 'amber',
            href: 'secciones/seccion15.html',
        },
        {
            id: 'seccion16',
            number: 16,
            title: 'Introducción a Shell Script',
            summary: 'Qué es un shell script, shebang y comentarios, el proyecto nmap-parser, variables, constantes, here documents, funciones, parámetros y variables locales.',
            tone: 'orange',
            href: 'secciones/seccion16.html',
        },
        {
            id: 'seccion17',
            number: 17,
            title: 'Shell Script: Control de Flujo',
            summary: 'if y test, [[ ]], AND/OR/NOT, exit, bucles for, while y until, break y continue, case y el proyecto final.',
            tone: 'red',
            href: 'secciones/seccion17.html',
        },
        {
            id: 'seccion18',
            number: 18,
            title: 'Shell Script: Otros Componentes Importantes',
            summary: 'read, argumentos del script, $@ y shift, source, arrays, operadores && y || y el código del proyecto final.',
            tone: 'blue',
            href: 'secciones/seccion18.html',
        },
    ];
})(window.LinuxGuide);
