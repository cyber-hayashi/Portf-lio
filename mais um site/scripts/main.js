// NeuralFlow AI - JavaScript para Interações Modernas

document.addEventListener('DOMContentLoaded', function() {
    // Inicialização de todos os componentes
    initMobileMenu();
    initScrollEffects();
    initAITyping();
    initAnimatedCounters();
    initTechnologyTabs();
    initFormHandling();
    initSmoothScrolling();
    initLoadingAnimations();
    initParticleEffects();
    initAIChat();
});

// Menu Mobile
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });

    // Fechar menu ao clicar em link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });

    // Fechar menu ao pressionar ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

// Efeitos de Scroll
function initScrollEffects() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    function updateHeader() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide/show header based on scroll direction
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', updateHeader);

    // Intersection Observer para animações
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Trigger counter animations
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animateElements = document.querySelectorAll('.solution-card, .case-card, .tech-item, .team-member, .stat-number');
    animateElements.forEach(el => observer.observe(el));
}

// Efeito de Digitação AI
function initAITyping() {
    const aiTypingElement = document.querySelector('.ai-typing');
    if (!aiTypingElement) return;

    const phrases = [
        'Inteligência Artificial',
        'Machine Learning',
        'Deep Learning',
        'Neural Networks',
        'Computer Vision',
        'NLP & Chatbots'
    ];

    let currentPhrase = 0;
    let currentChar = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
        const current = phrases[currentPhrase];
        
        if (isDeleting) {
            aiTypingElement.textContent = current.substring(0, currentChar - 1);
            currentChar--;
            typeSpeed = 50;
        } else {
            aiTypingElement.textContent = current.substring(0, currentChar + 1);
            currentChar++;
            typeSpeed = 100;
        }

        if (!isDeleting && currentChar === current.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && currentChar === 0) {
            isDeleting = false;
            currentPhrase = (currentPhrase + 1) % phrases.length;
            typeSpeed = 500; // Pause before next phrase
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();
}

// Contadores Animados
function initAnimatedCounters() {
    function animateCounter(element) {
        if (element.classList.contains('counted')) return;
        element.classList.add('counted');

        const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
        const suffix = element.textContent.replace(/[\d]/g, '');
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        function updateCounter() {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
            }
        }

        updateCounter();
    }

    // Fazer a função disponível globalmente para o observer
    window.animateCounter = animateCounter;
}

