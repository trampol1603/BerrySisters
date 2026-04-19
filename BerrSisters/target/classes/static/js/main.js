// ── Berry Sisters — main.js ──

// ── Dark Mode Toggle ──
(function () {
    const html     = document.documentElement;
    const body     = document.body;
    const STORAGE  = 'bs-theme';

    // Aplica el tema guardado antes de renderizar (evita flash)
    const saved = localStorage.getItem(STORAGE);
    if (saved === 'dark') {
        html.setAttribute('data-theme', 'dark');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const btn  = document.getElementById('darkToggle');
        if (!btn) return;

        const icon = btn.querySelector('i');

        function applyTheme(dark) {
            if (dark) {
                html.setAttribute('data-theme', 'dark');
                icon.className = 'bi bi-sun-fill';
                btn.title      = 'Modo claro';
                localStorage.setItem(STORAGE, 'dark');
            } else {
                html.removeAttribute('data-theme');
                icon.className = 'bi bi-moon-fill';
                btn.title      = 'Modo oscuro';
                localStorage.setItem(STORAGE, 'light');
            }
        }

        // Sincroniza icono con el estado actual al cargar
        applyTheme(html.getAttribute('data-theme') === 'dark');

        btn.addEventListener('click', () => {
            const isDark = html.getAttribute('data-theme') === 'dark';
            applyTheme(!isDark);
        });
    });
})();
