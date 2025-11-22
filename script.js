/**
 * Meet Me In The Morning - Cafe Website
 * JavaScript Interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    Navigation.init();
    MenuTabs.init();
    BookingForm.init();
    ScrollEffects.init();
    Gallery.init();
});

/**
 * Navigation Module
 * Handles mobile menu toggle and scroll effects
 */
const Navigation = {
    init() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.querySelector('.nav-toggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');

        this.bindEvents();
        this.handleScroll();
    },

    bindEvents() {
        // Mobile menu toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => this.toggleMenu());
        }

        // Close menu when clicking a link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar') && this.navMenu.classList.contains('active')) {
                this.closeMenu();
            }
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => this.smoothScroll(e));
        });
    },

    toggleMenu() {
        this.navToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        this.navToggle.setAttribute('aria-expanded',
            this.navMenu.classList.contains('active'));
    },

    closeMenu() {
        this.navToggle.classList.remove('active');
        this.navMenu.classList.remove('active');
        this.navToggle.setAttribute('aria-expanded', 'false');
    },

    handleScroll() {
        if (window.scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    },

    smoothScroll(e) {
        const href = e.currentTarget.getAttribute('href');
        if (href.startsWith('#') && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = this.navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }
};

/**
 * Menu Tabs Module
 * Handles the menu category switching
 */
const MenuTabs = {
    init() {
        this.tabs = document.querySelectorAll('.menu-tab');
        this.panels = document.querySelectorAll('.menu-panel');

        if (this.tabs.length) {
            this.bindEvents();
        }
    },

    bindEvents() {
        this.tabs.forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab));
        });
    },

    switchTab(selectedTab) {
        const targetId = selectedTab.dataset.tab;

        // Update tabs
        this.tabs.forEach(tab => tab.classList.remove('active'));
        selectedTab.classList.add('active');

        // Update panels
        this.panels.forEach(panel => {
            panel.classList.remove('active');
            if (panel.id === targetId) {
                panel.classList.add('active');
            }
        });
    }
};

/**
 * Booking Form Module
 * Handles form validation and submission
 */
const BookingForm = {
    init() {
        this.form = document.getElementById('bookingForm');
        this.toast = document.getElementById('toast');
        this.dateInput = document.getElementById('date');

        if (this.form) {
            this.setMinDate();
            this.bindEvents();
        }
    },

    setMinDate() {
        // Set minimum date to today
        if (this.dateInput) {
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');
            this.dateInput.min = `${year}-${month}-${day}`;
        }
    },

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Real-time validation
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    },

    validateField(field) {
        if (field.hasAttribute('required') && !field.value.trim()) {
            this.showFieldError(field, 'This field is required');
            return false;
        }

        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                this.showFieldError(field, 'Please enter a valid email');
                return false;
            }
        }

        this.clearError(field);
        return true;
    },

    showFieldError(field, message) {
        field.style.borderColor = 'var(--color-error)';

        // Remove existing error message
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) existingError.remove();

        // Add new error message
        const errorEl = document.createElement('span');
        errorEl.className = 'error-message';
        errorEl.style.cssText = 'color: var(--color-error); font-size: 0.8rem; margin-top: 4px;';
        errorEl.textContent = message;
        field.parentElement.appendChild(errorEl);
    },

    clearError(field) {
        field.style.borderColor = '';
        const errorEl = field.parentElement.querySelector('.error-message');
        if (errorEl) errorEl.remove();
    },

    handleSubmit(e) {
        e.preventDefault();

        // Validate all fields
        const inputs = this.form.querySelectorAll('[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            return;
        }

        // Collect form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        // Log data (in production, this would be sent to a server)
        console.log('Booking Request:', data);

        // Show success toast
        this.showToast();

        // Reset form
        this.form.reset();
        this.setMinDate();
    },

    showToast() {
        if (this.toast) {
            this.toast.classList.add('show');
            setTimeout(() => {
                this.toast.classList.remove('show');
            }, 4000);
        }
    }
};

/**
 * Scroll Effects Module
 * Handles back-to-top button and scroll animations
 */
const ScrollEffects = {
    init() {
        this.backToTop = document.getElementById('backToTop');
        this.bindEvents();
    },

    bindEvents() {
        // Back to top button visibility
        window.addEventListener('scroll', () => this.toggleBackToTop(), { passive: true });

        // Back to top click
        if (this.backToTop) {
            this.backToTop.addEventListener('click', () => this.scrollToTop());
        }

        // Intersection Observer for scroll animations
        this.initScrollAnimations();
    },

    toggleBackToTop() {
        if (this.backToTop) {
            if (window.scrollY > 500) {
                this.backToTop.classList.add('visible');
            } else {
                this.backToTop.classList.remove('visible');
            }
        }
    },

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },

    initScrollAnimations() {
        // Check if IntersectionObserver is supported
        if (!('IntersectionObserver' in window)) return;

        const animatedElements = document.querySelectorAll(
            '.about-img, .menu-item, .gallery-item, .value-item, .contact-item'
        );

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
};

/**
 * Gallery Module
 * Handles gallery interactions (lightbox could be added)
 */
const Gallery = {
    init() {
        this.items = document.querySelectorAll('.gallery-item');
        this.bindEvents();
    },

    bindEvents() {
        this.items.forEach((item, index) => {
            item.addEventListener('click', () => this.handleClick(item, index));
            item.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleClick(item, index);
            });
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
        });
    },

    handleClick(item, index) {
        // Simple click effect - could be expanded to a lightbox
        const img = item.querySelector('img');
        if (img) {
            img.style.transform = 'scale(1.15)';
            setTimeout(() => {
                img.style.transform = '';
            }, 300);
        }
    }
};

/**
 * Utility: Debounce function
 * Limits how often a function can fire
 */
function debounce(func, wait = 100) {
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
 * Utility: Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Active navigation link highlighting
 */
const ActiveNav = {
    init() {
        this.sections = document.querySelectorAll('section[id]');
        this.navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', debounce(() => this.highlightNav(), 50), { passive: true });
    },

    highlightNav() {
        const scrollY = window.scrollY;
        const navHeight = document.getElementById('navbar').offsetHeight;

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
};

// Initialize active nav on load
document.addEventListener('DOMContentLoaded', () => {
    ActiveNav.init();
});
