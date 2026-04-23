document.addEventListener('DOMContentLoaded', () => {
    // ─── Dynamic Header Height ───────────────────────────────────────────────
    // Measures the real header height (nav + announcement bar) and sets it as
    // a CSS variable so .hero and .page-header always clear the fixed header.
    const header = document.querySelector('header');

    function setHeaderOffset() {
        if (header) {
            const h = header.offsetHeight;
            document.documentElement.style.setProperty('--real-header-height', h + 'px');
        }
    }

    setHeaderOffset();
    window.addEventListener('resize', setHeaderOffset);

    // Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                // Recalculate after preloader gone in case layout shifted
                setHeaderOffset();
            }, 500);
        });
    }

    // Sticky Header — also recalculate offset after announcement bar toggles
    window.addEventListener('scroll', () => {
        const wasScrolled = header.classList.contains('scrolled');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        // Recalculate only when state actually changed
        if (wasScrolled !== header.classList.contains('scrolled')) {
            // Small delay to let CSS transition finish before measuring
            setTimeout(setHeaderOffset, 350);
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('.material-symbols-outlined');
            if (navLinks.classList.contains('active')) {
                icon.innerText = 'close';
            } else {
                icon.innerText = 'menu';
            }
        });

        // Close menu when a link is clicked
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('.material-symbols-outlined');
                icon.innerText = 'menu';
            });
        });
    }

    // Animated Counters
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(animateCounters, 1);
            } else {
                counter.innerText = target;
            }
        });
    };

    // Trigger counters when in view
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // Back to Top Button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<span class="material-symbols-outlined">arrow_upward</span>';
    backToTop.classList.add('back-to-top');
    document.body.appendChild(backToTop);

    // WhatsApp Button
    const whatsappBtn = document.createElement('a');
    whatsappBtn.href = "https://wa.me/260966276102";
    whatsappBtn.target = "_blank";
    whatsappBtn.classList.add('whatsapp-float');
    whatsappBtn.title = "Chat with us on WhatsApp";
    whatsappBtn.innerHTML = `
        <svg viewBox="0 0 32 32" style="width: 35px; height: 35px; fill: white;">
            <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.733 5.476 2.017 7.788l-2.017 7.212 7.379-1.936c2.235 1.189 4.791 1.864 7.504 1.864 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.333c-2.379 0-4.617-0.604-6.563-1.667l-0.471-0.254-4.363 1.142 1.163-4.158-0.279-0.442c-1.208-1.917-1.917-4.183-1.917-6.612 0-7.363 5.988-13.35 13.35-13.35s13.35 5.988 13.35 13.35-5.988 13.35-13.35 13.35zM22.433 18.25c-0.354-0.175-2.092-1.033-2.413-1.15-0.321-0.117-0.554-0.175-0.787 0.175s-0.904 1.15-1.108 1.383c-0.204 0.233-0.408 0.263-0.763 0.088-0.354-0.175-1.496-0.55-2.846-1.754-1.050-0.938-1.758-2.096-1.963-2.45s-0.021-0.546 0.154-0.721c0.158-0.158 0.354-0.408 0.533-0.613s0.233-0.35 0.35-0.583c0.117-0.233 0.058-0.438-0.029-0.613s-0.787-1.896-1.079-2.6c-0.283-0.683-0.575-0.592-0.787-0.604-0.204-0.013-0.438-0.013-0.671-0.013s-0.613 0.088-0.933 0.438c-0.321 0.35-1.225 1.196-1.225 2.917s1.254 3.383 1.429 3.617c0.175 0.233 2.467 3.767 5.975 5.283 0.833 0.363 1.483 0.579 1.992 0.742 0.838 0.267 1.6 0.229 2.204 0.138 0.675-0.104 2.092-0.854 2.383-1.679s0.292-1.533 0.204-1.679c-0.088-0.146-0.321-0.233-0.675-0.408z"></path>
        </svg>
    `;
    document.body.appendChild(whatsappBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add CSS for Back to Top dynamically if not in style.css
    const style = document.createElement('style');
    style.innerHTML = `
        .back-to-top {
            position: fixed;
            bottom: 110px; /* Positioned above WhatsApp button */
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background-color: var(--primary-color);
            color: white;
            border: none;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 20px;
            opacity: 0;
            visibility: hidden;
            transition: var(--transition);
            z-index: 2000;
            box-shadow: var(--shadow);
        }
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }
        .back-to-top:hover {
            background-color: var(--secondary-color);
            transform: translateY(-5px);
        }
    `;
    document.head.appendChild(style);

    // Hero Slider
    const slides = document.querySelectorAll('.hero-slider .slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 5000; // 5 seconds

        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        setInterval(nextSlide, slideInterval);
    }
});
