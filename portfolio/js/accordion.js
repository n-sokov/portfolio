const accordions = document.querySelectorAll(".faq__accordion-item");
const openAccordion = sessionStorage.getItem("openAccordion");

if (openAccordion) {
  const opened = document.querySelector(`.faq__accordion-item[data-id="${openAccordion}"]`);
  if (opened) opened.setAttribute("open", "");
} else if (!sessionStorage.getItem("visited")) {
  accordions[0].setAttribute("open", "");
  sessionStorage.setItem("openAccordion", accordions[0].dataset.id);
  sessionStorage.setItem("visited", "true");
}

accordions.forEach(accordion => {
  const summary = accordion.querySelector("summary");
  summary.addEventListener("click", (e) => {
    e.preventDefault();

    const isOpen = accordion.hasAttribute("open");

    accordions.forEach(other => other.removeAttribute("open"));

    if (!isOpen) {
      accordion.setAttribute("open", "");
      sessionStorage.setItem("openAccordion", accordion.dataset.id);
    } else {
      sessionStorage.removeItem("openAccordion");
    }
  });
});
