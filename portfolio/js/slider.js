const slider = document.querySelector(".portfolio__slider");
const sliderLeft = document.querySelector(".portfolio__slider-left");
const sliderRight = document.querySelector(".portfolio__slider-right");
const sliderInner = document.querySelector(".portfolio__slider-inner");
const slide = document.querySelector(".portfolio__slide");

const maxTranslateLeft = 20;
const maxTranslateRight = -(3900 - Math.min(window.innerWidth, 1440));
let translateX = -(1940 - Math.min(window.innerWidth, 1440) / 2);
let moveSpeed = 2;
let direction = 0;

let startX = 0;
let currentX = 0;
let prevTranslateX = -(1940 - Math.min(window.innerWidth, 1440) / 2);
let dragging = false;

const initSlider = () => {
  sliderInner.style.translate = `${translateX}px`;
}

initSlider();

// Mobile

slider.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
  dragging = true;
  sliderInner.style.transition = "none";
});

slider.addEventListener("touchmove", (e) => {
  if (!dragging) return;
  currentX = e.touches[0].clientX;
  const diff = currentX - startX;
  translateX = prevTranslateX + diff;

  translateX = Math.min(maxTranslateLeft, Math.max(translateX, maxTranslateRight));
  sliderInner.style.translate = `${translateX}px`;
});

slider.addEventListener("touchend", () => {
  dragging = false;
  prevTranslateX = translateX;
  sliderInner.style.transition = ".1s linear";
})

// Resize

// window.addEventListener("resize", () => {
//   translateX = -(1940 - Math.min(window.innerWidth, 1440) / 2);
//   sliderInner.style.translate = `${translateX}px`;
// })

// Desktop

sliderLeft.addEventListener("mouseenter", () => {
  direction = 1;
});

sliderLeft.addEventListener("mouseleave", () => {
  direction = 0;
});

sliderRight.addEventListener("mouseenter", () => {
  direction = -1;
});

sliderRight.addEventListener("mouseleave", () => {
  direction = 0;
});

function animate() {
  if (direction !== 0) {
    translateX += moveSpeed * direction;

    if (translateX > maxTranslateLeft) {
      translateX = maxTranslateLeft;
    }
    if (translateX < maxTranslateRight) {
      translateX = maxTranslateRight;
    }

    sliderInner.style.translate = `${translateX}px`;
  }

  requestAnimationFrame(animate);
}

animate();