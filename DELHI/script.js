// Add 3D tilt library and enhanced interactions
function init3DEffects() {
    // Vanilla tilt effect implementation
    const tiltElements = document.querySelectorAll('[data-tilt]');
    
    tiltElements.forEach(element => {
        let isMouseOver = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;
        let xOffset = 0;
        let yOffset = 0;
        
        element.addEventListener('mouseenter', (e) => {
            isMouseOver = true;
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        });
        
        element.addEventListener('mousemove', (e) => {
            if (!isMouseOver) return;
            
            e.preventDefault();
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
            
            xOffset = currentX;
            yOffset = currentY;
            
            const rotateY = (currentX / 5);
            const rotateX = -(currentY / 5);
            const scale = element.hasAttribute('data-tilt-scale') ? 1.1 : 1;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
            
            // Add glare effect if enabled
            if (element.hasAttribute('data-tilt-glare')) {
                const maxGlare = parseFloat(element.getAttribute('data-tilt-max-glare') || '0.5');
                const glareIntensity = Math.min(Math.abs(currentX) / 100, maxGlare);
                element.style.boxShadow = `inset ${currentX/2}px ${currentY/2}px ${50}px rgba(255,255,255,${glareIntensity})`;
            }
        });
        
        element.addEventListener('mouseleave', () => {
            isMouseOver = false;
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            element.style.boxShadow = '';
        });
    });
}

// Enhanced 3D particle system
function init3DParticles() {
    const canvas = document.getElementById('flagCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 150;
    const colors = ['#FF9933', '#FFFFFF', '#138808', '#000080', '#FFD700', '#FF6B6B'];
    
    class Particle3D {
        constructor() {
            this.reset();
            this.z = Math.random() * 1000;
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.z = Math.random() * 1000;
            this.size = Math.random() * 4 + 1;
            this.speedX = (Math.random() - 0.5) * 0.8;
            this.speedY = (Math.random() - 0.5) * 0.8;
            this.speedZ = (Math.random() - 0.5) * 2;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.6 + 0.2;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.1;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.z += this.speedZ;
            this.rotation += this.rotationSpeed;
            
            // 3D perspective calculation
            const perspective = 1000;
            const scale = perspective / (perspective + this.z);
            
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            if (this.z < 0 || this.z > 1000) this.speedZ *= -1;
        }
        
        draw() {
            const perspective = 1000;
            const scale = perspective / (perspective + this.z);
            const x2d = (this.x - canvas.width / 2) * scale + canvas.width / 2;
            const y2d = (this.y - canvas.height / 2) * scale + canvas.height / 2;
            const size2d = this.size * scale;
            
            ctx.save();
            ctx.globalAlpha = this.opacity * scale;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            
            // Draw 3D star shape
            ctx.translate(x2d, y2d);
            ctx.rotate(this.rotation);
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
                const x = Math.cos(angle) * size2d;
                const y = Math.sin(angle) * size2d;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }
    
    // Create 3D particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle3D());
    }
    
    function animate3D() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Sort particles by Z-depth for proper rendering
        particles.sort((a, b) => b.z - a.z);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate3D);
    }
    
    animate3D();
    
    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Enhanced celebration with 3D effects
function create3DCelebration() {
    const colors = ['#FF9933', '#FFFFFF', '#138808', '#000080', '#FFD700'];
    const particlesContainer = document.createElement('div');
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
        perspective: 1000px;
    `;
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            const size = Math.random() * 12 + 6;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const startX = Math.random() * window.innerWidth;
            const startY = window.innerHeight / 2;
            const shape = Math.random() > 0.5 ? '50%' : '0';
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: ${shape};
                left: ${startX}px;
                top: ${startY}px;
                pointer-events: none;
                animation: particle-3d-burst 2s ease-out forwards;
                transform: translateZ(0px);
                box-shadow: 0 0 20px ${color};
            `;
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => particle.remove(), 2000);
        }, i * 20);
    }
    
    setTimeout(() => particlesContainer.remove(), 3000);
}

