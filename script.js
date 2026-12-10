const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
const counter = document.getElementById("current-slide");
const previous = document.querySelector(".prev");
const next = document.querySelector(".next");
const carousel = document.querySelector(".carousel");
let active = 0;
let timer;
let touchStartX = 0;

function showSlide(index) {
  active = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === active));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === active));
  counter.textContent = String(active + 1).padStart(2, "0");
}
function startAutoplay() {
  stopAutoplay();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = setInterval(() => showSlide(active + 1), 4500);
  }
}
function stopAutoplay() {
  if (timer) clearInterval(timer);
}
function restartAutoplay() {
  showSlide(active);
  startAutoplay();
}
previous.addEventListener("click", () => { showSlide(active - 1); startAutoplay(); });
next.addEventListener("click", () => { showSlide(active + 1); startAutoplay(); });
dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); startAutoplay(); }));
carousel.addEventListener("mouseenter", stopAutoplay);
carousel.addEventListener("mouseleave", startAutoplay);
carousel.addEventListener("focusin", stopAutoplay);
carousel.addEventListener("focusout", startAutoplay);
carousel.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, {passive:true});
carousel.addEventListener("touchend", e => {
  const delta = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) { showSlide(active + (delta < 0 ? 1 : -1)); startAutoplay(); }
}, {passive:true});
document.addEventListener("visibilitychange", () => document.hidden ? stopAutoplay() : startAutoplay());
showSlide(0);
startAutoplay();
