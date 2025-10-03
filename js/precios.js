// ===================================
// CONFIGURACIÓN CENTRALIZADA DE PRECIOS
// Bio Control Care S.A.S
// ===================================

// PRECIOS BASE (sin IVA)
const PRECIOS_BASE = {
    // Análisis de Aguas
    'agua-potable': 149500,
    'agua-recreativa': 135000,
    'agua-concesion': 125000,
    'agua-industrial': 160000,
    'solo-fisicoquimico': 89500,
    'solo-microbiologico': 75000,
    
    // Servicios Adicionales
    'lavado-tanques': 80000,
    'vida-util': 350000,
    'tablas-nutricionales': 180000,
    'control-calidad-alimentos': 200000,
    'tramites-invima': 450000,
    'capacitacion-manipulacion': 120000
};

// COSTOS ADICIONALES
const COSTOS_ADICIONALES = {
    ubicacion: {
        'bucaramanga': 0,
        'area-metropolitana': 25000,
        'santander': 50000,
        'fuera-santander': 100000,
        'cliente-envia': 0
    },
    express: 30000,
    descuentos: {
        'mensual': 5,
        'bimestral': 3,
        'trimestral': 8,
        'semestral': 12
    }
};

// INFORMACIÓN DE CONTACTO
const CONTACTO = {
    telefonos: ['324 646 8535', '301 351 6969'],
    email: 'biocontrol_care@yahoo.com',
    whatsapp: '573013516969',
    direccion: 'Carrera 9 N° 42 - 38 Oficina 602A, Bucaramanga, Colombia',
    horario: 'Lunes - Viernes: 8:00am - 5:00pm | Sábados: 8:00am - 12:00pm'
};

// FORMAS DE PAGO
const FORMAS_PAGO = {
    bancolombia: {
        nombre: 'BIOCONTROLCARE SAS',
        cuenta: '078-655752-91'
    },
    nequi: {
        nombre: 'FREDDY BLANCO',
        numero: '3013516969'
    }
};

// FUNCIONES DE CÁLCULO
function formatearPrecio(precio) {
    return '$' + precio.toLocaleString('es-CO');
}

function calcularPrecioTotal(tipoAnalisis, cantidadMuestras = 1, ubicacion = 'bucaramanga', frecuencia = 'unica', express = false) {
    // Precio base
    const precioBase = PRECIOS_BASE[tipoAnalisis] || 0;
    const totalBase = precioBase * cantidadMuestras;
    
    // Costo por ubicación
    const costoUbicacion = COSTOS_ADICIONALES.ubicacion[ubicacion] || 0;
    
    // Servicio express
    const costoExpress = express ? COSTOS_ADICIONALES.express : 0;
    
    // Subtotal antes de descuento
    const subtotal = totalBase + costoUbicacion + costoExpress;
    
    // Aplicar descuento por frecuencia
    const porcentajeDescuento = COSTOS_ADICIONALES.descuentos[frecuencia] || 0;
    const descuento = Math.floor(subtotal * (porcentajeDescuento / 100));
    
    // Total final
    const total = subtotal - descuento;
    
    return {
        precioBase: totalBase,
        costoUbicacion: costoUbicacion,
        costoExpress: costoExpress,
        subtotal: subtotal,
        descuento: descuento,
        total: total,
        porcentajeDescuento: porcentajeDescuento
    };
}

// FUNCIÓN PARA OBTENER DESCRIPCIÓN DEL SERVICIO
function obtenerDescripcionServicio(tipoAnalisis) {
    const descripciones = {
        'agua-potable': 'Análisis completo fisicoquímico y microbiológico según Resolución 2115',
        'agua-recreativa': 'Análisis para piscinas según Resolución 1618 de 2010',
        'agua-concesion': 'Análisis para concesión de aguas superficiales',
        'agua-industrial': 'Análisis para procesos industriales y efluentes',
        'solo-fisicoquimico': 'Solo parámetros fisicoquímicos (pH, turbiedad, cloro, etc.)',
        'solo-microbiologico': 'Solo parámetros microbiológicos (coliformes, E.coli, etc.)',
        'lavado-tanques': 'Lavado y desinfección profesional de tanques',
        'vida-util': 'Estudios de vida útil para alimentos y bebidas',
        'tablas-nutricionales': 'Elaboración según Resolución 810 de 2021',
        'control-calidad-alimentos': 'Análisis fisicoquímicos y microbiológicos de alimentos',
        'tramites-invima': 'Gestión integral de registros sanitarios',
        'capacitacion-manipulacion': 'Curso certificado de manipulación de alimentos'
    };
    
    return descripciones[tipoAnalisis] || 'Servicio especializado';
}

// FUNCIÓN PARA VALIDAR DISPONIBILIDAD DE SERVICIO
function validarDisponibilidad() {
    const ahora = new Date();
    const hora = ahora.getHours();
    const dia = ahora.getDay(); // 0 = Domingo, 6 = Sábado
    
    // Lunes a Viernes: 8:00 - 17:00
    if (dia >= 1 && dia <= 5) {
        return hora >= 8 && hora < 17;
    }
    
    // Sábados: 8:00 - 12:00
    if (dia === 6) {
        return hora >= 8 && hora < 12;
    }
    
    // Domingos: cerrado
    return false;
}