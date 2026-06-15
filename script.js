/**
 * Paroz Portfolio - Main JavaScript File
 * Premium Culinary Experiences Website
 */

// ==================== SMOOTH SCROLLING & ACTIVE NAV ====================
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });

                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// ==================== SCROLL ANIMATION ====================
function initScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for scroll animation
    document.querySelectorAll('.recipe-card, .gallery-item, .info-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// ==================== BUTTON RIPPLE EFFECT ====================
function initRippleEffect() {
    // Add ripple style
    const style = document.createElement('style');
    style.setAttribute('data-ripple', 'true');
    style.textContent = `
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
    `;
    document.head.appendChild(style);

    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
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
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ==================== FORM VALIDATION ====================
function validateField(field) {
    const value = field.value.trim();
    let isValid = value.length > 0;

    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
    } else if (field.type === 'tel') {
        const phoneRegex = /^[0-9\s\-\+\(\)]*$/;
        isValid = value === '' || phoneRegex.test(value);
    }

    if (!isValid && value !== '') {
        field.classList.add('error');
        field.style.borderColor = '#ff6b6b';
    } else {
        field.classList.remove('error');
        field.style.borderColor = 'rgba(212, 175, 55, 0.3)';
    }

    return isValid;
}

function initFormValidation() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea');

        inputs.forEach(input => {
            input.addEventListener('blur', function () {
                validateField(this);
            });

            input.addEventListener('input', function () {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
}

// ==================== CONTACT FORM SUBMISSION ====================
function handleSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isFormValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });

    if (!isFormValid) {
        showNotification('Please fill in all required fields correctly!', 'error');
        return;
    }

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    // Success message
    showNotification(`Thank you, ${name}! Your message has been received. We'll contact you at ${email} soon!`, 'success');

    // Reset form
    form.reset();

    // Reset input borders
    inputs.forEach(input => {
        input.classList.remove('error');
        input.style.borderColor = 'rgba(212, 175, 55, 0.3)';
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    const bgColor = type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196F3';

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-size: 14px;
        font-weight: 500;
        animation: slideIn 0.4s ease-out;
        font-family: 'Poppins', sans-serif;
    `;

    // Add animation styles if not already added
    if (!document.querySelector('style[data-notification]')) {
        const style = document.createElement('style');
        style.setAttribute('data-notification', 'true');
        style.textContent = `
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
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.4s ease-out';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// ==================== RECIPE CARD INTERACTION ====================
function initRecipeCardInteraction() {
    document.querySelectorAll('.recipe-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });

        // Add click to view details
        const viewBtn = card.querySelector('.btn-secondary');
        if (viewBtn) {
            viewBtn.addEventListener('click', function (e) {
                e.preventDefault();
                const title = card.querySelector('.recipe-title').textContent;
                showNotification(`Opening ${title} recipe details...`, 'info');
            });
        }
    });
}

// ==================== GALLERY ITEM INTERACTION ====================
function initGalleryInteraction() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });

        // Add click to enlarge
        item.addEventListener('click', function () {
            const title = this.querySelector('.gallery-title').textContent;
            showNotification(`Viewing: ${title}`, 'info');
        });
    });
}

// ==================== SCROLL TO TOP BUTTON ====================
function initScrollToTopButton() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #d4af37, #c9a961);
        color: #1a1a1a;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
        font-family: 'Poppins', sans-serif;
    `;

    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });

    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    scrollToTopBtn.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 8px 20px rgba(212, 175, 55, 0.5)';
    });

    scrollToTopBtn.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 12px rgba(212, 175, 55, 0.3)';
    });
}

// ==================== ACTIVE NAV ON PAGE LOAD ====================
function updateActiveNavOnLoad() {
    window.addEventListener('load', function () {
        const currentHash = window.location.hash || '#home';
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentHash) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== KEYBOARD NAVIGATION ====================
function initKeyboardNavigation() {
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            // Close any open modals or notifications
            console.log('Escape key pressed');
        }
    });
}

// ==================== INITIALIZE ALL ====================
function initializePortfolio() {
    console.log('🎉 Initializing Paroz Portfolio...');

    initSmoothScrolling();
    console.log('✓ Smooth scrolling enabled');

    initScrollAnimation();
    console.log('✓ Scroll animations enabled');

    initRippleEffect();
    console.log('✓ Button ripple effects enabled');

    initFormValidation();
    console.log('✓ Form validation enabled');

    initRecipeCardInteraction();
    console.log('✓ Recipe card interactions enabled');

    initGalleryInteraction();
    console.log('✓ Gallery interactions enabled');

    initScrollToTopButton();
    console.log('✓ Scroll to top button enabled');

    updateActiveNavOnLoad();
    console.log('✓ Active nav on load enabled');

    initKeyboardNavigation();
    console.log('✓ Keyboard navigation enabled');

    console.log('✅ Paroz Portfolio loaded successfully!');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePortfolio);
} else {
    initializePortfolio();
}
