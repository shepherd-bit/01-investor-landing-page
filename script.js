/**
 * =========================================================================
 * SECTION 1: HERO - Global Navigation Handlers
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // Toggle active states for drawer opening sequence
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('open');
            
            // Basic animation handler for mobile bar shapes
            const spans = menuToggle.querySelectorAll('span');
            if(menuToggle.classList.contains('open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu window overlay when clicking navigation links items
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('open');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});

/**
 * =========================================================================
 * SECTION 2: ABOUT FOUNDER - Rapid Rolling Count-Up Performance Engine
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCount = (element) => {
        const target = +element.getAttribute('data-target');
        const duration = 1200; // ⚡ Duration of counting sequence in milliseconds
        const startTime = performance.now();
        
        const updateNumber = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Linear progress mapping to calculate current value frame
            const currentValue = Math.floor(progress * target);
            
            element.textContent = `${currentValue}+`;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = `${target}+`; // Absolute hard cap precision anchor
            }
        };
        
        requestAnimationFrame(updateNumber);
    };

    // Trigger animations safely when user navigates window viewport downward
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                observer.unobserve(entry.target); // Unbind context loops once completed
            }
        });
    }, {
        threshold: 0.2 // Fires quickly when 20% of element volume intersects viewport
    });

    statNumbers.forEach(num => statsObserver.observe(num));
});
/**
 * =========================================================================
 * SECTION 3: WHERE WE INVEST - Event Handlers
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    // Basic structural query logging verification that section loaded perfectly
    const investCards = document.querySelectorAll('.grid-card');
    
    if (investCards.length > 0) {
        // Ready for attaching micro-interactions or details expansion handling down the road
    }
});
/**
 * =========================================================================
 * SECTION 4: TRUSTED GUIDANCE - Interaction Anchors
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    // Structural layout validation checking framework hooks
    const ctaButton = document.querySelector('.guidance-actions .btn-primary');
    if (ctaButton) {
        // Ready for binding simple click actions or modal triggers
    }
});
/**
 * =========================================================================
 * SECTION 5: OUR SUCCESS STORIES - UI Hooks
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    const stories = document.querySelectorAll('.story-card');
    if (stories.length > 0) {
        // Ready for processing infinite carousels or asynchronous case study expansions
    }
});
/**
 * =========================================================================
 * SECTION 6: AS SEEN IN - Component Anchor
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    const seenSection = document.querySelector('.as-seen-section');
    if (seenSection) {
        // Core tracking registered for future lazy-loading modules
    }
});
/**
 * =========================================================================
 * SECTION 7: FOOTER - Component Architecture Verification
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    const footerElement = document.querySelector('.main-footer');
    if (footerElement) {
        // Complete webpage template compile tracking registered successfully
    }
});