const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigatie");
document.documentElement.classList.add("js");

const sectionLinks = navigation.querySelectorAll('a[href^="#"]');
const sectionAliases = { "#cabinet": "#prima-vizita", "#program": "#contact" };

function updateCurrentSection() {
  const hash = window.location.hash;
  const section = sectionAliases[hash] || hash || "#acasa";

  for (const link of sectionLinks) {
    if (link.hash === section) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

updateCurrentSection();
window.addEventListener("hashchange", updateCurrentSection);

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Închide meniul" : "Deschide meniul");
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

const header = document.querySelector(".header");
const utilityBar = document.querySelector(".utility");

if (header && utilityBar && "IntersectionObserver" in window) {
  const updateHeader = bottom => header.classList.toggle("is-stuck", bottom <= 0);
  updateHeader(utilityBar.getBoundingClientRect().bottom);

  const utilityObserver = new IntersectionObserver(([entry]) => {
    updateHeader(entry.boundingClientRect.bottom);
  });
  utilityObserver.observe(utilityBar);
}
