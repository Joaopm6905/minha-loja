// ========================================
// GERENCIADOR DE ANIMAÇÕES
// ========================================
const AnimationManager = {
    init() {
        this.initScrollAnimations();
        this.initCounters();
        this.animateHero();
        this.animateDiferenciais();
        this.animateDescricaoProjeto();
    },

    animateHero() {
        const heroElements = [
            document.querySelector('.hero-tag'),
            document.querySelector('.hero-title'),
            document.querySelector('.hero-subtitle'),
            ...document.querySelectorAll('.hero-buttons .btn')
        ];
        
        heroElements.forEach((element, index) => {
            if (element) {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    },

    animateDescricaoProjeto() {
        const descricaoElement = document.querySelector('.projeto-texto');
        if (descricaoElement) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            descricaoElement.classList.add('animate-fade-up');
                        }, 300);
                        observer.unobserve(descricaoElement);
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(descricaoElement);
        }
    },

    animateDiferenciais() {
        const diferenciais = document.querySelectorAll('.diferencial-item');
        
        if (!diferenciais.length) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    diferenciais.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('animate-scale');
                        }, 100 * (index + 1));
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(document.querySelector('.diferenciais-grid'));
    },

    initScrollAnimations() {
        const elements = document.querySelectorAll('.gallery img, .planta-card, .localizacao-card');
        
        if (!elements.length) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-up');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        elements.forEach(element => observer.observe(element));
    },

    initCounters() {
        const counters = document.querySelectorAll('[data-counter]');
        
        if (!counters.length) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const target = parseInt(element.dataset.counter);
                    
                    this.animateCounter(element, target);
                    observer.unobserve(element);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
    },

    animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
            } else {
                element.textContent = target;
                clearInterval(timer);
            }
        }, 30);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    AnimationManager.init();
});