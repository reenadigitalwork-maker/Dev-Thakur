const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("#year").forEach(el => {
  el.textContent = new Date().getFullYear();
});

const checklist = document.querySelector("#seo-checklist");
if (checklist) {
  const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const count = document.querySelector("#check-count");
  const bar = document.querySelector("#check-bar");
  const updateProgress = () => {
    const checked = boxes.filter(box => box.checked).length;
    if (count) count.textContent = `${checked} of ${boxes.length} completed`;
    if (bar) bar.style.width = `${(checked / boxes.length) * 100}%`;
  };
  boxes.forEach(box => box.addEventListener("change", updateProgress));
  updateProgress();
}
