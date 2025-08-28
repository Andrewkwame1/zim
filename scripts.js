// Loading animation
window.addEventListener('load', function () {
    setTimeout(() => {
        document.getElementById('loadingOverlay').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loadingOverlay').style.display = 'none';
        }, 500);
    }, 1000);
});

// Mobile detection and optimization
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

// Mobile-specific optimizations
if (isMobile || isTouchDevice) {
    // Add touch-friendly class to body
    document.body.classList.add('touch-device');

    // Optimize scroll performance on mobile
    let ticking = false;
    function updateScroll() {
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(updateScroll);
            ticking = true;
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect with throttling for performance
let lastScrollTop = 0;
let ticking = false;

function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add scrolled class when scrolling down (with a small threshold for better UX)
    if (scrollTop > 10) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScrollTop = scrollTop;
    ticking = false;
}

window.addEventListener('scroll', function () {
    if (!ticking) {
        window.requestAnimationFrame(function () {
            handleNavbarScroll();
        });
        ticking = true;
    }
});

// Also check on page load to handle refresh when already scrolled
document.addEventListener('DOMContentLoaded', function () {
    handleNavbarScroll();

    // Mobile navigation improvements
    if (isMobile || isTouchDevice) {
        // Close mobile menu when clicking on a link
        const mobileMenuToggle = document.querySelector('.navbar-toggler');
        const mobileMenu = document.querySelector('.navbar-collapse');
        const mobileMenuLinks = document.querySelectorAll('.navbar-nav .nav-link');

        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mobileMenu.classList.contains('show')) {
                    mobileMenuToggle.click();
                }
            });
        });

        // Add touch feedback for mobile navigation
        mobileMenuLinks.forEach(link => {
            link.addEventListener('touchstart', function () {
                this.style.transform = 'scale(0.95)';
            });

            link.addEventListener('touchend', function () {
                this.style.transform = 'scale(1)';
            });
        });
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// FAQ Toggle functionality with mobile improvements
function toggleFAQ(element) {
    const content = element.nextElementSibling;
    const icon = element.querySelector('i');

    if (content.classList.contains('active')) {
        content.classList.remove('active');
        icon.style.transform = 'rotate(0deg)';
    } else {
        // Close all other FAQ items
        document.querySelectorAll('.faq-content.active').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelectorAll('.faq-header i').forEach(item => {
            item.style.transform = 'rotate(0deg)';
        });

        // Open current FAQ item
        content.classList.add('active');
        icon.style.transform = 'rotate(180deg)';
    }
}

// Enhanced FAQ for mobile
if (isMobile || isTouchDevice) {
    document.querySelectorAll('.faq-header').forEach(header => {
        header.addEventListener('touchstart', function () {
            this.style.backgroundColor = 'rgba(212, 175, 55, 0.8)';
        });

        header.addEventListener('touchend', function () {
            this.style.backgroundColor = '';
        });
    });
}

/**
 * Enhanced Contact Form Handler
 * @author: JavaScript Expert
 * @version: 2.0
 */

class ContactFormManager {
    constructor(options = {}) {
        this.options = {
            formId: 'contactForm',
            submitButtonClass: 'submit-button',
            resultId: 'result',
            apiEndpoint: 'https://api.web3forms.com/submit',
            successDuration: 5000,
            ...options
        };

        this.form = null;
        this.submitButton = null;
        this.resultElement = null;
        this.isSubmitting = false;

        this.init();
    }

    init() {
        // Initialize form elements
        this.form = document.getElementById(this.options.formId);
        this.submitButton = this.form?.querySelector(`.${this.options.submitButtonClass}`);
        this.resultElement = document.getElementById(this.options.resultId);

        if (!this.validateSetup()) return;

        this.setupEventListeners();
        this.setupImageOptimization();
    }

    validateSetup() {
        if (!this.form) {
            console.error('Contact form not found');
            return false;
        }

        if (!this.submitButton) {
            console.warn('Submit button not found, creating default button');
            this.createSubmitButton();
        }

        if (!this.resultElement) {
            console.warn('Result element not found, creating default element');
            this.createResultElement();
        }

        return true;
    }

    createSubmitButton() {
        this.submitButton = document.createElement('button');
        this.submitButton.type = 'submit';
        this.submitButton.className = this.options.submitButtonClass;
        this.submitButton.textContent = 'Submit';
        this.form.appendChild(this.submitButton);
    }

