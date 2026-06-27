const stats = {
  users: { el: null, target: 8421, format: (n) => n.toLocaleString() },
  revenue: { el: null, target: 48230, format: (n) => "$" + n.toLocaleString() },
  sessions: { el: null, target: 1290, format: (n) => n.toLocaleString() },
  conversion: { el: null, target: 4.7, format: (n) => n.toFixed(1) + "%" },
};

function animateStat(key) {
  const stat = stats[key];
  const duration = 900;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = stat.target * eased;
    stat.el.textContent = stat.format(current);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function loadStats() {
  Object.keys(stats).forEach((key) => {
    stats[key].el = document.querySelector(`[data-stat="${key}"]`);
    animateStat(key);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadStats();

  const refreshBtn = document.getElementById("refreshBtn");
  refreshBtn.addEventListener("click", () => {
    Object.keys(stats).forEach((key) => {
      const variance = 0.9 + Math.random() * 0.2;
      stats[key].target = Math.round(stats[key].target * variance * 10) / 10;
      animateStat(key);
    });
  });

  const links = document.querySelectorAll(".sidebar__link");
  const title = document.querySelector(".navbar__title");
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      links.forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");
      title.textContent = link.textContent;
    });
  });
});
