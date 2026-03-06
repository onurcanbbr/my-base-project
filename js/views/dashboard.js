export function renderDashboard(el, state) {
  el.innerHTML = "<div class=grid><div class=card><h3>Balance</h3><p>" + (state.balance||"0") + " ETH</p></div><div class=card><h3>Network</h3><p>Base</p></div><div class=card><h3>Block</h3><p>" + (state.block||"...") + "</p></div></div>";
}
