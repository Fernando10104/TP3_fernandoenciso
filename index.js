// Variables globales
let userName = '';

// Limpiar localStorage al recargar la página (solo nombre para página 1)
function clearStorageOnLoad() {
    localStorage.removeItem('userName');
    console.log('Nombre del localStorage eliminado al cargar la página 1');
    
    // Limpiar variable global también
    userName = '';
    
    // Limpiar display del nombre
    const userDisplay = document.getElementById('user-display');
    if (userDisplay) {
        userDisplay.textContent = '';
    }
}

// Limpiar localStorage cuando se cierra o recarga la página
window.addEventListener('beforeunload', function() {
    localStorage.removeItem('userName');
    console.log('Nombre del localStorage eliminado al salir de página 1');
});

// Función que se ejecuta cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    try {
        console.log('Página 1 cargada correctamente');
        
        // Limpiar datos previos al cargar
        clearStorageOnLoad();
        
        // Mensaje de bienvenida inicial
        showWelcomeMessage();
        
        // Preguntar el nombre automáticamente después de un breve delay
        setTimeout(() => {
            askUserName();
        }, 1000);
        
        // Añadir efectos de sonido simulados (opcional)
        addSoundEffects();
        
        // Verificar que los botones existen
        const buttons = document.querySelectorAll('.animated-button');
        console.log(`Se encontraron ${buttons.length} botones`);
        
        // Añadir listeners adicionales de respaldo
        buttons.forEach((button, index) => {
            button.addEventListener('click', function(e) {
                console.log(`Botón ${index + 1} clickeado`);
            });
        });
        
    } catch (error) {
        console.error('Error al cargar la página:', error);
    }
});

// Función para mostrar mensaje de bienvenida inicial
function showWelcomeMessage() {
    const welcomeElement = document.getElementById('welcome-message');
    const messages = [
        '¡Hola! Bienvenido a nuestra página',
        '¡Qué alegría tenerte aquí!',
        '¡Prepárate para una experiencia increíble!',
        '¡Bienvenido a nuestro mundo digital!'
    ];
    
    let currentMessage = 0;
    
    // Cambiar mensaje cada 3 segundos
    const messageInterval = setInterval(() => {
        welcomeElement.style.opacity = '0';
        setTimeout(() => {
            welcomeElement.textContent = messages[currentMessage];
            welcomeElement.style.opacity = '1';
            currentMessage = (currentMessage + 1) % messages.length;
        }, 300);
    }, 3000);
    
    // Detener el cambio de mensajes después de que el usuario ingrese su nombre
    setTimeout(() => {
        if (userName) {
            clearInterval(messageInterval);
        }
    }, 15000);
}

// Función para preguntar el nombre del usuario
function askUserName() {
    // Crear un prompt personalizado más elegante
    const userName = prompt(
        '🎉 ¡Hola! 🎉\n\n' +
        'Para brindarte una experiencia personalizada,\n' +
        '¿podrías decirnos tu nombre y apellido?\n\n' +
        'Escribe tu nombre y apellido aquí:'
    );
    
    if (userName && userName.trim() !== '') {
        setUserName(userName.trim());
        showPersonalizedWelcome();
    } else {
        // Si no ingresa nombre, usar un nombre por defecto
        setTimeout(() => {
            const retry = confirm(
                '¿Prefieres continuar sin ingresar tu nombre?\n\n' +
                'Haz clic en "Aceptar" para continuar como invitado\n' +
                'o "Cancelar" para ingresar tu nombre'
            );
            
            if (!retry) {
                askUserName(); // Preguntar de nuevo
            } else {
                setUserName('Invitado');
                showPersonalizedWelcome();
            }
        }, 500);
    }
}

// Función para establecer el nombre del usuario
function setUserName(name) {
    userName = name;
    
    // No guardamos en localStorage ya que se limpia al recargar
    // localStorage.setItem('userName', userName);
    
    // Actualizar la visualización del nombre
    updateUserDisplay();
    
    // Ocultar botón de ingresar nombre
    const nameButton = document.getElementById('name-button');
    if (nameButton) {
        nameButton.classList.add('hidden');
    }
}

// Función para mostrar bienvenida personalizada
function showPersonalizedWelcome() {
    const welcomeElement = document.getElementById('welcome-message');
    const userDisplay = document.getElementById('user-display');
    
    // Mensajes personalizados
    const personalizedMessages = [
        `¡Hola ${userName}! 👋 Es un placer tenerte aquí`,
        `¡Bienvenido/a ${userName}! 🌟 Disfruta tu visita`,
        `¡Qué alegría verte ${userName}! 🎊 Explora nuestro contenido`,
        `¡Hola ${userName}! 💫 Prepárate para una experiencia única`
    ];
    
    // Seleccionar mensaje aleatorio
    const randomMessage = personalizedMessages[Math.floor(Math.random() * personalizedMessages.length)];
    
    // Animación de transición
    welcomeElement.style.transform = 'scale(0.8)';
    welcomeElement.style.opacity = '0';
    
    setTimeout(() => {
        welcomeElement.textContent = randomMessage;
        welcomeElement.style.transform = 'scale(1)';
        welcomeElement.style.opacity = '1';
        welcomeElement.style.transition = 'all 0.5s ease';
    }, 300);
    
    // Mostrar celebración
    showCelebration();
}

