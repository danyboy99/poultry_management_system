console.log("report console");
const printBtn = document.getElementById("printbtn");

printBtn.addEventListener("click", (e) => {
  e.preventDefault();
  printBtn.style.display = "none";
  window.print();
});
