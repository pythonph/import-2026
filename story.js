// The same chapters remain a scrollable document without JavaScript.
const cover = document.querySelector(".hero");
const slides = [cover, ...document.querySelectorAll("main > section:not(.timeline)"),
  ...document.querySelectorAll("main > .timeline"), document.querySelector("#coverage")];
const controls = document.querySelector(".story-controls");
const previous = document.querySelector("#previous");
const advance = document.querySelector("#advance");
const position = document.querySelector("#position");
const segments = controls.querySelector(".segments");
const markers = slides.map(() => segments.appendChild(document.createElement("i")));
let current = 0;
let shownHash;

function show(focus = false) {
  shownHash = location.hash;
  const target = document.getElementById(shownHash.slice(1));
  current = Math.max(0, slides.findIndex(slide => slide.contains(target)));
  slides.forEach((slide, index) => {
    slide.hidden = index !== current;
    markers[index].classList.toggle("filled", index <= current);
  });
  position.textContent = `${current + 1} / ${slides.length}`;
  previous.disabled = current === 0;
  advance.textContent = current === 0 ? "Start recap" : current === slides.length - 1 ? "Replay" : "Next";
  const slide = slides[current];
  const nested = target && target !== slide && target !== slide.querySelector("h1, h2");
  const landing = nested ? target : slide.querySelector("h1, h2");
  if (focus) {
    landing.tabIndex = -1;
    landing.focus({ preventScroll: true });
  }
  if (nested) target.scrollIntoView({ block: "start" });
  else window.scrollTo(0, 0);
}

function move(step) {
  if (current + step < 0) return;
  const slide = slides[(current + step) % slides.length];
  location.hash = slide === cover ? "year" : slide.id;
  show(true);
}

document.documentElement.classList.add("story");
controls.hidden = false;
show();
window.addEventListener("hashchange", () => {
  if (location.hash !== shownHash) show(true);
});
previous.addEventListener("click", () => move(-1));
advance.addEventListener("click", () => move(1));
document.addEventListener("keydown", event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      document.documentElement.classList.contains("booting")) return;
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }
});

let start;
const recap = document.querySelector(".recap");
recap.addEventListener("touchstart", event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
recap.addEventListener("touchcancel", () => { start = null; });
recap.addEventListener("touchend", event => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
}, { passive: true });
