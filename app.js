const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigatie");
document.documentElement.classList.add("js");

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

const servicesLink = navigation.querySelector('a[href="#servicii"]');

if (servicesLink) {
  const homeLink = navigation.querySelector('a[href="./"]');

  function updateCurrentLink() {
    if (location.hash === "#servicii") {
      homeLink.removeAttribute("aria-current");
      servicesLink.setAttribute("aria-current", "location");
    } else {
      servicesLink.removeAttribute("aria-current");
      homeLink.setAttribute("aria-current", "page");
    }
  }

  updateCurrentLink();
  window.addEventListener("hashchange", updateCurrentLink);
}
