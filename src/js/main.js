// Thomas Conort Personal Website - Main JavaScript
// Handles animations and scroll reveal effects

(function() {
    'use strict';

    // Initialize ScrollReveal if loaded from CDN
    if (typeof ScrollReveal !== 'undefined') {
        ScrollReveal().reveal(
            '.hero-copy',
            { delay: 200, distance: '40px', origin: 'bottom', duration: 1000 }
        ).reveal(
            '.hero-figure',
            { delay: 400, distance: '40px', origin: 'top', duration: 1000 }
        ).reveal(
            '.feature-link',
            { delay: 200, interval: 150, distance: '30px', origin: 'bottom', duration: 800 }
        );
    }

    // Handle smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add loaded class to body when page is fully loaded
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // Initialize any custom animations if needed
})();
