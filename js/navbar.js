export class Navbar {
  constructor(title) { this.title = title; }
  render(account) { return "<nav class=navbar><h1>" + this.title + "</h1><div>" + (account ? "<span>" + account.slice(0,6) + "..." + account.slice(-4) + "</span>" : "") + "<button class=btn>" + (account ? "Disconnect" : "Connect") + "</button></div></nav>"; }
}
