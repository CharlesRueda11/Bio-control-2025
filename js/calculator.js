// calculator.js - Calculadora de Precios Bio Control Care
// Este archivo debe ir en la carpeta js/

// Datos de precios y configuración
const calculatorData = {
    prices: {
        'agua-potable': 149500,
        'agua-recreativa': 135000,
        'agua-concesion': 125000,
        'agua-industrial': 160000,
        'solo-fisicoquimico': 89500,
        'solo-microbiologico': 75000
    },
    locationCosts: {
        'bucaramanga': 0,
        'area-metropolitana': 25000,
        'santander': 50000,
        'fuera-santander': 100000,
        'cliente-envia': 0
    },
    discounts: {
        'mensual': 5,
        'bimestral': 3,
        'trimestral': 8
    },
    expressService: 30000
};

// Función para abrir el modal de la calculadora
function openCalculatorModal() {
    const modal = document.getElementById('calculator-modal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Función para cerrar el modal de la calculadora
function closeCalculatorModal() {
    const modal = document.getElementById('calculator-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Función para formatear precios en pesos colombianos
function formatPrice(price) {
    return "$" + price.toLocaleString('es-CO');
}

// Función principal para calcular el precio
function calculateModalPrice() {
    const analysisType = document.getElementById('modal-analysis-type');
    const sampleCount = parseInt(document.getElementById('modal-sample-count').value) || 1;
    const location = document.getElementById('modal-location');
    const frequency = document.getElementById('modal-frequency');
    const rushService = document.getElementById('modal-rush-service');

    // Verificar que todos los elementos existen
    if (!analysisType || !location || !frequency) {
        console.error('Elementos de la calculadora no encontrados');
        return;
    }

    // Si no hay tipo de análisis seleccionado, mostrar estado inicial
    if (!analysisType.value) {
        showNoSelection();
        return;
    }

    // Calcular precios usando los datos del data attribute
    const basePrice = parseInt(analysisType.options[analysisType.selectedIndex].dataset.price) || 0;
    const totalBasePrice = basePrice * sampleCount;

    let locationCost = 0;
    if (location.options[location.selectedIndex].dataset.extra) {
        locationCost = parseInt(location.options[location.selectedIndex].dataset.extra);
    }

    let rushCost = rushService && rushService.checked ? calculatorData.expressService : 0;
    let subtotal = totalBasePrice + locationCost + rushCost;

    let discount = 0;
    if (frequency.options[frequency.selectedIndex].dataset.discount) {
        const discountPercentage = parseInt(frequency.options[frequency.selectedIndex].dataset.discount);
        discount = Math.floor(subtotal * (discountPercentage / 100));
    }

    const total = subtotal - discount;

    // Actualizar la interfaz
    updatePriceDisplay(totalBasePrice, locationCost, rushCost, discount, total);
}

// Función para mostrar el estado sin selección
function showNoSelection() {
    const priceBreakdown = document.getElementById('modal-price-breakdown');
    const noSelection = document.getElementById('modal-no-selection');
    const actionButtons = document.getElementById('modal-action-buttons');

    if (priceBreakdown) priceBreakdown.style.display = 'none';
    if (noSelection) noSelection.style.display = 'block';
    if (actionButtons) actionButtons.style.display = 'none';
}

// Función para actualizar la visualización de precios
function updatePriceDisplay(basePrice, locationCost, rushCost, discount, total) {
    // Elementos del DOM
    const elements = {
        priceBreakdown: document.getElementById('modal-price-breakdown'),
        noSelection: document.getElementById('modal-no-selection'),
        actionButtons: document.getElementById('modal-action-buttons'),
        basePrice: document.getElementById('modal-base-price'),
        locationCost: document.getElementById('modal-location-cost'),
        locationPrice: document.getElementById('modal-location-price'),
        expressCost: document.getElementById('modal-express-cost'),
        discountLine: document.getElementById('modal-discount-line'),
        discountPrice: document.getElementById('modal-discount-price'),
        totalPrice: document.getElementById('modal-total-price')
    };

    // Verificar que los elementos existen
    if (!elements.priceBreakdown || !elements.totalPrice) {
        console.error('Elementos de visualización de precios no encontrados');
        return;
    }

    // Actualizar precios
    if (elements.basePrice) elements.basePrice.textContent = formatPrice(basePrice);
    if (elements.totalPrice) elements.totalPrice.textContent = formatPrice(total);

    // Mostrar/ocultar costos de ubicación
    if (elements.locationCost) {
        elements.locationCost.style.display = locationCost > 0 ? 'flex' : 'none';
        if (elements.locationPrice && locationCost > 0) {
            elements.locationPrice.textContent = formatPrice(locationCost);
        }
    }

    // Mostrar/ocultar servicio express
    if (elements.expressCost) {
        elements.expressCost.style.display = rushCost > 0 ? 'flex' : 'none';
    }

    // Mostrar/ocultar descuento
    if (elements.discountLine) {
        elements.discountLine.style.display = discount > 0 ? 'flex' : 'none';
        if (elements.discountPrice && discount > 0) {
            elements.discountPrice.textContent = formatPrice(-discount);
        }
    }

    // Mostrar elementos calculados
    if (elements.priceBreakdown) elements.priceBreakdown.style.display = 'block';
    if (elements.noSelection) elements.noSelection.style.display = 'none';
    if (elements.actionButtons) elements.actionButtons.style.display = 'block';
}

// Función para generar mensaje de WhatsApp personalizado
function generateWhatsAppMessage() {
    const analysisType = document.getElementById('modal-analysis-type');
    const sampleCount = document.getElementById('modal-sample-count');
    const location = document.getElementById('modal-location');
    const frequency = document.getElementById('modal-frequency');

    if (!analysisType || !analysisType.value) {
        return 'Hola, estoy interesado en sus servicios de laboratorio';
    }

    const analysisText = analysisType.options[analysisType.selectedIndex].text;
    const locationText = location ? location.options[location.selectedIndex].text : '';
    const samples = sampleCount ? sampleCount.value : '1';
    const frequencyText = frequency ? frequency.options[frequency.selectedIndex].text : '';

    let message = `Hola, estoy interesado en una cotización para:\n\n`;
    message += `📋 Servicio: ${analysisText}\n`;
    message += `🧪 Cantidad de muestras: ${samples}\n`;
    message += `📍 Ubicación: ${locationText}\n`;
    message += `📅 Frecuencia: ${frequencyText}\n\n`;
    message += `¿Podrían enviarme una cotización detallada?`;

    return encodeURIComponent(message);
}

// Función para actualizar enlaces de WhatsApp con mensaje personalizado
function updateWhatsAppLinks() {
    const message = generateWhatsAppMessage();
    const whatsappLinks = document.querySelectorAll('#modal-action-buttons a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        const baseUrl = 'https://wa.me/573013516969';
        link.href = `${baseUrl}?text=${message}`;
    });
}

// Función de inicialización
function initCalculator() {
    // Configurar event listeners cuando la página carga
    const elements = {
        analysisType: document.getElementById('modal-analysis-type'),
        sampleCount: document.getElementById('modal-sample-count'),
        location: document.getElementById('modal-location'),
        frequency: document.getElementById('modal-frequency'),
        rushService: document.getElementById('modal-rush-service'),
        modal: document.getElementById('calculator-modal')
    };

    // Event listeners para los campos de la calculadora
    if (elements.analysisType) {
        elements.analysisType.addEventListener('change', () => {
            calculateModalPrice();
            updateWhatsAppLinks();
        });
    }

    if (elements.sampleCount) {
        elements.sampleCount.addEventListener('input', () => {
            calculateModalPrice();
            updateWhatsAppLinks();
        });
    }

    if (elements.location) {
        elements.location.addEventListener('change', () => {
            calculateModalPrice();
            updateWhatsAppLinks();
        });
    }

    if (elements.frequency) {
        elements.frequency.addEventListener('change', () => {
            calculateModalPrice();
            updateWhatsAppLinks();
        });
    }

    if (elements.rushService) {
        elements.rushService.addEventListener('change', () => {
            calculateModalPrice();
            updateWhatsAppLinks();
        });
    }

    // Cerrar modal al hacer click fuera
    if (elements.modal) {
        elements.modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeCalculatorModal();
            }
        });
    }

    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && elements.modal && elements.modal.style.display === 'block') {
            closeCalculatorModal();
        }
    });
}

