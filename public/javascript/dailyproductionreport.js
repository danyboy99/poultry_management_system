const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const submitBtn = document.getElementById("submit");
const searchDiv = document.getElementById("searchdiv");
const printableSection = document.getElementById("printableSection");
const displayTr = document.getElementById("display-tr");
const printBtn = document.getElementById("printbtn");
const hideSec = document.getElementById("main-table");
const mainTableBody = document.querySelector("#main-table tbody");

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let payload = {
    date_from: fromInput.value,
    date_to: toInput.value,
  };
  fetch("/report/dailyproduction", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then((res) => res.json())
    .then((data) => {
      let htmlContent = "";
      console.log("got outside:", data);
      if (data.length > 0) {
        console.log("got inside:", data);
        data.forEach((item) => {
          htmlContent += `<tr>
            <td>${new Date(item.date).toLocaleDateString()}</td>
            <td>${item.pen}</td>
            <td>${item.stock_code}</td>
            <td>${item.mortality}</td>
            <td>${item.feed_code}</td>
            <td>${item.feed_unit}</td>
            <td>${item.feed_qty}</td>
            <td>${item.big_eggs}</td>
            <td>₦${Number(item.b_egg_price).toLocaleString()}</td>
            <td>${item.small_eggs}</td>
            <td>₦${Number(item.s_egg_price).toLocaleString()}</td>
            <td>${item.broken_eggs_crate}</td>
            <td>₦${Number(item.broken_egg_price).toLocaleString()}</td>
            <td><strong>${item.total_egg_price}</strong></td>
            <td>${Number(item.prod_percent).toFixed(1)}%</td>
          </tr>`;
        });
      } else {
        htmlContent = `<tr>
          <td colspan="15" class="text-center p-4">
            <div class="text-muted">
              <h5>📭 No Records Found</h5>
              <p>No daily production records found for the selected date range.</p>
            </div>
          </td>
        </tr>`;
      }
      mainTableBody.innerHTML = htmlContent;
    });
});
printBtn.addEventListener("click", (e) => {
  e.preventDefault();
  searchDiv.style.display = "none";
  printBtn.style.display = "none";
  window.print();
});
