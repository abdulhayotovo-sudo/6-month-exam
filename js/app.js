function openVideo() {
  document.getElementById("videoModal").classList.add("active");
}

function closeVideo() {
  document.getElementById("videoModal").classList.remove("active");
  const modalVideo = document.querySelector("#videoModal video");
  if (modalVideo) {
    modalVideo.pause();
  }
}
function playVideo() {
  document.getElementById("playBtn").style.display = "none";
  const heroVideo = document.getElementById("myVideo");
  heroVideo.style.display = "block";
  heroVideo.play();
}
function showMore(e) {
  e.preventDefault();

  const fadedCards = document.querySelectorAll(".solution-card--faded");
  const revealedCards = document.querySelectorAll(".solution-card--extra");
  const exploreButton = document.getElementById("exploreBtn");

  fadedCards.forEach((card) => {
    card.classList.remove("solution-card--faded");
  });

  revealedCards.forEach((card) => {
    card.style.display = "flex";
    card.style.flexDirection = "column";
    card.style.gap = "12px";
  });

  exploreButton.style.display = "none";
}
(function initThemeToggle() {
  const storageKey = "site-theme";
  const toggleButton = document.getElementById("themeToggle");
  const rootElement = document.documentElement;
  if (!toggleButton) return;

  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  const savedTheme = localStorage.getItem(storageKey);
  const activeTheme = savedTheme || preferredTheme;

  const applyTheme = (theme) => {
    rootElement.setAttribute("data-theme", theme);
    toggleButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  };

  applyTheme(activeTheme);

  toggleButton.addEventListener("click", () => {
    const nextTheme =
      rootElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(storageKey, nextTheme);
  });
})();
(function figmaFaqBlockInit() {
  const accordion = document.getElementById("figmaFaqAccordion");
  if (!accordion) return;

  const items = Array.from(accordion.querySelectorAll(".figma-faqblock__item"));

  items.forEach((item) => {
    const button = item.querySelector(".figma-faqblock__question");
    const answer = item.querySelector(".figma-faqblock__answer");
    const icon = item.querySelector(".figma-faqblock__icon");
    
    if (!button || !answer || !icon) return;

    button.addEventListener("click", () => {
      const willOpen = button.getAttribute("aria-expanded") !== "true";

      items.forEach((otherItem) => {
        const otherButton = otherItem.querySelector(".figma-faqblock__question");
        const otherAnswer = otherItem.querySelector(".figma-faqblock__answer");
        const otherIcon = otherItem.querySelector(".figma-faqblock__icon");

        if (!otherButton || !otherAnswer || !otherIcon) return;

        otherButton.setAttribute("aria-expanded", "false");
        otherAnswer.hidden = true;
        otherIcon.textContent = "⌄";
        otherItem.classList.remove("figma-faqblock__item--open");
      });

      if (willOpen) {
        button.setAttribute("aria-expanded", "true");
        answer.hidden = false;
        icon.textContent = "⌃";
        item.classList.add("figma-faqblock__item--open");
      }
    });
  });
})();