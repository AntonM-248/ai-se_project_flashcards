import { decks, getDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";

const deckTemplate = document.querySelector("#deck-template");
const decksList = document.querySelector(".decks__list");
const homeSection = document.querySelector("#home");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
const mainContent = document.querySelector(".page__main-content");
let currentDeckID;

function createDeckEl(item) {
  const deckElement = deckTemplate.content
    .querySelector(".deck")
    .cloneNode(true);
  const deckLink = deckElement.querySelector(".deck__link");
  deckLink.href = `#carousel/${item.id}`;
  deckLink.addEventListener("click", () => {
    currentDeckID = item.id;
  });
  deckElement
    .querySelector(".deck__delete-btn")
    .addEventListener("click", () => {
      deckElement.remove();
    });
  deckElement.querySelector(".deck__title").textContent = item.name;
  deckElement.querySelector(".deck__count").textContent =
    `${item.cards.length} cards`;

  const color = hexToString(item.color);
  deckElement.classList.remove("deck_color_green");
  if (color) {
    deckElement.classList.add(`deck_color_${color}`);
  }

  return deckElement;
}

function renderDeckEl(item) {
  const deckElement = createDeckEl(item);
  decksList.prepend(deckElement);
}

function renderHomeView() {
  mainContent.classList.remove("page__main-content_location_carousel");
  homeSection.style.display = "block";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";

  if (deckTemplate && decksList) {
    decksList.innerHTML = "";
    decks.forEach(renderDeckEl);
  }
}

function renderNotFoundView() {
  mainContent.classList.remove("page__main-content_location_carousel");
  homeSection.style.display = "none";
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
      currentDeckID = deckId;
      mainContent.classList.add("page__main-content_location_carousel");
      homeSection.style.display = "none";
      carouselSection.style.display = "flex";
      notFoundSection.style.display = "none";
      renderCarouselView(deck);
    } else {
      renderNotFoundView();
    }
  } else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
