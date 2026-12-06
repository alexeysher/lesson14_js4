// Test functions
function singleTest(func, testCase) {
    // testCase is an array where the first element is the arguments for the function
    // and the second element is the expected result
    const [args, expectedResult] = testCase;
    const res = func(...args);
    console.log('args:', args, 'result:', res, 'expected:', expectedResult, 'pass:', res === expectedResult);
}

function multiTest(func, testCases) {
    // testCases is an array of testCase arrays
    console.log('Testing function:', func.name, '===============');
    for (let testCase of testCases) {
        singleTest(func, testCase);
    }
}

/*
Задание 1. Преобразование и поиск числа
Напишите функцию findNumberIndex(values, target). Она принимает массив, в
котором могут быть числа и строки с числовыми значениями, и число target.
Функция должна:
- преобразовывать числовые строки в числа;
- пропускать строки, которые не удалось преобразовать в конечное число;
- сравнивать значения с target после преобразования
- возвращать индекс первого совпадения;
-возвращать -1, если совпадение не найдено.
Используйте цикл. Методы indexOf, includes и findIndex не используйте.
Проверьте вызовы:
findNumberIndex(["12", "5", "abc", 12, "7.5"], 12);
findNumberIndex(["12", "5", "abc", 12, "7.5"], 7.5);
findNumberIndex(["12", "5", "abc", 12, "7.5"], 100);
findNumberIndex([], 5);
*/

function findNumberIndex(values, target) {
    // search for the target in the values array
    // convert string numbers to actual numbers
    // skip non-numeric strings
    // return the index of the first match or -1 if not found
    for (let i = 0; i < values.length; i++) {
        const value = Number(values[i]);
        if (isNaN(value)) {
            continue;
        }
        if (value === target) {
            return i;
        }
    }
    return -1;
}

let testCases = [
    [[["12", "5", "abc", 12, "7.5"], 12], 0],
    [[["12", "5", "abc", 12, "7.5"], 7.5], 4],
    [[["12", "5", "abc", 12, "7.5"], 100], -1],
    [[[], 5], -1]
];
multiTest(findNumberIndex, testCases);

/*
Задание 2 . Максимум и индекс минимального положительного числа
Напишите две функции.
Функция findMax(numbers) принимает массив чисел и возвращает максимальное
значение. Если массив пустой, возвращает null. Для поиска максимума не
используйте Math.max и сортировку.
Проверьте массивы:
[4, 15, 2, 99, 8]
[-10, -3, -25]
[7]
[]
Функция findMinPositiveIndex(numbers) принимает массив чисел и возвращает
индекс наименьшего положительного числа. Если минимальное положительное
число встречается несколько раз, верните индекс его
первого вхождения. Если положительных чисел нет или массив пустой, верните -1.
Проверьте массивы:
[4, 3, 2]
[5, 2, 2, 8]
[-5, 0, 8, 3, 1]
[-2, 0, -4]
[]
Для обеих функций используйте цикл и сравнения; методы сортировки и поиска
готового результата не применяйте.
*/

function findMax(numbers) {
    // search for the maximum value in the numbers array
    // return null if the array is empty
    let maxNumber = null;
    for (let i = 0; i < numbers.length; i++) {
        if ((maxNumber === null) || (numbers[i] > maxNumber)) {
            maxNumber = numbers[i];
        }
    }
    return maxNumber;
}

function findMinPositiveIndex(numbers) {
    // search for the index of the minimum positive number in the numbers array
    // return -1 if there are no positive numbers or the array is empty
    let minPositiveIndex = -1;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] <= 0) {
            continue;
        }
        if (minPositiveIndex === -1 || numbers[i] < numbers[minPositiveIndex]) {
            minPositiveIndex = i;
        }
    }
    return minPositiveIndex;
}

testCases = [
    [[[4, 15, 2, 99, 8]], 99],
    [[[-10, -3, -25]], -3],
    [[[7]], 7],
    [[[]], null]
];
multiTest(findMax, testCases);

testCases = [
    [[[4, 3, 2]], 2],
    [[[5, 2, 2, 8]], 1],
    [[[-5, 0, 8, 3, 1]], 4],
    [[[-2, 0, -4]], -1],
    [[[]], -1]
];
multiTest(findMinPositiveIndex, testCases);