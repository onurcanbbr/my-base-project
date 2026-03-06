export function renderWallet(el, w) {
  el.innerHTML = "<div><h2>Wallet</h2>" + (w.isConnected() ? "<div class=card><p>" + w.getAccount() + "</p></div>" : "<button class=btn>Connect</button>") + "</div>";
}
