// ========================================
// CONTAINER EXPANSÍVEL - CORRIGIDO
// ========================================
const ExpandableContainer = {
    init() {
        this.items = document.querySelectorAll('.expandable-item');
        
        if (!this.items.length) {
            console.log('Nenhum item expansível encontrado');
            return;
        }
        
        console.log('Itens expansíveis encontrados:', this.items.length);
        this.bindEvents();
        
        // Expande o primeiro item de cada container automaticamente
        setTimeout(() => {
            document.querySelectorAll('.expandable-container').forEach(container => {
                const firstItem = container.querySelector('.expandable-item');
                if (firstItem) {
                    // Remove expanded de todos primeiro
                    container.querySelectorAll('.expandable-item').forEach(item => {
                        item.classList.remove('expanded');
                    });
                    // Adiciona no primeiro
                    firstItem.classList.add('expanded');
                    console.log('Primeiro item expandido automaticamente');
                }
            });
        }, 500);
    },
    
    bindEvents() {
        this.items.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Item clicado:', item);
                this.toggleItem(item);
            });
            
            // Adiciona cursor pointer para indicar que é clicável
            item.style.cursor = 'pointer';
        });
    },
    
    toggleItem(item) {
        const container = item.closest('.expandable-container');
        if (!container) return;
        
        const isExpanded = item.classList.contains('expanded');
        console.log('Item expandido?', isExpanded);
        
        // Remove expanded de todos os itens do mesmo container
        container.querySelectorAll('.expandable-item').forEach(i => {
            i.classList.remove('expanded');
        });
        
        // Se não estava expandido, expande
        if (!isExpanded) {
            item.classList.add('expanded');
        }
        // Se estava expandido, deixa todos contraídos (já removemos a classe)
    }
};

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        ExpandableContainer.init();
    });
} else {
    // DOM já está carregado
    ExpandableContainer.init();
}