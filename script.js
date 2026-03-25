// Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const bars = navToggle.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        if (navMenu.classList.contains('active')) {
            if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
            if (index === 1) bar.style.opacity = '0';
            if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        }
    });
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Testimonials Carousel
class TestimonialsCarousel {
    constructor() {
        this.cards = document.querySelectorAll('.depoimento-card');
        this.dots = document.querySelectorAll('.dot');
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        // Add click events to dots
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Start autoplay
        this.startAutoPlay();
        
        // Pause on hover
        const carousel = document.querySelector('.depoimentos-carousel');
        carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    goToSlide(index) {
        // Hide current slide
        this.cards[this.currentIndex].classList.remove('active');
        this.dots[this.currentIndex].classList.remove('active');
        
        // Show new slide
        this.currentIndex = index;
        this.cards[this.currentIndex].classList.add('active');
        this.dots[this.currentIndex].classList.add('active');
    }
    
    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.cards.length;
        this.goToSlide(nextIndex);
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Form validation and submission
class ContactForm {
    constructor() {
        this.form = document.getElementById('contato-form');
        this.init();
    }
    
    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Add floating label effect
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        if (this.validateForm()) {
            this.submitForm();
        }
    }
    
    validateForm() {
        const inputs = this.form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateField(field) {
        const value = field.value.trim();
        const fieldContainer = field.closest('.form-group');
        
        // Remove existing error
        this.clearError(field);
        
        if (!value) {
            this.showError(field, 'Este campo é obrigatório');
            return false;
        }
        
        if (field.type === 'email' && !this.isValidEmail(value)) {
            this.showError(field, 'Por favor, insira um email válido');
            return false;
        }
        
        if (field.name === 'mensagem' && value.length < 10) {
            this.showError(field, 'A mensagem deve ter pelo menos 10 caracteres');
            return false;
        }
        
        return true;
    }
    
    showError(field, message) {
        const fieldContainer = field.closest('.form-group');
        field.style.borderColor = '#EF4444';
        
        // Create error message element
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #EF4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: block;
        `;
        
        fieldContainer.appendChild(errorElement);
    }
    
    clearError(field) {
        const fieldContainer = field.closest('.form-group');
        field.style.borderColor = '';
        
        const errorElement = fieldContainer.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    submitForm() {
        const submitBtn = this.form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission (replace with actual implementation)
        setTimeout(() => {
            // Show success message
            this.showSuccessMessage();
            
            // Reset form
            this.form.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
    
    showSuccessMessage() {
        // Create success notification
        const notification = document.createElement('div');
        notification.className = 'success-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>Mensagem enviada com sucesso! Entraremos em contato em breve.</span>
            </div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #10B981, #059669);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.75rem;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

// Scroll animations
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('[data-animate]');
        this.init();
    }
    
    init() {
        // Add data-animate attributes to elements
        this.addAnimationAttributes();
        
        // Create intersection observer
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateElement(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );
        
        // Observe all elements
        document.querySelectorAll('[data-animate]').forEach(element => {
            observer.observe(element);
        });
    }
    
    addAnimationAttributes() {
        // Add animation attributes to various elements
        const animations = [
            { selector: '.servico-card', animation: 'fadeInUp' },
            { selector: '.projeto-card', animation: 'fadeInUp' },
            { selector: '.skill-item', animation: 'fadeInUp' },
            { selector: '.info-item', animation: 'fadeInUp' },
            { selector: '.section-header', animation: 'fadeInUp' },
            { selector: '.hero-metrics .metric-item', animation: 'fadeInUp' }
        ];
        
        animations.forEach(({ selector, animation }) => {
            document.querySelectorAll(selector).forEach((element, index) => {
                element.setAttribute('data-animate', animation);
                element.style.animationDelay = `${index * 0.1}s`;
            });
        });
    }
    
    animateElement(element) {
        const animation = element.getAttribute('data-animate');
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Add animation classes
        switch (animation) {
            case 'fadeInUp':
                element.style.animation = 'fadeInUp 0.6s ease-out forwards';
                break;
            case 'fadeInLeft':
                element.style.animation = 'fadeInLeft 0.6s ease-out forwards';
                break;
            case 'fadeInRight':
                element.style.animation = 'fadeInRight 0.6s ease-out forwards';
                break;
        }
    }
}

// Counter animation for metrics
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.metric-number');
        this.animated = false;
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animated) {
                        this.animateCounters();
                        this.animated = true;
                    }
                });
            },
            { threshold: 0.5 }
        );
        
        const heroMetrics = document.querySelector('.hero-metrics');
        if (heroMetrics) {
            observer.observe(heroMetrics);
        }
    }
    
    animateCounters() {
        this.counters.forEach(counter => {
            const target = this.parseCounterValue(counter.textContent);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = this.formatCounterValue(current, counter.textContent);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = this.formatCounterValue(target, counter.textContent);
                }
            };
            
            updateCounter();
        });
    }
    
    parseCounterValue(text) {
        // Extract numeric value from text like "+50", "320%", "+100"
        const match = text.match(/\d+/);
        return match ? parseInt(match[0]) : 0;
    }
    
    formatCounterValue(value, originalText) {
        // Preserve the original format
        if (originalText.includes('+')) {
            return `+${Math.round(value)}`;
        } else if (originalText.includes('%')) {
            return `${Math.round(value)}%`;
        } else {
            return Math.round(value).toString();
        }
    }
}

// Typing effect for hero title
class TypingEffect {
    constructor() {
        this.title = document.querySelector('.hero-title');
        this.originalText = this.title.innerHTML;
        this.init();
    }
    
    init() {
        // Reset title for typing effect
        this.title.innerHTML = '';
        this.typeText();
    }
    
    typeText() {
        const text = this.originalText;
        let index = 0;
        
        const typeChar = () => {
            if (index < text.length) {
                this.title.innerHTML = text.substring(0, index + 1);
                index++;
                setTimeout(typeChar, 50);
            }
        };
        
        // Start typing after page load
        setTimeout(typeChar, 500);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize components
    new TestimonialsCarousel();
    new ContactForm();
    new ScrollAnimations();
    new CounterAnimation();
    new TypingEffect();
    
    // Add parallax effect to floating elements
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const floatingCards = document.querySelectorAll('.floating-card');
        
        floatingCards.forEach((card, index) => {
            const speed = 0.5 + (index * 0.1);
            card.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Add hover effect to project cards
    document.querySelectorAll('.projeto-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add smooth reveal animation for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        },
        { threshold: 0.1 }
    );
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });
});

// Add CSS animations dynamically
const additionalCSS = `
    @keyframes fadeInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .success-notification .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .success-notification i {
        font-size: 1.25rem;
    }
`;

// Inject additional CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);
