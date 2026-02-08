const catcher = document.getElementById('catcher');
const scoreDisplay = document.getElementById('score');
const messageDisplay = document.getElementById('message');
const container = document.querySelector('.game-container');

let score = 0;

const HEARTS = ['❤️', '💖', '💝', '💕'];
const BAD_STUFF = ['🧦', '🧾', '💩']; 

const compliments = [
    "У тебя самая красивая улыбка в мире! 😊",
    "Ты — причина моей радости каждый день! ❤️",
    "Рядом с тобой я чувствую себя самым счастливым человеком! ✨",
    "Твои глаза светятся ярче звезд! 🌟",
    "Ты невероятно талантливый и добрый человек! 🌸",
    "Обожаю твое чувство юмора! 😂",
    "Ты — моё самое любимое приключение! 🗺️"
];

catcher.textContent = '📦'; 

document.addEventListener('mousemove', (e) => {
    catcher.style.left = (e.clientX - 50) + 'px';
});

function createItem() {
    const item = document.createElement('div');
    item.className = 'falling-item';
    const isGood = Math.random() > 0.4;
    
    if (isGood) {
        item.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
        item.dataset.type = 'good';
    } else {
        item.textContent = BAD_STUFF[Math.floor(Math.random() * BAD_STUFF.length)];
        item.dataset.type = 'bad';
    }

    item.style.left = Math.random() * (window.innerWidth - 50) + 'px';
    item.style.top = '-50px';
    container.appendChild(item);

    let topPos = -50;
    const speed = Math.random() * 3 + 2;

    function fall() {
        topPos += speed;
        item.style.top = topPos + 'px';
        const cRect = catcher.getBoundingClientRect();
        const iRect = item.getBoundingClientRect();

        if (iRect.bottom > cRect.top && iRect.top < cRect.bottom &&
            iRect.right > cRect.left && iRect.left < cRect.right) {
            
            score += (item.dataset.type === 'good' ? 1 : -1);
            scoreDisplay.textContent = 'Счет: ' + score;
            item.remove();
            
            if (score >= 10) showWin();
            return;
        }

        if (topPos < window.innerHeight) {
            requestAnimationFrame(fall);
        } else {
            item.remove();
        }
    }
    fall();
}

function showWin() {
    messageDisplay.classList.remove('hidden');
    messageDisplay.innerHTML = `
        <h2 style="font-size: 0.8em;">Ты поймал(а) мою любовь! ❤️</h2>
        <div id="complimentText" style="font-size: 0.6em; color: #ff4d6d; min-height: 60px; margin: 15px 0;">
            Нажми на кнопку ниже, чтобы узнать секрет...
        </div>
        <button id="compBtn" style="background: #ff4d6d; color: white; border: none; padding: 10px 20px; border-radius: 50px; cursor: pointer; font-size: 0.5em; font-family: inherit;">
            💖 Получить комплимент
        </button>
    `;

    const compBtn = document.getElementById('compBtn');
    const compText = document.getElementById('complimentText');

    compBtn.addEventListener('click', () => {
        const randomPhrase = compliments[Math.floor(Math.random() * compliments.length)];
        compText.textContent = randomPhrase;
        compBtn.style.transform = 'scale(1.1)';
        setTimeout(() => compBtn.style.transform = 'scale(1)', 100);
    });

    clearInterval(gameInterval);
}

const gameInterval = setInterval(createItem, 800);
}

// Запускаем появление предметов

const gameInterval = setInterval(createItem, 800);
