const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigatie");
document.documentElement.classList.add("js");

const header = document.querySelector(".header");
const progress = header.querySelector(".nav-progress");
const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')].map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1))
}));
let currentLink = navigation.querySelector('[aria-current="location"]');
let scrollFrame = 0;

function updateScrollNavigation() {
  scrollFrame = 0;
  const root = document.documentElement;
  const scrollDistance = Math.max(0, root.scrollHeight - root.clientHeight);
  const position = Math.max(0, window.scrollY);
  const atBottom = scrollDistance > 0 && position >= scrollDistance - 1;
  const fraction = atBottom ? 1 : scrollDistance ? Math.min(position / scrollDistance, 1) : 0;
  progress.style.setProperty("--reading-progress", String(fraction));

  const activationLine = header.getBoundingClientRect().bottom + 24;
  let activeLink = sectionLinks[0].link;
  for (const {link, section} of sectionLinks) {
    if (section.getBoundingClientRect().top <= activationLine) activeLink = link;
  }
  if (atBottom) activeLink = sectionLinks[sectionLinks.length - 1].link;

  if (activeLink !== currentLink) {
    currentLink?.removeAttribute("aria-current");
    activeLink.setAttribute("aria-current", "location");
    currentLink = activeLink;
  }
}

function scheduleScrollNavigation() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollNavigation);
}

window.addEventListener("scroll", scheduleScrollNavigation, {passive: true});
window.addEventListener("resize", scheduleScrollNavigation);
window.addEventListener("load", scheduleScrollNavigation);
window.addEventListener("pageshow", scheduleScrollNavigation);
if ("ResizeObserver" in window) {
  const sizeObserver = new ResizeObserver(scheduleScrollNavigation);
  sizeObserver.observe(document.body);
}
updateScrollNavigation();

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

const utilityBar = document.querySelector(".utility");

if (header && utilityBar && "IntersectionObserver" in window) {
  const updateHeader = bottom => header.classList.toggle("is-stuck", bottom <= 0);
  updateHeader(utilityBar.getBoundingClientRect().bottom);

  const utilityObserver = new IntersectionObserver(([entry]) => {
    updateHeader(entry.boundingClientRect.bottom);
  });
  utilityObserver.observe(utilityBar);
}
