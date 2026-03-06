export class Dropdown {
  constructor(opts) { this.el = document.createElement("select"); this.el.className = "dropdown"; opts.forEach(function(o) { var op = document.createElement("option"); op.value = o; op.textContent = o; this.el.appendChild(op); }.bind(this)); }
  onChange(cb) { this.el.addEventListener("change", function(e) { cb(e.target.value); }); }
}
