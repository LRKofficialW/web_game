const rockPaperScissorsChoices = ["камень", "ножницы", "бумага"];

function playRockPaperScissors() {
  let userChoice;

  while (true) {
    const answer = prompt("Выберите: камень, ножницы или бумага");

    if (answer === null) {
      return;
    }

    userChoice = answer.trim().toLowerCase();

    if (rockPaperScissorsChoices.includes(userChoice)) {
      break;
    }

    alert("Введите: камень, ножницы или бумага.");
  }

  const computerChoice = rockPaperScissorsChoices[
    Math.floor(Math.random() * rockPaperScissorsChoices.length)
  ];

  let result;

  if (userChoice === computerChoice) {
    result = "Ничья!";
  } else if (
    (userChoice === "камень" && computerChoice === "ножницы") ||
    (userChoice === "ножницы" && computerChoice === "бумага") ||
    (userChoice === "бумага" && computerChoice === "камень")
  ) {
    result = "Вы победили!";
  } else {
    result = "Вы проиграли.";
  }

  alert(`Ваш выбор: ${userChoice}\nВыбор компьютера: ${computerChoice}\n${result}`);
}

document.querySelector("#game-guess-number .mini-game__button").addEventListener("click", playGuessNumber);
document.querySelector("#game-arithmetic .mini-game__button").addEventListener("click", playArithmetic);
document.querySelector("#game-reverse-text .mini-game__button").addEventListener("click", playReverseText);
document.querySelector("#game-rock-paper-scissors .mini-game__button").addEventListener("click", playRockPaperScissors);
