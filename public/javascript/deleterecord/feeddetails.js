const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const submitBtn = document.getElementById("submit");
const dateFilterForm = document.getElementById("dateFilterForm");
const recordContainer = document.getElementById("record-container");

// Listen for filter form submit
if (dateFilterForm) {
  dateFilterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const from = fromInput.value;
    const to = toInput.value;
    // Fetch filtered records from the server
    fetch(`/management/filter-feeddetails/${from}/${to}`)
      .then((res) => res.json())
      .then((data) => {
        // Build filtered record rows
        let html = `
          <div class='record-header' id='record-header'>
                <p>Created Date</p>
                <p>Feed Code</p>
                <p>Current Stock</p>
                <p>Reorder Level</p>
                <p>Supplier</p>
                <p>Unit</p>
                <p>Price per Unit</p>
                <span style="width: 48px"></span>
          </div>
        `;
        if (data.length > 0) {
          data.forEach(function (record) {
            html += `
              <div class='record-row'>
                <p>${new Date(record.createdAt).toLocaleDateString()}</p>
                <p>${record.code}</p>
                <p>${record.stock}</p>                 
                <p>${record.reorder_L}</p>                 
                <p>${record.supplier}</p>                 
                <p>${record.unit}</p>                 
                <p>${record.price}</p>   
                 <a href="/deleterecord/feeddetails/${
                   record._id
                 }"><i class="material-icons" style="font-size: 32px; color: red"
                  >delete</i></a>                 
              </div>                 
            `;
          });
        } else {
          html += `<p style='text-align:center'>no record found</p>`;
        }
        recordContainer.innerHTML = html;
      })
      .catch((err) => {
        recordContainer.innerHTML = `<p style='text-align:center;color:red'>Error loading records</p>`;
      });
  });
}
