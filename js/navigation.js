/* ============================================================
   js/navigation.js — All JavaScript Functionality
   
   Features:
   • Preloader with minimum display time
   • Mobile navigation toggle (with keyboard support)
   • Sticky header on scroll
   • Active navigation link highlighting
   • Typing animation effect (JS-based, supports multiple strings)
   • Scroll-reveal animations with stagger
   • Animated skill progress bars
   • Stats counter animation
   • Project category filtering
   • Contact form validation (real-time + on submit)
   • Dark/Light theme toggle with localStorage
   • Back-to-top button
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. PRELOADER
       Shows for at least 600ms, then fades out.
       ========================================== */
    const preloader = document.getElementById('preloader');
    const MIN_LOAD_TIME = 600;
    const loadStart = Date.now();

    window.addEventListener('load', () => {
        const elapsed = Date.now() - loadStart;
        const remaining = Math.max(0, MIN_LOAD_TIME - elapsed);

        setTimeout(() => {
            if (preloader) preloader.classList.add('loaded');
        }, remaining);
    });

    /* ==========================================
       2. MOBILE NAVIGATION
       ========================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen);
            // Prevent body scroll when menu is open
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
                hamburger.focus();
            }
        });
    }

    /* ==========================================
       3. STICKY HEADER & ACTIVE LINK HIGHLIGHT
       ========================================== */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Sticky header
        if (header) {
            header.classList.toggle('scrolled', scrollY > 60);
        }

        // Back-to-top visibility
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('show', scrollY > 400);
        }

        // Active link highlighting
        let currentSection = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            const height = section.clientHeight;
            if (scrollY >= top && scrollY < top + height) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================
       4. BACK TO TOP
       ========================================== */
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ==========================================
       5. TYPING ANIMATION
       Cycles through an array of role strings.
       ✏️ CUSTOMIZE: Edit the 'roles' array below.
       ========================================== */
    const typedElement = document.getElementById('typed-text');

    if (typedElement) {
        // ✏️ CUSTOMIZE: Change these roles to match your own
        const roles = [
            'Full-Stack Developer',
            'UI/UX Enthusiast',
            'Open Source Contributor',
            'Lifelong Learner'
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const TYPING_SPEED = 80;
        const DELETING_SPEED = 50;
        const PAUSE_AFTER_TYPING = 1800;
        const PAUSE_AFTER_DELETING = 400;

        // Create cursor element
        const cursor = document.createElement('span');
        cursor.classList.add('typed-cursor');
        cursor.textContent = '';
        typedElement.parentNode.insertBefore(cursor, typedElement.nextSibling);

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typedElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let delay = isDeleting ? DELETING_SPEED : TYPING_SPEED;

            if (!isDeleting && charIndex === currentRole.length) {
                delay = PAUSE_AFTER_TYPING;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = PAUSE_AFTER_DELETING;
            }

            setTimeout(typeEffect, delay);
        }

        // Start after a short delay
        setTimeout(typeEffect, 800);
    }

    /* ==========================================
       6. SCROLL REVEAL (Intersection Observer)
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Animate progress bars inside revealed element
                const bars = entry.target.querySelectorAll('.progress-fill');
                bars.forEach(bar => {
                    const target = bar.getAttribute('data-width');
                    if (target) bar.style.width = target;
                });

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================
       7. STATS COUNTER ANIMATION
       Counts from 0 to data-target when visible.
       ========================================== */
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'), 10);
                const suffix = el.querySelector('.stat-suffix');
                const suffixText = suffix ? suffix.textContent : '';
                const duration = 1500; // ms
                const steps = 40;
                const increment = target / steps;
                let current = 0;
                let step = 0;

                const timer = setInterval(() => {
                    step++;
                    current = Math.min(Math.round(increment * step), target);
                    el.textContent = current;

                    // Re-append suffix
                    if (suffixText) {
                        const span = document.createElement('span');
                        span.classList.add('stat-suffix');
                        span.textContent = suffixText;
                        el.appendChild(span);
                    }

                    if (step >= steps) clearInterval(timer);
                }, duration / steps);

                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => counterObserver.observe(num));

    /* ==========================================
       8. PROJECT FILTERING
       ========================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    /* ==========================================
       9. CONTACT FORM VALIDATION
       Validates on blur (real-time) and on submit.
       ========================================== */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const messageField = document.getElementById('message');

        // Real-time validation on blur
        if (nameField) nameField.addEventListener('blur', () => validateField(nameField, v => v.trim() !== ''));
        if (emailField) emailField.addEventListener('blur', () => validateField(emailField, v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())));
        if (messageField) messageField.addEventListener('blur', () => validateField(messageField, v => v.trim() !== ''));

        // Submit handler
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isNameValid = validateField(nameField, v => v.trim() !== '');
            const isEmailValid = validateField(emailField, v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()));
            const isMessageValid = validateField(messageField, v => v.trim() !== '');

            if (isNameValid && isEmailValid && isMessageValid) {
                const successMsg = document.getElementById('form-success');
                if (successMsg) {
                    successMsg.classList.add('show');
                    contactForm.reset();
                    // Remove invalid states
                    contactForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('invalid'));
                    setTimeout(() => successMsg.classList.remove('show'), 5000);
                }
            }
        });
    }

    /**
     * Validates a single field and toggles the 'invalid' class.
     * @param {HTMLElement} field - The input/textarea element.
     * @param {Function} testFn - A function that returns true if valid.
     * @returns {boolean} Whether the field is valid.
     */
    function validateField(field, testFn) {
        if (!field) return true;
        const isValid = testFn(field.value);
        field.parentElement.classList.toggle('invalid', !isValid);
        return isValid;
    }

    /* ==========================================
       10. DARK / LIGHT THEME TOGGLE
       Saves preference to localStorage.
       ========================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;

    // Restore saved theme
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeIcon) themeIcon.textContent = '☀️';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isLight = document.body.classList.toggle('light-mode');
            localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
            if (themeIcon) themeIcon.textContent = isLight ? '☀️' : '🌙';
        });
    }
});
