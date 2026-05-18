const questions = [
    { q: "2 + 3 = ?", options: [4, 5, 6, 7], answer: 1, level: "Mudah 🟢" },
    { q: "8 - 5 = ?", options: [2, 3, 4, 1], answer: 1, level: "Mudah 🟢" },
    { q: "4 × 3 = ?", options: [10, 12, 14, 16], answer: 1, level: "Mudah 🟢" },
    { q: "15 ÷ 3 = ?", options: [3, 4, 5, 6], answer: 0, level: "Sedang 🟡" },
    { q: "7 × 8 = ?", options: [54, 56, 58, 64], answer: 1, level: "Sedang 🟡" },
    { q: "144 ÷ 12 = ?", options: [10, 11, 12, 14], answer: 2, level: "Sedang 🟡" },
    { q: "25² = ?", options: [525, 600, 625, 650], answer: 2, level: "Sulit 🔴" },
    { q: "√196 = ?", options: [12, 13, 14, 16], answer: 2, level: "Sulit 🔴" },
    { q: "17 × 13 = ?", options: [211, 221, 231, 201], answer: 1, level: "Sulit 🔴" },
    { q: "3⁴ + 5² = ?", options: [96, 101, 106, 111], answer: 2, level: "Sangat Sulit 🔥" }
];

let current = 0;
let score = 0;
let answered = false;

function startQuiz() {
    current = 0;
    score = 0;
    answered = false;

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');

    showQuestion();
}

function showQuestion() {
    answered = false;
    const q = questions[current];

    document.getElementById('progress').textContent = `Soal ${current + 1} / ${questions.length}`;
    document.getElementById('score-display').textContent = `Skor: ${score}`;
    document.getElementById('difficulty-badge').textContent = q.level;
    document.getElementById('difficulty-badge').className = `inline-block px-4 py-1 rounded-full text-sm font-bold mb-4 ${
        q.level.includes('Mudah') ? 'bg-green-100 text-green-700' :
        q.level.includes('Sedang') ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
    }`;

    document.getElementById('question-text').textContent = q.q;

    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'btn-option p-5 rounded-2xl text-xl font-bold bg-white border-2 border-gray-200 hover:border-indigo-400 active:scale-95';
        btn.textContent = opt;
        btn.onclick = () => selectAnswer(i, btn);
        optionsContainer.appendChild(btn);
    });
}

function selectAnswer(selectedIndex, btn) {
    if (answered) return;
    answered = true;

    const q = questions[current];
    const allButtons = document.getElementById('options').children;

    if (selectedIndex === q.answer) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        allButtons[q.answer].classList.add('correct');
    }

    document.getElementById('score-display').textContent = `Skor: ${score}`;

    setTimeout(() => {
        current++;
        if (current < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1200);
}

function showResult() {
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');

    const percentage = (score / questions.length) * 100;
    const emoji = percentage >= 80 ? '🏆' : percentage >= 60 ? '🎉' : percentage >= 40 ? '👍' : '💪';

    document.getElementById('result-emoji').textContent = emoji;
    document.getElementById('final-score').innerHTML = `
        Skor kamu: <span class="text-3xl font-bold text-indigo-600">${score}/${questions.length}</span><br>
        (${percentage.toFixed(0)}%)
    `;
}