// Sistema de Abas da Tecnologia
function initTechnologyTabs() {
    const categories = document.querySelectorAll('.tech-category');
    const panels = document.querySelectorAll('.tech-panel');

    categories.forEach(category => {
        category.addEventListener('click', () => {
            const target = category.dataset.category;

            // Remove active from all
            categories.forEach(cat => cat.classList.remove('active'));
            panels.forEach(panel => panel.classList.remove('active'));

            // Add active to clicked
            category.classList.add('active');
            const targetPanel = document.getElementById(target);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // Set first tab as active by default
    if (categories.length > 0) {
        categories[0].classList.add('active');
        if (panels.length > 0) {
            panels[0].classList.add('active');
        }
    }
}

// Manipulação de Formulários
function initFormHandling() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        const submitButton = form.querySelector('.btn');

        // Input validation and styling
        inputs.forEach(input => {
            input.addEventListener('blur', validateInput);
            input.addEventListener('input', clearErrors);

            // Floating label effect
            if (input.value) {
                input.classList.add('has-value');
            }

            input.addEventListener('input', () => {
                if (input.value) {
                    input.classList.add('has-value');
                } else {
                    input.classList.remove('has-value');
                }
            });
        });

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateForm(form)) {
                submitForm(form);
            }
        });
    });

    function validateInput(e) {
        const input = e.target;
        const value = input.value.trim();
        const type = input.type;
        let isValid = true;
        let errorMessage = '';

        // Remove previous errors
        clearErrors(e);

        if (input.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Este campo é obrigatório';
        } else if (type === 'email' && value && !isValidEmail(value)) {
            isValid = false;
            errorMessage = 'Digite um email válido';
        } else if (type === 'tel' && value && !isValidPhone(value)) {
            isValid = false;
            errorMessage = 'Digite um telefone válido';
        }

        if (!isValid) {
            showError(input, errorMessage);
        }

        return isValid;
    }

    function clearErrors(e) {
        const input = e.target;
        input.classList.remove('error');
        const errorElement = input.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    function showError(input, message) {
        input.classList.add('error');
        
        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: var(--error-color);
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: block;
        `;
        
        input.parentNode.appendChild(errorElement);
    }

    function validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            const inputValid = validateInput({ target: input });
            if (!inputValid) {
                isValid = false;
            }
        });

        return isValid;
    }

    function submitForm(form) {
        const submitButton = form.querySelector('.btn');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;
        submitButton.classList.add('loading');

        // Simulate API call
        setTimeout(() => {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.classList.remove('loading');

            // Show success message
            showNotification('Mensagem enviada com sucesso!', 'success');
            
            // Reset form
            form.reset();
            form.querySelectorAll('.has-value').forEach(input => {
                input.classList.remove('has-value');
            });
        }, 2000);
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }
}

// Scroll Suave
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animações de Carregamento
function initLoadingAnimations() {
    // Add loading class to cards for staggered animation
    const cards = document.querySelectorAll('.solution-card, .case-card, .tech-item');
    
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 100}ms`;
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-visual');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Efeitos de Partículas
function initParticleEffects() {
    // Add glitch effect to neural network
    const neuralNetwork = document.querySelector('.neural-network');
    if (neuralNetwork) {
        setInterval(() => {
            neuralNetwork.style.filter = 'hue-rotate(10deg)';
            setTimeout(() => {
                neuralNetwork.style.filter = 'hue-rotate(0deg)';
            }, 100);
        }, 5000);
    }

    // Add floating animation to cards
    const floatingElements = document.querySelectorAll('.solution-card, .case-card');
    floatingElements.forEach((element, index) => {
        element.style.animation = `float 6s ease-in-out infinite ${index * 0.5}s`;
    });
}

// Sistema de Notificações
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-left: 4px solid var(--${type === 'success' ? 'success' : 'primary'}-color);
        border-radius: var(--radius-md);
        padding: 1rem;
        box-shadow: var(--shadow-lg);
        backdrop-filter: blur(20px);
        z-index: var(--z-modal);
        max-width: 400px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--text-primary);
        font-weight: 500;
        transform: translateX(100%);
        transition: var(--transition-smooth);
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);

    // Manual close
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
}

// Adicionar estilos para animações CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }

    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }

    .solution-card,
    .case-card,
    .tech-item,
    .team-member {
        opacity: 0;
        transform: translateY(30px);
        transition: var(--transition-smooth);
    }

    .solution-card.animate-in,
    .case-card.animate-in,
    .tech-item.animate-in,
    .team-member.animate-in {
        opacity: 1;
        transform: translateY(0);
    }

    .header {
        transition: var(--transition-smooth);
    }

    .header.scrolled {
        background: rgba(10, 10, 15, 0.95);
        backdrop-filter: blur(20px);
    }

    .form-group input.error,
    .form-group textarea.error,
    .form-group select.error {
        border-color: var(--error-color);
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }

    .btn.loading {
        opacity: 0.7;
        cursor: not-allowed;
    }

    .btn.loading::after {
        content: '';
        width: 16px;
        height: 16px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin-left: 0.5rem;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    .notification-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        padding: 0;
        margin-left: auto;
        transition: var(--transition-fast);
    }

    .notification-close:hover {
        color: var(--text-primary);
    }

    @media (max-width: 768px) {
        .notification {
            right: 10px;
            left: 10px;
            max-width: none;
        }
    }

    /* Menu mobile styles */
    body.menu-open {
        overflow: hidden;
    }

    .nav-menu.active {
        left: 0;
    }
`;

document.head.appendChild(style);

// Easter Egg - Konami Code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s infinite';
    showNotification('🎉 Konami Code ativado! Easter egg desbloqueado!', 'success');
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 10000);
}

// Add rainbow animation
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounce scroll events
window.addEventListener('scroll', debounce(() => {
    // Your scroll event handler
}, 16)); // 60fps

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ====== SISTEMA DE IA CHATBOT ======

// Base de conhecimento da IA com sistema numerado
const aiKnowledgeBase = {
    // Tópico 1 - Serviços
    '1': {
        response: `🔧 **[1] Nossos Principais Serviços:**

• **Chatbots Inteligentes** - Atendimento 24/7 automatizado
• **Computer Vision** - Reconhecimento de imagens e vídeos  
• **Machine Learning** - Predições e análises avançadas
• **Processamento de Linguagem Natural** - Análise de texto e sentimentos
• **Automação de Processos** - RPA com IA integrada
• **Análise Preditiva** - Forecasting e business intelligence

