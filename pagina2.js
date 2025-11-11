// Variables globales
let userAge = null;
let userName = '';

// Limpiar localStorage al recargar la página (solo edad para página 2)
function clearStorageOnLoad() {
    localStorage.removeItem('userAge');
    console.log('Edad del localStorage eliminada al cargar la página 2');
    
    // Limpiar variable global también
    userAge = null;
    
    // Limpiar display de la edad
    const ageMessage = document.getElementById('age-message');
    if (ageMessage) {
        ageMessage.textContent = '';
    }
}

// Limpiar localStorage cuando se cierra o recarga la página
window.addEventListener('beforeunload', function() {
    localStorage.removeItem('userAge');
    console.log('Edad del localStorage eliminada al salir de página 2');
});

// Función que se ejecuta cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página 2 cargada correctamente');
    
    // Limpiar datos previos al cargar
    clearStorageOnLoad();
    
    // Mensaje de bienvenida inicial
    showWelcomeMessage();
    
    // Preguntar la edad automáticamente después de un breve delay
    setTimeout(() => {
        askUserAge();
    }, 1000);
    
    // Añadir efectos interactivos a las imágenes
    addImageInteractions();
    
    // Inicializar efectos de entrada
    initializeEntryAnimations();
});

// Función para mostrar mensaje de bienvenida inicial
function showWelcomeMessage() {
    const welcomeElement = document.getElementById('welcome-message');
    welcomeElement.textContent = '¡Bienvenido a nuestra galería de imágenes! 🎨';
}

// Función para preguntar la edad del usuario
function askUserAge() {
    const ageInput = prompt(
        '🎂 ¡Hola! 🎂\n\n' +
        'Para personalizar tu experiencia en la galería,\n' +
        '¿podrías decirnos tu edad?\n\n' +
        'Ingresa tu edad (solo números):'
    );
    
    if (ageInput !== null && ageInput.trim() !== '') {
        const age = parseInt(ageInput.trim());
        
        if (!isNaN(age) && age > 0 && age < 150) {
            setUserAge(age);
            showAgeMessage();
        } else {
            alert('Por favor, ingresa una edad válida (número entre 1 y 149)');
            setTimeout(askUserAge, 1000);
        }
    } else {
        // Si cancela o no ingresa nada
        const retry = confirm(
            '¿Prefieres continuar sin ingresar tu edad?\n\n' +
            'Haz clic en "Aceptar" para continuar\n' +
            'o "Cancelar" para ingresar tu edad'
        );
        
        if (!retry) {
            setTimeout(askUserAge, 500);
        } else {
            setUserAge(25); // Edad por defecto
            showAgeMessage('default');
        }
    }
}

// Función para establecer la edad del usuario
function setUserAge(age) {
    userAge = age;
    
    // No guardamos en localStorage ya que se limpia al recargar
    // localStorage.setItem('userAge', userAge);
    
    // Actualizar la visualización
    updateAgeDisplay();
}

// Función para mostrar mensaje según la edad
function showAgeMessage(type = 'normal') {
    const ageElement = document.getElementById('age-message');
    let message = '';
    
    if (type === 'silent') {
        // Modo silencioso - solo actualizar sin celebración
        updateAgeDisplay();
        personalizeExperience();
        return;
    } else if (type === 'default') {
        message = '🎭 Continuando con experiencia estándar';
    } else if (userAge > 20) {
        message = `🎉 ¡Genial! Con ${userAge} años eres mayor de 20. ¡Disfruta la galería completa! 🌟`;
    } else {
        message = `🌟 Con ${userAge} años tienes una perspectiva fresca. ¡Perfecto para apreciar el arte! 🎨`;
    }
    
    // Animación de transición
    ageElement.style.transform = 'scale(0.8)';
    ageElement.style.opacity = '0';
    
    setTimeout(() => {
        ageElement.textContent = message;
        ageElement.style.transform = 'scale(1)';
        ageElement.style.opacity = '1';
        ageElement.style.transition = 'all 0.5s ease';
    }, 300);
    
    // Personalizar experiencia según edad
    personalizeExperience();
}

// Función para actualizar la visualización de la edad
function updateAgeDisplay() {
    const ageElement = document.getElementById('age-message');
    
    if (userAge !== null) {
        if (userAge > 20) {
            ageElement.innerHTML = `
                <span style="color: #27ae60;">🎉 Edad:</span> 
                <span style="color: #2c3e50; font-weight: bold;">${userAge} años (Mayor de 20)</span>
            `;
        } else {
            ageElement.innerHTML = `
                <span style="color: #f39c12;">🌟 Edad:</span> 
                <span style="color: #2c3e50; font-weight: bold;">${userAge} años (Joven artista)</span>
            `;
        }
    }
}

