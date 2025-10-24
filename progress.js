class Progress {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            size: options.size || 120,
            strokeWidth: options.strokeWidth || 8,
            color: options.color || '#005BFF',
            animationColor: options.animationColor || 'rgba(0, 91, 255, 0.6)'
        };
        this.state = {
            value: 0,
            isAnimating: false,
            isVisible: true
        };
        this.elements = {};
        this.init();
    }

    init() {
        this.createDOM();
        this.update();
    }

    createDOM() {
        const { size, strokeWidth } = this.options;
        const radius = (size - strokeWidth) / 2;
        const circumference = 2 * Math.PI * radius;
        this.container.innerHTML = `
            <div class="progress-bar" data-progress-root>
                <svg class="progress-bar__svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
                    <circle class="progress-bar__background"
                        cx="${size / 2}" cy="${size / 2}" r="${radius}"
                        stroke-width="${strokeWidth}" />
                    <circle class="progress-bar__fill"
                        cx="${size / 2}" cy="${size / 2}" r="${radius}"
                        stroke-width="${strokeWidth}"
                        stroke-dasharray="${circumference}"
                        stroke-dashoffset="${circumference}" />
                </svg>
            </div>`;
        this.elements = {
            root: this.container.querySelector('[data-progress-root]'),
            svg: this.container.querySelector('.progress-bar__svg'),
            fill: this.container.querySelector('.progress-bar__fill'),
            background: this.container.querySelector('.progress-bar__background')
        };

        this.elements.svg.style.transform = 'rotate(-90deg)';
        this.elements.fill.style.stroke = this.options.color;
    }

    update() {
        const { value, isAnimating, isVisible } = this.state;
        const circumference = 2 * Math.PI * ((this.options.size - this.options.strokeWidth) / 2);
        const dashoffset = circumference * (1 - value / 100);

        this.elements.fill.style.strokeDashoffset = dashoffset;

        this.elements.root.style.display = isVisible ? 'block' : 'none';

        if (isAnimating) {
            this.elements.fill.style.animation = 'pulse 1.5s ease-in-out infinite';
        } else {
            this.elements.fill.style.animation = 'none';
        }
    }

    setValue(value) {
        const normalizedValue = Math.max(0, Math.min(100, Number(value) || 0));
        
        if (this.state.value !== normalizedValue) {
            this.state.value = normalizedValue;
            this.update();
        }
        return this;
    }

    setAnimate(shouldAnimate) {
        const animate = Boolean(shouldAnimate);
        
        if (this.state.isAnimating !== animate) {
            this.state.isAnimating = animate;
            this.update();
        }
        return this;
    }

    setVisible(isVisible) {
        const visible = Boolean(isVisible);
        
        if (this.state.isVisible !== visible) {
            this.state.isVisible = visible;
            this.update();
        }
        return this;
    }
}