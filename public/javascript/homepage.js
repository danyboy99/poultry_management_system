const managementBtn = document.getElementById("management-btn");
const recordBtn = document.getElementById("record-btn");
const reportBtn = document.getElementById("report-btn");
const managementMenu = document.getElementById("management-menu");
const recordMenu = document.getElementById("record-menu");
const reportMenu = document.getElementById("report-menu");

managementBtn.addEventListener("click", (e) => {
  e.preventDefault();
  recordMenu.style.display = "none";
  reportMenu.style.display = "none";
  managementMenu.style.display = "block";
});

recordBtn.addEventListener("click", (e) => {
  e.preventDefault();
  managementMenu.style.display = "none";
  reportMenu.style.display = "none";
  recordMenu.style.display = "block";
});

reportBtn.addEventListener("click", (e) => {
  e.preventDefault();
  managementMenu.style.display = "none";
  recordMenu.style.display = "none";
  reportMenu.style.display = "block";
});
