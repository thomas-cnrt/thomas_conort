/**
 * Thomas Conort Personal Website - Main JavaScript
 * Handles scroll animations, smooth scrolling, and basic interactions
 */

(function() {
    'use strict';

    // Smooth scrolling for anchor links with fallback to native behavior
    function setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        if (links.length > 0) {
            links.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const target = document.querySelector(targetId);
                    if (target) {
                        // Use CSS scroll-behavior for simple cases
                        window.scrollTo({ 
                            top: target.offsetTop - 80, 
                            behavior: 'smooth' 
                        });
                    }
                });
            });
        }
    }

    // Fade-in animations on load
    function setupFadeIn() {
        document.addEventListener('DOMContentLoaded', function() {
            const body = document.body;
            
            if (body.classList.contains('is-loading')) {
                const heroCopy = document.querySelector('.hero-copy.fade-in-up');
                const heroFigure = document.querySelector('.hero-figure.fade-in-down');
                
                // Reveal feature projects with stagger effect
                const features = document.querySelectorAll('.feature.text-center.fade-in-up');
                
                if (heroCopy) {
                    setTimeout(() => {
                        body.classList.remove('is-loading');
                        heroCopy.style.opacity = '1';
                        heroCopy.style.transform = 'translateY(0)';
                    }, 200);
                    
                    if (heroFigure) {
                        setTimeout(() => {
                            heroFigure.style.opacity = '1';
                            heroFigure.style.transform = 'translateY(0)';
                        }, 400);
                    }
                    
                    // Staggered reveal for feature projects
                    features.forEach((feature, index) => {
                        setTimeout(() => {
                            feature.style.opacity = '1';
                            feature.style.transform = 'translateY(0)';
                        }, 200 + (index * 150));
                    });
                }
            }
        });
    }

    setupSmoothScrolling();
    setupFadeIn();
})();
