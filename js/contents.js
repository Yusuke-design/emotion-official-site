(() => {
  const filters = document.querySelectorAll(".archive-filter");
  const cards = document.querySelectorAll(".archive-card[data-category]");
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;

      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("active", active);
        filter.setAttribute("aria-pressed", String(active));
      });

      cards.forEach((card) => {
        const visible = category === "all" || card.dataset.category === category;
        card.classList.toggle("is-filtered-out", !visible);
        card.setAttribute("aria-hidden", String(!visible));
      });
    });
  });

  const revealItems = document.querySelectorAll(".reveal-on-scroll");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
})();
