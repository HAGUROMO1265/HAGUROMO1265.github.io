function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

function createFirework(x, y) {
    const colors = ['#ff6b9d', '#ffd93d', '#6bcf7f', '#4d9de0', '#bb6bd9', '#ff8fab'];
    const particles = 30;

    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';

        const angle = (Math.PI * 2 * i) / particles;
        const velocity = 2 + Math.random() * 2;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        document.body.appendChild(particle);

        let posX = x;
        let posY = y;
        let opacity = 1;

        const animate = () => {
            posX += vx * 3;
            posY += vy * 3;
            opacity -= 0.02;

            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };

        animate();
    }

    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = '✨';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 2000);
}
function launchFireworks() {
    const count = 8;
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * (window.innerHeight * 0.6);
            createFirework(x, y);
            createSparkles(x, y);
        }, i * 300);
    }
}

function createSparkles(x, y) {
    const sparkles = ['⭐', '✨', '💫', '🌟'];
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.left = (x + (Math.random() - 0.5) * 100) + 'px';
            sparkle.style.top = (y + (Math.random() - 0.5) * 100) + 'px';
            sparkle.style.fontSize = (15 + Math.random() * 15) + 'px';
            document.body.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 2000);
        }, i * 100);
    }
}
function celebrate() {
    createConfetti();
    launchFireworks();
    const cake = document.querySelector('.cake-container');
    cake.style.animation = 'none';
    setTimeout(() => {
        cake.style.animation = 'bounceIn 1s ease forwards, float 3s ease-in-out infinite';
    }, 10);
}
function showMessage() {
    const message = document.getElementById('specialMessage');
    message.classList.add('show');

    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'sparkle';
            heart.textContent = '💖';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.fontSize = (20 + Math.random() * 20) + 'px';
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 2000);
        }, i * 200);
    }
}
function closeMessage() {
    const message = document.getElementById('specialMessage');
    message.classList.remove('show');
}
setTimeout(createConfetti, 2000);