    createResultElement() {
        this.resultElement = document.createElement('div');
        this.resultElement.id = this.options.resultId;
        this.resultElement.className = 'form-result';
        this.form.appendChild(this.resultElement);
    }

    setupEventListeners() {
        // Form submission handler
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (this.isSubmitting) return;

            try {
                await this.handleSubmit(e);
            } catch (error) {
                console.error('Form submission error:', error);
                this.showError('An unexpected error occurred. Please try again.');
            }
        });

        // Real-time validation
        this.form.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', () => this.validateField(field));
            field.addEventListener('blur', () => this.validateField(field));
        });
    }

    async handleSubmit(e) {
        if (!this.validateForm()) return;

        this.isSubmitting = true;
        this.updateSubmitButtonState(true);
        this.showMessage('Submitting...');

        try {
            const formData = new FormData(this.form);
            const response = await this.submitForm(formData);
            await this.handleResponse(response);
        } catch (error) {
            throw error;
        } finally {
            this.isSubmitting = false;
            this.updateSubmitButtonState(false);
        }
    }

    validateForm() {
        let isValid = true;
        let firstInvalidField = null;

        this.form.querySelectorAll('[required]').forEach(field => {
            if (!this.validateField(field) && !firstInvalidField) {
                firstInvalidField = field;
                isValid = false;
            }
        });

        if (!isValid && firstInvalidField) {
            this.focusField(firstInvalidField);
        }

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;

        // Basic validation
        if (field.required && !value) {
            isValid = false;
        }

        // Email validation
        if (field.type === 'email' && value) {
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }

        // Phone validation
        if (field.type === 'tel' && value) {
            isValid = /^[\d\s-+()]{10,}$/.test(value);
        }

        this.updateFieldValidationState(field, isValid);
        return isValid;
    }

    updateFieldValidationState(field, isValid) {
        field.classList.toggle('is-invalid', !isValid);
        field.classList.toggle('is-valid', isValid);

        // Update validation message
        const messageElement = field.nextElementSibling?.classList.contains('validation-message') 
            ? field.nextElementSibling 
            : this.createValidationMessage(field);

        messageElement.textContent = isValid ? '' : this.getValidationMessage(field);
    }

    createValidationMessage(field) {
        const message = document.createElement('div');
        message.className = 'validation-message';
        field.parentNode.insertBefore(message, field.nextSibling);
        return message;
    }

    getValidationMessage(field) {
        if (!field.value.trim()) return 'This field is required';
        if (field.type === 'email') return 'Please enter a valid email address';
        if (field.type === 'tel') return 'Please enter a valid phone number';
        return 'Please check this field';
    }

    focusField(field) {
        field.focus();
        if (this.isMobile()) {
            field.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    async submitForm(formData) {
        const response = await fetch(this.options.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(Object.fromEntries(formData))
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response;
    }

    async handleResponse(response) {
        const data = await response.json();

        if (response.status === 200) {
            this.showSuccess('Form submitted successfully');
            this.form.reset();
        } else {
            this.showError(data.message || 'Submission failed. Please try again.');
        }
    }

    showMessage(message, type = 'info') {
        if (!this.resultElement) return;

        this.resultElement.className = `form-result ${type}`;
        this.resultElement.textContent = message;
        this.resultElement.style.display = 'block';

        if (type === 'success') {
            setTimeout(() => {
                this.resultElement.style.display = 'none';
            }, this.options.successDuration);
        }
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    updateSubmitButtonState(isSubmitting) {
        if (!this.submitButton) return;

        this.submitButton.disabled = isSubmitting;
        this.submitButton.textContent = isSubmitting ? 'Submitting...' : 'Submit';
    }

    isMobile() {
        return window.innerWidth <= 768;
    }

    setupImageOptimization() {
        if (!this.isMobile()) return;

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                }
            });
        }, {
            rootMargin: '50px'
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize the contact form manager when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = new ContactFormManager({
        successDuration: 5000,
        // Add any custom options here
    });
});

// Mobile viewport height fix for mobile browsers
function setMobileViewportHeight() {
    if (isMobile) {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
}

// Set initial viewport height
setMobileViewportHeight();

// Update viewport height on orientation change
window.addEventListener('orientationchange', setMobileViewportHeight);
window.addEventListener('resize', setMobileViewportHeight);

// Mobile scroll performance optimization
let scrollTimeout;
window.addEventListener('scroll', function () {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }

    scrollTimeout = setTimeout(function () {
        // Optimize animations during scroll
        document.body.classList.add('scrolling');

        setTimeout(function () {
            document.body.classList.remove('scrolling');
        }, 100);
    }, 10);
});

