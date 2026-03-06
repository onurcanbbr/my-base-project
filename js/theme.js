export class ThemeManager {
  constructor() { this.theme = localStorage.getItem("theme") || "dark"; this.apply(); }
  toggle() { this.theme = this.theme === "dark" ? "light" : "dark"; this.apply(); localStorage.setItem("theme", this.theme); }
  apply() { document.documentElement.setAttribute("data-theme", this.theme); }
}
