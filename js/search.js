export class SearchBar {
  constructor(ph) { this.el = document.createElement("input"); this.el.className = "input"; this.el.placeholder = ph || "Search..."; }
  onSearch(cb) { var self = this; this.el.addEventListener("input", function() { cb(self.el.value); }); }
  getElement() { return this.el; }
}
