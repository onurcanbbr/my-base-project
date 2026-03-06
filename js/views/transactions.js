export function renderTxView(el, txs) {
  el.innerHTML = "<div><h2>Transactions</h2><table class=data-table><thead><tr><th>Hash</th><th>From</th><th>To</th><th>Value</th></tr></thead><tbody>" + txs.map(function(t) { return "<tr><td>" + t.hash.slice(0,10) + "</td><td>" + t.from.slice(0,8) + "</td><td>" + t.to.slice(0,8) + "</td><td>" + t.value + "</td></tr>"; }).join("") + "</tbody></table></div>";
}
