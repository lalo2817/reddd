document.addEventListener("DOMContentLoaded", () => {
    // --- COMPROBACIÓN INMEDIATA DEL TEMA ---
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    const messageInput = document.getElementById("messageInput");
    const sendBtn = document.getElementById("sendBtn");
    const chatMessages = document.getElementById("chatMessages");
    
    // Selectores para la navegación móvil responsiva estilo App nativa
    const interfaceContainer = document.getElementById("interfaceContainer");
    const openChatBtn = document.getElementById("openChatBtn");
    const backToChatsBtn = document.getElementById("backToChatsBtn");

    // --- MANEJO DE VISTAS (SPA) Y BOTÓN ATRÁS DEL TELÉFONO ---

    function mostrarListaChats() {
        interfaceContainer.classList.remove("view-messages");
        interfaceContainer.classList.add("view-chats");
    }

    function abrirVentanaConversacion() {
        interfaceContainer.classList.remove("view-chats");
        interfaceContainer.classList.add("view-messages");
        
        // Hacer scroll automático al último mensaje recibido/enviado
        setTimeout(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 50);

        // CONTROL APARATO FÍSICO: Insertamos un estado virtual en el historial del teléfono
        if (window.innerWidth <= 768) {
            history.pushState({ vista: "chat_activo" }, "");
        }
    }

    // Al presionar un chat activo en la lista
    if (openChatBtn) {
        openChatBtn.addEventListener("click", abrirVentanaConversacion);
    }

    // Al presionar la flecha atrás integrada en tu diseño HTML (←)
    if (backToChatsBtn) {
        backToChatsBtn.addEventListener("click", (e) => {
            e.stopPropagation(); 
            // Si el usuario usa tu botón de la interfaz, quitamos el estado del historial para no descuadrar
            if (window.history.state && window.history.state.vista === "chat_activo") {
                window.history.back();
            } else {
                mostrarListaChats();
            }
        });
    }

    // INTERCEPCIÓN DEL BOTÓN ATRÁS NATIVO DEL TELÉFONO
    window.addEventListener("popstate", (event) => {
        // Si el usuario regresa y ya no está el estado de "chat_activo", volvemos a la lista
        if (interfaceContainer.classList.contains("view-messages")) {
            mostrarListaChats();
        }
    });


    // --- AJUSTES AUXILIARES PARA EVITAR DESPLAZAMIENTOS CON EL TECLADO VIRTUAL ---
    if (messageInput && chatMessages) {
        messageInput.addEventListener("focus", () => {
            // Un pequeño delay permite que el teclado del teléfono se despliegue 
            // completamente sin romper el layout, garantizando ver el último mensaje.
            setTimeout(() => {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 150);
        });
    }

    const searchInput = document.querySelector('.search-box-premium input');
    if (searchInput) {
        searchInput.addEventListener("focus", () => {
            // Evita desplazamientos raros de la pantalla global al buscar amigos en móvil
            if (window.innerWidth <= 768) {
                window.scrollTo(0, 0);
            }
        });
    }


    // --- SISTEMA INTERACTIVO DE MENSAJERÍA ---
    function sendMessage() {
        const messageText = messageInput.value.trim();
        
        if (messageText !== "") {
            const msgRow = document.createElement("div");
            msgRow.classList.add("msg-row", "outgoing-row");

            const msgBubble = document.createElement("div");
            msgBubble.classList.add("msg-bubble-premium");

            const textParagraph = document.createElement("p");
            textParagraph.textContent = messageText;

            const timestamp = document.createElement("span");
            timestamp.classList.add("msg-timestamp");
            
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            timestamp.textContent = `${hours}:${minutes}`;

            msgBubble.appendChild(textParagraph);
            msgBubble.appendChild(timestamp);
            msgRow.appendChild(msgBubble);
            chatMessages.appendChild(msgRow);

            messageInput.value = "";

            // Ajuste suave del scroll hacia abajo tras enviar
            chatMessages.scrollTo({
                top: chatMessages.scrollHeight,
                behavior: 'smooth'
            });
        }
    }

    sendBtn.addEventListener("click", sendMessage);
    messageInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
    });
});