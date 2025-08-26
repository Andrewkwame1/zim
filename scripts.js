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

// Contact form submission with mobile optimization
document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Mobile-friendly form validation
            const formData = new FormData(this);
            let isValid = true;
            let firstInvalidField = null;

            // Check required fields
            this.querySelectorAll('[required]').forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('is-invalid');
                    if (!firstInvalidField) firstInvalidField = field;
                } else {
                    field.classList.remove('is-invalid');
                }
            });

            if (!isValid) {
                // Focus first invalid field and scroll to it on mobile
                if (firstInvalidField && isMobile) {
                    firstInvalidField.focus();
                    firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }

            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'alert alert-success mt-3';
            successMessage.textContent = 'Thank you for your message! We will get back to you soon.';
            this.appendChild(successMessage);

            // Reset form
            this.reset();

            // Remove success message after 5 seconds
            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        });
    }
});

// Mobile-specific image loading optimization
if (isMobile) {
    // Lazy load images for better mobile performance
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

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