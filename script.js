// Typing Animation
const typingText = document.getElementById('typingText');
if (typingText) {
    const text = "There was something I wanted to say...";
    let index = 0;
    
    function type() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(type, 80);
        }
    }
    
    setTimeout(type, 500);
}

// Day Counter Animation
const dayCounter = document.getElementById('dayCounter');
if (dayCounter) {
    let count = 0;
    const target = 45;
    const duration = 2000;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        count += increment;
        if (count < target) {
            dayCounter.textContent = Math.floor(count);
            requestAnimationFrame(updateCounter);
        } else {
            dayCounter.textContent = target;
        }
    }
    
    setTimeout(updateCounter, 300);
}

// Floating Particles with VFX
function createParticles() {
    const particles = document.querySelector('.particles');
    if (!particles) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 5}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.8)';
        particle.style.filter = 'blur(1px)';
        particles.appendChild(particle);
    }
}

createParticles();



// Confetti Animation
const confettiCanvas = document.getElementById('confetti');
if (confettiCanvas) {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe'];
    
    class Confetti {
        constructor() {
            this.x = Math.random() * confettiCanvas.width;
            this.y = -10;
            this.size = Math.random() * 8 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            if (this.y > confettiCanvas.height) {
                this.y = -10;
                this.x = Math.random() * confettiCanvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < 100; i++) {
        confettiPieces.push(new Confetti());
    }
    
    function animateConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiPieces.forEach(piece => {
            piece.update();
            piece.draw();
        });
        requestAnimationFrame(animateConfetti);
    }
    
    animateConfetti();
    
    window.addEventListener('resize', () => {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    });
}

// Final Button Animation
const finalBtn = document.getElementById('finalBtn');
if (finalBtn) {
    finalBtn.addEventListener('click', () => {
        finalBtn.style.transform = 'scale(1.2)';
        finalBtn.textContent = '💖 Thank you for being my best friend 💖';
        setTimeout(() => {
            finalBtn.style.transform = 'scale(1)';
        }, 300);
    });
}

// Music Toggle
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
if (musicToggle && bgMusic) {
    let isPlaying = false;
    
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.textContent = '🎵 Play Music';
        } else {
            bgMusic.play();
            musicToggle.textContent = '🔇 Pause Music';
        }
        isPlaying = !isPlaying;
    });
}

// Smooth Page Transitions
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});


