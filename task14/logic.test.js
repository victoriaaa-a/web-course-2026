const { validateInput, countBullsAndCows } = require('./logic');

describe('Игра «Быки и коровы»: поведение системы', () => {

    describe('Проверка ввода пользователя (validateInput)', () => {

        describe('Дано: пользователь вводит корректные данные', () => {
            it('Когда введены 4 разные цифры, Тогда ввод считается валидным', () => {
                const input = '1234';

                const result = validateInput(input);

                expect(result.isValid).toBe(true);
                expect(result.error).toBeNull();
            });
        });

        describe('Дано: пользователь ввел меньше 4 цифр', () => {
            it('Когда длина строки не равна 4, Тогда возвращается ошибка длины', () => {
                const input = '123';

                const result = validateInput(input);

                expect(result.isValid).toBe(false);
                expect(result.error).toContain('ровно 4 цифры');
            });
        });

        describe('Дано: пользователь ввел буквы вместо цифр', () => {
            it('Когда в строке есть нецифровые символы, Тогда возвращается ошибка формата', () => {
                const input = '12a4';

                const result = validateInput(input);

                expect(result.isValid).toBe(false);
                expect(result.error).toContain('только цифры');
            });
        });

        describe('Дано: пользователь ввел повторяющиеся цифры', () => {
            it('Когда цифры в строке повторяются, Тогда возвращается ошибка уникальности', () => {
                const input = '1123';

                const result = validateInput(input);

                expect(result.isValid).toBe(false);
                expect(result.error).toContain('разными');
            });
        });
    });

    describe('Подсчет быков и коров (countBullsAndCows)', () => {

        describe('Дано: загадано "1234" и введено "1243"', () => {
            it('Когда происходит подсчет, Тогда возвращается 2 быка и 2 коровы', () => {
                const secret = '1234';
                const guess = '1243';

                const result = countBullsAndCows(secret, guess);

                expect(result).toEqual({ bulls: 2, cows: 2 });
            });
        });

        describe('Дано: загадано и введено одно и то же число "5678"', () => {
            it('Когда происходит подсчет, Тогда возвращается 4 быка и 0 коров', () => {
                const secret = '5678';
                const guess = '5678';

                const result = countBullsAndCows(secret, guess);

                expect(result).toEqual({ bulls: 4, cows: 0 });
            });
        });

        describe('Дано: загадано "1234" и введено "5678"', () => {
            it('Когда происходит подсчет, Тогда возвращается 0 быков и 0 коров', () => {
                const secret = '1234';
                const guess = '5678';

                const result = countBullsAndCows(secret, guess);

                expect(result).toEqual({ bulls: 0, cows: 0 });
            });
        });
    });
});