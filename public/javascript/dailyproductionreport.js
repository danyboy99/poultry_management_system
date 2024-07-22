const submitBtn = document.getElementById("submit");
const dateFromInput = document.getElementById("date_from");
const dateToInput = document.getElementById("date_to");
const printableDiv = document.getElementById("printableSection");
const printBtn = document.getElementById("printbtn");

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let payload = {
    date_from: dateFromInput.value,
    date_to: dateToInput.value,
  };
  console.log("btn:", printBtn);
  printBtn.style.display = "block";
  fetch("/report/dailyproduction", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then((res) => res.json())
    .then((data) => {
      data.forEach((item) => {
        //create table
        const table = document.createElement("table");
        table.border = "1";

        //create table header row
        const headerRow = document.createElement("tr");
        for (let key in item) {
          const th = document.createElement("th");
          th.textContent = key;
          headerRow.appendChild(th);
        }
        table.appendChild(headerRow);
        //create the table row
        const dataRow = document.createElement("tr");
        for (let key in item) {
          const td = document.createElement("td");
          td.textContent = item[key];
          dataRow.appendChild(td);
        }
        table.appendChild(dataRow);

        printableDiv.appendChild(table);
      });
    });
});

printBtn.addEventListener("click", (e) => {
  e.preventDefault();
  var printContents = document.getElementById("printableSection").innerHTML;
  var originalContents = document.body.innerHTML;

  document.body.innerHTML = printContents;
  window.print();
  document.body.innerHTML = originalContents;
});
