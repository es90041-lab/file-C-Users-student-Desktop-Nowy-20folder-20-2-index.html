document.addEventListener('DOMContentLoaded', () => {
    
    // --- Obsługa Mobilnego Menu ---
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Burger Animation
        burger.classList.toggle('toggle');
    });

    // --- Animacje przy przewijaniu (Intersection Observer) ---
    // Pobierz wszystkie elementy, które mają klasy ukrywające
    const hiddenElements = document.querySelectorAll('.hidden, .hidden-up, .hidden-left, .hidden-right');

    const observerOptions = {
        threshold: 0.2, // Element musi być widoczny w 20% żeby animacja ruszyła
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('show');
                appearOnScroll.unobserve(entry.target); // Animuj tylko raz
            }
        });
    }, observerOptions);

    hiddenElements.forEach(el => {
        appearOnScroll.observe(el);
    });
});