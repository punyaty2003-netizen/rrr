/**
 * Contact Page - Interactions and Utilities
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    highlightActiveContactSection();
    initializeScrollAnimations();
});

/**
 * Initialize mobile navigation hamburger menu
 */
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (!hamburger) return;

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    document.addEventListener('click', function(event) {
        const isClickInsideNav = event.target.closest('.navbar');
        if (!isClickInsideNav && navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/**
 * Highlight the active contact section based on URL parameter
 */
function highlightActiveContactSection() {
    const urlParams = new URLSearchParams(window.location.search);
    const contactType = urlParams.get('type') || 'email';
    
    const sections = document.querySelectorAll('.contact-card');
    sections.forEach((section, index) => {
        section.style.borderTop = '4px solid transparent';
        section.style.transition = 'all 0.3s ease';
    });

    const activeSection = document.getElementById(contactType + '-section');
    if (activeSection) {
        activeSection.style.borderTop = '4px solid var(--orange)';
        activeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        activeSection.style.transform = 'scale(1.02)';
        setTimeout(() => {
            activeSection.style.transform = 'scale(1)';
        }, 300);
    }
}

/**
 * Copy text to clipboard with notification
 */
function copyToClipboard(text, message) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(message);
    }).catch(() => {
        console.error('Failed to copy text');
    });
}

/**
 * Show temporary notification
 */
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = message;
    
    const style = document.createElement('style');
    style.innerHTML = `
        .copy-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #28a745;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-weight: 600;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            animation: slideIn 0.3s ease-out;
            z-index: 9999;
        }

        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

/**
 * Initialize scroll animations
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `slideInUp 0.6s ease-out ${index * 0.1}s forwards`;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    document.querySelectorAll('.contact-card, .additional-info').forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

/**
 * Add keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // Press 'H' to go home
    if (e.key === 'h' || e.key === 'H') {
        window.location.href = '/';
    }

    // Press 'E' for email
    if (e.key === 'e' || e.key === 'E') {
        const emailSection = document.getElementById('email-section');
        if (emailSection) {
            emailSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Press 'P' for phone
    if (e.key === 'p' || e.key === 'P') {
        const phoneSection = document.getElementById('phone-section');
        if (phoneSection) {
            phoneSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Press 'A' for address
    if (e.key === 'a' || e.key === 'A') {
        const addressSection = document.getElementById('address-section');
        if (addressSection) {
            addressSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
});

/**
 * Add navbar shadow on scroll
 */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 10) {
        navbar.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
    }
});

/**
 * Console message
 */
console.log(
    '%cBoston Housing Contact Page',
    'font-size: 16px; color: #E89A4A; font-weight: bold;'
);
console.log(
    '%cEmail: bostonhomes11@gmail.com | Phone: 7019291175 | Address: Bangaluru, Yalahanka',
    'font-size: 12px; color: #1F3D2B;'
);
