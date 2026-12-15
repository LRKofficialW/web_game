function playGuessNumber() {
  const secretNumber = Math.floor(Math.random() * 100) + 1;

  while (true) {
    const answer = prompt("Угадайте число от 1 до 100");

    if (answer === null) {
      return;
    }

    const guessedNumber = Number(answer);

    if (!Number.isInteger(guessedNumber) || guessedNumber < 1 || guessedNumber > 100) {
      alert("Введите целое число от 1 до 100.");
    } else if (guessedNumber === secretNumber) {
      alert("Вы угадали!");
      return;
    } else if (guessedNumber < secretNumber) {
      alert("Загаданное число больше.");
    } else {
      alert("Загаданное число меньше.");
    }
  }
}

function createArithmeticTask() {
  const operations = ["+", "-", "*", "/"];
  const operation = operations[Math.floor(Math.random() * operations.length)];
  let firstNumber = Math.floor(Math.random() * 10) + 1;
  let secondNumber = Math.floor(Math.random() * 10) + 1;

  if (operation === "-") {
    [firstNumber, secondNumber] = [Math.max(firstNumber, secondNumber), Math.min(firstNumber, secondNumber)];
  }

  if (operation === "/") {
    firstNumber *= secondNumber;
  }

  const answer = {
    "+": firstNumber + secondNumber,
    "-": firstNumber - secondNumber,
    "*": firstNumber * secondNumber,
    "/": firstNumber / secondNumber,
  }[operation];

  return { firstNumber, secondNumber, operation, answer };
}

function playArithmetic() {
  const task = createArithmeticTask();
  const userAnswer = prompt(`${task.firstNumber} ${task.operation} ${task.secondNumber} = ?`);

  if (userAnswer === null) {
    return;
  }

  if (userAnswer.trim() !== "" && Number(userAnswer) === task.answer) {
    alert("Верно!");
  } else {
    alert(`Ошибка. Правильный ответ: ${task.answer}`);
  }
}

function playReverseText() {
  const text = prompt("Введите текст, который нужно перевернуть");

  if (text !== null) {
    alert(Array.from(text).reverse().join(""));
  }
}

document.querySelector("#game-guess-number .mini-game__button").addEventListener("click", playGuessNumber);
document.querySelector("#game-arithmetic .mini-game__button").addEventListener("click", playArithmetic);
document.querySelector("#game-reverse-text .mini-game__button").addEventListener("click", playReverseText);
