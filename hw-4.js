// Задание 1
function getMinimum(firstNumber, secondNumber) {
  return Math.min(firstNumber, secondNumber);
}

// Задание 2
function getParityMessage(number) {
  return number % 2 === 0 ? "Число четное" : "Число нечетное";
}

// Задание 3
function logSquare(number) {
  console.log(number ** 2);
}

function getSquare(number) {
  return number ** 2;
}

// Задание 4
function correctAge() {
  const age = Number(prompt("Сколько вам лет?"));

  if (Number.isNaN(age) || age < 0) {
    return "Вы ввели неправильное значение";
  }

  if (age <= 12) {
    return "Привет, друг!";
  }

  return "Добро пожаловать!";
}

// Раскомментируйте вызов, чтобы запустить задание в браузере.
// alert(correctAge());

// Задание 5
function multiplyNumbers(firstValue, secondValue) {
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    return "Одно или оба значения не являются числом";
  }

  return firstNumber * secondNumber;
}

// Задание 6
function getCubeFromPrompt() {
  const input = prompt("Введите число от 0 до 10");
  const number = Number(input);

  if (input === null || input.trim() === "" || Number.isNaN(number)) {
    return "Переданный параметр не является числом";
  }

  return `${number} в кубе равняется ${number ** 3}`;
}

// Раскомментируйте цикл для проверки задания на числах от 0 до 10.
// for (let number = 0; number <= 10; number++) {
//   console.log(`${number} в кубе равняется ${number ** 3}`);
// }

// Задание 7
const circle1 = {
  radius: 5,
  getArea() {
    return Math.PI * this.radius ** 2;
  },
  getPerimeter() {
    return 2 * Math.PI * this.radius;
  },
};

const circle2 = {
  radius: 10,
  getArea() {
    return Math.PI * this.radius ** 2;
  },
  getPerimeter() {
    return 2 * Math.PI * this.radius;
  },
};

// Примеры запуска заданий
console.log(getMinimum(8, 4));
console.log(getMinimum(6, 6));
console.log(getParityMessage(4));
console.log(getParityMessage(3));
logSquare(5);
console.log(getSquare(5));
alert(correctAge());
console.log(multiplyNumbers(4, 3));
console.log(multiplyNumbers("текст", 3));
console.log(getCubeFromPrompt());
console.log(circle1.getArea());
console.log(circle1.getPerimeter());
console.log(circle2.getArea());
console.log(circle2.getPerimeter());