// Función para actualizar la visualización del nombre
function updateUserDisplay() {
    const userDisplay = document.getElementById('user-display');
    
    if (userName && userName !== 'Invitado') {
        userDisplay.innerHTML = `
            <span style="color: #e74c3c;">👤 Usuario:</span> 
            <span style="color: #2c3e50; font-weight: bold;">${userName}</span>
        `;
    } else if (userName === 'Invitado') {
        userDisplay.innerHTML = `
            <span style="color: #f39c12;">🎭 Modo:</span> 
            <span style="color: #2c3e50; font-weight: bold;">Invitado</span>
        `;
    }
    
    // Animación del nombre
    userDisplay.style.animation = 'none';
    setTimeout(() => {
        userDisplay.style.animation = 'nameGlow 2s ease-in-out infinite alternate';
    }, 100);
}

// Función para mostrar celebración
function showCelebration() {
    // Crear elementos de celebración
    const celebration = document.createElement('div');
    celebration.innerHTML = '🎉 🎊 ✨ 🌟 🎈';
    celebration.style.cssText = `
        position: fixed;
        top: 20%;
        left: 50%;
        transform: translateX(-50%);
        font-size: 2rem;
        z-index: 1000;
        animation: celebrationFade 3s ease-out;
        pointer-events: none;
    `;
    
    // Añadir animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes celebrationFade {
            0% { opacity: 0; transform: translateX(-50%) translateY(20px) scale(0.5); }
            50% { opacity: 1; transform: translateX(-50%) translateY(0px) scale(1.2); }
            100% { opacity: 0; transform: translateX(-50%) translateY(-20px) scale(0.8); }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(celebration);
    
    // Remover después de la animación
    setTimeout(() => {
        if (celebration.parentNode) {
            celebration.parentNode.removeChild(celebration);
        }
        if (style.parentNode) {
            style.parentNode.removeChild(style);
        }
    }, 3000);
}

// Función para navegar a otras páginas
function goToPage(pageName) {
    // Navegar directamente sin confirmación molesta
    console.log(`Navegando a: ${pageName}`);
    
    // Efecto de transición antes de navegar
    document.body.style.opacity = '0.8';
    document.body.style.transform = 'scale(0.98)';
    document.body.style.transition = 'all 0.2s ease';
    
    setTimeout(() => {
        window.location.href = pageName;
    }, 200);
}

// Función auxiliar para obtener títulos de página
function getPageTitle(pageName) {
    const titles = {
        'index.html': 'Productos 📊',
        'pagina2.html': 'Galería de Imágenes �️',
        'pagina3.html': 'Contenido 📚'
    };
    return titles[pageName] || 'la página seleccionada';
}

// Función para añadir efectos de sonido simulados
function addSoundEffects() {
    const buttons = document.querySelectorAll('.animated-button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            // Simular efecto de sonido con vibración (si está disponible)
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
            
            // Efecto visual adicional
            button.style.filter = 'brightness(1.1)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.filter = 'brightness(1)';
        });
        
        button.addEventListener('click', () => {
            // Vibración al hacer clic
            if (navigator.vibrate) {
                navigator.vibrate([100, 50, 100]);
            }
            
            // Efecto visual de clic
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        });
    });
}

// Función para verificar datos guardados sin prompts automáticos
function checkSavedUserData() {
    const savedName = localStorage.getItem('userName');
    if (savedName && savedName !== 'Invitado') {
        setUserName(savedName);
        const welcomeElement = document.getElementById('welcome-message');
        setTimeout(() => {
            welcomeElement.textContent = `¡Hola de nuevo, ${savedName}! 👋`;
        }, 1000);
    }
}

// Función para verificar si hay un nombre guardado (solo cuando se solicite)
function checkSavedUser() {
    const savedName = localStorage.getItem('userName');
    if (savedName && savedName !== 'Invitado') {
        const usesSavedName = confirm(
            `¡Hola de nuevo! 👋\n\n` +
            `¿Eres ${savedName}?\n\n` +
            `Haz clic en "Aceptar" para continuar como ${savedName}\n` +
            `o "Cancelar" para ingresar un nuevo nombre`
        );
        
        if (usesSavedName) {
            setUserName(savedName);
            showPersonalizedWelcome();
            return true;
        }
    }
    return false;
}



// Función para limpiar datos del usuario (opcional)
function clearUserData() {
    localStorage.removeItem('userName');
    userName = '';
    updateUserDisplay();
    location.reload();
}

// Función de navegación directa (sin confirmación)
function goToPageDirect(pageName) {
    console.log(`Navegando directamente a: ${pageName}`);
    window.location.href = pageName;
}

// Exposer algunas funciones globalmente para debugging
window.clearUserData = clearUserData;
window.askUserName = askUserName;
window.goToPage = goToPage;
window.goToPageDirect = goToPageDirect;