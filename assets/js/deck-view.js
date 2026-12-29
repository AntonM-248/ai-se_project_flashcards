import { hexToString } from "./colors.js";

function renderDeckView(deck) {
  document.querySelector(".page").classList.remove("page_no-mobile-bar");
  const deckView = document.querySelector("#deck-view");
  const deckTitle = deckView.querySelector(".gallery__title");
  const cardList = deckView.querySelector(".gallery__list");
  const cardTemplate = document.querySelector("#flashcard-template");
  const color = hexToString(deck.color);

  deckTitle.textContent = deck.name;
  cardList.innerHTML = "";

  function createCard(cardData) {
    const cardElement = cardTemplate.content
      .querySelector(".card")
      .cloneNode(true);
    if (color) {
      cardElement.classList.add(`card_color_${color}`);
    }
    const cardTitle = cardElement.querySelector(".card__title");
    const flipButton = cardElement.querySelector(".card__btn_type_flip");
    const deleteButton = cardElement.querySelector(".card__btn_type_delete");
    let showingQuestion = true;

    cardTitle.textContent = cardData.question;
    flipButton.addEventListener("click", () => {
      showingQuestion = !showingQuestion;
      cardElement.classList.toggle("card_color_white", !showingQuestion);
      cardTitle.textContent = showingQuestion
        ? cardData.question
        : cardData.answer;
      flipButton.setAttribute(
        "aria-label",
        showingQuestion ? "Show answer" : "Show question",
      );
    });
    deleteButton.addEventListener("click", () => {
      cardElement.remove();
    });

    return cardElement;
  }

  function renderCard(cardData) {
    const cardElement = createCard(cardData);
    cardList.append(cardElement);
  }

  deck.cards.forEach(renderCard);
}

export { renderDeckView };
