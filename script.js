// Smooth scroll animation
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

// Intersection Observer for fade-up animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('.service-card, .feature, .testimonial-card, .faq-item, .step').forEach(el => {
    observer.observe(el);
});

// WhatsApp button animation
const whatsappBtn = document.querySelector('.whatsapp-btn');
if (whatsappBtn) {
    whatsappBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    whatsappBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// Add loading optimization
if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img').forEach(img => {
        img.loading = 'lazy';
    });
}

// Mobile menu smooth behavior
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-up animation to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeUp 0.8s ease-out';
    }
    
    // Add fade-up animation to hero image
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.animation = 'fadeUp 0.8s ease-out 0.2s both';
    }
});

// Performance: Defer non-critical scripts
window.addEventListener('load', function() {
    // Additional analytics or tracking can be added here
    console.log('Page loaded successfully');
});

// Keyboard accessibility
document.addEventListener('keydown', function(e) {
    // Escape key to close any modals if needed
    if (e.key === 'Escape') {
        // Handle escape key
    }
});

// Track button clicks for analytics (optional)
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const text = this.textContent;
        console.log('Button clicked:', text);
    });
});
