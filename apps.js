import { Transaction } from "./models/Transaction.js";
import { saveToStorage, loadFromStorage } from "./services/storage.js";

const form = document.getElementById("form");
const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");
const list = document.getElementById("list");
const balance = document.getElementById("balance");
const moneyPlus = document.getElementById("moneyplus");
const moneyMinus = document.getElementById("moneyminus");

let transactions = loadFromStorage();

function addTransaction(e) {
  e.preventDefault();

  const title = textInput.value.trim();
  const amount = amountInput.value;

  if (!title || amount === "") {
    alert("Please fill all fields");
    return;
  }

  const transaction = new Transaction(title, amount);
  transactions.push(transaction);

  saveToStorage(transactions);

  renderTransactions();
  updateTotals();

  form.reset();
}

function renderTransactions() {
  list.innerHTML = "";

  if (transactions.length === 0) {
    list.innerHTML = "<li>No Transaction</li>";
    return;
  }

 transactions.forEach(t => {
  const li = document.createElement("li");

  li.innerHTML = `
    ${t.title} - ₦${t.amount}
    <button data-id="${t.id}">X</button>
  `;

  list.appendChild(li);
});
}

function getTotalIncome() {
  return transactions
    .filter(t => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);
}

function getTotalExpense() {
  return transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);
}

function updateTotals() {
  const income = getTotalIncome();
  const expense = getTotalExpense();
  const total = income + expense;

 balance.textContent = `₦${total.toFixed(2)}`;
moneyPlus.textContent = `+₦${income.toFixed(2)}`;
moneyMinus.textContent = `₦${expense.toFixed(2)}`;
}

form.addEventListener("submit", addTransaction);
list.addEventListener("click", function(e) {
  if (e.target.tagName === "BUTTON") {
    const id = Number(e.target.getAttribute("data-id"));
    deleteTransaction(id);
  }
});
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);

  saveToStorage(transactions);
  renderTransactions();
  updateTotals();
}

renderTransactions();
updateTotals();