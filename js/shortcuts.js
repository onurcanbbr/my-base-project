export class Shortcuts {
  constructor() { this.m = new Map(); document.addEventListener("keydown", this.handle.bind(this)); }
  add(combo, fn) { this.m.set(combo, fn); }
  handle(e) { var c = (e.ctrlKey?"ctrl+":"") + e.key.toLowerCase(); if (this.m.has(c)) { e.preventDefault(); this.m.get(c)(); } }
}
