import { decks, getDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";

const deckTemplate = document.querySelector("#deck-template");
const galleryList = document.querySelector(".gallery__list");
const homeSection = document.querySelector("#home");
const deckViewSection = document.querySelector("#deck-view");
const practiceButton = document.querySelector(".gallery__practice-btn");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
const mainContent = document.querySelector(".page__main-content");

function createDeckEl(item) {
  const deckElement = deckTemplate.content
    .querySelector(".card")
    .cloneNode(true);
  const deckLink = deckElement.querySelector(".card__link");
  deckLink.href = `#decks/${item.id}`;
  deckElement
    .querySelector(".card__btn_type_delete")
    .addEventListener("click", () => {
      deckElement.remove();
    });
  deckElement.querySelector(".card__title").textContent = item.name;
  deckElement.querySelector(".card__count").textContent =
    `${item.cards.length} cards`;

  const color = hexToString(item.color);
  deckElement.classList.remove("card_color_green");
  if (color) {
    deckElement.classList.add(`card_color_${color}`);
  }

  return deckElement;
}

function renderDeckEl(item) {
  const deckElement = createDeckEl(item);
  galleryList.prepend(deckElement);
}

function renderHomeView() {
  mainContent.classList.remove("page__main-content_location_carousel");
  mainContent.classList.remove("page__main-content_location_deck-view");
  homeSection.style.display = "block";
  deckViewSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";

  if (deckTemplate && galleryList) {
    galleryList.innerHTML = "";
    decks.forEach(renderDeckEl);
  }
}

function renderNotFoundView() {
  mainContent.classList.remove("page__main-content_location_carousel");
  mainContent.classList.remove("page__main-content_location_deck-view");
  homeSection.style.display = "none";
  deckViewSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "flex";
}

function router() {
  const hash = window.location.hash.slice(1) || "home";

  if (hash === "home" || hash === "") {
    renderHomeView();
  } else if (hash.startsWith("carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (deck) {
      mainContent.classList.add("page__main-content_location_carousel");
      mainContent.classList.remove("page__main-content_location_deck-view");
      homeSection.style.display = "none";
      deckViewSection.style.display = "none";
      carouselSection.style.display = "flex";
      notFoundSection.style.display = "none";
      renderCarouselView(deck);
    } else {
      renderNotFoundView();
    }
  } else if (hash.startsWith("decks/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (deck) {
      mainContent.classList.remove("page__main-content_location_carousel");
      mainContent.classList.add("page__main-content_location_deck-view");
      homeSection.style.display = "none";
      deckViewSection.style.display = "block";
      carouselSection.style.display = "none";
      notFoundSection.style.display = "none";
      practiceButton.onclick = () => {
        window.location.hash = `carousel/${deckId}`;
      };
      renderDeckView(deck);
    } else {
      renderNotFoundView();
    }
  } else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
