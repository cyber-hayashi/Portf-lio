// AutoTech Garage - JavaScript Funcionalidade Temática

// Adicionar elementos temáticos dinâmicos
document.addEventListener('DOMContentLoaded', () => {
    // Adicionar faíscas de soldagem aleatórias
    createWeldingSparks();
    
    // Adicionar efeito de diagnóstico nas seções
    addDiagnosticEffects();
    
    // Simular sistema de status da oficina
    addStatusIndicators();
});

// Criar faíscas de soldagem
function createWeldingSparks() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    setInterval(() => {
        const spark = document.createElement('div');
        spark.className = 'welding-spark';
        spark.style.left = Math.random() * 100 + '%';
        spark.style.top = Math.random() * 100 + '%';
        spark.style.animationDelay = Math.random() * 2 + 's';
        
        hero.appendChild(spark);
        
        setTimeout(() => {
            spark.remove();
        }, 3000);
    }, 2000);
}

// Adicionar efeitos de diagnóstico
function addDiagnosticEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.classList.add('diagnostic-line');
        
        // Adicionar delay baseado no index
        card.style.animationDelay = `${index * 0.5}s`;
    });
}

// Adicionar indicadores de status
function addStatusIndicators() {
    const hero = document.querySelector('.hero-content');
    if (!hero) return;
    
    const statusDiv = document.createElement('div');
    statusDiv.className = 'workshop-status';
    statusDiv.innerHTML = `
        <div style="display: flex; justify-content: center; gap: 20px; margin-top: 20px; font-family: 'Orbitron', monospace;">
            <div><span class="status-indicator status-online"></span>Sistema Online</div>
            <div><span class="status-indicator status-warning"></span>Diagnóstico Ativo</div>
            <div><span class="status-indicator status-busy"></span>Equipe Trabalhando</div>
        </div>
    `;
    
    hero.appendChild(statusDiv);
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(15, 15, 15, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.background = 'rgba(15, 15, 15, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Contact form handling
const contactForm = document.querySelector('.contact-form form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const service = this.querySelector('select').value;
    const message = this.querySelector('textarea').value;
    
    // Simple validation
    if (!name || !email || !phone || !service || !message) {
        showNotification('Por favor, preencha todos os campos!', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Por favor, insira um email válido!', 'error');
        return;
    }
    
    // Phone validation (simple)
    const phoneRegex = /^[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(phone)) {
        showNotification('Por favor, insira um telefone válido!', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    this.reset();
});

// Notification system
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="close-notification">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        max-width: 400px;
        word-wrap: break-word;
        font-family: 'Roboto', sans-serif;
    `;
    
    document.body.appendChild(notification);
    
    // Close button functionality
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add notification animations to CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .close-notification {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
        font-weight: bold;
    }
    
    .close-notification:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(notificationStyles);

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .team-member, .stat, .contact-item');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// Counter animation for statistics
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : '') + (element.textContent.includes('%') ? '%' : '');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '') + (element.textContent.includes('%') ? '%' : '');
        }
    }
    
    updateCounter();
}

// Trigger counter animations when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat h3');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                if (number) {
                    stat.textContent = '0' + text.replace(number, '');
                    animateCounter(stat, number);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe stats section
document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// Service card hover effects com som temático
document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) rotateX(5deg) scale(1.02)';
            
            // Adicionar efeito de scanner
            const scanner = document.createElement('div');
            scanner.className = 'diagnostic-scanner';
            scanner.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 2px;
                background: linear-gradient(90deg, transparent, #ff6600, transparent);
                animation: scan 1s ease-in-out;
                z-index: 10;
            `;
            
            card.appendChild(scanner);
            
            setTimeout(() => {
                scanner.remove();
            }, 1000);
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0deg) scale(1)';
        });
        
        // Efeito de clique com feedback visual
        card.addEventListener('click', () => {
            card.style.animation = 'workshop-activate 0.6s ease';
            
            setTimeout(() => {
                card.style.animation = '';
            }, 600);
        });
    });
});

