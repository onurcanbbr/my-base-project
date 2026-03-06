export class Tabs {
  constructor(el) { this.el = el; this.tabs = []; this.active = 0; }
  add(label, content) { this.tabs.push({ label: label, content: content }); }
  render() { var self = this; this.el.innerHTML = "<div class=tab-nav>" + this.tabs.map(function(t,i) { return "<button class=tab-btn>" + t.label + "</button>"; }).join("") + "</div><div>" + this.tabs[this.active].content + "</div>"; }
}
