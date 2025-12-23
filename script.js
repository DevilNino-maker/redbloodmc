

function copyIP() {
  navigator.clipboard.writeText("Redbloodmc.aternos.me:15526");
  alert("Server IP copied!");
}

function login() {
  const user = document.getElementById("username").value;
  const msg = document.getElementById("login-msg");

  if (user.length < 3) {
    msg.textContent = "Invalid username.";
    return;
  }

  localStorage.setItem("mcUser", user);
  msg.textContent = "Logged in as " + user;
}

// Server status (Java with port)
fetch("https://api.mcsrvstat.us/2/Redbloodmc.aternos.me:15526")
  .then(res => res.json())
  .then(data => {
    const status = document.getElementById("status");
    if (data.online) {
      status.textContent = `🟢 Online — ${data.players.online}/${data.players.max} players`;
    } else {
      status.textContent = "🔴 Offline";
    }
  });
function sendPaymentEmail() {
  const user = document.getElementById("pay-username").value.trim();
  const item = document.getElementById("pay-item").value.trim();
  const txn = document.getElementById("pay-txn").value.trim();

  if (!user || !item || !txn) {
    alert("Please fill all payment details.");
    return;
  }

  const subject = encodeURIComponent("RedBloodMC UPI Payment");
  const body = encodeURIComponent(
    `Minecraft Username: ${user}\n` +
    `Purchased Item: ${item}\n` +
    `Transaction ID: ${txn}\n` +
    `UPI Used: jashandeep.6751@wahdfcbank`
  );

  window.location.href =
    `mailto:khushuyadav404@gmail.com?subject=${subject}&body=${body}`;
}

window.sendPaymentEmail = function () {
  const user = document.getElementById("pay-username").value.trim();
  const item = document.getElementById("pay-item").value.trim();
  const txn = document.getElementById("pay-txn").value.trim();

  if (!user || !item || !txn) {
    alert("Please fill all fields.");
    return;
  }

  const subject = encodeURIComponent("RedBloodMC Payment");
  const body = encodeURIComponent(
    `Minecraft Username: ${user}\n` +
    `Purchased Item: ${item}\n` +
    `Transaction ID: ${txn}`
  );

  window.location.href =
    `mailto:khushuyadav404@gmail.com?subject=${subject}&body=${body}`;
};
