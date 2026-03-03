// ========================================
// FUNÇÕES UTILITÁRIAS
// ========================================

const Helpers = {
    // Debounce para otimizar eventos de scroll/resize
    debounce(func, wait = 100) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    },

    // Throttle para limitar a frequência de execução
    throttle(func, limit = 100) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Detecta se é dispositivo móvel
    isMobile() {
        return window.innerWidth <= 768;
    },

    // Formata número de telefone
    formatPhone(phone) {
        return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    },

    // Rolagem suave para elemento
    smoothScrollTo(element, offset = 0) {
        if (!element) return;
        
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    },

    // Adiciona classe com delay
    addClassWithDelay(element, className, delay = 0) {
        if (!element) return;
        
        setTimeout(() => {
            element.classList.add(className);
        }, delay);
    },

    // Remove classe com delay
    removeClassWithDelay(element, className, delay = 0) {
        if (!element) return;
        
        setTimeout(() => {
            element.classList.remove(className);
        }, delay);
    },

    // Verifica se elemento está na viewport
    isElementInViewport(element, offset = 0) {
        if (!element) return false;
        
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        
        return (
            rect.top <= windowHeight - offset &&
            rect.bottom >= offset
        );
    },

    // Log apenas em desenvolvimento
    log(...args) {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log(...args);
        }
    },

    // Inicializa todos os helpers
    init() {
        this.log('Helpers inicializados');
    }
};

// Inicializa automaticamente
Helpers.init();