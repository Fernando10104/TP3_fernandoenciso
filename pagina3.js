// Variables globales
let lastCalculation = '';

// Limpiar localStorage al recargar cualquier página
function clearStorageOnLoad() {
    localStorage.removeItem('userName');
    localStorage.removeItem('userAge');
    localStorage.removeItem('lastCalculation');
    console.log('Datos del localStorage eliminados al cargar la página');
}

// Limpiar localStorage cuando se cierra o recarga la página
window.addEventListener('beforeunload', function() {
    localStorage.removeItem('userName');
    localStorage.removeItem('userAge');
    localStorage.removeItem('lastCalculation');
    console.log('Datos del localStorage eliminados al salir');
});

// Función que se ejecuta cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    // Limpiar datos previos al cargar
    clearStorageOnLoad();
    console.log('Página 3 - Calculadora cargada correctamente');
    
    // Inicializar efectos
    initializePageEffects();
    
    // Añadir efectos a los botones
    addButtonEffects();
});

// Función para inicializar efectos de la página
function initializePageEffects() {
    // Efecto de entrada para elementos
    const elements = [
        '.main-title',
        '.navigation',
        '.description-section',
        '.table-container',
        '.results-area'
    ];
    
    elements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 200 * index);
        }
    });
}

// Función para añadir efectos a los botones
function addButtonEffects() {
    const jsButtons = document.querySelectorAll('.js-button');
    
    jsButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            if (navigator.vibrate) {
                navigator.vibrate(30);
            }
        });
        
        button.addEventListener('click', () => {
            if (navigator.vibrate) {
                navigator.vibrate([50, 30, 50]);
            }
        });
    });
}

// FUNCIÓN SUMA
function performAddition() {
    console.log('Ejecutando suma...');
    
    // Mostrar mensaje inicial
    alert('🔢 SUMA\n\nVamos a sumar 2 números.\nIngresa los valores cuando se te solicite.');
    
    // Solicitar primer número
    let num1 = prompt('📊 SUMA - Paso 1 de 2\n\nIngresa el primer número:');
    
    if (num1 === null) {
        alert('❌ Operación cancelada');
        return;
    }
    
    // Validar primer número
    num1 = parseFloat(num1);
    if (isNaN(num1)) {
        alert('❌ Error: El primer valor debe ser un número válido');
        return;
    }
    
    // Solicitar segundo número
    let num2 = prompt(`📊 SUMA - Paso 2 de 2\n\nPrimer número: ${num1}\nIngresa el segundo número:`);
    
    if (num2 === null) {
        alert('❌ Operación cancelada');
        return;
    }
    
    // Validar segundo número
    num2 = parseFloat(num2);
    if (isNaN(num2)) {
        alert('❌ Error: El segundo valor debe ser un número válido');
        return;
    }
    
    // Realizar cálculo
    const result = num1 + num2;
    
    // Mostrar resultado
    const resultMessage = `✅ RESULTADO DE SUMA\n\n${num1} + ${num2} = ${result}`;
    alert(resultMessage);
    
    // Actualizar display de resultado
    updateResultDisplay(`Suma: ${num1} + ${num2} = ${result}`);
    
    // Guardar último cálculo
    lastCalculation = `Suma: ${num1} + ${num2} = ${result}`;
    
    console.log(`Suma completada: ${num1} + ${num2} = ${result}`);
}

// FUNCIÓN DIVISIÓN
function performDivision() {
    console.log('Ejecutando división...');
    
    // Mostrar mensaje inicial
    alert('🔢 DIVISIÓN\n\nVamos a dividir el 1ro número con el 2do.\nIngresa los valores cuando se te solicite.');
    
    // Solicitar primer número
    let num1 = prompt('📊 DIVISIÓN - Paso 1 de 2\n\nIngresa el primer número (dividendo):');
    
    if (num1 === null) {
        alert('❌ Operación cancelada');
        return;
    }
    
    // Validar primer número
    num1 = parseFloat(num1);
    if (isNaN(num1)) {
        alert('❌ Error: El primer valor debe ser un número válido');
        return;
    }
    
    // Solicitar segundo número
    let num2 = prompt(`📊 DIVISIÓN - Paso 2 de 2\n\nPrimer número: ${num1}\nIngresa el segundo número (divisor):`);
    
    if (num2 === null) {
        alert('❌ Operación cancelada');
        return;
    }
    
    // Validar segundo número
    num2 = parseFloat(num2);
    if (isNaN(num2)) {
        alert('❌ Error: El segundo valor debe ser un número válido');
        return;
    }
    
    // Validar división por cero
    if (num2 === 0) {
        alert('❌ Error: No se puede dividir por cero');
        return;
    }
    
    // Realizar cálculo
    const result = num1 / num2;
    
    // Mostrar resultado
    const resultMessage = `✅ RESULTADO DE DIVISIÓN\n\n${num1} ÷ ${num2} = ${result}`;
    alert(resultMessage);
    
    // Actualizar display de resultado
    updateResultDisplay(`División: ${num1} ÷ ${num2} = ${result}`);
    
    // Guardar último cálculo
    lastCalculation = `División: ${num1} ÷ ${num2} = ${result}`;
    
    console.log(`División completada: ${num1} ÷ ${num2} = ${result}`);
}

