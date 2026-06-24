/**
 * Boston Housing Price Prediction - Landing Page
 * Modern, premium landing page with smooth interactions and animations
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollAnimations();
    initializeButtonInteractions();
    initializeScrollSpyNavigation();
});

/**
 * Initialize mobile navigation hamburger menu
 */
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = event.target.closest('.navbar');
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/**
 * Initialize scroll animations for elements
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInLeft 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe section titles and cards
    document.querySelectorAll('.section-title, .about-card, .feature-item').forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

/**
 * Initialize CTA button interactions
 */
function initializeButtonInteractions() {
    const ctaButton = document.querySelector('.cta-button');
    
    ctaButton.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Add ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Navigate to prediction form after a short delay
        setTimeout(() => {
            window.location.href = '/predict';
        }, 300);
    });

    // Add hover effect
    ctaButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });

    ctaButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
}

/**
 * Initialize scroll spy for navigation links
 */
function initializeScrollSpyNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
                link.style.color = 'var(--orange)';
            } else {
                link.style.color = 'var(--text-dark)';
            }
        });
    });
}

/**
 * Add ripple effect styles dynamically
 */
const style = document.createElement('style');
style.innerHTML = `
    .cta-button {
        position: relative;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

/**
 * Smooth scroll enhancement for navigation links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/**
 * Add parallax effect to decorative elements
 */
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    const dots1 = document.querySelector('.decoration-dots-1');
    const dots2 = document.querySelector('.decoration-dots-2');
    const shape1 = document.querySelector('.decoration-shape-1');
    const shape2 = document.querySelector('.decoration-shape-2');

    if (dots1) {
        dots1.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
    if (dots2) {
        dots2.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
    if (shape1) {
        shape1.style.transform = `translateY(${scrollY * 0.2}px)`;
    }
    if (shape2) {
        shape2.style.transform = `translateY(${-scrollY * 0.15}px)`;
    }
});

/**
 * Add fade-in animation to cards on scroll
 */
function animateCardsOnScroll() {
    const cards = document.querySelectorAll('.card, .about-card, .feature-item');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = `slideInLeft ${0.6 + (index * 0.1)}s ease-out forwards`;
                }, index * 100);
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        cardObserver.observe(card);
    });
}

// Call the animation function after DOM is loaded
animateCardsOnScroll();

/**
 * Add navbar shadow on scroll
 */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 10) {
        navbar.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = 'var(--shadow)';
    }
});

/**
 * Add keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // Press 'G' to go to Get Started button
    if (e.key === 'g' || e.key === 'G') {
        const ctaButton = document.querySelector('.cta-button');
        ctaButton.focus();
        ctaButton.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Press 'H' to go to Home
    if (e.key === 'h' || e.key === 'H') {
        document.querySelector('a[href="#home"]').click();
    }
});

/**
 * Performance optimization: Lazy load images if added in future
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/**
 * Add touch-friendly interactions for mobile
 */
if (window.matchMedia('(hover: none)').matches) {
    // Mobile device detected
    document.querySelectorAll('.nav-link, .cta-button, .about-card, .feature-item').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });

        element.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

/**
 * Contact Information Validation
 */
function validateContactInfo() {
    // Email validation
    const email = 'bostonhomes11@gmail.com';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailValidation = document.getElementById('email-validation');
    
    if (emailRegex.test(email)) {
        emailValidation.textContent = '✓ Valid email';
        emailValidation.style.color = '#27ae60';
    } else {
        emailValidation.textContent = '✗ Invalid email format';
        emailValidation.style.color = '#e74c3c';
    }

    // Phone validation
    const phone = '7019291175';
    const phoneRegex = /^\d{10}$/;
    const phoneValidation = document.getElementById('phone-validation');
    
    if (phoneRegex.test(phone)) {
        phoneValidation.textContent = '✓ Valid phone number';
        phoneValidation.style.color = '#27ae60';
    } else {
        phoneValidation.textContent = '✗ Invalid phone format (must be 10 digits)';
        phoneValidation.style.color = '#e74c3c';
    }

    // Address validation
    const address = 'Bangaluru, Yalahanka';
    const addressValidation = document.getElementById('address-validation');
    
    if (address && address.trim().length >= 5) {
        addressValidation.textContent = '✓ Valid address';
        addressValidation.style.color = '#27ae60';
    } else {
        addressValidation.textContent = '✗ Invalid address format';
        addressValidation.style.color = '#e74c3c';
    }
}

/**
 * Navigate to contact page based on type
 */
function navigateToContactPage(type) {
    const pages = {
        'email': '/contact?type=email',
        'phone': '/contact?type=phone',
        'address': '/contact?type=address'
    };
    
    if (pages[type]) {
        window.location.href = pages[type];
    }
}

// Validate contact info on page load
document.addEventListener('DOMContentLoaded', function() {
    validateContactInfo();
});

/**
 * Add console message for fun
 */
console.log(
    '%cBoston Housing Price Prediction',
    'font-size: 20px; color: #E89A4A; font-weight: bold;'
);
console.log(
    '%cPowered by Machine Learning',
    'font-size: 14px; color: #1F3D2B;'
);
