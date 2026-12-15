// e-Sushrut HMIS — client-side application script
// Loaded on every dashboard page reload.

var appConfig = {
  apiEndpoint: "/api/v1/patients",
  version: "3.2.1",
  token: "Q1NFQ3tzZWNyZXRzX2luX2pzX2FyZV9wdWJsaWN9Cg=="
};

document.addEventListener("DOMContentLoaded", function () {
  var total = document.getElementById("totalPatients");
  var appts = document.getElementById("todayAppointments");
  var reports = document.getElementById("pendingReports");

  if (total) total.textContent = "1,284";
  if (appts) appts.textContent = "37";
  if (reports) reports.textContent = "12";

  console.log("e-Sushrut HMIS client loaded — version " + appConfig.version);
});
