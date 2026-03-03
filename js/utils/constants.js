// ========================================
// CONSTANTES GLOBAIS DO PROJETO
// ========================================

const CONSTANTS = {
    // Cores principais
    COLORS: {
        PRIMARY: '#f97316',
        PRIMARY_DARK: '#ea580c',
        DARK: '#030712',
        LIGHT: '#ffffff',
        GRAY: '#e2e8f0'
    },
    
    // Configurações de animação
    ANIMATION: {
        DURATION: 0.8,
        DELAYS: {
            SHORT: 100,
            MEDIUM: 300,
            LONG: 500
        }
    },
    
    // Configurações de responsividade
    BREAKPOINTS: {
        MOBILE: 767,
        TABLET: 1023,
        DESKTOP: 1024
    },
    
    // Mensagens do site
    TEXTS: {
        WHATSAPP: '(11) 99999-9999',
        EMAIL: 'grandialogo@imob.com',
        ENDERECO: 'R. Cel. Joviniano Brandão, 573 - Parque da Mooca, São Paulo - SP'
    },
    
    // Links
    LINKS: {
        WHATSAPP: 'https://wa.me/5511999999999',
        MAPS: 'https://www.google.com/maps/place/R.+Cel.+Joviniano+Brandão,+573+-+Parque+da+Mooca,+São+Paulo+-+SP'
    }
};

// Congela o objeto para evitar alterações
Object.freeze(CONSTANTS);