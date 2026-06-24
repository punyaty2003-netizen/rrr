/**
 * RealEstate.AI - Professional Prediction Platform
 * Official Modern Design JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    initializeAnimations();
    initializeInteractions();
    initializeAccessibility();
});

/**
 * Initialize Form Handling
 */
function initializeForm() {
    const form = document.getElementById('predictionForm');
    const inputs = document.querySelectorAll('.form-input');

    // Form field enhancements
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            this.parentElement.parentElement.classList.remove('focused');
        });

        input.addEventListener('input', function() {
            if (this.value) {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
    });

    // Form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            if (!validateForm()) {
                e.preventDefault();
                showError();
            } else {
                submitForm();
            }
        });
    }

    // Add dynamic styles for interactions
    const style = document.createElement('style');
    style.innerHTML = `
        .input-group-modern.focused .form-input {
            border-color: var(--accent-bright);
            background: var(--white);
            box-shadow: 0 0 0 3px rgba(22, 160, 133, 0.1);
        }

        .form-input.has-value {
            border-color: var(--accent);
        }

        .form-loading {
            pointer-events: none;
            opacity: 0.6;
        }

        .form-loading .btn-submit {
            position: relative;
        }

        .form-loading .btn-submit::after {
            content: '';
            position: absolute;
            width: 16px;
            height: 16px;
            right: 2rem;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            border-top-color: white;
            animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Validate Form
 */
function validateForm() {
    const inputs = document.querySelectorAll('.form-input');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
            setTimeout(() => {
                input.classList.remove('error');
            }, 2000);
        }
    });

    return isValid;
}

/**
 * Show Error Message
 */
function showError() {
    const alert = document.createElement('div');
    alert.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: #dc3545;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        font-weight: 500;
        z-index: 2000;
        animation: slideIn 0.3s ease-out;
    `;
    alert.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please fill all fields';
    document.body.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 3000);
}

/**
 * Submit Form with Loading State
 */
function submitForm() {
    const form = document.getElementById('predictionForm');
    const button = form.querySelector('.btn-submit');
    
    form.classList.add('form-loading');
    button.disabled = true;
    
    const originalText = button.querySelector('.btn-text');
    originalText.textContent = 'Analyzing...';
}

/**
 * Initialize Animations
 */
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.stat-card, .feature-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Animate result card if present
    const resultCard = document.querySelector('.result-card');
    if (resultCard) {
        animatePrice();
    }
}

/**
 * Animate Price Counter
 */
function animatePrice() {
    const priceElement = document.querySelector('.amount');
    if (!priceElement) return;

    const finalPrice = parseFloat(priceElement.textContent.replace(/,/g, ''));
    const duration = 1500;
    const start = 0;
    const increment = finalPrice / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= finalPrice) {
            current = finalPrice;
            clearInterval(timer);
        }
        priceElement.textContent = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(current).replace('$', '');
    }, 16);
}

/**
 * Initialize Interactive Elements
 */
function initializeInteractions() {
    // Feature items hover
    document.querySelectorAll('.feature-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Stat cards hover
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const offsetTop = target.offsetTop - 100;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar menu toggle
    const navToggle = document.querySelector('.navbar-toggle');
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            const menu = document.querySelector('.navbar-menu');
            if (menu) {
                menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
            }
        });
    }
}

/**
 * Initialize Accessibility Features
 */
function initializeAccessibility() {
    // Add ARIA labels to inputs
    document.querySelectorAll('.form-input').forEach(input => {
        const label = input.closest('.input-group-modern')?.querySelector('.input-label');
        if (label) {
            input.setAttribute('aria-label', label.textContent);
        }
    });

    // Announce result
    const resultCard = document.querySelector('.result-card');
    if (resultCard) {
        resultCard.setAttribute('role', 'alert');
        resultCard.setAttribute('aria-live', 'polite');
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to submit
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            const form = document.getElementById('predictionForm');
            if (form && validateForm()) {
                form.submit();
            }
        }
    });
}

/**
 * Utility: Debounce
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Window Resize Handler
 */
window.addEventListener('resize', debounce(function() {
    // Handle responsive adjustments
    const navToggle = document.querySelector('.navbar-toggle');
    const navMenu = document.querySelector('.navbar-menu');
    
    if (window.innerWidth > 768 && navMenu) {
        navMenu.style.display = 'flex';
    }
}, 250));

/**
 * Scroll Effects
 */
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar-official');

window.addEventListener('scroll', debounce(function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down
        if (navbar) {
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
        }
    } else {
        // Scrolling up
        if (navbar) {
            navbar.style.boxShadow = 'var(--shadow-sm)';
        }
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, 100));

/**
 * Performance: Lazy load sections
 */
if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.features-section').forEach(section => {
        sectionObserver.observe(section);
    });
}

/**
 * Console Welcome
 */
console.log(
    '%cRealEstate.AI',
    'font-size: 24px; color: #16a085; font-weight: bold;'
);
console.log(
    '%cProfessional Property Valuation Platform',
    'font-size: 14px; color: #1a1a2e;'
);
console.log('%cPowered by Machine Learning 🏠', 'font-size: 12px; color: #16a085;');
