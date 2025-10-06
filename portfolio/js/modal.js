const cardBtns = document.querySelectorAll(".price__card-btn");
const modal = document.querySelector(".modal");
const modalCLoseBtn = document.querySelector(".modal__closeBtn");
const bodyModal = document.querySelector("body");

cardBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    modal.classList.add("active");
    bodyModal.classList.add("lock");
  });
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

modalCLoseBtn.addEventListener("click", () => {
  closeModal();
});

const closeModal = () => {
  modal.classList.remove("active");
  bodyModal.classList.remove("lock");
};