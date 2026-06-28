let userName = document.querySelector("#topbar-username");
let logout = document.querySelector("#logout-btn");
let statBalance = document.querySelector("#stat-balance");
let statIncome = document.querySelector("#stat-income");
let statExpense = document.querySelector("#stat-expense");
let statICount = document.querySelector("#stat-count");
let cashFlowChart = document.querySelector("#cashflow-chart");
let darkModeToggle = document.querySelector("#dark-mode-toggle");
let dataReset = document.querySelector("#reset-btn");
let transitionSearch = document.querySelector("#search-input");
let filterSelect = document.querySelector("#filter-select");
let rowAdd = document.querySelector("#transactions-tbody");
let emptyTransition = document.querySelector("#empty-state");
let modalOpen = document.querySelector("#add-transaction-btn");
let modalShowHide = document.querySelector("#transaction-modal");
let modalClose = document.querySelector("#modal-close");
let formInputDes = document.querySelector("#txn-description");
let formInputAmount = document.querySelector("#txn-amount");
let formInputCate = document.querySelector("#txn-category");
let formInputType = document.querySelector("#txn-type");
let transitionSave = document.querySelector("#txn-submit-btn");
let validationErr = document.querySelector("#txn-error");
let navDashboard = document.querySelector("#nav-dashboard");
let navSettings = document.querySelector("#nav-settings");
let sectionDashboard = document.querySelector("#section-dashboard");
let sectionSettings = document.querySelector("#section-settings");
let profileName = document.querySelector("#settings-name");
let currencyRefrense = document.querySelector("#settings-currency");
let settingSave = document.querySelector("#save-settings-btn");

//  Auth
let loggedUser = localStorage.getItem("loggedInUser");
let userJson = JSON.parse(loggedUser);

if (loggedUser) {
  userName.innerHTML = userJson.name;
} else {
  window.location.href = "login.html";
}

//  Logout
logout.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
});

//  Modal
modalOpen.addEventListener("click", () => {
  modalShowHide.classList.remove("hidden");
});

modalClose.addEventListener("click", () => {
  modalShowHide.classList.add("hidden");
});

modalShowHide.addEventListener("click", (e) => {
  if (e.target === modalShowHide) {
    modalShowHide.classList.add("hidden");
  }
});

//  SAve Transtion
transitionSave.addEventListener("click", () => {
  let transaction = {
    id: Date.now(),
    tranDesc: formInputDes.value,
    tranAmou: formInputAmount.value,
    tranCate: formInputCate.value,
    tranType: formInputType.value,
    date: new Date().toLocaleDateString(),
  };

  if (
    transaction.tranDesc === "" ||
    transaction.tranAmou === "" ||
    transaction.tranCate === ""
  ) {
    return validationErr.classList.remove("hidden");
  }

  let saved = localStorage.getItem("transactions");
  let allTransition = saved ? JSON.parse(saved) : [];
  allTransition.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(allTransition));

  formInputDes.value = "";
  formInputAmount.value = "";
  formInputCate.value = "";
  modalShowHide.classList.add("hidden");
  renderTransactions();
});

