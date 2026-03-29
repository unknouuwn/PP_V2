(function () {
  function createNumbersArray(count) {
    let array = [];

    for (let i = 1; i <= count; i++) {
      array.push(i);
      array.push(i);
    }

    return array;
  }

  function shuffle(array) {
    let arrayShuffle = array.slice();
    let count = arrayShuffle.length;

    for (let i = 0; i < arrayShuffle.length; i++) {
      let temp = arrayShuffle[i];
      let j = Math.floor(Math.random() * count);

      arrayShuffle[i] = arrayShuffle[j];
      arrayShuffle[j] = temp;
    }

    return arrayShuffle;
  }

  function createCard(number, size) {
    let col = document.createElement("div");
    let card = document.createElement("button");

    col.classList.add("mb-3", "px-1");
    col.style.width = 100 / size + "%";

    card.classList.add(
      "btn",
      "btn-outline-primary",
      "w-100",
      "font-weight-bold"
    );

    card.type = "button";
    card.textContent = "";
    card.dataset.number = number;
    card.dataset.open = "false";
    card.dataset.success = "false";
    card.style.height = "80px";
    card.style.fontSize = "1.5rem";

    col.append(card);

    return {
      col: col,
      card: card
    };
  }

  function createSettingsScreen() {
    let app = document.getElementById("game-app");

    app.innerHTML = "";

    let card = document.createElement("div");
    let cardBody = document.createElement("div");
    let form = document.createElement("form");
    let formGroup = document.createElement("div");
    let label = document.createElement("label");
    let input = document.createElement("input");
    let button = document.createElement("button");

    card.classList.add("card");
    cardBody.classList.add("card-body");
    formGroup.classList.add("form-group");

    label.setAttribute("for", "cards-count");
    label.textContent = "Количество карточек по вертикали/горизонтали";

    input.classList.add("form-control");
    input.id = "cards-count";
    input.type = "number";
    input.min = "2";
    input.max = "10";
    input.step = "1";
    input.value = "4";

    button.classList.add("btn", "btn-primary");
    button.type = "submit";
    button.textContent = "Начать игру";

    form.addEventListener("submit", function (e) {
      let count = Number(input.value);

      e.preventDefault();

      if (count < 2 || count > 10 || count % 2 !== 0 || Number.isNaN(count)) {
        count = 4;
      }

      input.value = count;
      startGame(count);
    });

    formGroup.append(label);
    formGroup.append(input);
    form.append(formGroup);
    form.append(button);
    cardBody.append(form);
    card.append(cardBody);
    app.append(card);
  }

  function startGame(count) {
    let app = document.getElementById("game-app");
    let cardsCount = count * count;
    let pairCount = cardsCount / 2;
    let numbersArray = createNumbersArray(pairCount);
    let shuffleNumbersArray = shuffle(numbersArray);

    let firstCard = null;
    let secondCard = null;
    let successCardsCount = 0;
    let timer = 60;
    let timerId = null;
    let isFinished = false;

    app.innerHTML = "";

    let topPanel = document.createElement("div");
    let timerText = document.createElement("div");
    let boardWrapper = document.createElement("div");
    let gameField = document.createElement("div");
    let bottomPanel = document.createElement("div");

    topPanel.classList.add(
      "d-flex",
      "justify-content-between",
      "align-items-center",
      "mb-3"
    );

    timerText.classList.add("font-weight-bold");
    timerText.textContent = "Время: 60 сек";

    boardWrapper.classList.add("card", "card-body");
    gameField.classList.add("row");
    bottomPanel.classList.add("text-center", "mt-4");

    topPanel.append(timerText);
    app.append(topPanel);
    boardWrapper.append(gameField);
    app.append(boardWrapper);
    app.append(bottomPanel);

    function finishGame(message) {
      if (isFinished) {
        return;
      }

      isFinished = true;
      clearInterval(timerId);

      let cards = gameField.querySelectorAll("button");

      for (let card of cards) {
        card.disabled = true;
      }

      let resultText = document.createElement("div");
      let restartButton = document.createElement("button");
      let settingsButton = document.createElement("button");

      resultText.classList.add("mb-3", "font-weight-bold");
      resultText.textContent = message;

      restartButton.classList.add("btn", "btn-success", "mr-2");
      restartButton.type = "button";
      restartButton.textContent = "Сыграть ещё раз";

      settingsButton.classList.add("btn", "btn-outline-primary");
      settingsButton.type = "button";
      settingsButton.textContent = "Изменить поле";

      restartButton.addEventListener("click", function () {
        startGame(count);
      });

      settingsButton.addEventListener("click", function () {
        createSettingsScreen();
      });

      bottomPanel.innerHTML = "";
      bottomPanel.append(resultText);
      bottomPanel.append(restartButton);
      bottomPanel.append(settingsButton);
    }

    function closeCards() {
      if (firstCard && secondCard) {
        if (firstCard.dataset.number !== secondCard.dataset.number) {
          firstCard.textContent = "";
          secondCard.textContent = "";

          firstCard.classList.remove("btn-primary");
          secondCard.classList.remove("btn-primary");

          firstCard.classList.add("btn-outline-primary");
          secondCard.classList.add("btn-outline-primary");

          firstCard.dataset.open = "false";
          secondCard.dataset.open = "false";
        }

        firstCard = null;
        secondCard = null;
      }
    }

    timerId = setInterval(function () {
      timer -= 1;
      timerText.textContent = "Время: " + timer + " сек";

      if (timer <= 0) {
        finishGame("Время вышло");
      }
    }, 1000);

    for (let item of shuffleNumbersArray) {
      let cardItem = createCard(item, count);

      cardItem.card.addEventListener("click", function () {
        if (isFinished) {
          return;
        }

        if (cardItem.card.dataset.success === "true") {
          return;
        }

        if (cardItem.card.dataset.open === "true") {
          return;
        }

        if (firstCard && secondCard) {
          closeCards();
        }

        cardItem.card.textContent = cardItem.card.dataset.number;
        cardItem.card.classList.remove("btn-outline-primary");
        cardItem.card.classList.add("btn-primary");
        cardItem.card.dataset.open = "true";

        if (firstCard === null) {
          firstCard = cardItem.card;
          return;
        }

        if (secondCard === null) {
          secondCard = cardItem.card;
        }

        if (firstCard.dataset.number === secondCard.dataset.number) {
          firstCard.dataset.success = "true";
          secondCard.dataset.success = "true";

          firstCard.classList.remove("btn-primary");
          secondCard.classList.remove("btn-primary");

          firstCard.classList.add("btn-success");
          secondCard.classList.add("btn-success");

          firstCard.disabled = true;
          secondCard.disabled = true;

          successCardsCount += 2;
          firstCard = null;
          secondCard = null;
        }

        if (successCardsCount === shuffleNumbersArray.length) {
          finishGame("Игра завершена");
        }
      });

      gameField.append(cardItem.col);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    createSettingsScreen();
  });

})();