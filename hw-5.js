// Игра «Викторина»
const quiz = [
  {
    question: "Какой цвет небо?",
    options: ["1. Красный", "2. Синий", "3. Зеленый"],
    correctAnswer: 2,
  },
  {
    question: "Сколько дней в неделе?",
    options: ["1. Шесть", "2. Семь", "3. Восемь"],
    correctAnswer: 2,
  },
  {
    question: "Сколько у человека пальцев на одной руке?",
    options: ["1. Четыре", "2. Пять", "3. Шесть"],
    correctAnswer: 2,
  },
];

function startQuiz() {
  let correctAnswers = 0;

  for (const item of quiz) {
    const answer = prompt(`${item.question}\n${item.options.join("\n")}`);

    if (Number(answer) === item.correctAnswer) {
      correctAnswers++;
    }
  }

  alert(`Правильных ответов: ${correctAnswers} из ${quiz.length}`);
}

const quizButton = document.querySelector("#game-quiz .mini-game__button");
quizButton.addEventListener("click", startQuiz);

// Задание 1
const firstArray = [1, 5, 4, 10, 0, 3];

for (const value of firstArray) {
  console.log(value);

  if (value === 10) {
    break;
  }
}

// Задание 2
console.log(firstArray.indexOf(4));

// Задание 3
const numberLine = [1, 3, 5, 10, 20];
console.log(numberLine.join(" "));

// Задание 4
const matrix = [];

for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
  const row = [];

  for (let columnIndex = 0; columnIndex < 3; columnIndex++) {
    row.push(1);
  }

  matrix.push(row);
}

console.log(matrix);

// Задание 5
const repeatedOnes = [1, 1, 1];
repeatedOnes.push(2, 2, 2);
console.log(repeatedOnes);

// Задание 6
const mixedValues = [9, 8, 7, "a", 6, 5];
const sortedNumbers = mixedValues
  .sort((first, second) => first - second)
  .filter((value) => value !== "a");
console.log(sortedNumbers);

// Задание 7
const guessingNumbers = [9, 8, 7, 6, 5];
const guessedNumber = Number(prompt("Угадайте число от 5 до 9"));

if (guessingNumbers.includes(guessedNumber)) {
  alert("Угадал");
} else {
  alert("Не угадал");
}

// Задание 8
const originalText = "abcdef";
const reversedText = originalText.split("").reverse().join("");
console.log(reversedText);

// Задание 9
const nestedNumbers = [[1, 2, 3], [4, 5, 6]];
console.log([...nestedNumbers[0], ...nestedNumbers[1]]);

// Задание 10
const pairNumbers = [2, 4, 6, 8, 10];

for (let index = 0; index < pairNumbers.length - 1; index++) {
  console.log(pairNumbers[index] + pairNumbers[index + 1]);
}

// Задание 11
function squareNumbers(numbers) {
  return numbers.map((number) => number ** 2);
}

console.log(squareNumbers([1, 2, 3, 4]));

// Задание 12
function getStringLengths(strings) {
  return strings.map((string) => string.length);
}

console.log(getStringLengths(["массив", "урок", "JavaScript"]));

// Задание 13
function getNegativeNumbers(numbers) {
  return numbers.filter((number) => number < 0);
}

console.log(getNegativeNumbers([-4, 3, -2, 0, 5]));

// Задание 14
const randomNumbers = [];

for (let index = 0; index < 10; index++) {
  randomNumbers.push(Math.floor(Math.random() * 11));
}

const evenNumbers = randomNumbers.filter((number) => number % 2 === 0);
console.log(randomNumbers);
console.log(evenNumbers);

// Задание 15
const averageNumbers = [];

for (let index = 0; index < 6; index++) {
  averageNumbers.push(Math.floor(Math.random() * 10) + 1);
}

const average = averageNumbers.reduce((sum, number) => sum + number, 0) / averageNumbers.length;
console.log(averageNumbers);
console.log(average);
