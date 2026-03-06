export class Sidebar {
  constructor(items) { this.items = items; this.active = items[0] ? items[0].id : null; }
  render() { var self = this; return "<nav class=sidebar>" + this.items.map(function(i) { return "<a class=\"sidebar-item" + (i.id===self.active?" active":"") + "\">" + i.label + "</a>"; }).join("") + "</nav>"; }
  setActive(id) { this.active = id; }
}
