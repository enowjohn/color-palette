class ColorPaletteGenerator {
    constructor() {
        this.colors = [];
        this.lockedColors = new Set();
        this.colorCount = 5;
        
        this.initializeElements();
        this.attachEventListeners();
        this.generatePalette();
    }
    
    initializeElements() {
        this.paletteContainer = document.getElementById('paletteContainer');
        this.generateBtn = document.getElementById('generateBtn');
        this.copyAllBtn = document.getElementById('copyAllBtn');
        this.toast = document.getElementById('toast');
        this.toastMessage = document.getElementById('toastMessage');
    }
    
    attachEventListeners() {
        this.generateBtn.addEventListener('click', () => this.generatePalette());
        this.copyAllBtn.addEventListener('click', () => this.copyAllColors());
    }
    
    generateRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return { r, g, b };
    }
    
    rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    }
    
    rgbToString(r, g, b) {
        return `rgb(${r}, ${g}, ${b})`;
    }
    
    generatePalette() {
        const newColors = [];
        
        for (let i = 0; i < this.colorCount; i++) {
            if (this.lockedColors.has(i) && this.colors[i]) {
                newColors.push(this.colors[i]);
            } else {
                newColors.push(this.generateRandomColor());
            }
        }
        
        this.colors = newColors;
        this.renderPalette();
    }
    
    renderPalette() {
        this.paletteContainer.innerHTML = '';
        
        this.colors.forEach((color, index) => {
            const colorCard = this.createColorCard(color, index);
            this.paletteContainer.appendChild(colorCard);
        });
    }
    
    createColorCard(color, index) {
        const card = document.createElement('div');
        card.className = 'color-card';
        
        const hex = this.rgbToHex(color.r, color.g, color.b);
        const rgb = this.rgbToString(color.r, color.g, color.b);
        const isLocked = this.lockedColors.has(index);
        
        card.innerHTML = `
            <div class="color-display" style="background-color: ${hex}">
                <div class="lock-overlay" data-index="${index}">
                    <svg class="lock-icon ${isLocked ? 'locked' : 'unlocked'}" viewBox="0 0 24 24" fill="currentColor">
                        ${isLocked ? 
                            '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>' :
                            '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z"/>'
                        }
                    </svg>
                </div>
            </div>
            <div class="color-info">
                <div class="color-hex">${hex}</div>
                <div class="color-rgb">${rgb}</div>
                <div class="copy-hint">Click to copy hex code</div>
            </div>
        `;
        
        const colorDisplay = card.querySelector('.color-display');
        const lockOverlay = card.querySelector('.lock-overlay');
        
        colorDisplay.addEventListener('click', (e) => {
            if (e.target !== lockOverlay && !lockOverlay.contains(e.target)) {
                this.copyToClipboard(hex);
            }
        });
        
        lockOverlay.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleLock(index);
        });
        
        return card;
    }
    
    toggleLock(index) {
        if (this.lockedColors.has(index)) {
            this.lockedColors.delete(index);
        } else {
            this.lockedColors.add(index);
        }
        this.renderPalette();
    }
    
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast(`Copied ${text}`);
        } catch (err) {
            this.showToast('Failed to copy');
        }
    }
    
    copyAllColors() {
        const hexCodes = this.colors.map(color => this.rgbToHex(color.r, color.g, color.b));
        const colorString = hexCodes.join(', ');
        this.copyToClipboard(colorString);
    }
    
    showToast(message) {
        this.toastMessage.textContent = message;
        this.toast.classList.add('show');
        
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ColorPaletteGenerator();
});