// FUNCIÓN PROMEDIO
function performAverage() {
    console.log('Ejecutando promedio...');
    
    // Mostrar mensaje inicial
    alert('🔢 PROMEDIO\n\nVamos a promediar 2 números.\nIngresa los valores cuando se te solicite.');
    
    // Solicitar primer número
    let num1 = prompt('📊 PROMEDIO - Paso 1 de 2\n\nIngresa el primer número:');
    
    if (num1 === null) {
        alert('❌ Operación cancelada');
        return;
    }
    
    // Validar primer número
    num1 = parseFloat(num1);
    if (isNaN(num1)) {
        alert('❌ Error: El primer valor debe ser un número válido');
        return;
    }
    
    // Solicitar segundo número
    let num2 = prompt(`📊 PROMEDIO - Paso 2 de 2\n\nPrimer número: ${num1}\nIngresa el segundo número:`);
    
    if (num2 === null) {
        alert('❌ Operación cancelada');
        return;
    }
    
    // Validar segundo número
    num2 = parseFloat(num2);
    if (isNaN(num2)) {
        alert('❌ Error: El segundo valor debe ser un número válido');
        return;
    }
    
    // Realizar cálculo
    const result = (num1 + num2) / 2;
    
    // Mostrar resultado
    const resultMessage = `✅ RESULTADO DE PROMEDIO\n\nPromedio de ${num1} y ${num2} = ${result}`;
    alert(resultMessage);
    
    // Actualizar display de resultado
    updateResultDisplay(`Promedio: (${num1} + ${num2}) ÷ 2 = ${result}`);
    
    // Guardar último cálculo
    lastCalculation = `Promedio: (${num1} + ${num2}) ÷ 2 = ${result}`;
    
    console.log(`Promedio completado: (${num1} + ${num2}) ÷ 2 = ${result}`);
}

// Función para actualizar el display de resultados
function updateResultDisplay(resultText) {
    const resultElement = document.getElementById('last-result');
    
    if (resultElement) {
        // Añadir clase de animación
        resultElement.classList.add('updated');
        
        // Actualizar texto
        resultElement.textContent = resultText;
        
        // Remover clase después de la animación
        setTimeout(() => {
            resultElement.classList.remove('updated');
        }, 600);
        
        // Efecto de celebración
        showCalculationCelebration();
    }
}

// Función para mostrar celebración de cálculo
function showCalculationCelebration() {
    const celebration = document.createElement('div');
    celebration.innerHTML = '🎉 ✨ 🎊 ⭐ 🌟';
    celebration.style.cssText = `
        position: fixed;
        top: 20%;
        left: 50%;
        transform: translateX(-50%);
        font-size: 2rem;
        z-index: 1000;
        animation: calculationCelebration 2s ease-out;
        pointer-events: none;
    `;
    
    // Añadir animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes calculationCelebration {
            0% { 
                opacity: 0; 
                transform: translateX(-50%) translateY(30px) scale(0.5); 
            }
            50% { 
                opacity: 1; 
                transform: translateX(-50%) translateY(0px) scale(1.2); 
            }
            100% { 
                opacity: 0; 
                transform: translateX(-50%) translateY(-30px) scale(0.8); 
            }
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
    }, 2000);
}

// Función para navegar a otras páginas
function goToPage(pageName) {
    // Solo mostrar confirmación si hay cálculos importantes
    if (lastCalculation) {
        const shouldNavigate = confirm(
            `🧮 Tienes un cálculo guardado:\n${lastCalculation}\n\n¿Seguro que quieres salir?`
        );
        
        if (!shouldNavigate) {
            return;
        }
    }
    
    // Navegar con transición suave
    console.log(`Navegando a: ${pageName}`);
    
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
        'index.html': 'la página de productos 📊',
        'pagina2.html': 'la galería de imágenes 🖼️'
    };
    return titles[pageName] || 'la página seleccionada';
}

// Funciones de utilidad adicionales
function clearResults() {
    const resultElement = document.getElementById('last-result');
    if (resultElement) {
        resultElement.textContent = 'Ningún cálculo realizado aún';
        lastCalculation = '';
    }
}

function showCalculationHistory() {
    if (lastCalculation) {
        alert(`📊 HISTORIAL DE CÁLCULOS\n\nÚltimo cálculo:\n${lastCalculation}`);
    } else {
        alert('📊 HISTORIAL DE CÁLCULOS\n\nNo hay cálculos realizados aún.');
    }
}

// Funciones adicionales para mejorar la experiencia
function showHelp() {
    const helpMessage = `
🔢 AYUDA DE LA CALCULADORA

📊 SUMA:
- Suma dos números
- Ejemplo: 5 + 3 = 8

📊 DIVISIÓN:
- Divide el primer número con el segundo
- Ejemplo: 10 ÷ 2 = 5

📊 PROMEDIO:
- Promedia dos números
- Ejemplo: (4 + 8) ÷ 2 = 6

💡 CONSEJOS:
- Usa números decimales si es necesario
- No se puede dividir por cero
- Puedes cancelar en cualquier momento
- Los resultados se muestran abajo
    `;
    
    alert(helpMessage);
}

// Atajos de teclado
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.key === 's') {
        event.preventDefault();
        performAddition();
    } else if (event.ctrlKey && event.key === 'd') {
        event.preventDefault();
        performDivision();
    } else if (event.ctrlKey && event.key === 'p') {
        event.preventDefault();
        performAverage();
    } else if (event.key === 'F1') {
        event.preventDefault();
        showHelp();
    }
});

// Exponer funciones globalmente para debugging
window.performAddition = performAddition;
window.performDivision = performDivision;
window.performAverage = performAverage;
window.clearResults = clearResults;
window.showHelp = showHelp;
window.goToPage = goToPage;

// Mensaje de carga completada
console.log('Calculadora lista. Atajos disponibles:');
console.log('- Ctrl+S: Suma');
console.log('- Ctrl+D: División');
console.log('- Ctrl+P: Promedio');
console.log('- F1: Ayuda');