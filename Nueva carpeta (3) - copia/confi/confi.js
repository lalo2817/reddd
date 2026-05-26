document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Al cargar, lee la memoria del navegador. Si no existe, usa 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Lo aplicamos en la raíz de la etiqueta HTML
    document.documentElement.setAttribute('data-theme', savedTheme);

    if (!themeToggleBtn) {
        console.error("Bro, no se encontró el botón con el ID 'theme-toggle'. Revisa tu HTML.");
        return;
    }

    // Evento de escucha para el clic en cambiar de tema
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        // Actualiza el atributo HTML y lo guarda en memoria
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
});