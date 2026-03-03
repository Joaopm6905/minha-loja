// ========================================
// DETECTOR DE DISPOSITIVO
// ========================================
const DeviceDetector = {
    currentDevice: 'desktop',
    
    init() {
        this.detectDevice();
        this.addDeviceClass();
        
        window.addEventListener('resize', () => {
            this.detectDevice();
            this.addDeviceClass();
        });
    },
    
    detectDevice() {
        const width = window.innerWidth;
        
        if (width <= 767) {
            this.currentDevice = 'mobile';
        } else if (width >= 768 && width <= 1023) {
            this.currentDevice = 'tablet';
        } else {
            this.currentDevice = 'desktop';
        }
        
        return this.currentDevice;
    },
    
    addDeviceClass() {
        document.body.classList.remove('device-mobile', 'device-tablet', 'device-desktop');
        document.body.classList.add(`device-${this.currentDevice}`);
    },
    
    isMobile() {
        return this.currentDevice === 'mobile';
    },
    
    isTablet() {
        return this.currentDevice === 'tablet';
    },
    
    isDesktop() {
        return this.currentDevice === 'desktop';
    }
};

DeviceDetector.init();