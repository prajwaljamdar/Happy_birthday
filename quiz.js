const quizData = [
    {
        question: "1. Where did we go on our first ever date? 🧇",
        options: ["Eating Waffles 🧇", "The Movies", "A Nice Park", "We just walked and talked"],
        correct: 0 // You can change this index! (0 is first option)
    },
    {
        question: "2. Who fell in love first? 🥰",
        options: ["Me, obviously!", "You did!", "We fell at the exact same time 💕"],
        correct: 2
    },
    {
        question: "3. What is my absolute favorite thing about you? ✨",
        options: ["Your cute smile 😊", "Your beautiful soul 💖", "Your laugh ✨", "Everything, you're perfect! 💗"],
        correct: 3
    }
];

let currentQuestion = 0;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQSpan = document.getElementById('current-q');
const totalQSpan = document.getElementById('total-q');
const quizCard = document.getElementById('quiz-card');
const successScreen = document.getElementById('success-screen');
const nextBtn = document.getElementById('next-page-btn');

const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.1
    });
});

totalQSpan.textContent = quizData.length;

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionText.textContent = q.question;
    currentQSpan.textContent = currentQuestion + 1;
    
    optionsContainer.innerHTML = '';
    
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });

    gsap.from(quizCard, { opacity: 0, y: 30, duration: 0.5 });
}

function checkAnswer(selectedIndex, btn) {
    if (selectedIndex === quizData[currentQuestion].correct) {
        // Correct!
        gsap.to(btn, { scale: 1.1, backgroundColor: '#90ee90', color: 'white', borderColor: '#32cd32', duration: 0.2, yoyo: true, repeat: 1 });
        
        confettiEffect(btn);
        
        setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < quizData.length) {
                loadQuestion();
            } else {
                showSuccess();
            }
        }, 1000);
    } else {
        // Wrong!
        btn.classList.add('wrong');
        gsap.to(quizCard, { x: 10, duration: 0.1, yoyo: true, repeat: 3 });
        setTimeout(() => {
            btn.classList.remove('wrong');
        }, 800);
    }
}

function showSuccess() {
    quizCard.style.display = 'none';
    successScreen.style.display = 'block';
    gsap.from(successScreen, { scale: 0.8, opacity: 0, duration: 0.8, ease: 'back.out' });
}

function confettiEffect(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 15; i++) {
        const conf = document.createElement('div');
        conf.className = 'floating';
        conf.textContent = ['🎉', '💖', '✨', '🌸'][Math.floor(Math.random() * 4)];
        conf.style.left = (rect.left + rect.width / 2) + 'px';
        conf.style.top = (rect.top + rect.height / 2) + 'px';
        document.body.appendChild(conf);

        gsap.to(conf, {
            x: (Math.random() - 0.5) * 300,
            y: (Math.random() - 0.5) * 300 - 100,
            rotation: Math.random() * 360,
            opacity: 0,
            duration: 1.5 + Math.random(),
            onComplete: () => conf.remove()
        });
    }
}

nextBtn.addEventListener('click', () => {
    gsap.to('body', { opacity: 0, duration: 1, onComplete: () => {
        window.location.href = 'last.html'; 
    }});
});

// Music Controls
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
let isPlaying = false;

// Attempt to resume audio if played before
if(sessionStorage.getItem('musicPlaying') === 'true') {
    const savedTime = sessionStorage.getItem('musicTime');
    if (savedTime) bgMusic.currentTime = parseFloat(savedTime);
    
    bgMusic.play().then(() => {
        isPlaying = true;
        musicToggle.textContent = '⏸ Pause Music';
    }).catch(e => {
        console.log("Autoplay prevented");
    });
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

loadQuestion();