💡 **Digite um número para saber mais:**
**4** - Chatbots | **5** - Computer Vision | **2** - Machine Learning

Ou digite **0** para ver o menu completo! 😊`,
        keywords: ['1', 'serviços', 'services', 'oferece', 'fazem', 'produtos', 'soluções']
    },
    
    // Tópico 2 - Machine Learning
    '2': {
        response: `🤖 **[2] Machine Learning Explicado:**

Machine Learning é uma área da IA onde sistemas aprendem automaticamente através de dados, sem programação explícita.

**Como funciona:**
1. **Coleta de dados** - Reunimos informações relevantes
2. **Treinamento** - O algoritmo aprende padrões nos dados
3. **Validação** - Testamos a precisão do modelo
4. **Implementação** - Colocamos em produção

**Aplicações práticas:**
• Recomendações personalizadas
• Detecção de fraudes
• Análise de sentimentos
• Previsão de vendas

💡 **Explore mais:** **1** - Todos os Serviços | **3** - Orçamento | **0** - Menu

Quer saber sobre alguma aplicação específica? 🚀`,
        keywords: ['2', 'machine learning', 'ml', 'aprendizado', 'algoritmo', 'modelo', 'treinamento']
    },
    
    // Tópico 3 - Orçamento
    '3': {
        response: `💰 **[3] Solicitar Orçamento:**

Ótimo! Para criar um orçamento personalizado, preciso entender melhor suas necessidades.

**Informações importantes:**
• Qual problema você quer resolver?
• Que tipo de dados você possui?
• Quantos usuários utilizarão a solução?
• Prazo desejado para implementação?

**Nossos pacotes começam em:**
• **Starter** - R$ 5.000 (projetos simples)
• **Professional** - R$ 15.000 (soluções médias)
• **Enterprise** - R$ 50.000+ (projetos complexos)

💡 **Saiba mais:** **1** - Nossos Serviços | **6** - Sobre a Empresa | **0** - Menu

Entre em contato pelo formulário abaixo para uma consulta gratuita! 📞`,
        keywords: ['3', 'orçamento', 'preço', 'custo', 'valor', 'quanto custa', 'investimento', 'proposta']
    },
    
    // Tópico 4 - Chatbots
    '4': {
        response: `💬 **[4] Chatbots Inteligentes:**

Criamos chatbots que realmente entendem seus clientes!

**Características:**
• **NLP Avançado** - Compreende linguagem natural
• **Aprendizado Contínuo** - Melhora com cada interação
• **Integração Total** - WhatsApp, site, redes sociais
• **Analytics Detalhado** - Relatórios de performance

**Benefícios:**
• Atendimento 24/7 sem pausas
• Redução de 70% nos custos de suporte
• Aumento de 40% na satisfação do cliente
• Escala ilimitada de atendimentos

💡 **Veja também:** **5** - Computer Vision | **2** - Machine Learning | **3** - Orçamento

Como o meu! Estou aqui para demonstrar nossa tecnologia 😄`,
        keywords: ['4', 'chatbot', 'bot', 'atendimento', 'whatsapp', 'conversação', 'chat']
    },
    
    // Tópico 5 - Computer Vision
    '5': {
        response: `👁️ **[5] Computer Vision - Visão Computacional:**

Ensinamos computadores a "ver" e interpretar imagens!

**Tecnologias:**
• **Reconhecimento Facial** - Identificação de pessoas
• **OCR Inteligente** - Extração de texto de imagens
• **Detecção de Objetos** - Identificação automática
• **Análise de Qualidade** - Inspeção industrial

**Casos de Uso:**
• Controle de acesso por reconhecimento facial
• Digitalização automática de documentos
• Monitoramento de segurança inteligente
• Controle de qualidade em produção

💡 **Explore mais:** **4** - Chatbots | **2** - Machine Learning | **3** - Orçamento

Revolucione seus processos visuais com IA! 🔍`,
        keywords: ['5', 'computer vision', 'visão computacional', 'reconhecimento', 'imagem', 'facial', 'ocr', 'detecção']
    },
    
    // Tópico 6 - Empresa
    '6': {
        response: `🏢 **[6] Sobre a NeuralFlow AI:**

Somos especialistas em transformação digital através da Inteligência Artificial.

**Nossa Missão:**
Democratizar o acesso à IA para empresas de todos os portes.

**Experiência:**
• +150 projetos entregues
• +50M dados processados  
• +500% ROI médio para clientes
• Equipe com PhDs em IA

