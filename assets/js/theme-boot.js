/* Se carga en <head>, sin defer, para aplicar el tema antes del primer pintado
 * y evitar el parpadeo oscuro/claro. Debe ser independiente del resto del código. */
(function () {
    var theme = 'dark';
    try { theme = localStorage.getItem('lg:theme') || 'dark'; } catch (e) { /* almacenamiento bloqueado */ }
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
})();
