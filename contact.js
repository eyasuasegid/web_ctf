// Contact page interactivity: live character counter + validation feedback
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contactForm");
  var message = document.getElementById("messageField");
  var counter = document.getElementById("charCount");
  var feedback = document.getElementById("formFeedback");

  // --- Character counter ---
  if (message && counter) {
    function updateCount() {
      counter.textContent = message.value.length + " / 500";
    }
    message.addEventListener("input", updateCount);
    updateCount();
  }

  // --- Validation on submit ---
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameEl = form.querySelector("input[name=name]");
      var emailEl = form.querySelector("input[name=email]");
      var subjectEl = form.querySelector("input[name=subject]");

      var name = nameEl ? nameEl.value.trim() : "";
      var email = emailEl ? emailEl.value.trim() : "";
      var body = message ? message.value.trim() : "";
      var errors = [];

      if (name.length < 2) errors.push("Name must be at least 2 characters.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Please enter a valid email address.");
      if (body.length < 10) errors.push("Message must be at least 10 characters.");

      if (!feedback) return;

      if (errors.length) {
        feedback.textContent = errors.join(" ");
        feedback.className = "form-feedback error";
      } else {
        feedback.textContent = "Message validated (demo — not actually sent). Subject: " +
          (subjectEl && subjectEl.value ? subjectEl.value : "(none)");
        feedback.className = "form-feedback success";
      }
    });
  }
});