//  Render transition
function renderTransactions(filterType = "all", searchText = "") {
  let saved = localStorage.getItem("transactions");
  let allTransactions = saved ? JSON.parse(saved) : [];

  let filtered = allTransactions.filter((txn) => {
    let matchType = filterType === "all" || txn.tranType === filterType;
    let matchSearch =
      txn.tranDesc.toLowerCase().includes(searchText.toLowerCase()) ||
      txn.tranCate.toLowerCase().includes(searchText.toLowerCase());
    return matchType && matchSearch;
  });

  if (allTransactions.length === 0) {
    emptyTransition.classList.remove("hidden");
  } else {
    emptyTransition.classList.add("hidden");
  }

  rowAdd.innerHTML = "";
  filtered.forEach((txn) => {
    let row = `<tr class="${txn.tranType === "income" ? "income-row" : "expense-row"}">
      <td>${txn.date}</td>
      <td>${txn.tranDesc}</td>
      <td>${txn.tranCate}</td>
      <td>${txn.tranAmou}</td>
      <td>${txn.tranType}</td>
      <td><button class="btn-delete" data-id="${txn.id}">Delete</button></td>
    </tr>`;
    rowAdd.innerHTML += row;
  });

  // Stats
  let totalIncome = 0;
  let totalExpense = 0;
  allTransactions.forEach((txn) => {
    if (txn.tranType === "income") {
      totalIncome += Number(txn.tranAmou);
    } else {
      totalExpense += Number(txn.tranAmou);
    }
  });

  let balance = totalIncome - totalExpense;
  let currency = localStorage.getItem("currency") || "$";
  statBalance.innerHTML = currency + balance.toFixed(2);
  statIncome.innerHTML = currency + totalIncome.toFixed(2);
  statExpense.innerHTML = currency + totalExpense.toFixed(2);
  statICount.innerHTML = allTransactions.length;

  updateChart(totalIncome, totalExpense);
}

renderTransactions();

//  Delete
function deleteTransitionRow() {
  rowAdd.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-delete")) {
      let id = e.target.dataset.id;
      let tra = localStorage.getItem("transactions");
      let contra = JSON.parse(tra);
      let updated = contra.filter((txn) => txn.id != id);
      localStorage.setItem("transactions", JSON.stringify(updated));
      renderTransactions();
    }
  });
}

deleteTransitionRow();

//  Search
transitionSearch.addEventListener("input", () => {
  renderTransactions(filterSelect.value, transitionSearch.value);
});

//  Filter
filterSelect.addEventListener("change", () => {
  renderTransactions(filterSelect.value, transitionSearch.value);
});

//  Dark Mode and Ligh Mode
let savedDark = localStorage.getItem("darkMode");
if (savedDark === "true") {
  document.body.classList.add("dark");
  darkModeToggle.checked = true;
}

darkModeToggle.addEventListener("change", () => {
  if (darkModeToggle.checked) {
    document.body.classList.add("dark");
    localStorage.setItem("darkMode", "true");
  } else {
    document.body.classList.remove("dark");
    localStorage.setItem("darkMode", "false");
  }
});

//  Sidebar Navigation
navDashboard.addEventListener("click", (e) => {
  e.preventDefault();
  sectionDashboard.classList.remove("hidden");
  sectionSettings.classList.add("hidden");
  navDashboard.classList.add("active");
  navSettings.classList.remove("active");
});

navSettings.addEventListener("click", (e) => {
  e.preventDefault();
  sectionSettings.classList.remove("hidden");
  sectionDashboard.classList.add("hidden");
  navSettings.classList.add("active");
  navDashboard.classList.remove("active");
});

//  Reset All Data
dataReset.addEventListener("click", () => {
  if (confirm("Sab transactions delete ho jayein ge. Sure ho?")) {
    localStorage.removeItem("transactions");
    renderTransactions();
  }
});

//  Setting Save
settingSave.addEventListener("click", () => {
  let name = profileName.value;
  let currency = currencyRefrense.value;

  if (name !== "") {
    userJson.name = name;
    localStorage.setItem("loggedInUser", JSON.stringify(userJson));
    userName.innerHTML = name;
  }

  let symbols = { USD: "$", EUR: "€", GBP: "£", INR: "₹", JPY: "¥", PKR: "Rs" };
  localStorage.setItem("currency", symbols[currency]);

  renderTransactions();
  alert("Settings saved!");
});

//  ChartJS
var myChart = null;

function updateChart(income, expense) {
  if (myChart) myChart.destroy();

  myChart = new Chart(cashFlowChart, {
    type: "bar",
    data: {
      labels: ["Income vs Expenses"],
      datasets: [
        { label: "Income", data: [income], backgroundColor: "#22c55e" },
        { label: "Expenses", data: [expense], backgroundColor: "#ef4444" },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { position: "top" } },
      scales: { y: { beginAtZero: true } },
    },
  });
}