// Add 3D particle burst animation
const particle3DStyle = document.createElement('style');
particle3DStyle.textContent = `
    @keyframes particle-3d-burst {
        0% {
            transform: translate(0, 0, 0) scale(1) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: translate(${Math.random() * 400 - 200}px, ${-Math.random() * 400 - 200}px, ${Math.random() * 200}px) scale(1.5) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: translate(${Math.random() * 600 - 300}px, ${-Math.random() * 600 - 300}px, ${Math.random() * 400}px) scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particle3DStyle);

// Enhanced splash screen transition with 3D effects
function enterPlatform() {
    const splashScreen = document.querySelector('.splash-screen');
    const mainPlatform = document.getElementById('mainPlatform');

    // Add 3D celebration effect
    create3DCelebration();
    
    // 3D transition effect
    splashScreen.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    splashScreen.style.transform = 'perspective(1000px) rotateY(90deg) scale(0.5)';
    splashScreen.style.opacity = '0';

    setTimeout(() => {
        splashScreen.style.display = 'none';
        mainPlatform.classList.add('active');

        // 3D fade in main platform
        mainPlatform.style.opacity = '0';
        mainPlatform.style.transform = 'perspective(1000px) rotateX(-90deg) scale(0.5)';
        setTimeout(() => {
            mainPlatform.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            mainPlatform.style.opacity = '1';
            mainPlatform.style.transform = 'perspective(1000px) rotateX(0deg) scale(1)';
        }, 50);
    }, 800);
}

// Create celebration particles
function createCelebrationParticles() {
    const colors = ['#FF9933', '#FFFFFF', '#138808', '#000080'];
    const particlesContainer = document.createElement('div');
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            const size = Math.random() * 8 + 4;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const startX = Math.random() * window.innerWidth;
            const startY = window.innerHeight / 2;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                left: ${startX}px;
                top: ${startY}px;
                pointer-events: none;
                animation: particle-burst 1s ease-out forwards;
            `;
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }, i * 30);
    }
    
    setTimeout(() => particlesContainer.remove(), 2000);
}

// Add particle burst animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particle-burst {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, ${-Math.random() * 300 - 100}px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Smooth Scroll for Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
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

// Observe feature cards
document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observe metric cards
document.querySelectorAll('.metric-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Button interactions
document.querySelectorAll('.primary-button, .secondary-button, .cta-button, .voice-button').forEach(button => {
    button.addEventListener('click', function (e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation styles dynamically
const style = document.createElement('style');
style.textContent = `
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

// Chatbot demo interactions
const chatInput = document.querySelector('.chat-input input');
const sendButton = document.querySelector('.send-button');
const chatMessages = document.querySelector('.chat-messages');

if (chatInput && sendButton) {
    const sendMessage = () => {
        const message = chatInput.value.trim();
        if (message) {
            // Add user message
            const userMessage = document.createElement('div');
            userMessage.className = 'message user-message';
            userMessage.innerHTML = `<div class="message-content">${message}</div>`;
            chatMessages.appendChild(userMessage);

            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Simulate bot response
            setTimeout(() => {
                const botMessage = document.createElement('div');
                botMessage.className = 'message bot-message';
                botMessage.innerHTML = `<div class="message-content">Thank you for your message! This is a demo interface. 🙏</div>`;
                chatMessages.appendChild(botMessage);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
        }
    };

    sendButton.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

// Metric value counter animation
const animateCounter = (element, target, duration = 2000) => {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
};

// Trigger counter animation when metric cards are visible
const metricObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const valueElement = entry.target.querySelector('.metric-value');
            if (valueElement && !valueElement.dataset.animated) {
                valueElement.dataset.animated = 'true';
                const text = valueElement.textContent;
                const number = parseFloat(text.replace(/[^0-9.]/g, ''));
                if (!isNaN(number) && number < 1000) {
                    valueElement.textContent = '0';
                    setTimeout(() => {
                        let current = 0;
                        const increment = number / 100;
                        const interval = setInterval(() => {
                            current += increment;
                            if (current >= number) {
                                valueElement.textContent = text;
                                clearInterval(interval);
                            } else {
                                valueElement.textContent = current.toFixed(1) + (text.includes('%') ? '%' : '');
                            }
                        }, 20);
                    }, 300);
                }
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.metric-card').forEach(card => {
    metricObserver.observe(card);
});

// Add hover tilt effect to feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Animated Indian Flag Canvas
function initFlagCanvas() {
    const canvas = document.getElementById('flagCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 100;
    const colors = ['#FF9933', '#FFFFFF', '#138808', '#000080'];
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        
        draw() {
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize all 3D effects when page loads
window.addEventListener('load', () => {
    init3DEffects();
    init3DParticles();
});

console.log('🗳️ NIRVACHAN.AI - 3D Election Platform Loaded Successfully!');
