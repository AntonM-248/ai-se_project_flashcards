import { hexToString, removeColorClasses } from "./colors.js";

function getCarouselTitleString(deck, currentIndex) {
  return `${deck.name} Deck · ${currentIndex + 1}/${deck.cards.length}`;
}

function renderCarouselView(deck) {
  const carouselTitleElement = document.querySelector(".carousel__title");
  const leftButton = document.querySelector(".carousel__btn_type_left");
  const rightButton = document.querySelector(".carousel__btn_type_right");
  const cardElement = document.querySelector(".carousel__card");
  const cardTextElement = document.querySelector(".carousel__card-text");
  const flipButton = document.querySelector(".carousel__btn_type_flip");
  let currentIndex = 0;
  let showingQuestion = true;

  function updateDisplay() {
    const currentCard = deck.cards[currentIndex];
    carouselTitleElement.textContent = getCarouselTitleString(
      deck,
      currentIndex,
    );

    removeColorClasses(cardElement);
    const color = hexToString(deck.color);
    if (color) {
      cardElement.classList.add(`carousel__card_color_${color}`);
    }

    if (showingQuestion) {
      cardTextElement.textContent = currentCard.question;
      cardElement.classList.remove("carousel__card_color_white");
    } else {
      cardTextElement.textContent = currentCard.answer;
      cardElement.classList.add("carousel__card_color_white");
    }

    leftButton.classList.toggle("carousel__btn_disabled", currentIndex === 0);
    rightButton.classList.toggle(
      "carousel__btn_disabled",
      currentIndex === deck.cards.length - 1,
    );
  }

  leftButton.onclick = () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      showingQuestion = true;
      updateDisplay();
    }
  };

  rightButton.onclick = () => {
    if (currentIndex < deck.cards.length - 1) {
      currentIndex += 1;
      showingQuestion = true;
      updateDisplay();
    }
  };

  flipButton.onclick = () => {
    showingQuestion = !showingQuestion;
    updateDisplay();
  };

  updateDisplay();
}

export { renderCarouselView };