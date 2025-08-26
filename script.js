// Mock transaction history
const history = [
  { id: "TXN001", amount: 4500, time: "14:20", location: "Indore" },
  { id: "TXN002", amount: 5200, time: "15:45", location: "Indore" },
  { id: "TXN003", amount: 4800, time: "11:10", location: "Indore" },
];

// Pattern check
function checkPattern(newTxn, history) {
  const avg = history.reduce((sum, t) => sum + t.amount, 0) / history.length;
  const txnHour = parseInt(newTxn.time.split(":")[0]);

  let alerts = [];
  if (newTxn.amount > avg * 3) {
    alerts.push("⚠️ Unusually high transaction compared to history");
  }
  if (txnHour < 6 || txnHour > 22) {
    alerts.push("🌙 Transaction happened at unusual night time");
  }
  return alerts.length ? alerts : ["✅ Normal transaction pattern"];
}

// Location check
function checkLocation(newTxn, history) {
  const trustedLocations = [...new Set(history.map((t) => t.location))];
  if (!trustedLocations.includes(newTxn.location)) {
    return ["📍 Location mismatch: Transaction from " + newTxn.location];
  }
  return ["✅ Location matches with history"];
}

// Handle form submit
document.getElementById("txnForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const amount = parseFloat(document.getElementById("amount").value);
  const time = document.getElementById("time").value;
  const location = document.getElementById("location").value;

  const newTxn = { amount, time, location };

  const patternAlerts = checkPattern(newTxn, history);
  const locationAlerts = checkLocation(newTxn, history);

  const allAlerts = [...patternAlerts, ...locationAlerts];

  document.getElementById(
    "result"
  ).innerHTML = `<div class="card"><h3>Transaction Analysis</h3><p>${allAlerts.join(
    "<br>"
  )}</p></div>`;
});
