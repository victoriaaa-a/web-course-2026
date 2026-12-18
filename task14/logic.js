function generateSecretNumber() {
    const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    let secret = '';
    
    for (let i = 0; i < 4; i++) {
        const randomIndex = Math.floor(Math.random() * digits.length);
        secret += digits[randomIndex];
        digits.splice(randomIndex, 1);
    }
    
    return secret;
}

function validateInput(input) {
    if (input.length !== 4) {
        return { isValid: false, error: 'Нужно ввести ровно 4 цифры.' };
    }
    
    if (!/^\d+$/.test(input)) {
        return { isValid: false, error: 'Можно вводить только цифры (без букв и символов).' };
    }
    
    const uniqueDigits = new Set(input);
    if (uniqueDigits.size !== 4) {
        return { isValid: false, error: 'Все цифры должны быть разными.' };
    }
    
    return { isValid: true, error: null };
}

function countBullsAndCows(secret, guess) {
    let bulls = 0;
    let cows = 0;
    
    for (let i = 0; i < 4; i++) {
        if (guess[i] === secret[i]) {
            bulls++;
        } else if (secret.includes(guess[i])) {
            cows++;
        }
    }
    
    return { bulls, cows };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateSecretNumber,
        validateInput,
        countBullsAndCows
    };
}