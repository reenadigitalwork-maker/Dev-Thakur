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


// Reveal page sections gently as they enter the viewport.
const revealTargets = document.querySelectorAll('.intro-grid, .value-item, .section-heading, .path-card, .method-copy, .method-step, .content-section, .seo-hero-copy, .seo-hero-art, .seo-end-cta');
revealTargets.forEach((el, index) => {
  el.classList.add('js-reveal');
  el.style.transitionDelay = `${(index % 4) * 70}ms`;
});
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}