// Mobile touch gesture support
if (isTouchDevice) {
    let touchStartX = 0;
    let touchStartY = 0;

    document.addEventListener('touchstart', function (e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });

    document.addEventListener('touchend', function (e) {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;

        const diffX = touchStartX - touchEndX;
        const diffY = touchStartY - touchEndY;

        // Swipe left/right detection for mobile navigation
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            const navbar = document.querySelector('.navbar-collapse');
            if (diffX > 0 && navbar.classList.contains('show')) {
                // Swipe left - close menu
                document.querySelector('.navbar-toggler').click();
            }
        }
    });
}

// Mobile-friendly loading states
function showLoadingState(element) {
    if (isMobile) {
        element.style.opacity = '0.7';
        element.style.pointerEvents = 'none';
    }
}

function hideLoadingState(element) {
    if (isMobile) {
        element.style.opacity = '1';
        element.style.pointerEvents = 'auto';
    }
}

// Mobile form input improvements
if (isMobile) {
    document.querySelectorAll('input, textarea, select').forEach(input => {
        // Prevent zoom on focus for iOS
        input.addEventListener('focus', function () {
            this.style.fontSize = '16px';
        });

        // Add mobile-friendly focus styles
        input.addEventListener('focus', function () {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function () {
            this.parentElement.classList.remove('focused');
        });
    });
}

// Mobile performance optimization
if (isMobile) {
    // Reduce animation complexity on mobile
    document.body.style.setProperty('--animation-duration', '0.3s');

    // Optimize scroll performance
    document.body.style.setProperty('--scroll-behavior', 'auto');

    // Reduce shadow complexity on mobile
    document.body.style.setProperty('--shadow-light', '0 2px 8px rgba(0,0,0,0.1)');
    document.body.style.setProperty('--shadow-medium', '0 4px 16px rgba(0,0,0,0.15)');
    document.body.style.setProperty('--shadow-heavy', '0 8px 32px rgba(0,0,0,0.2)');
}

// Cookie consent with mobile optimization
function showCookieConsent() {
    const consentBanner = document.getElementById('cookieConsent');
    if (consentBanner && !localStorage.getItem('cookieConsent')) {
        consentBanner.style.display = 'block';

        // Mobile-specific positioning
        if (isMobile) {
            consentBanner.style.position = 'fixed';
            consentBanner.style.bottom = '0';
            consentBanner.style.left = '0';
            consentBanner.style.right = '0';
            consentBanner.style.zIndex = '1050';
        }
    }
}

function acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    document.getElementById('cookieConsent').style.display = 'none';
}

function declineCookies() {
    localStorage.setItem('cookieConsent', 'declined');
    document.getElementById('cookieConsent').style.display = 'none';
}

// Show cookie consent on page load
document.addEventListener('DOMContentLoaded', function () {
    setTimeout(showCookieConsent, 2000);
});

// Mobile-specific error handling
window.addEventListener('error', function (e) {
    if (isMobile) {
        console.log('Mobile error:', e.error);
        // Could implement mobile-specific error reporting here
    }
});

// Mobile battery optimization
if (navigator.getBattery) {
    navigator.getBattery().then(function (battery) {
        if (battery.level < 0.2) {
            // Reduce animations and effects on low battery
            document.body.classList.add('low-battery');
        }
    });
}

// Mobile network optimization
if (navigator.connection) {
    const connection = navigator.connection;

    if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
        // Reduce image quality and animations on slow connections
        document.body.classList.add('slow-connection');
    }
}

// Mobile orientation change handling
window.addEventListener('orientationchange', function () {
    // Delay to allow orientation change to complete
    setTimeout(function () {
        // Recalculate layout
        window.dispatchEvent(new Event('resize'));

        // Update mobile-specific styles
        if (window.orientation === 90 || window.orientation === -90) {
            document.body.classList.add('landscape');
        } else {
            document.body.classList.remove('landscape');
        }
    }, 100);
});

// Mobile keyboard handling
if (isMobile) {
    window.addEventListener('resize', function () {
        // Check if virtual keyboard is open
        const currentHeight = window.innerHeight;
        const initialHeight = window.initialHeight || window.innerHeight;

        if (currentHeight < initialHeight) {
            document.body.classList.add('keyboard-open');
        } else {
            document.body.classList.remove('keyboard-open');
        }
    });

    // Store initial height
    window.initialHeight = window.innerHeight;
}