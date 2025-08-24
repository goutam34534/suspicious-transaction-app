document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("txnForm");
  const resultBox = document.getElementById("result");
  const tableBody = document.getElementById("txnTableBody");

  // Handle New Transaction Form
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = document.getElementById("amount").value;
      const accountNo = document.getElementById("accountNo").value;
      const location = document.getElementById("location").value;

      let status = "✅ Safe";
      if (amount > 10000) status = "⚠️ Suspicious";
      if (amount > 50000) status = "❌ Fraud";

      resultBox.innerHTML = `
        <div class="card">
          <h3>Transaction Result</h3>
          <p><b>Amount:</b> ${amount}</p>
          <p><b>Account:</b> ${accountNo}</p>
          <p><b>Location:</b> ${location}</p>
          <p><b>Status:</b> ${status}</p>
        </div>
      `;

      // Save transaction in localStorage
      const txn = {
        id: Date.now(),
        amount,
        accountNo,
        location,
        status,
      };
      const transactions =
        JSON.parse(localStorage.getItem("transactions")) || [];
      transactions.push(txn);
      localStorage.setItem("transactions", JSON.stringify(transactions));
    });
  }

  // Load Transaction History
  if (tableBody) {
    const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    tableBody.innerHTML = transactions
      .map(
        (txn) => `
      <tr>
        <td>${txn.id}</td>
        <td>${txn.amount}</td>
        <td>${txn.accountNo}</td>
        <td>${txn.location}</td>
        <td>${txn.status}</td>
      </tr>
    `
      )
      .join("");
  }
});
