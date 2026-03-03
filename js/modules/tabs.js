// ========================================
// SISTEMA DE ABAS
// ========================================
const TabsManager = {
    init() {
        this.tabs = document.querySelectorAll('.tab-btn');
        this.panes = document.querySelectorAll('.tab-pane');
        
        if (!this.tabs.length) return;
        
        this.bindEvents();
    },
    
    bindEvents() {
        this.tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabId = e.target.dataset.tab;
                this.activateTab(tabId);
            });
        });
    },
    
    activateTab(tabId) {
        this.tabs.forEach(tab => {
            if (tab.dataset.tab === tabId) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
        
        this.panes.forEach(pane => {
            if (pane.id === `tab-${tabId}`) {
                pane.classList.add('active');
            } else {
                pane.classList.remove('active');
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    TabsManager.init();
});