// Configurar números de WhatsApp
function setupWhatsAppNumbers() {
    const phoneNumber = '573013516969'; // Número del laboratorio
    
    // Actualizar todos los elementos que usen WhatsApp
    const whatsappElements = document.querySelectorAll('[data-number]');
    whatsappElements.forEach(element => {
        element.setAttribute('data-number', phoneNumber);
    });

    // Actualizar enlaces directos de WhatsApp
    const directLinks = document.querySelectorAll('a[href*="wa.me"]');
    directLinks.forEach(link => {
        if (!link.href.includes(phoneNumber)) {
            const currentUrl = link.href;
            if (currentUrl.includes('wa.me/')) {
                link.href = currentUrl.replace(/wa\.me\/\d+/, `wa.me/${phoneNumber}`);
            }
        }
    });
}

// Auto-inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initCalculator();
    setupWhatsAppNumbers();
});

// También inicializar si jQuery está disponible (por compatibilidad)
if (typeof $ !== 'undefined') {
    $(document).ready(function() {
        initCalculator();
        setupWhatsAppNumbers();
    });
}

// Inicializar cuando window.load (backup)
window.addEventListener('load', function() {
    // Solo inicializar si no se ha hecho antes
    if (!window.calculatorInitialized) {
        initCalculator();
        setupWhatsAppNumbers();
        window.calculatorInitialized = true;
    }
});