/* ==========================================================================
   Aura Interactivity Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Sticky Navbar Transition --- */
    const navbar = document.getElementById('main-navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Trigger scroll handle on page load in case page is loaded scrolled down
    handleScroll();


    /* --- 2. Mobile Menu Toggle --- */
    const mobileToggle = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu-bar');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isOpen = mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', isOpen);
        
        // Prevent body scrolling when menu is open on mobile
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });


    /* --- 3. Scroll Reveal Animations (Intersection Observer) --- */
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after element reveals to prevent animation re-firing
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* --- 4. FAQ Accordion Transitions --- */
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const faqItem = trigger.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            // Close all other items first (optional, but premium feel)
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem && item.classList.contains('active')) {
                    item.classList.remove('active');
                    const otherAnswer = item.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = null;
                    item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
                    otherAnswer.setAttribute('aria-hidden', 'true');
                }
            });

            // Toggle current item
            if (isActive) {
                faqItem.classList.remove('active');
                answer.style.maxHeight = null;
                trigger.setAttribute('aria-expanded', 'false');
                answer.setAttribute('aria-hidden', 'true');
            } else {
                faqItem.classList.add('active');
                // Calculate answer content height and set max-height inline
                answer.style.maxHeight = answer.scrollHeight + 'px';
                trigger.setAttribute('aria-expanded', 'true');
                answer.setAttribute('aria-hidden', 'false');
            }
        });
    });


    /* --- 5. Interactive Contact Form Submission --- */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');
    const btnText = submitBtn.querySelector('span');
    const formFeedback = document.getElementById('form-feedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic HTML5 validation pass (already covered by input attributes, but double-checking)
        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value.trim();
        const message = document.getElementById('form-message').value.trim();

        if (!name || !email || !subject || !message) {
            showFeedback("Veuillez remplir tous les champs obligatoires.", "error");
            return;
        }

        // Trigger loading state
        setLoading(true);

        // Simulate server response delay (1.5 seconds)
        setTimeout(() => {
            setLoading(false);
            showFeedback("Merci ! Votre message a été transmis avec succès. Notre équipe vous contactera sous 2 heures.", "success");
            contactForm.reset();
        }, 1500);
    });

    const setLoading = (isLoading) => {
        if (isLoading) {
            submitBtn.disabled = true;
            btnSpinner.style.display = 'inline-block';
            btnText.textContent = 'Envoi en cours...';
            formFeedback.textContent = '';
            formFeedback.className = 'form-feedback';
        } else {
            submitBtn.disabled = false;
            btnSpinner.style.display = 'none';
            btnText.textContent = 'Envoyer le message';
        }
    };

    const showFeedback = (message, type) => {
        formFeedback.textContent = message;
        formFeedback.className = `form-feedback ${type}`;
        
        // Auto-clear feedback after 6 seconds for cleaner look
        setTimeout(() => {
            formFeedback.style.opacity = '0';
            setTimeout(() => {
                formFeedback.textContent = '';
                formFeedback.style.opacity = '1';
                formFeedback.className = 'form-feedback';
            }, 300);
        }, 6000);
    };
});
