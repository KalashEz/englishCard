

// Начальные слова
const defaultWords = [
    { word: 'apple', translation: 'яблоко' },
    { word: 'book', translation: 'книга' },
    { word: 'cat', translation: 'кот' },
    { word: 'dog', translation: 'собака' },
    { word: 'house', translation: 'дом' },
    { word: 'water', translation: 'вода' },
    { word: 'friend', translation: 'друг' },
    { word: 'happy', translation: 'счастливый' },
    { word: 'beautiful', translation: 'красивый' },
    { word: 'learn', translation: 'учить' }
];

let words = [];
let currentIndex = 0;
let learnedSet = new Set();
let totalAttempts = 0;
let correctAttempts = 0;

// Загрузка данных
function loadData() {
    const saved = localStorage.getItem('englishCards');
    if (saved) {
        const data = JSON.parse(saved);
        words = data.words;
        learnedSet = new Set(data.learned);
        totalAttempts = data.totalAttempts || 0;
        correctAttempts = data.correctAttempts || 0;
    } else {
        words = [...defaultWords];
        learnedSet = new Set();
        totalAttempts = 0;
        correctAttempts = 0;
    }
    currentIndex = 0;
    updateDisplay();
}

// Сохранение данных
function saveData() {
    localStorage.setItem('englishCards', JSON.stringify({
        words: words,
        learned: Array.from(learnedSet),
        totalAttempts: totalAttempts,
        correctAttempts: correctAttempts
    }));
}

// Обновление интерфейса
function updateDisplay() {
    if (words.length === 0) {
        document.getElementById('wordDisplay').textContent = 'Нет слов';
        document.getElementById('translationDisplay').textContent = 'Добавьте слова';
    } else {
        const word = words[currentIndex];
        document.getElementById('wordDisplay').textContent = word.word;
        document.getElementById('translationDisplay').textContent = word.translation;
    }

    document.getElementById('totalWords').textContent = words.length;
    document.getElementById('learnedWords').textContent = learnedSet.size;
    const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;
    document.getElementById('accuracy').textContent = accuracy + '%';

    document.getElementById('card').classList.remove('flipped');
    saveData();
}

// Показать ответ
function showAnswer() {
    if (words.length === 0) return;
    document.getElementById('card').classList.add('flipped');
}

// Знаю слово
function markKnown() {
    if (words.length === 0) return;
    totalAttempts++;
    correctAttempts++;
    learnedSet.add(currentIndex);
    currentIndex = (currentIndex + 1) % words.length;
    updateDisplay();
}

// Не знаю слово
function markUnknown() {
    if (words.length === 0) return;
    totalAttempts++;
    learnedSet.delete(currentIndex);
    currentIndex = (currentIndex + 1) % words.length;
    updateDisplay();
}

// Модальное окно добавления
function openAddModal() {
    document.getElementById('addModal').classList.add('active');
    document.getElementById('newWord').focus();
}

function closeAddModal() {
    document.getElementById('addModal').classList.remove('active');
    document.getElementById('newWord').value = '';
    document.getElementById('newTranslation').value = '';
}

// Добавление нового слова
function addWord() {
    const word = document.getElementById('newWord').value.trim();
    const translation = document.getElementById('newTranslation').value.trim();

    if (!word || !translation) {
        alert('Заполните слово и перевод!');
        return;
    }

    words.push({
        word: word,
        translation: translation
    });

    currentIndex = words.length - 1;
    closeAddModal();
    updateDisplay();
}

// Закрытие окна "добавить слово"
document.getElementById('addModal').addEventListener('click', function(e) {
    if (e.target === this) closeAddModal();
});

// Сброс прогресса
function resetProgress() {
    if (confirm('Удалить все добавленные слова?')) {
        localStorage.removeItem('englishCards');
        words = [...defaultWords];
        learnedSet = new Set();
        totalAttempts = 0;
        correctAttempts = 0;
        currentIndex = 0;
        updateDisplay();
    }
}

// Запуск
loadData();