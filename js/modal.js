export class Modal {
  constructor() { this.el = document.createElement("div"); this.el.className = "modal-overlay"; }
  open(html) { this.el.innerHTML = "<div class=modal>" + html + "</div>"; document.body.appendChild(this.el); }
  close() { this.el.remove(); }
}
