// Bio Control Care Chatbot Widget
document.addEventListener('DOMContentLoaded', function() {
    // CSS del widget
    const widgetCSS = `
        #biocontrol-chatbot-widget {
            position: fixed;
            bottom: 100px;
            right: 30px;
            z-index: 9999;
            font-family: Arial, sans-serif;
        }
        
        #chatbot-toggle {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, #2D1B69, #42a5f5);
            border: none;
            color: white;
            cursor: pointer;
            box-shadow: 0 4px 20px rgba(45, 27, 105, 0.3);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        
        #chatbot-toggle:hover {
            transform: scale(1.1);
            box-shadow: 0 6px 25px rgba(45, 27, 105, 0.4);
        }
        
        #chatbot-toggle i {
            font-size: 1.5rem;
        }
        
        .chat-bubble {
            position: absolute;
            bottom: 75px;
            right: 0;
            background: #2D1B69;
            color: white;
            padding: 10px 15px;
            border-radius: 15px;
            white-space: nowrap;
            font-size: 14px;
            font-weight: bold;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .chat-bubble:after {
            content: '';
            position: absolute;
            bottom: -8px;
            right: 20px;
            width: 0;
            height: 0;
            border-left: 8px solid transparent;
            border-right: 8px solid transparent;
            border-top: 8px solid #2D1B69;
        }
        
        .chat-bubble.show {
            opacity: 1;
            visibility: visible;
        }
        
        #chatbot-modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 10000;
        }
        
        #chatbot-modal.show {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .chatbot-modal-content {
            background: white;
            border-radius: 15px;
            width: 100%;
            max-width: 500px;
            height: 80vh;
            max-height: 600px;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }
        
        .chatbot-modal-header {
            background: linear-gradient(135deg, #2D1B69, #42a5f5);
            color: white;
            padding: 15px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .chatbot-modal-header h3 {
            margin: 0;
            font-size: 1.2rem;
        }
        
        .close-chatbot {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .chatbot-messages {
            flex: 1;
            overflow-y: auto;
            padding: 15px;
            background: #f8f9fa;
        }
        
        .chatbot-message {
            margin-bottom: 12px;
            display: flex;
            align-items: flex-start;
        }
        
        .chatbot-message.user {
            justify-content: flex-end;
        }
        
        .chatbot-message-content {
            max-width: 85%;
            padding: 10px 14px;
            border-radius: 15px;
            word-wrap: break-word;
            font-size: 14px;
            line-height: 1.4;
        }
        
        .chatbot-message.bot .chatbot-message-content {
            background: white;
            color: #333;
            border: 1px solid #e0e0e0;
        }
        
        .chatbot-message.user .chatbot-message-content {
            background: linear-gradient(135deg, #42a5f5, #2D1B69);
            color: white;
        }
        
        .chatbot-input-area {
            padding: 15px;
            background: white;
            border-top: 1px solid #e0e0e0;
        }
        
        .chatbot-quick-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
            margin-bottom: 10px;
        }
        
        .chatbot-quick-btn {
            background: #e3f2fd;
            color: #1976d2;
            border: 1px solid #42a5f5;
            padding: 5px 10px;
            border-radius: 15px;
            font-size: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .chatbot-quick-btn:hover {
            background: linear-gradient(135deg, #42a5f5, #2D1B69);
            color: white;
        }
        
        .chatbot-input-wrapper {
            display: flex;
            gap: 8px;
            align-items: center;
        }
        
        .chatbot-input {
            flex: 1;
            padding: 10px 12px;
            border: 1px solid #ddd;
            border-radius: 20px;
            outline: none;
            font-size: 14px;
        }
        
        .chatbot-send-btn {
            background: linear-gradient(135deg, #42a5f5, #2D1B69);
            color: white;
            border: none;
            border-radius: 50%;
            width: 38px;
            height: 38px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        }
        
        @media (max-width: 768px) {
            .chatbot-modal-content {
                height: 95vh;
                margin: 10px;
            }
            
            #biocontrol-chatbot-widget {
                bottom: 80px;
            }
        }
    `;
    
    // Agregar CSS al head
    const style = document.createElement('style');
    style.textContent = widgetCSS;
    document.head.appendChild(style);
    
    // HTML del widget
    const widgetHTML = `
        <div id="biocontrol-chatbot-widget">
            <div class="chat-bubble" id="chat-bubble">
                ¿En qué te puedo ayudar?
            </div>
            <button id="chatbot-toggle">
                <i class="fa fa-comments"></i>
            </button>
        </div>
        
        <div id="chatbot-modal">
            <div class="chatbot-modal-content">
                <div class="chatbot-modal-header">
                    <h3><i class="fa fa-support"></i> Bio Control Care</h3>
                    <button class="close-chatbot">×</button>
                </div>
                
                <div class="chatbot-messages" id="chatbot-messages">
                    <div class="chatbot-message bot">
                        <div class="chatbot-message-content">
                            ¡Hola! Soy el asistente virtual de Bio Control Care. 👋<br><br>
                            Somos un laboratorio especializado certificado bajo Resolución 2625 de 2019.<br><br>
                            ¿En qué puedo ayudarte hoy?
                        </div>
                    </div>
                </div>
                
                <div class="chatbot-input-area">
                    <div class="chatbot-quick-buttons">
                        <button class="chatbot-quick-btn" data-message="¿Qué servicios ofrecen?">Servicios</button>
                        <button class="chatbot-quick-btn" data-message="¿Cómo contactarlos?">Contacto</button>
                        <button class="chatbot-quick-btn" data-message="Tiempo de entrega">Tiempos</button>
                        <button class="chatbot-quick-btn" data-message="Solicitar cotización">Cotización</button>
                    </div>
                    
                    <div class="chatbot-input-wrapper">
                        <input type="text" class="chatbot-input" id="chatbot-input" placeholder="Escribe tu pregunta...">
                        <button class="chatbot-send-btn" id="chatbot-send">
                            <i class="fa fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Agregar HTML al body
    document.body.insertAdjacentHTML('beforeend', widgetHTML);
    
    // Base de conocimientos (sin precios públicos)
    const knowledgeBase = {
        servicios: {
            keywords: ['servicios', 'análisis', 'qué hacen', 'especialidades', 'ofrecen'],
            response: `<strong>🔬 Nuestros Servicios Especializados:</strong><br><br>
                <strong>• Análisis de Aguas:</strong><br>
                - Agua potable (consumo humano)<br>
                - Agua recreativa (piscinas)<br>
                - Agua industrial y de concesión<br><br>
                
                <strong>• Control de Calidad:</strong><br>
                - Alimentos y bebidas<br>
                - Estudios de vida útil<br>
                - Tablas nutricionales<br><br>
                
                <strong>• Servicios Adicionales:</strong><br>
                - Lavado de tanques<br>
                - Capacitaciones (BPM, manipulación)<br>
                - Trámites INVIMA<br><br>
                
                📞 Para más detalles: <strong>324 646 8535</strong>`
        },
        
        precios: {
            keywords: ['precio', 'costo', 'valor', 'cotización', 'cuánto cuesta', 'tarifas'],
            response: `<strong>💰 Información de Precios:</strong><br><br>
                Manejamos tarifas competitivas, pero por políticas comerciales no publicamos precios en línea.<br><br>
                
                <strong>Beneficios incluidos:</strong><br>
                ✅ Toma de muestra GRATUITA en Bucaramanga<br>
                ✅ Asesoría técnica incluida<br>
                ✅ Informes detallados<br>
                ✅ Validez oficial (Resolución 2625/2019)<br><br>
                
                <strong>Solicita tu cotización:</strong><br>
                📱 324 646 8535 - 301 351 6969<br>
                ✉️ biocontrol_care@yahoo.com`
        },
        
        contacto: {
            keywords: ['contacto', 'teléfono', 'dirección', 'ubicación', 'cómo contactar'],
            response: `<strong>📞 Información de Contacto:</strong><br><br>
                <strong>Teléfonos:</strong><br>
                📱 324 646 8535<br>
                📱 301 351 6969<br><br>
                
                <strong>Email:</strong><br>
                ✉️ biocontrol_care@yahoo.com<br><br>
                
                <strong>Dirección:</strong><br>
                📍 Carrera 9 N° 42-38 Oficina 602A<br>
                Bucaramanga, Colombia<br><br>
                
                <strong>Horarios:</strong><br>
                🕒 Lun-Vie: 8:00am - 5:00pm<br>
                🕒 Sábados: 8:00am - 12:00pm`
        },
        
        tiempos: {
            keywords: ['tiempo', 'entrega', 'duración', 'cuánto demora', 'días'],
            response: `<strong>⏰ Tiempos de Entrega:</strong><br><br>
                <strong>Análisis Standard:</strong><br>
                • Agua potable: 8-10 días hábiles<br>
                • Piscinas: 8-10 días hábiles<br>
                • Alimentos: 5-8 días hábiles<br><br>
                
                <strong>Servicio Express:</strong><br>
                • Disponible en 5 días (costo adicional)<br><br>
                
                <strong>Servicios Especiales:</strong><br>
                • Vida útil: 2-12 meses<br>
                • Tablas nutricionales: 7-15 días<br>
                • Lavado de tanques: Mismo día`
        }
    };
    
    function findBestMatch(userInput) {
        const input = userInput.toLowerCase();
        let bestMatch = null;
        let maxMatches = 0;

        for (const [category, data] of Object.entries(knowledgeBase)) {
            let matches = 0;
            for (const keyword of data.keywords) {
                if (input.includes(keyword.toLowerCase())) {
                    matches++;
                }
            }
            if (matches > maxMatches) {
                maxMatches = matches;
                bestMatch = data;
            }
        }

        if (maxMatches > 0) {
            return bestMatch.response;
        }

        return `<strong>🤔 No encontré información específica sobre esa consulta.</strong><br><br>
            Te puedo ayudar con:<br>
            • Servicios y análisis<br>
            • Información de contacto<br>
            • Tiempos de entrega<br>
            • Solicitar cotizaciones<br><br>
            
            📱 <strong>324 646 8535 / 301 351 6969</strong>`;
    }
    
    function addChatMessage(content, isUser = false) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${isUser ? 'user' : 'bot'}`;
        messageDiv.innerHTML = `<div class="chatbot-message-content">${content}</div>`;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    function sendChatMessage() {
        const input = document.getElementById('chatbot-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        addChatMessage(message, true);
        input.value = '';
        
        setTimeout(() => {
            const response = findBestMatch(message);
            addChatMessage(response);
        }, 800);
    }
    
    // Event listeners
    document.getElementById('chatbot-toggle').addEventListener('click', function() {
        document.getElementById('chatbot-modal').classList.add('show');
        document.getElementById('chat-bubble').classList.remove('show');
    });
    
    document.querySelector('.close-chatbot').addEventListener('click', function() {
        document.getElementById('chatbot-modal').classList.remove('show');
    });
    
    document.getElementById('chatbot-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
        }
    });
    
    document.getElementById('chatbot-send').addEventListener('click', sendChatMessage);
    
    document.getElementById('chatbot-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
    
    // Quick buttons
    document.querySelectorAll('.chatbot-quick-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            document.getElementById('chatbot-input').value = message;
            sendChatMessage();
        });
    });
    
    // Show bubble after delay
    setTimeout(() => {
        document.getElementById('chat-bubble').classList.add('show');
        setTimeout(() => {
            document.getElementById('chat-bubble').classList.remove('show');
        }, 5000);
    }, 3000);
});