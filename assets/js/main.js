/**
 * Surinder Kumar Portfolio Main JS
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 500);
        });
    }

    // --- AOS Initialization ---
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        offset: 50
    });

    // --- Sticky Navbar ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Theme Toggle ---
    const html = document.documentElement;
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);

    function toggleTheme() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        updateThemeIcons(newTheme);
    }

    function updateThemeIcons(theme) {
        const iconClass = theme === 'dark' ? 'fa-sun' : 'fa-moon';
        const removeClass = theme === 'dark' ? 'fa-moon' : 'fa-sun';
        
        if (themeToggleMobile) {
            const icon = themeToggleMobile.querySelector('i');
            icon.classList.remove(removeClass);
            icon.classList.add(iconClass);
        }
        
        if (themeToggleDesktop) {
            const icon = themeToggleDesktop.querySelector('i');
            icon.classList.remove(removeClass);
            icon.classList.add(iconClass);
        }
    }

    if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);
    if (themeToggleDesktop) themeToggleDesktop.addEventListener('click', toggleTheme);

    // --- Active Link Switching on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Animated Counters ---
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const animateCounters = () => {
        counters.forEach(counter => {
            let currentCount = 0;
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const isFloat = counter.getAttribute('data-target').includes('.');
                
                // Lower inc to slow and higher to speed up
                const inc = target / speed;

                if (currentCount < target) {
                    currentCount += inc;
                    // Check if it's a floating point number (like 4.5)
                    if (isFloat) {
                        // Ensure it doesn't exceed target before formatting
                        counter.innerText = Math.min(currentCount, target).toFixed(1);
                    } else {
                        counter.innerText = Math.ceil(currentCount);
                    }
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Use Intersection Observer to trigger counter animation when visible
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const achievementsSection = document.querySelector('.achievements-section');
    if (achievementsSection) {
        counterObserver.observe(achievementsSection);
    }
    
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
        counterObserver.observe(aboutSection);
    }

    // --- Close Mobile Menu on Link Click ---
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

});
