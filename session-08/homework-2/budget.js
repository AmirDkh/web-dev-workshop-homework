let transactions = [
  { id: 1, title: "Monthly Freelance Retainer", amount: 1200.0, type: "income", category: "Work & Freelance" },
  { id: 2, title: "Grocery Market", amount: 145.5, type: "expense", category: "Food & Dining" },
  { id: 3, title: "Fiber Internet Subscription", amount: 65.0, type: "expense", category: "Utilities & Bills" },
];

let selectedType = "income";

const form = document.querySelector("#transaction-form");
const descInput = document.querySelector("#desc-input");
const amountInput = document.querySelector("#amount-input");
const categorySelect = document.querySelector("#category-select");
const typeSelector = document.querySelector(".type-selector");
const typeButtons = document.querySelectorAll(".type-btn");
const totalIncomeEl = document.querySelector("#total-income");
const totalExpenseEl = document.querySelector("#total-expense");
const netBalanceEl = document.querySelector("#net-balance");
const transactionListEl = document.querySelector("#transaction-list");
const transCountEl = document.querySelector("#trans-count");

function formatMoney(amount) {
  const numericAmount = Number(amount);
  if (isNaN(numericAmount)) return "$0.00";

  const abs = Math.abs(numericAmount).toFixed(2);
  return numericAmount < 0 ? `-$${abs}` : `$${abs}`;
}

function calculateTotals() {
  let income = 0;
  let expense = 0;

  for (const t of transactions) {
    if (t.type === "income") {
      income += t.amount;
    } else if (t.type === "expense") {
      expense += t.amount;
    }
  }

  const roundedIncome = Number(income.toFixed(2));
  const roundedExpense = Number(expense.toFixed(2));
  const balance = Number((roundedIncome - roundedExpense).toFixed(2));

  return {
    income: roundedIncome,
    expense: roundedExpense,
    balance: balance,
  };
}

function addTransaction(title, amount, type, category) {
  const cleanTitle = typeof title === "string" ? title.trim() : "";
  const parsedAmount = Number(amount);

  if (!cleanTitle || isNaN(parsedAmount) || parsedAmount <= 0) return;

  const newEntry = {
    id: Date.now(),
    title: cleanTitle,
    amount: Number(parsedAmount.toFixed(2)),
    type: type,
    category: category,
  };

  transactions.unshift(newEntry);
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== Number(id));
}

function render() {
  const { income, expense, balance } = calculateTotals();

  if (totalIncomeEl) {
    totalIncomeEl.textContent = formatMoney(income);
  }

  if (totalExpenseEl) {
    totalExpenseEl.textContent = formatMoney(expense);
  }

  if (netBalanceEl) {
    netBalanceEl.textContent = formatMoney(balance);
    netBalanceEl.classList.remove("positive", "negative");
    if (balance > 0) {
      netBalanceEl.classList.add("positive");
    } else if (balance < 0) {
      netBalanceEl.classList.add("negative");
    }
  }

  if (transCountEl) {
    transCountEl.textContent = `${transactions.length} Record${transactions.length === 1 ? "" : "s"}`;
  }

  if (!transactionListEl) return;

  transactionListEl.textContent = "";

  if (transactions.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.classList.add("empty-state");
    emptyLi.textContent = "No transactions recorded yet. Add your first entry above!";
    transactionListEl.appendChild(emptyLi);
    return;
  }

  for (const item of transactions) {
    const li = document.createElement("li");
    li.classList.add("transaction-item", item.type);
    li.dataset.id = String(item.id);

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("trans-info");

    const titleSpan = document.createElement("span");
    titleSpan.classList.add("trans-title");
    titleSpan.textContent = item.title;

    const categorySpan = document.createElement("span");
    categorySpan.classList.add("trans-category");
    categorySpan.textContent = item.category;

    infoDiv.appendChild(titleSpan);
    infoDiv.appendChild(categorySpan);

    const rightDiv = document.createElement("div");
    rightDiv.classList.add("trans-right");

    const amountSpan = document.createElement("span");
    amountSpan.classList.add("trans-amount", item.type);
    amountSpan.textContent = `${item.type === "income" ? "+" : "-"}${formatMoney(item.amount)}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.classList.add("btn-delete-trans");
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", "Delete transaction");

    rightDiv.appendChild(amountSpan);
    rightDiv.appendChild(deleteBtn);

    li.appendChild(infoDiv);
    li.appendChild(rightDiv);
    transactionListEl.appendChild(li);
  }
}

if (typeSelector) {
  typeSelector.addEventListener("click", (event) => {
    const clickedBtn = event.target.closest(".type-btn");
    if (!clickedBtn) return;

    selectedType = clickedBtn.dataset.type;

    for (const btn of typeButtons) {
      btn.classList.remove("active-income", "active-expense");
    }

    if (selectedType === "income") {
      clickedBtn.classList.add("active-income");
    } else if (selectedType === "expense") {
      clickedBtn.classList.add("active-expense");
    }
  });
}

if (form && descInput && amountInput && categorySelect) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = descInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categorySelect.value;

    if (!title || isNaN(amount) || amount <= 0) {
      alert("Please enter a valid description and a positive dollar amount.");
      return;
    }

    addTransaction(title, amount, selectedType, category);
    descInput.value = "";
    amountInput.value = "";
    descInput.focus();
    render();
  });
}

if (transactionListEl) {
  transactionListEl.addEventListener("click", (event) => {
    const deleteBtn = event.target.closest(".btn-delete-trans");
    if (!deleteBtn) return;

    const item = deleteBtn.closest(".transaction-item");
    if (!item) return;

    const transId = item.dataset.id;
    deleteTransaction(transId);
    render();
  });
}

render();

console.log("--- 🧪 Session 08 Homework 02 Verification Suite ---");
console.assert(
  formatMoney(10) === "$10.00",
  'Assertion failed: formatMoney(10) should equal "$10.00"'
);
console.assert(
  formatMoney(-25.5) === "-$25.50",
  'Assertion failed: formatMoney(-25.5) should equal "-$25.50"'
);
console.assert(
  typeof calculateTotals === "function",
  "Assertion failed: calculateTotals should be a function"
);
const testTotals = calculateTotals();
console.assert(
  typeof testTotals.balance === "number",
  "Assertion failed: calculateTotals().balance should be a number"
);
console.assert(
  testTotals.income === 1200 &&
    testTotals.expense === 210.5 &&
    testTotals.balance === 989.5,
  "Assertion failed: initial totals should be income 1200, expense 210.5, balance 989.5"
);
console.assert(
  typeof addTransaction === "function" && typeof deleteTransaction === "function",
  "Assertion failed: addTransaction and deleteTransaction should be functions"
);
console.log("✅ Budget ledger state model verified successfully!");