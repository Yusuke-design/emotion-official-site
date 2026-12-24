(() => {
  const filters = [...document.querySelectorAll(".contents-filter")];
  const cards = [...document.querySelectorAll(".library-card[data-category]")];
  const emptyState = document.getElementById("contentsEmpty");

  if (filters.length && cards.length) {
    filters.forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.dataset.filter || "all";
        let visibleCount = 0;

        filters.forEach((filter) => {
          const active = filter === button;
          filter.classList.toggle("is-active", active);
          filter.setAttribute("aria-pressed", String(active));
        });

        cards.forEach((card) => {
          const visible = category === "all" || card.dataset.category === category;
          card.hidden = !visible;
          card.setAttribute("aria-hidden", String(!visible));
          if (visible) {
            visibleCount += 1;
            card.classList.add("is-visible");
          }
        });

        if (emptyState) emptyState.hidden = visibleCount > 0;
      });
    });
  }

  const revealItems = document.querySelectorAll(".contents-reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("contents-js-ready");
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

  revealItems.forEach((item) => observer.observe(item));
})();