**Diferenciais:**
• Soluções 100% personalizadas
• Suporte técnico especializado
• Implementação rápida (30-60 dias)
• Garantia de resultados

💡 **Conheça mais:** **1** - Nossos Serviços | **3** - Orçamento | **0** - Menu

Prontos para inovar juntos! 💪`,
        keywords: ['6', 'empresa', 'neuralflow', 'sobre', 'equipe', 'história', 'missão', 'quem somos']
    },
    
    // Tópico 0 - Menu completo
    '0': {
        response: `📋 **[0] Menu Completo - NeuralBot:**

**Digite o número do tópico desejado:**

**1** 🔧 Nossos Serviços (IA, ML, Chatbots)
**2** 🤖 Machine Learning (Como funciona)
**3** 💰 Solicitar Orçamento (Preços e pacotes)
**4** 💬 Chatbots Inteligentes (Atendimento 24/7)
**5** 👁️ Computer Vision (Reconhecimento visual)
**6** 🏢 Sobre a NeuralFlow (Nossa empresa)

**Comandos especiais:**
• **"menu"** ou **"0"** - Mostrar este menu
• **"ajuda"** - Dicas de como usar
• **"reset"** - Reiniciar conversa

💡 **Dica:** Você também pode fazer perguntas livres! Estou sempre aprendendo! 🚀`,
        keywords: ['0', 'menu', 'opções', 'tópicos', 'lista', 'comandos']
    },
};

// Respostas padrão para quando a IA não entende
const defaultResponses = [
    `🤔 Interessante pergunta! Embora eu seja especializado em IA, posso não ter todas as respostas. 

**💡 Que tal tentar um destes tópicos?**
**1** - Nossos Serviços | **2** - Machine Learning | **3** - Orçamento

Digite **0** para ver o menu completo ou continue perguntando! 😊`,

    `🔍 Hmm, não tenho certeza sobre isso. Sou especializado em soluções de IA da NeuralFlow.

**🚀 Posso ajudar melhor com:**
**4** - Chatbots | **5** - Computer Vision | **6** - Sobre a Empresa

Digite um número ou **0** para o menu completo! 🤖`,

    `💡 Boa pergunta! Como uma IA em constante aprendizado, posso não ter a resposta ideal.

**📋 Tente estes tópicos organizados:**
**1** - Serviços | **2** - ML | **3** - Orçamento | **4** - Chatbots | **5** - Vision | **6** - Empresa

Digite **0** para ver todas as opções! 🚀`
];

// Inicializar sistema de chat
function initAIChat() {
    const messageInput = document.getElementById('ai-message-input');
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// Abrir chat da IA
function openAIChat() {
    const modal = document.getElementById('ai-chat-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus no input
    setTimeout(() => {
        const input = document.getElementById('ai-message-input');
        if (input) input.focus();
    }, 300);
}

// Fechar chat da IA
function closeAIChat() {
    const modal = document.getElementById('ai-chat-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Enviar mensagem rápida
function sendQuickMessage(message) {
    const input = document.getElementById('ai-message-input');
    input.value = message;
    sendMessage();
}

// Enviar mensagem
function sendMessage() {
    const input = document.getElementById('ai-message-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Adicionar mensagem do usuário
    addUserMessage(message);
    
    // Limpar input
    input.value = '';
    
    // Mostrar indicador de digitação
    showTypingIndicator();
    
    // Simular processamento da IA (1-3 segundos)
    const processingTime = Math.random() * 2000 + 1000;
    
    setTimeout(() => {
        hideTypingIndicator();
        const aiResponse = processAIMessage(message);
        addAIMessage(aiResponse);
    }, processingTime);
}

// Adicionar mensagem do usuário
function addUserMessage(message) {
    const messagesContainer = document.getElementById('ai-chat-messages');
    const messageElement = document.createElement('div');
    messageElement.className = 'user-message';
    
    messageElement.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="message-content">
            <p>${escapeHtml(message)}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageElement);
    scrollToBottom();
}

// Adicionar mensagem da IA
function addAIMessage(message) {
    const messagesContainer = document.getElementById('ai-chat-messages');
    const messageElement = document.createElement('div');
    messageElement.className = 'ai-message';
    
    messageElement.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <p>${formatAIResponse(message)}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageElement);
    scrollToBottom();
}

// Mostrar indicador de digitação
function showTypingIndicator() {
    const typingElement = document.getElementById('ai-typing');
    typingElement.style.display = 'flex';
}

// Esconder indicador de digitação
function hideTypingIndicator() {
    const typingElement = document.getElementById('ai-typing');
    typingElement.style.display = 'none';
}

// Rolar para o final das mensagens
function scrollToBottom() {
    const messagesContainer = document.getElementById('ai-chat-messages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Processar mensagem com IA
function processAIMessage(userMessage) {
    const normalizedMessage = userMessage.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remove acentos
        .replace(/[^\w\s]/g, ' ') // Remove pontuação
        .trim();
    
    // Buscar na base de conhecimento primeiro
    for (const [topic, data] of Object.entries(aiKnowledgeBase)) {
        for (const keyword of data.keywords) {
            if (normalizedMessage.includes(keyword)) {
                return data.response;
            }
        }
    }
    
    // Verificar se é uma consulta de menu
    if (normalizedMessage.includes('menu') || normalizedMessage.includes('opcoes') || normalizedMessage.includes('topicos')) {
        return aiKnowledgeBase['0'].response;
    }
    
    // Verificar padrões específicos
    if (normalizedMessage.includes('ola') || normalizedMessage.includes('oi') || normalizedMessage.includes('bom dia')) {
        return `👋 Olá! Muito prazer em conversar com você! 

