// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (!menu) return;
    menu.classList.toggle('hidden');
}

// Reveal animations: prefer GSAP + ScrollTrigger if available, otherwise IntersectionObserver fallback
function initRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal');

    if (window.gsap && window.gsap.registerPlugin) {
        try {
            gsap.registerPlugin(ScrollTrigger);
            reveals.forEach(el => {
                gsap.fromTo(el, { autoAlpha: 0, y: 30 }, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 90%'
                    }
                });
            });
            return;
        } catch (e) {
            // fallthrough to IntersectionObserver
        }
    }

    // IntersectionObserver fallback
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        reveals.forEach(el => io.observe(el));
    } else {
        // Last resort: make reveals visible
        reveals.forEach(el => el.classList.add('visible'));
    }
}

// Initialize after DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRevealAnimations);
} else {
    initRevealAnimations();
}
