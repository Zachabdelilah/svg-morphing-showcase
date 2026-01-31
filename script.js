// Get all morph buttons
const morphButtons = document.querySelectorAll('.morph-btn');

// Add click handlers
morphButtons.forEach(button => {
    button.addEventListener('click', () => {
        const target = button.getAttribute('data-target');
        handleMorph(target);
    });
});

// Handle different morph types
function handleMorph(target) {
    switch(target) {
        case '1':
            toggleMorph('.morph-path-1');
            break;
        case '2':
            toggleMorph('.morph-path-2');
            break;
        case '3':
            toggleMorph('.morph-path-3');
            break;
        case '4':
            toggleMorph('.morph-path-4');
            break;
        case '5':
            animateDraw('.draw-path');
            break;
        case '6':
            toggleMorph('.morph-path-6');
            break;
        case '7':
            // Already animating via CSS
            break;
    }
}

// Toggle morph state
function toggleMorph(selector) {
    const path = document.querySelector(selector);
    path.classList.toggle('morphed');
}

// Animate drawing
function animateDraw(selector) {
    const path = document.querySelector(selector);
    path.classList.remove('drawing');
    // Force reflow
    void path.offsetWidth;
    path.classList.add('drawing');
}

// Add scroll reveal animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all demo sections
document.querySelectorAll('.demo-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add ripple effect to buttons
morphButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .morph-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('🎨 SVG Morphing Showcase loaded!');
console.log('💡 Tip: SVG morphing works best when both paths have the same number of points');