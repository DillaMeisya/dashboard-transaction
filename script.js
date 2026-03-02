// ===========================
// STEP 2 — Execution Context & Scope
// ===========================
console.log("App Start");

let appName = "Mini Dashboard"; // global scope

function showAppName() {
  let version = "2.0"; // function scope
  console.log(appName);
  console.log(version);
}

showAppName();

// console.log(version); // error — version tidak bisa diakses di luar function

// ===========================
// STEP 3 — Data Dummy (Simulasi Database)
// ===========================
const transactions = [
  { id: 1, customer: "Andi", total: 200000, status: "paid" },
  { id: 2, customer: "Budi", total: 150000, status: "unpaid" },
  { id: 3, customer: "Citra", total: 300000, status: "paid" },
  { id: 4, customer: "Dewi", total: 475000, status: "paid" },
  { id: 5, customer: "Eka", total: 120000, status: "unpaid" },
  { id: 6, customer: "Fajar", total: 890000, status: "paid" },
  { id: 7, customer: "Gita", total: 250000, status: "unpaid" },
  { id: 8, customer: "Hana", total: 560000, status: "paid" },
];

// Track active filter
let activeFilter = "all";
let currentData = [];

// ===========================
// STEP 4 — Array Method (map, filter, reduce)
// ===========================

// ✅ 1. map() → tampilkan data
function renderData(data) {
  const list = document.getElementById("list");
  const emptyState = document.getElementById("empty-state");
  const listCount = document.getElementById("listCount");
  list.innerHTML = "";
  currentData = data;

  if (emptyState) emptyState.style.display = "none";
  if (listCount) listCount.textContent = data.length + " item";

  const avatarClasses = ["av-1", "av-2", "av-3", "av-4", "av-5", "av-6", "av-7", "av-8"];

  data.map((item, index) => {
    const li = document.createElement("li");
    li.className = "animate-in";
    li.style.animationDelay = (index * 0.06) + "s";

    // Left section with avatar
    const itemLeft = document.createElement("div");
    itemLeft.className = "item-left";

    const avatar = document.createElement("div");
    avatar.className = "item-avatar " + avatarClasses[index % avatarClasses.length];
    avatar.textContent = item.customer.charAt(0).toUpperCase();

    const details = document.createElement("div");
    details.className = "item-details";

    const name = document.createElement("span");
    name.className = "customer-name";
    name.textContent = item.customer;

    const idLabel = document.createElement("span");
    idLabel.className = "item-id";
    idLabel.textContent = "TRX-" + String(item.id).padStart(4, "0");

    details.appendChild(name);
    details.appendChild(idLabel);
    itemLeft.appendChild(avatar);
    itemLeft.appendChild(details);

    // Right section
    const itemRight = document.createElement("div");
    itemRight.className = "item-right";

    const amount = document.createElement("span");
    amount.className = "amount";
    amount.textContent = "Rp " + item.total.toLocaleString("id-ID");

    const badge = document.createElement("span");
    badge.className = "status-badge " + item.status;
    badge.textContent = item.status.toUpperCase();

    itemRight.appendChild(amount);
    itemRight.appendChild(badge);

    li.appendChild(itemLeft);
    li.appendChild(itemRight);
    list.appendChild(li);
  });
}

// ✅ 2. filter() → hanya paid
function filterPaid() {
  const paidTransactions = transactions.filter(
    (item) => item.status === "paid",
  );
  renderData(paidTransactions);
  calculateTotal(paidTransactions);
  setActiveButton("filterBtn");
}

// ✅ filter() → hanya unpaid
function filterUnpaid() {
  const unpaidTransactions = transactions.filter(
    (item) => item.status === "unpaid",
  );
  renderData(unpaidTransactions);
  calculateTotal(unpaidTransactions);
  setActiveButton("filterUnpaidBtn");
}

// ✅ showAll() → tampilkan semua transaksi
function showAll() {
  renderData(transactions);
  calculateTotal(transactions);
  setActiveButton("showAllBtn");
}

// ✅ 3. reduce() → hitung total omzet
function calculateTotal(data) {
  const total = data.reduce((acc, item) => acc + item.total, 0);
  const totalValueEl = document.getElementById("totalValue");
  const countValueEl = document.getElementById("countValue");

  if (totalValueEl) {
    totalValueEl.textContent = "Rp " + total.toLocaleString("id-ID");
  }
  if (countValueEl) {
    countValueEl.textContent = data.length;
  }
}

// ===========================
// Active Button State
// ===========================
function setActiveButton(activeId) {
  const buttons = ["loadBtn", "filterBtn", "filterUnpaidBtn", "showAllBtn"];
  buttons.forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.classList.remove("active");
  });
  const activeBtn = document.getElementById(activeId);
  if (activeBtn) activeBtn.classList.add("active");
}

// ===========================
// STEP 5 — Konsep Callback
// ===========================
function processTransactions(callback) {
  callback(transactions);
}

processTransactions(function (data) {
  console.log("Data diterima:", data);
});

// ===========================
// STEP 6 — Promise (Simulasi API delay 1 detik)
// ===========================
function fetchTransactions() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;

      if (success) {
        resolve(transactions);
      } else {
        reject("Gagal ambil data");
      }
    }, 1000);
  });
}

// ===========================
// Loading Animation Helper
// ===========================
function showLoading() {
  document.getElementById("loading").classList.remove("hidden");
}

function hideLoading() {
  document.getElementById("loading").classList.add("hidden");
}

// ===========================
// STEP 7 — Async/Await
// ===========================
async function loadData() {
  showLoading();
  try {
    const data = await fetchTransactions();
    renderData(data);
    calculateTotal(data);
    setActiveButton("loadBtn");
  } catch (error) {
    console.log(error);
  } finally {
    hideLoading();
  }
}

// ===========================
// Search Functionality
// ===========================
function handleSearch(e) {
  const query = e.target.value.toLowerCase().trim();
  if (!currentData.length && !query) return;

  const sourceData = activeFilter === "paid"
    ? transactions.filter((t) => t.status === "paid")
    : activeFilter === "unpaid"
    ? transactions.filter((t) => t.status === "unpaid")
    : transactions;

  if (!query) {
    renderData(sourceData);
    calculateTotal(sourceData);
    return;
  }

  const filtered = sourceData.filter((item) =>
    item.customer.toLowerCase().includes(query)
  );
  renderData(filtered);
  calculateTotal(filtered);
}

// ===========================
// Hubungkan Button & Events
// ===========================
document.getElementById("loadBtn").addEventListener("click", loadData);

document.getElementById("filterBtn").addEventListener("click", function () {
  activeFilter = "paid";
  filterPaid();
});

document.getElementById("filterUnpaidBtn").addEventListener("click", function () {
  activeFilter = "unpaid";
  filterUnpaid();
});

document.getElementById("showAllBtn").addEventListener("click", function () {
  activeFilter = "all";
  showAll();
});

document.getElementById("searchInput").addEventListener("input", handleSearch);

// ===========================
// BONUS — Perbandingan Cara Asynchronous
// ===========================

// 1️⃣ Callback (Old Style)
function fetchWithCallback(callback) {
  setTimeout(() => {
    callback(transactions);
  }, 2000);
}

// 2️⃣ Promise
fetchTransactions()
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

// 3️⃣ Async/Await (Best Practice)
// const data = await fetchTransactions();
