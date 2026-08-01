const originalText = "Am I the best friend ever? 🙈";
const teaserText = "You know I am the best! 😉";

// 1. ENVELOPE OPENING
function openEnvelope(e) {
    if (e) e.stopPropagation();
    const envelope = document.getElementById('envelope');
    if (envelope.classList.contains('opened')) return;

    // Add the class first so styles that reveal content apply when measuring
    envelope.classList.add('opened');

    // Measure the fully expanded height and animate max-height to that value for a smooth responsive expand
    // Start by allowing the browser one frame to apply the opened styles
    requestAnimationFrame(() => {
        const targetHeight = envelope.scrollHeight;
        // Set explicit maxHeight to animate from the CSS-closed max (260px) to the measured height
        envelope.style.maxHeight = targetHeight + 'px';

        // After the transition completes, allow overflow visible so inner shadows and content can render naturally
        const onTransitionEnd = (ev) => {
            if (ev.propertyName === 'max-height') {
                envelope.style.overflow = 'visible';
                envelope.removeEventListener('transitionend', onTransitionEnd);
            }
        };
        envelope.addEventListener('transitionend', onTransitionEnd);

        setTimeout(() => {
            confetti({
                particleCount: 40,
                spread: 70,
                origin: { y: 0.3 },
                colors: ['#f43f5e', '#fb7185', '#fde047']
            });
        }, 250);
    });
}

// 2. VANISHING "NO" BUTTON LOGIC
function handleNoHover() {
    const noBtn = document.getElementById('no-btn');
    const questionText = document.getElementById('question-text');
    const emojiIcon = document.getElementById('emoji-icon');

    noBtn.style.opacity = '0';
    noBtn.style.pointerEvents = 'none';

    questionText.textContent = teaserText;
    questionText.classList.add('text-purple-600', 'scale-105');
    emojiIcon.textContent = "😎";
}

function handleNoLeave() {
    const noBtn = document.getElementById('no-btn');
    const questionText = document.getElementById('question-text');
    const emojiIcon = document.getElementById('emoji-icon');

    noBtn.style.opacity = '1';
    noBtn.style.pointerEvents = 'auto';

    questionText.textContent = originalText;
    questionText.classList.remove('text-purple-600', 'scale-105');
    emojiIcon.textContent = "🥺";
}

// 3. SCREEN TRANSITION & CONFETTI
function goToNextScreen(e) {
    if (e) e.stopPropagation();
    const screen1 = document.getElementById('screen-1');
    const screen2 = document.getElementById('screen-2');
    const music = document.getElementById('bg-music');

    music.play().catch(() => console.log("Audio waiting for user gesture"));

    screen1.classList.add('scale-90', 'opacity-0');

    setTimeout(() => {
        screen1.classList.add('hidden');
        screen2.classList.remove('hidden');

        setTimeout(() => {
            screen2.classList.remove('scale-90', 'opacity-0');
            screen2.classList.add('scale-100', 'opacity-100');
        }, 50);

        confetti({
            particleCount: 120,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#f43f5e', '#fb7185', '#fde047', '#38bdf8']
        });
    }, 300);
}

// 3. REVEAL BLURRED MEMORY CARD
function revealCard(card, e) {
    e.stopPropagation();
    if (card.classList.contains('revealed')) return;

    card.classList.add('revealed');

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    confetti({
        particleCount: 30,
        spread: 60,
        origin: { x: x, y: y },
        colors: ['#f43f5e', '#a855f7', '#38bdf8']
    });
}

// 4. ANNOYED MODAL CONTROLLER
function openAnnoyedModal(e) {
    e.stopPropagation();
    document.getElementById('annoyed-modal').classList.remove('hidden');
}

function closeAnnoyedModal() {
    document.getElementById('annoyed-modal').classList.add('hidden');
}

// 5. TAP HEART PARTICLES
function spawnFloatingHeart(e) {
    if (e.target.closest('button') || e.target.closest('a') || e.target.closest('#annoyed-modal')) return;

    const heart = document.createElement('div');
    heart.innerHTML = ['💖', '✨', '🌸', '🥂', '💕'][Math.floor(Math.random() * 5)];
    heart.style.position = 'fixed';
    heart.style.left = (e.clientX - 10) + 'px';
    heart.style.top = (e.clientY - 10) + 'px';
    heart.style.fontSize = '24px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '100';
    document.body.appendChild(heart);

    gsap.to(heart, {
        y: -80,
        x: (Math.random() - 0.5) * 40,
        opacity: 0,
        scale: 1.5,
        duration: 1.2,
        ease: "power1.out",
        onComplete: () => heart.remove()
    });
}

// 6. MUSIC CONTROLLER
function toggleMusic(e) {
    e.stopPropagation();
    const music = document.getElementById('bg-music');
    const disc = document.getElementById('music-disc');
    const text = document.getElementById('music-text');

    if (music.paused) {
        music.play();
        disc.classList.add('animate-spin');
        text.textContent = "Music On";
    } else {
        music.pause();
        disc.classList.remove('animate-spin');
        text.textContent = "Music Off";
    }
}
