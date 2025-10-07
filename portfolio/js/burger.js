const burgerMenu = document.querySelector(".header__burger-menu");
const menu = document.querySelector(".header__menu");
const menuLinks = document.querySelectorAll(".header__link");
const body = document.querySelector("body");

const closeBurger = () => {
  burgerMenu.classList.remove("active");
  menu.classList.remove("active");
  body.classList.remove("lock");
}

burgerMenu.addEventListener("click", () => {
  burgerMenu.classList.toggle("active");
  menu.classList.toggle("active");
  body.classList.toggle("lock");
});

menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    closeBurger();
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    closeBurger();
  }
})