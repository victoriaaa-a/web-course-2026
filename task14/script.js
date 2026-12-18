const state = {
    secretNumber: '',
    attempts: 0,
    history: [],
    isGameOver: false
};

const guessInput = document.getElementById('guess-input');
const checkBtn = document.getElementById('check-btn');
const newGameBtn = document.getElementById('new-game-btn');
const messageEl = document.getElementById('message');
const attemptsCountEl = document.getElementById('attempts-count');
const historyListEl = document.getElementById('history-list');

function renderHistory() {
    historyListEl.innerHTML = '';
    
    state.history.forEach(record => {
        const li = document.createElement('li');
        
        const guessSpan = document.createElement('span');
        guessSpan.textContent = record.guess;
        
        const resultSpan = document.createElement('span');
        let resultText = `${record.bulls} бык., ${record.cows} кор.`;
        if (record.bulls === 4) {
            resultText = 'ПОБЕДА!';
            resultSpan.style.color = '#27ae60';
            resultSpan.style.fontWeight = 'bold';
        }
        resultSpan.textContent = resultText;
        
        li.appendChild(guessSpan);
        li.appendChild(resultSpan);
        historyListEl.appendChild(li);
    });
}

function updateAttempts() {
    attemptsCountEl.textContent = state.attempts;
}

function showMessage(text, type = 'info') {
    messageEl.textContent = text;
    messageEl.className = `message ${type}`;
}

function handleCheck() {
    if (state.isGameOver) return;
    
    const userGuess = guessInput.value.trim();
    const validation = validateInput(userGuess);
    
    if (!validation.isValid) {
        showMessage(validation.error, 'error');
        return;
    }
    
    const { bulls, cows } = countBullsAndCows(state.secretNumber, userGuess);
    
    state.attempts++;
    updateAttempts();
    
    state.history.push({
        guess: userGuess,
        bulls: bulls,
        cows: cows
    });
    
    renderHistory();
    guessInput.value = '';
    
    if (bulls === 4) {
        state.isGameOver = true;
        showMessage(`Победа! Угадано за ${state.attempts} попыток!`, 'success');
        guessInput.disabled = true;
        checkBtn.disabled = true;
    } else {
        showMessage(`Результат: ${bulls} бык., ${cows} кор.`, 'info');
        guessInput.focus();
    }
}

function startNewGame() {
    state.secretNumber = generateSecretNumber();
    state.attempts = 0;
    state.history = [];
    state.isGameOver = false;
    
    guessInput.value = '';
    guessInput.disabled = false;
    checkBtn.disabled = false;
    messageEl.textContent = '';
    messageEl.className = 'message';
    
    updateAttempts();
    renderHistory();
    guessInput.focus();
}

window.addEventListener('DOMContentLoaded', startNewGame);
checkBtn.addEventListener('click', handleCheck);
guessInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleCheck();
    }
});
newGameBtn.addEventListener('click', startNewGame);