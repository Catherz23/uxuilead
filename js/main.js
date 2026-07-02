"use strict";

const backToTopButton = document.querySelector(".back-to-top");
const heroSection = document.querySelector(".hero");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const menuCloseTriggers = document.querySelectorAll("[data-menu-close], .mobile-menu__link");

if (backToTopButton && heroSection) {
  const toggleBackToTopButton = () => {
    const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
    const hasPassedHero = window.scrollY >= heroBottom - 1;

    backToTopButton.classList.toggle("back-to-top--visible", hasPassedHero);
  };

  toggleBackToTopButton();
  window.addEventListener("scroll", toggleBackToTopButton, { passive: true });
  window.addEventListener("resize", toggleBackToTopButton);
}

if (menuToggle && mobileMenu) {
  const setMenuState = (isOpen) => {
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menu" : "Abrir menu");
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    setMenuState(!isOpen);
  });

  menuCloseTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => setMenuState(false));
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });
}
