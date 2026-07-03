// Music and Countdown Setup
//const targetDate = 0; // Countdown stopped. Set back to a future date to re-enable!
const targetDate = new Date("April 14, 2026 00:00:00").getTime();
//const targetDate = new Date("April 9, 2026 23:20:20").getTime();

// Music Controls
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
let isPlaying = false;

if(sessionStorage.getItem('musicPlaying') === 'true') {
    const savedTime = sessionStorage.getItem('musicTime');
    if (savedTime) bgMusic.currentTime = parseFloat(savedTime);
    
    bgMusic.play().then(() => {
        isPlaying = true;
        musicToggle.textContent = '⏸ Pause Music';
    }).catch(e => console.log("Autoplay prevented"));
}

window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('musicTime', bgMusic.currentTime);
});

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.textContent = '🎵 Play Music';
        isPlaying = false;
        sessionStorage.setItem('musicPlaying', 'false');
    } else {
        bgMusic.play();
        musicToggle.textContent = '⏸ Pause Music';
        isPlaying = true;
        sessionStorage.setItem('musicPlaying', 'true');
    }
});

// Autoplay Fallback: Force play on any click if the browser blocked it initially
document.body.addEventListener('click', () => {
    if (!isPlaying) {
        bgMusic.play().then(() => {
            musicToggle.textContent = '⏸ Pause Music';
            isPlaying = true;
            sessionStorage.setItem('musicPlaying', 'true');
        }).catch(e => console.log("Autoplay click fallback prevented"));
    }
}, { once: true });

// Cursor following effect
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Typing effect for greeting
const greetingText = "Hey You Know What! You're the most adorable human i ever met! 💖";
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 100);
    }
}

// Create floating elements
const floatingElements = ['💖', '✨', '🌸', '💫', '💕'];
function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 1,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Initialize animations
window.addEventListener('load', () => {
    
    // Countdown Timer Logic
    const timerInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(timerInterval);
            document.getElementById('countdown-container').style.display = 'none';
            document.getElementById('main-content').style.display = 'block';
            
            // Trigger main animations
            gsap.to('h1', { opacity: 1, duration: 1, y: 20, ease: "bounce.out" });
            gsap.to('.cta-button', { opacity: 1, duration: 1, y: -20, ease: "back.out" });
            typeGreeting();
            setInterval(createFloating, 1000);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('timer').innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
    // Title animation
    // Animations are now triggered inside the countdown finish block!
});

// Hover effects
       // Hover effects
       document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button, {
                scale: 1.1,
                duration: 0.3
            });
        });

        button.addEventListener('mouseleave', () => {
            gsap.to(button, {
                scale: 1,
                duration: 0.3
            });
        });

        // Smooth page transition on click
        button.addEventListener('click', () => {
            bgMusic.play();
            sessionStorage.setItem('musicPlaying', 'true');
            
            gsap.to('body', {
                opacity: 0,
                duration: 1,
                onComplete: () => {
                    window.location.href = 'cause.html'; // Replace with the actual URL of the next page
                }
            });
        });
    });