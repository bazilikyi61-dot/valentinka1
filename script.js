const catcher = document.getElementById('catcher');
const scoreDisplay = document.getElementById('score');
const messageDisplay = document.getElementById('message');
const container = document.querySelector('.game-container');

let score = 0;

// Вместо картинок используем Смайлики
const HEARTS = ['❤️', '💖', '💝', '💕'];
const BAD_STUFF = ['🧦', '🧾', '💩']; // Носок, счет и... ну, ты понял :)

// Наша "корзинка" теперь — это руки или коробка
catcher.textContent = '📦'; 

// Движение корзинки
document.addEventListener('mousemove', (e) => {
    catcher.style.left = (e.clientX - 50) + 'px';
});

function createItem() {
    const item = document.createElement('div');
    item.className = 'falling-item';
    
    // Выбираем: будет это любовь или "мусор"
    const isGood = Math.random() > 0.4; // 60% шанс на сердечко
    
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
    const speed = Math.random() * 3 + 2; // Разная скорость

    function fall() {
        topPos += speed;
        item.style.top = topPos + 'px';

        const cRect = catcher.getBoundingClientRect();
        const iRect = item.getBoundingClientRect();

        // Проверка столкновения
        if (iRect.bottom > cRect.top && iRect.top < cRect.bottom &&
            iRect.right > cRect.left && iRect.left < cRect.right) {
            
            if (item.dataset.type === 'good') {
                score += 1; // Прибавляем за сердце
            } else {
                score -= 1; // ОТНИМАЕМ за носок/счет
            }
            
            scoreDisplay.textContent = 'Счет: ' + score;
            item.remove();
            
            if (score >= 10) {
                showWin();
            }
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
    messageDisplay.innerHTML = '<h2>Ты поймал(а) мою любовь! ❤️</h2><p>Твой приз: массаж стоп от твоей любимой массажистки!</p>';
    // Останавливаем игру
    clearInterval(gameInterval);
}

// Запускаем появление предметов
const gameInterval = setInterval(createItem, 800);
