export class Toast {
  constructor() { this.el = document.createElement("div"); this.el.className = "toast-container"; document.body.appendChild(this.el); }
  show(msg, type) { var t = document.createElement("div"); t.className = "toast toast-" + (type||"info"); t.textContent = msg; this.el.appendChild(t); setTimeout(function() { t.remove(); }, 3000); }
  success(m) { this.show(m, "success"); }
  error(m) { this.show(m, "error"); }
}
