// Services page interactivity: live search filter across service cards
document.addEventListener("DOMContentLoaded", function () {
  var input = document.getElementById("serviceSearch");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".service-card"));
  var countEl = document.getElementById("serviceCount");
  var emptyEl = document.getElementById("serviceEmpty");

  function apply() {
    var q = (input && input.value ? input.value : "").toLowerCase().trim();
    var visible = 0;
    cards.forEach(function (card) {
      var match = q === "" || card.textContent.toLowerCase().indexOf(q) !== -1;
      card.style.display = match ? "" : "none";
      if (match) visible++;
    });
    if (countEl) {
      countEl.textContent = visible + " service" + (visible === 1 ? "" : "s") + " shown";
    }
    if (emptyEl) emptyEl.style.display = visible === 0 ? "block" : "none";
  }

  if (input) input.addEventListener("input", apply);
  apply();
});