// Adicionar animações de scanner CSS
const scannerStyles = document.createElement('style');
scannerStyles.textContent = `
    @keyframes scan {
        0% { transform: translateX(-100%); opacity: 0; }
        50% { opacity: 1; }
        100% { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes workshop-activate {
        0% { transform: scale(1); }
        25% { transform: scale(0.98); }
        50% { transform: scale(1.02); }
        75% { transform: scale(0.99); }
        100% { transform: scale(1); }
    }
    
    .diagnostic-scanner {
        box-shadow: 0 0 20px #ff6600;
    }
`;
document.head.appendChild(scannerStyles);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && window.innerWidth > 768) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Loading animation temática de oficina
window.addEventListener('load', () => {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="garage-door">
                <div class="door-left"></div>
                <div class="door-right"></div>
            </div>
            <div class="loader-tools">
                <i class="fas fa-wrench wrench-1"></i>
                <i class="fas fa-cog cog-1"></i>
                <i class="fas fa-screwdriver screwdriver-1"></i>
            </div>
            <div class="loader-text">
                <p>Inicializando sistemas da oficina...</p>
                <div class="progress-bar">
                    <div class="progress-fill"></div>
                </div>
            </div>
        </div>
    `;
    
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        color: white;
        font-family: 'Roboto', sans-serif;
    `;
    
    const loaderStyles = document.createElement('style');
    loaderStyles.textContent = `
        .loader-content {
            text-align: center;
            max-width: 400px;
        }
        
        .garage-door {
            position: relative;
            width: 200px;
            height: 150px;
            margin: 0 auto 30px;
            background: #2c2c2c;
            border: 3px solid #ff6600;
            border-radius: 10px;
            overflow: hidden;
        }
        
        .door-left, .door-right {
            position: absolute;
            top: 0;
            width: 50%;
            height: 100%;
            background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
            transition: transform 2s ease;
        }
        
        .door-left {
            left: 0;
            border-right: 2px solid #ff6600;
            transform: translateX(-100%);
            animation: door-open-left 2s ease forwards;
        }
        
        .door-right {
            right: 0;
            border-left: 2px solid #ff6600;
            transform: translateX(100%);
            animation: door-open-right 2s ease forwards;
        }
        
        @keyframes door-open-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100%); }
        }
        
        @keyframes door-open-right {
            0% { transform: translateX(0); }
            100% { transform: translateX(100%); }
        }
        
        .loader-tools {
            display: flex;
            justify-content: center;
            gap: 30px;
            margin-bottom: 30px;
        }
        
        .wrench-1 {
            font-size: 2.5rem;
            color: #ff6600;
            animation: tool-spin 2s linear infinite;
        }
        
        .cog-1 {
            font-size: 3rem;
            color: #ffcc00;
            animation: cog-rotate 1.5s linear infinite reverse;
        }
        
        .screwdriver-1 {
            font-size: 2.5rem;
            color: #ff6600;
            animation: tool-bounce 1.8s ease-in-out infinite;
        }
        
        @keyframes tool-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        @keyframes cog-rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        @keyframes tool-bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        .loader-text p {
            font-size: 1.1rem;
            margin-bottom: 20px;
            color: #ffcc00;
            font-family: 'Orbitron', monospace;
        }
        
        .progress-bar {
            width: 100%;
            height: 6px;
            background: #2c2c2c;
            border-radius: 3px;
            overflow: hidden;
            border: 1px solid #ff6600;
        }
        
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #ff6600, #ffcc00);
            border-radius: 3px;
            animation: progress-load 2.5s ease forwards;
            box-shadow: 0 0 10px #ff6600;
        }
        
        @keyframes progress-load {
            0% { width: 0%; }
            100% { width: 100%; }
        }
    `;
    
    document.head.appendChild(loaderStyles);
    document.body.appendChild(loader);
    
    // Remove loader after 3 seconds
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.8s ease';
        setTimeout(() => {
            loader.remove();
            loaderStyles.remove();
        }, 800);
    }, 3000);
});

// Console message for developers
console.log(`
🔧 AutoTech Garage - Oficina Mecânica
════════════════════════════════════
Desenvolvido para demonstração de portfólio
Tecnologias utilizadas:
• HTML5 semântico
• CSS3 com Grid e Flexbox
• JavaScript ES6+ vanilla
• Design responsivo
• Animações CSS e JavaScript
• Font Awesome icons

Especialistas em manutenção automotiva! 🚗
`);

// Easter egg - Ctrl + Shift + A
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        // Show special auto-related animation
        const body = document.body;
        body.style.filter = 'hue-rotate(180deg)';
        body.style.transition = 'filter 0.5s ease';
        
        showNotification('🔧 Modo mecânico ativado! Todos os sistemas verificados!', 'success');
        
        setTimeout(() => {
            body.style.filter = 'none';
        }, 3000);
    }
});

// Scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #ff6b00, #e55a00);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    display: none;
    z-index: 1000;
    transition: all 0.3s ease;
    box-shadow: 0 4px 20px rgba(255, 107, 0, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effects for scroll to top button
scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'translateY(-5px) scale(1.1)';
    scrollToTopBtn.style.boxShadow = '0 8px 25px rgba(255, 107, 0, 0.4)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'translateY(0) scale(1)';
    scrollToTopBtn.style.boxShadow = '0 4px 20px rgba(255, 107, 0, 0.3)';
});