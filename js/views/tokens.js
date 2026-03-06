export function renderTokens(el) {
  var tokens = [{s:"ETH",n:"Ethereum"},{s:"USDC",n:"USD Coin"},{s:"WETH",n:"Wrapped ETH"}];
  el.innerHTML = "<div><h2>Tokens</h2><div class=grid>" + tokens.map(function(t) { return "<div class=card><h3>" + t.s + "</h3><p>" + t.n + "</p></div>"; }).join("") + "</div></div>";
}