Sou o NeuralBot, sua IA assistente especializada em soluções de Inteligência Artificial da NeuralFlow.

**🚀 Como posso ajudá-lo hoje? Digite um número:**
**1** - Nossos Serviços | **2** - Machine Learning | **3** - Orçamento
**4** - Chatbots | **5** - Computer Vision | **6** - Sobre a Empresa

Digite **0** para ver o menu completo ou faça perguntas livres! 🤖✨`;
    }
    
    if (normalizedMessage.includes('obrigad') || normalizedMessage.includes('valeu')) {
        return `😊 Por nada! Fico feliz em ajudar! 

**💡 Precisa de mais alguma coisa?**
Digite **0** para ver todos os tópicos ou continue perguntando!

A NeuralFlow está sempre pronta para transformar sua empresa com IA! 🚀`;
    }
    
    if (normalizedMessage.includes('tchau') || normalizedMessage.includes('até') || normalizedMessage.includes('bye')) {
        return `👋 Até logo! Foi um prazer conversar com você!

**📝 Lembre-se:** Estou sempre aqui quando precisar!
• Digite **0** para o menu
• Entre em contato para projetos reais
• Compartilhe nosso site com outros interessados em IA

Tenha um ótimo dia! 🌟`;
    }
    
    if (normalizedMessage.includes('ajuda') || normalizedMessage.includes('help')) {
        return `🆘 **Como usar o NeuralBot:**

**📋 Navegação por números:**
• Digite **1-6** para tópicos específicos
• Digite **0** para ver o menu completo

**💬 Perguntas livres:**
• Faça qualquer pergunta sobre IA
• Use palavras-chave como "chatbot", "machine learning"
• Posso entender português naturalmente

**⚡ Comandos especiais:**
• **"menu"** - Mostrar opções
• **"reset"** - Reiniciar conversa
• **"ajuda"** - Esta mensagem

Estou aqui para ajudar! 🤖`;
    }
    
    if (normalizedMessage.includes('reset') || normalizedMessage.includes('reiniciar')) {
        return `🔄 **Conversa reiniciada!**

Olá novamente! Como posso ajudá-lo?

**Digite um número para começar:**
**1** - Serviços | **2** - ML | **3** - Orçamento | **4** - Chatbots | **5** - Vision | **6** - Empresa

Ou digite **0** para o menu completo! 🚀`;
    }
    
    // Resposta padrão aleatória
    const randomIndex = Math.floor(Math.random() * defaultResponses.length);
    return defaultResponses[randomIndex];
}

// Formatar resposta da IA (converter markdown simples)
function formatAIResponse(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // **bold**
        .replace(/\*(.*?)\*/g, '<em>$1</em>') // *italic*
        .replace(/\n/g, '<br>'); // quebras de linha
}

// Escapar HTML para segurança
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Fechar modal ao clicar fora
document.addEventListener('click', function(e) {
    const modal = document.getElementById('ai-chat-modal');
    if (e.target === modal) {
        closeAIChat();
    }
});

// Fechar modal com ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('ai-chat-modal');
        if (modal.classList.contains('active')) {
            closeAIChat();
        }
    }
});

// ====== FIM DO SISTEMA DE IA CHATBOT ======