import { decks, getDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";

const deckTemplate = document.querySelector("#deck-template");
const galleryList = document.querySelector(".gallery__list");
const homeSection = document.querySelector("#home");
const newDeckButton = document.querySelector("#home .gallery__new-card-btn");
const deckViewSection = document.querySelector("#deck-view");
const practiceButton = document.querySelector(".gallery__practice-btn");
const carouselSection = document.querySelector("#carousel");
const newDeckViewSection = document.querySelector("#new-deck-view");
const notFoundSection = document.querySelector("#not-found");
const mainContent = document.querySelector(".page__main-content");
const page = document.querySelector(".page");
const viewSections = [
  homeSection,
  newDeckViewSection,
  deckViewSection,
  carouselSection,
  notFoundSection,
];

function showView(currentSection, display) {
  viewSections.forEach((section) => {
    section.style.display = "none";
  });
  currentSection.style.display = display;
}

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
  page.classList.remove("page_no-mobile-bar");
  mainContent.classList.remove("page__main-content_location_carousel");
  mainContent.classList.remove("page__main-content_location_deck-view");
  showView(homeSection, "block");

  if (deckTemplate && galleryList) {
    galleryList.innerHTML = "";
    decks.forEach(renderDeckEl);
  }
}

function renderNotFoundView() {
  page.classList.add("page_no-mobile-bar");
  mainContent.classList.remove("page__main-content_location_carousel");
  mainContent.classList.remove("page__main-content_location_deck-view");
  showView(notFoundSection, "flex");
}

function router() {
  const hash = window.location.hash.slice(1) || "home";

  if (hash === "home" || hash === "") {
    renderHomeView();
  } else if (hash === "new-deck" || hash === "new-deck-view") {
    page.classList.remove("page_no-mobile-bar");
    mainContent.classList.remove("page__main-content_location_carousel");
    mainContent.classList.remove("page__main-content_location_deck-view");
    showView(newDeckViewSection, "block");
  } else if (hash.startsWith("carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (deck) {
      page.classList.add("page_no-mobile-bar");
      mainContent.classList.add("page__main-content_location_carousel");
      mainContent.classList.remove("page__main-content_location_deck-view");
      showView(carouselSection, "flex");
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
      showView(deckViewSection, "block");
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

newDeckButton.addEventListener("click", () => {
  window.location.hash = "new-deck";
});
