// Portfolio JavaScript

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    alert(`Thank you for contacting me, ${name}! ♡\n\nI really appreciate you reaching out. I'll get back to you soon at ${email}!\n\n~ Mary Jean`);
    
    document.getElementById('contactForm').reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in to all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// Heart cursor trail effect
document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.97) {
        createHeart(e.pageX, e.pageY);
    }
});

function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.textContent = '♡';
    heart.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        font-size: 20px;
        color: #ffb3d4;
        pointer-events: none;
        animation: heartAnimation 2s ease-out forwards;
        z-index: 9999;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

// Heart animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes heartAnimation {
        0% {
            opacity: 1;
            transform: translateY(0) scale(0.5) rotate(0deg);
        }
        50% {
            opacity: 0.8;
            transform: translateY(-30px) scale(1) rotate(10deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-60px) scale(0.5) rotate(20deg);
        }
    }
`;
document.head.appendChild(style);

// Profile image hover effect
const profileImage = document.querySelector('.profile-image');
if (profileImage) {
    profileImage.addEventListener('mouseenter', function() {
        this.style.filter = 'brightness(1.1)';
    });
    
    profileImage.addEventListener('mouseleave', function() {
        this.style.filter = 'brightness(1)';
    });
}
