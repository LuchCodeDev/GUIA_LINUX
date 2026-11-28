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
            title: 'Sistema de Ficheros',
            summary: 'Navegación por rutas, ficheros, editores, visualización, manipulación y búsqueda.',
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
    ];
})(window.LinuxGuide);
