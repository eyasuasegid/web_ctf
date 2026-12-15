// Homepage interactivity: animated counters + back-to-top button
document.addEventListener("DOMContentLoaded", function () {
  // --- Animated stat counters ---
  var counters = document.querySelectorAll(".stat-block .stat-num[data-count]");

  function animate(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    var current = 0;
    var step = Math.max(1, Math.ceil(target / 60));
    var timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString();
    }, 20);
  }

  counters.forEach(function (c) { c.textContent = "0"; });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(animate);
  }

  // --- Back-to-top button ---
  var btn = document.createElement("button");
  btn.className = "back-to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.textContent = "\u2191";
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(btn);

  function toggleBackToTop() {
    btn.style.display = window.scrollY > 300 ? "block" : "none";
  }
  window.addEventListener("scroll", toggleBackToTop);
  toggleBackToTop();

  // --- Highlight active nav link ---
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.classList.add("nav-active");
  });
});
