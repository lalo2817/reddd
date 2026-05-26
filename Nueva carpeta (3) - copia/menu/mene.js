document.addEventListener('DOMContentLoaded', () => {
    // Escucha el localStorage para heredar el tema guardado
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Lo aplica automáticamente a la etiqueta HTML del menú
    document.documentElement.setAttribute('data-theme', savedTheme);
});