// Función para mostrar celebración de edad - SIMPLIFICADA
function showAgeCelebration(emojis) {
    // Simplificada - sin animaciones pesadas
    console.log('Celebración:', emojis);
}

// Función para personalizar la experiencia según la edad
function personalizeExperience() {
    const images = document.querySelectorAll('.image-item');
    
    if (userAge > 20) {
        // Experiencia para adultos
        images.forEach((img, index) => {
            img.style.animationDuration = `${3 + index * 0.5}s`;
        });
        
        // Mensaje en consola
        console.log('Modo adulto activado');
        
    } else {
        // Experiencia para jóvenes
        images.forEach((img, index) => {
            img.style.animationDuration = `${2 + index * 0.3}s`;
        });
        
        // Mensaje en consola
        console.log('Modo joven activado');
    }
}

// Función para mostrar información especial de las imágenes
function showImageInfo(imageElement, mode) {
    // Función simplificada - sin alertas molestas
    console.log(`Imagen clickeada en modo: ${mode}`);
}

// Función para mostrar mensajes especiales - SIMPLIFICADA
function showSpecialMessage(message) {
    console.log('Mensaje especial:', message);
}

// Función para verificar datos guardados sin prompts automáticos
function checkSavedUserData() {
    const savedAge = localStorage.getItem('userAge');
    if (savedAge) {
        setUserAge(parseInt(savedAge));
        showAgeMessage('silent');
    }
}

// Función para verificar nombre guardado
function checkSavedUserName() {
    userName = localStorage.getItem('userName') || '';
    if (userName && userName !== 'Invitado') {
        const welcomeElement = document.getElementById('welcome-message');
        setTimeout(() => {
            welcomeElement.textContent = `¡Hola de nuevo, ${userName}! 👋 Bienvenido a la galería`;
        }, 1000);
    }
}

// Función para añadir interacciones a las imágenes
function addImageInteractions() {
    const images = document.querySelectorAll('.image-item');
    
    images.forEach((item, index) => {
        // Animación de entrada secuencial
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.8s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 200 * (index + 1));
    });
}

// Función para easter egg (huevo de pascua)
function showEasterEgg(imageIndex) {
    // Función simplificada - sin alertas
    console.log(`Easter egg encontrado en imagen ${imageIndex}`);
    
    // Efecto especial en la imagen
    const images = document.querySelectorAll('.image-item');
    const targetImage = images[imageIndex];
    
    targetImage.style.filter = 'hue-rotate(180deg)';
    setTimeout(() => {
        targetImage.style.filter = '';
    }, 1000);
}

// Función para inicializar animaciones de entrada
function initializeEntryAnimations() {
    const elements = [
        '.welcome-section',
        '.navigation',
        '.gallery-title',
        '.info-section'
    ];
    
    elements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 1s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 300 * index);
        }
    });
}

// Función para navegar a otras páginas
function goToPage(pageName) {
    // Navegar directamente sin confirmación molesta
    console.log(`Navegando a: ${pageName}`);
    
    // Efecto de transición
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
        'index.html': 'la página principal 🏠',
        'index.html': 'la página 1 📄',
        'pagina3.html': 'la página 3 📚'
    };
    return titles[pageName] || 'la página seleccionada';
}

// Función para verificar edad guardada (opcional)
function checkSavedAge() {
    const savedAge = localStorage.getItem('userAge');
    if (savedAge) {
        const usesSavedAge = confirm(
            `¿Sigues teniendo ${savedAge} años?\n\n` +
            `Haz clic en "Aceptar" para continuar\n` +
            `o "Cancelar" para actualizar tu edad`
        );
        
        if (usesSavedAge) {
            setUserAge(parseInt(savedAge));
            showAgeMessage();
            return true;
        }
    }
    return false;
}

// Exposer funciones para debugging
window.clearUserData = () => {
    localStorage.removeItem('userAge');
    localStorage.removeItem('userName');
    userAge = null;
    userName = '';
    location.reload();
};

// Función de limpieza al cerrar (sin mensajes molestos)
window.addEventListener('beforeunload', () => {
    // Limpiar timers si existen
    console.log('Cerrando página de galería');
});