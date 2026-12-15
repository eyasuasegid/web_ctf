// About page interactivity: clickable timeline rows + team card hover
document.addEventListener("DOMContentLoaded", function () {
  // --- Timeline: click a row to highlight it ---
  var rows = document.querySelectorAll(".timeline-table tbody tr");
  rows.forEach(function (row) {
    row.addEventListener("click", function () {
      rows.forEach(function (r) { r.classList.remove("row-active"); });
      row.classList.add("row-active");
    });
  });

  // --- Team cards: hover class (in addition to :hover CSS) ---
  var members = document.querySelectorAll(".team-member");
  members.forEach(function (m) {
    m.addEventListener("mouseenter", function () { m.classList.add("hovered"); });
    m.addEventListener("mouseleave", function () { m.classList.remove("hovered"); });
  });

  // --- Show current year in footer if a target exists ---
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
