// ============================================
// Smooth Scroll Behavior (Enhanced)
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Scroll Animation for Elements
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all feature cards, benefit items, and product details
document.querySelectorAll('.feature-card, .benefit-item, .product-details').forEach(el => {
    observer.observe(el);
});

// ============================================
// Add CSS for Scroll Animation
// ============================================

const style = document.createElement('style');
style.textContent = `
    .feature-card, .benefit-item, .product-details {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .feature-card.visible, .benefit-item.visible, .product-details.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// ============================================
// Active Navigation Link
// ============================================

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Add Active Style to Navigation
// ============================================

const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-link.active {
        color: var(--secondary-color);
        border-bottom: 2px solid var(--secondary-color);
    }
`;
document.head.appendChild(navStyle);

// ============================================
// Mobile Menu Toggle (Optional)
// ============================================

// This can be expanded if you add a hamburger menu for mobile

// ============================================
// Analytics Tracking (Optional)
// ============================================

// Track CTA button clicks
document.querySelectorAll('.btn-primary, .btn-large').forEach(btn => {
    btn.addEventListener('click', function() {
        console.log('CTA Button Clicked:', this.textContent);
        // You can add Google Analytics or other tracking here
    });
});

// ============================================
// Form Validation (If needed in future)
// ============================================

// Placeholder for future form validation

// ============================================
// Page Load Animation
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Initial opacity for fade-in effect
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// ============================================
// Lazy Loading for Images (Optional)
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
